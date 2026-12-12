// Vercel Serverless Function: POST /api/booking
// Receives booking requests from the site, validates them again on the server, filters spam and notifies the team.
// All secrets live in environment variables (Vercel → Project → Settings → Environment Variables), never in the frontend:
//   TURNSTILE_SECRET     Cloudflare Turnstile secret key (optional but recommended)
//   RESEND_API_KEY       Resend API key to send the notification email (optional)
//   BOOKING_EMAIL_TO     Where booking notifications go, e.g. goodtimeschartersmiami@gmail.com
//   BOOKING_EMAIL_FROM   Verified sender, e.g. "Good Times Charters <bookings@chartergoodtimes.com>"
//   BOOKING_WEBHOOK_URL  Alternative/extra: a Zapier, Make or Slack webhook URL (optional)

const BOATS = new Set(["remedy","theone","the-ark","summergirl","champagneshowers","daydreamin","rodman-48","azimut-66-deon",
  "sea-ray-60","2tifany","azimut-55","startmeup","mistral","acqua","deep-blue-90","bearpaw"]);
const ADDONS = new Set(["toys","deco","food","photo"]);
const hits = new Map(); // best-effort rate limit per warm instance

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function validate(b) {
  const errors = [];
  const today = new Date().toISOString().slice(0, 10);
  if (!BOATS.has(b.boat)) errors.push("boat");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "") || b.date < today) errors.push("date");
  if (![4, 6].includes(Number(b.duration))) errors.push("duration");
  const g = Number(b.guests); if (!Number.isInteger(g) || g < 1 || g > 40) errors.push("guests");
  if (typeof b.name !== "string" || b.name.trim().length < 2 || b.name.length > 80 || /[<>{}]/.test(b.name)) errors.push("name");
  if (!/^\+?\d{7,15}$/.test(String(b.phone || "").replace(/[\s().-]/g, ""))) errors.push("phone");
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(b.email || "") || b.email.length > 120) errors.push("email");
  if (b.notes && String(b.notes).length > 600) errors.push("notes");
  if (!Array.isArray(b.addons) || b.addons.some((a) => !ADDONS.has(a))) errors.push("addons");
  if (!/^GT-[A-Z0-9]{4,8}$/.test(b.ref || "")) errors.push("ref");
  return errors;
}

async function verifyTurnstile(token, ip) {
  if (!process.env.TURNSTILE_SECRET) return true; // not configured yet
  if (!token) return false;
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET, response: token, remoteip: ip || "" }),
  });
  const data = await r.json().catch(() => ({}));
  return data.success === true;
}

async function notify(b) {
  const lines = [
    ["Type", b.kind === "deposit" ? "Wants to pay deposit" : "Request, pay later"], ["Ref", b.ref], ["Yacht", b.boat],
    ["Date", `${b.date} ${b.time || ""}`], ["Duration", `${b.duration} h`], ["Guests", b.guests], ["Add-ons", (b.addons || []).join(", ") || "-"],
    ["Name", b.name], ["Phone", b.phone], ["Email", b.email], ["Notes", b.notes || "-"], ["Language", b.lang],
  ];
  const html = `<h2>New booking request ${esc(b.ref)}</h2><table>${lines.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`;
  const jobs = [];
  if (process.env.RESEND_API_KEY && process.env.BOOKING_EMAIL_TO) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.BOOKING_EMAIL_FROM || "Good Times Charters <onboarding@resend.dev>",
        to: process.env.BOOKING_EMAIL_TO.split(","), reply_to: b.email,
        subject: `Booking request ${b.ref} · ${b.boat} · ${b.date}`, html,
      }),
    }));
  }
  if (process.env.BOOKING_WEBHOOK_URL) {
    jobs.push(fetch(process.env.BOOKING_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"), ...b }) }));
  }
  await Promise.allSettled(jobs);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false }); }
  const origin = req.headers.origin || "";
  if (origin && !/^https:\/\/(www\.)?chartergoodtimes\.com$/.test(origin) && !/\.vercel\.app$/.test(origin)) return res.status(403).json({ ok: false });

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win); list.push(now); hits.set(ip, list);
  if (list.length > 5) return res.status(429).json({ ok: false });

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { return res.status(400).json({ ok: false }); } }
  if (!b || typeof b !== "object" || JSON.stringify(b).length > 4000) return res.status(400).json({ ok: false });

  // Spam traps: hidden field filled, or submitted faster than a human could
  if (b.company || Number(b.elapsed) < 4000) return res.status(200).json({ ok: true }); // pretend success to bots

  const errors = validate(b);
  if (errors.length) return res.status(400).json({ ok: false, errors });
  if (!(await verifyTurnstile(b.turnstile, ip))) return res.status(403).json({ ok: false, errors: ["captcha"] });

  await notify(b);
  return res.status(200).json({ ok: true, ref: b.ref });
}
