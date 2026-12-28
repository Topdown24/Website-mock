function tdpName(u){var f=String(u).split('#')[0].split('?')[0].split('/').pop().replace(/\.html?$/,'');
  if(/^(DIS|OEX|VIX|XLF|PBE)$/i.test(f)) return 'symbolWindow';
  return f+'Page';}
function tdpGo(u){if(window.innerWidth<768){location.href=u;}else{var w=window.open(u,tdpName(u)); if(w&&w.focus) w.focus();}}
function tdpOpenMenu(){document.getElementById('tdpMenu').classList.add('open');document.getElementById('tdpOverlay').classList.add('open');}
function tdpCloseMenu(){document.getElementById('tdpMenu').classList.remove('open');document.getElementById('tdpOverlay').classList.remove('open');}
function tdpBack(fb,mode){
  if(window.opener&&!window.opener.closed){try{window.opener.focus();}catch(e){} window.close(); if(!window.closed) return;}
  if(mode==='go'){location.href=fb;return;}
  if(history.length>1&&document.referrer){history.back();}else{location.href=fb;}
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')tdpCloseMenu();});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#tdpMenu a.tdp-mbtn'); if(!a||a.classList.contains('cur')) return;
  e.preventDefault(); tdpCloseMenu(); tdpGo(a.getAttribute('href'));});
