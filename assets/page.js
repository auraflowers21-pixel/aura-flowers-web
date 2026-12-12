// Shared behaviour for content pages: menu, WhatsApp/booking click tracking.
(function(){
  var b=document.querySelector('.burger'), n=document.getElementById('nav');
  if(b&&n) b.addEventListener('click',function(){ b.setAttribute('aria-expanded', n.classList.toggle('open')); });
  var page=document.body.getAttribute('data-page')||'';
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var h=a.getAttribute('href')||'', ev=null;
    if(h.indexOf('wa.me')>-1) ev='wa_click'; else if(h.indexOf('tel:')===0) ev='call_click'; else if(h.indexOf('book=')>-1) ev='book_click';
    if(!ev) return; window.dataLayer=window.dataLayer||[]; window.dataLayer.push({event:ev,page:page}); if(window.gtag) window.gtag('event',ev,{page:page});
  });
})();
