/* Light / Dark / System. Runs in <head> so the page never flashes the wrong theme. */
(function(){
  var K="scazy.theme",r=document.documentElement,mq=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");
  function pref(){try{var v=localStorage.getItem(K);return v==="light"||v==="dark"?v:"system"}catch(e){return"system"}}
  function apply(){var p=pref();r.setAttribute("data-theme",p==="system"?(mq&&mq.matches?"dark":"light"):p);var b=document.querySelector(".theme-btn");if(b){var d=r.getAttribute("data-theme")==="dark";b.textContent=d?"\u2600":"\u263E";b.setAttribute("aria-label",d?"Switch to light theme":"Switch to dark theme");b.title=b.getAttribute("aria-label")}}
  apply();
  if(mq)mq.addEventListener("change",apply);
  document.addEventListener("DOMContentLoaded",function(){
    var n=document.querySelector(".navlinks");if(!n)return;
    var b=document.createElement("button");b.type="button";b.className="theme-btn";
    b.onclick=function(){var next=r.getAttribute("data-theme")==="dark"?"light":"dark";try{localStorage.setItem(K,next)}catch(e){}apply()};
    n.appendChild(b);apply();
  });
})();
