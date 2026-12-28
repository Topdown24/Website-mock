/* Demo search: type a symbol or name from the demo list, press Enter (or pick from the list). */
(function(){
  var DEMOS=[
    {s:'OEX',n:'S&P 100 Index',k:['OEX','S&P 100','SP100']},
    {s:'VIX',n:'CBOE Volatility Index',k:['VIX','VOLATILITY','CBOE']},
    {s:'DIS',n:'Walt Disney',k:['DIS','DISNEY','WALT DISNEY']},
    {s:'XLF',n:'Financial Select Sector SPDR',k:['XLF','FINANCIAL SELECT','FINANCIAL SPDR']},
    {s:'PBE',n:'Intellidex Biotech ETF',k:['PBE','INTELLIDEX','BIOTECH ETF']}
  ];
  function match(v){
    v=String(v||'').trim().toUpperCase(); if(!v) return null;
    for(var i=0;i<DEMOS.length;i++){
      if(DEMOS[i].k.indexOf(v)>-1) return DEMOS[i];
    }
    return null;
  }
  function go(d){ var u=d.s+'.html'; if(window.innerWidth<768){location.href=u;}else{var w=window.open(u,'symbolWindow'); if(w&&w.focus)w.focus();} }
  function isSearch(el){
    if(!el||el.tagName!=='INPUT') return false;
    var t=(el.type||'text').toLowerCase(); if(t!=='text'&&t!=='search') return false;
    var p=(el.placeholder||'')+' '+(el.id||'')+' '+(el.className||'');
    return /search|ticker|symbol|srch/i.test(p)||/[\u2315\u{1F50D}]/u.test(p);
  }
  function setup(){
    var dl=document.createElement('datalist'); dl.id='demoSymbols';
    DEMOS.forEach(function(d){var o=document.createElement('option');o.value=d.s;o.label=d.s+' \u2014 '+d.n;o.textContent=d.n;dl.appendChild(o);});
    document.body.appendChild(dl);
    var ins=document.querySelectorAll('input'); 
    for(var i=0;i<ins.length;i++){
      var el=ins[i]; if(!isSearch(el)) continue;
      el.setAttribute('list','demoSymbols'); el.setAttribute('autocomplete','off');
      el.addEventListener('keydown',function(e){
        if(e.key==='Enter'){var d=match(this.value); if(d){e.preventDefault();e.stopImmediatePropagation();go(d);}}
      },true);
      el.addEventListener('input',function(e){
        if(e.inputType==='insertReplacementText'||(!e.inputType&&e.type==='input')){var d=match(this.value); if(d&&this.value.toUpperCase()===d.s) go(d);}
      });
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup); else setup();
})();
