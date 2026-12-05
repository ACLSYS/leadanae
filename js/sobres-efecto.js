// sobres-efecto.js: el sobre se abre y caen sobrecitos una vez, al llegar a la sección
(function(){
  // Lluvia: 14 sobres y corazones, una sola vez
  var lluvia=document.querySelector('#regalo .rg-lluvia');
  if(lluvia) for(var n=0;n<14;n++){
    var i=document.createElement('i');
    i.textContent=n%3?'✉':'♥';
    i.style.cssText='--x:'+(4+(n*37)%90)+'%;--d:'+(1.2+(n*.23)%2.2).toFixed(2)+'s;--s:'+(1+(n%4)*.25)+'rem;--r:'+((n%2?1:-1)*(20+n*6))+'deg;--c:'+['#c6a36a','#7b435b','#c9788a'][n%3];
    lluvia.appendChild(i);
  }
  var s=document.getElementById('regalo');
  if(!s) return;
  if(!('IntersectionObserver' in window)){ s.classList.add('animar'); return; }
  var ojo=new IntersectionObserver(function(es){
    if(es[0].isIntersecting){ s.classList.add('animar'); ojo.disconnect(); }
  },{threshold:.4});
  ojo.observe(s);
})();
