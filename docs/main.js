(function(){
  var c=window.SCAZY||{};
  document.querySelectorAll('[data-download]').forEach(function(a){a.href=c.downloadUrl;});
  function showVersion(v){document.querySelectorAll('[data-version]').forEach(function(n){n.textContent='('+v+')';});}
  showVersion(c.version||'');
  // Always show the newest published version: ask GitHub for the latest release tag.
  // Falls back to the version in config.js if the request fails or is rate limited.
  try{fetch('https://api.github.com/repos/usmankhan-23/scazy-releases/releases/latest',{headers:{Accept:'application/vnd.github+json'}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(j){var t=j&&j.tag_name;if(t&&/^v?\d+\.\d+\.\d+$/.test(t))showVersion(t.charAt(0)==='v'?t:'v'+t);})
    .catch(function(){});}catch(e){}

  // Demo: types a mixed Urdu/English sentence while the bar "listens".
  var lines=["میں کل meeting میں تھوڑا late آؤں گا، please agenda بھیج دیں۔","Hi sir, assignment کی deadline کب تک ہے؟","Let's catch up tomorrow, شام کو چائے پر ملتے ہیں۔"];
  var typed=document.getElementById('typed'),bar=document.getElementById('bar'),label=document.getElementById('barlabel'),bars=document.querySelectorAll('#wave span');
  if(!typed) return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){typed.textContent=lines[0];return;}
  var i=0,timer;
  function listen(ms,done){bar.classList.add('on');label.textContent='Listening…';
    timer=setInterval(function(){bars.forEach(function(b){b.style.height=(4+Math.random()*16)+'px';});},120);
    setTimeout(function(){clearInterval(timer);bars.forEach(function(b){b.style.height='4px';});label.textContent='Thinking…';setTimeout(done,700);},ms);}
  function type(text,n){ if(n<=text.length){typed.textContent=text.slice(0,n);setTimeout(function(){type(text,n+1);},38);} else {bar.classList.remove('on');label.textContent='Hold Right Alt';setTimeout(next,2800);} }
  function next(){typed.textContent='';var t=lines[i++%lines.length];listen(2200,function(){type(t,0);});}
  setTimeout(next,600);
})();
