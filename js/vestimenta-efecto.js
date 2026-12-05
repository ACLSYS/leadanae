// vestimenta-efecto.js: dibuja el vestido y el traje una vez, al llegar a la sección
(function(){
  var s=document.getElementById('vestimenta');
  if(!s) return;
  if(!('IntersectionObserver' in window)){ s.classList.add('animar'); return; }
  var ojo=new IntersectionObserver(function(es){
    if(es[0].isIntersecting){ s.classList.add('animar'); ojo.disconnect(); }
  },{threshold:.4});
  ojo.observe(s);
})();
