/* Help: a small "?" in the top left corner of each data box, with a short description on rollover (tap on a phone).
   "Turn Off Help" removes every "?" across the site; the left-hand menu turns it back on. Text lives in HELP below. */
(function(){
  var GUIDE='coming_soon.html';           /* becomes the How to Use the Website page */
  var KEY='tdpHelpOff';
  var HELP={
    "histogram":{t:"Your histogram",x:"The issues in your portfolio, each standing on its own 90-day reading. Until you build a portfolio, you'll see the S&P 100 (OEX)."},
    "oex":{t:"S&P 100 (OEX)",x:"One hundred of the largest companies in the S&P 500, from nearly every industry. All of them have options."},
    "ndx":{t:"Nasdaq 100 (NDX)",x:"The 100 largest companies on the Nasdaq, not counting financial companies. Technology dominates, but it isn't all technology."},
    "russell":{t:"Broadbased Russell ETFs",x:"The Russell 1000 is the 1,000 largest U.S. companies, the Russell 2000 is the next 2,000, and the Russell 3000 is both together. Compare the first two to see whether big or small companies are leading."},
    "major":{t:"Major ETFs & Indexes",x:"The headline names in one list: the Dow, the S&P 100, the Nasdaq 100, the VIX, short and long interest rates, Bitcoin, and funds that hold only the very largest stocks."},
    "select":{t:"S&P Select Sector ETFs",x:"The S&P 500 divided into its eleven sectors, one fund for each, plus gold (GLD) and silver (SLV). This is the best place to watch sector rotation."},
    "spdr":{t:"S&P SPDR Sector ETFs",x:"Eighteen major sectors drawn from the S&P Total Market Index, such as biotech, regional banks, homebuilders and semiconductors. They are the major sectors, but not all of them."},
    "zone-percentage":{t:"Stock Zone Percentage",x:"How many of the stocks we follow are in each of the six Zones today, in percent. The marker is our proprietary 90-day market indicator, the Phase Chart."},
    "weakest-90":{t:"Weakest 90-day IR",x:"The 15 stocks furthest below their moving averages on a 90-day basis. Weakest means lowest in its expected range. It says nothing about the quality of the company."},
    "weakest-10":{t:"Weakest 10-day IR",x:"The 15 stocks furthest below their moving averages on a 10-day basis. Weakest means lowest in its expected range. It says nothing about the quality of the company."},
    "strongest-90":{t:"Strongest 90-day IR",x:"The 15 stocks furthest above their moving averages on a 90-day basis. Strongest means highest in its expected range, so there may be less room left to rise."},
    "strongest-10":{t:"Strongest 10-day IR",x:"The 15 stocks furthest above their moving averages on a 10-day basis. Strongest means highest in its expected range, so there may be less room left to rise."},
    "oex-history":{t:"S&P 100 (OEX) history",x:"The S&P 100 index over the last 90 days: one hundred of the largest companies in the S&P 500, taken as a single group."},
    "ndx-history":{t:"Nasdaq 100 (NDX) history",x:"The Nasdaq 100 index over the last 90 days: the 100 largest non-financial companies on the Nasdaq, taken as a single group."}
  };
  var SOON='Description to come.';
  var css=''+
  '.tdh-host{position:relative}'+
  '.tdh-q{display:none;position:absolute;top:7px;left:7px;width:18px;height:18px;line-height:16px;text-align:center;font:bold 11px/16px Arial,sans-serif;'+
  'color:#8fb4d8;background:transparent;border:1px solid #8fb4d8;border-radius:50%;cursor:help;z-index:20;padding:0;opacity:.5;transition:opacity .15s}'+
  '.tdh-q::after{content:"";position:absolute;left:-8px;top:-8px;right:-8px;bottom:-8px}'+
  '.tdh-q:hover,.tdh-q:focus-visible,.tdh-q.on{opacity:1;color:#fff;border-color:#fff;outline:none}'+
  'body.tdh-on .tdh-q{display:block}'+
  'body.tdh-on .tdh-host .toggle-header{padding-left:34px}'+
  '.tdh-pop{position:absolute;z-index:10005;width:300px;max-width:calc(100vw - 20px);background:#101c33;border:1px solid #4a6a92;border-radius:6px;'+
  'box-shadow:0 8px 30px rgba(0,0,0,.65);padding:12px 14px 10px;font-family:Arial,sans-serif;text-align:left;color:#d5e2f0}'+
  '.tdh-t{font-size:13px;font-weight:bold;color:#ffc85a;margin-bottom:6px}'+
  '.tdh-x{font-size:13px;line-height:1.5}'+
  '.tdh-f{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:1px solid #263a5a;font-size:12px}'+
  '.tdh-f a{color:#7cc4ff;text-decoration:none;padding:4px 0}.tdh-f a:hover{text-decoration:underline}'+
  '.tdh-f button{background:none;border:0;color:#8fa6c2;font:12px Arial,sans-serif;cursor:pointer;padding:4px 0}.tdh-f button:hover{color:#fff}'+
  '.tdh-note{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:10006;width:max-content;max-width:calc(100vw - 24px);background:#101c33;border:1px solid #4a6a92;'+
  'border-radius:6px;padding:10px 16px;color:#d5e2f0;font:13px Arial,sans-serif}'+
  '#tdpMenu button.tdp-mbtn{width:100%;text-align:left;cursor:pointer}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var mem=false,pop=null,btn=null,pinned=false,tOpen,tClose;
  function isOff(){try{return localStorage.getItem(KEY)==='1'}catch(e){return mem}}
  function save(off){mem=off;try{if(off)localStorage.setItem(KEY,'1');else localStorage.removeItem(KEY)}catch(e){}}
  function apply(){
    var off=isOff();document.body.classList.toggle('tdh-on',!off);if(off)hide();
    var m=document.getElementById('tdhMenu');if(m)m.textContent=off?'Turn On Help':'Turn Off Help';
  }
  function note(s){var n=document.createElement('div');n.className='tdh-note';n.setAttribute('role','status');n.textContent=s;document.body.appendChild(n);setTimeout(function(){n.remove()},4500)}
  function set(off){save(off);apply();if(off)note('Help is off. To bring it back, open the \u2630 menu and choose Turn On Help.')}
  function hide(){clearTimeout(tOpen);clearTimeout(tClose);if(pop){pop.remove();pop=null}if(btn){btn.classList.remove('on');btn.setAttribute('aria-expanded','false');btn=null}pinned=false}
  function later(){clearTimeout(tClose);if(!pinned)tClose=setTimeout(hide,300)}
  function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
  function show(b,key,title){
    clearTimeout(tClose);if(btn===b)return;hide();btn=b;b.classList.add('on');b.setAttribute('aria-expanded','true');
    var h=HELP[key]||{t:title,x:SOON};
    pop=mk('div','tdh-pop');pop.appendChild(mk('div','tdh-t',h.t));pop.appendChild(mk('div','tdh-x',h.x));
    var f=mk('div','tdh-f'),a=mk('a','','Learn more \u2192');a.href=GUIDE+'#'+key;a.target='tdp_guide';
    var o=mk('button','','Turn Off Help');o.type='button';o.onclick=function(){set(true)};
    f.appendChild(a);f.appendChild(o);pop.appendChild(f);
    pop.addEventListener('pointerenter',function(){clearTimeout(tClose)});
    pop.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')later()});
    document.body.appendChild(pop);
    var r=b.getBoundingClientRect(),W=document.documentElement.clientWidth,H=window.innerHeight,w=pop.offsetWidth,hh=pop.offsetHeight;
    var y=r.bottom+8;if(y+hh>H-6&&r.top-8-hh>6)y=r.top-8-hh;
    pop.style.left=(Math.max(10,Math.min(r.left,W-w-10))+window.pageXOffset)+'px';pop.style.top=(y+window.pageYOffset)+'px';
  }
  function init(){
    [].forEach.call(document.querySelectorAll('[data-help]'),function(el){
      var key=el.getAttribute('data-help'),te=el.querySelector('.toggle-title,.card-title,.portfolio-title,.stock-list-title'),title=te?te.textContent.trim():'';
      el.classList.add('tdh-host');
      var b=mk('button','tdh-q','?');b.type='button';b.setAttribute('aria-label','About '+title);b.setAttribute('aria-expanded','false');
      b.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tClose);clearTimeout(tOpen);tOpen=setTimeout(function(){show(b,key,title)},150)});
      b.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tOpen);later()});
      b.addEventListener('click',function(e){e.stopPropagation();clearTimeout(tOpen);if(btn===b&&pinned){hide();return}show(b,key,title);pinned=true});
      el.insertBefore(b,el.firstChild);
    });
    var menu=document.getElementById('tdpMenu');
    if(menu){menu.appendChild(document.createElement('hr'));var m=mk('button','tdp-mbtn');m.type='button';m.id='tdhMenu';
      m.onclick=function(){set(!isOff());if(window.tdpCloseMenu)tdpCloseMenu()};menu.appendChild(m)}
    document.addEventListener('click',function(e){if(pop&&!pop.contains(e.target))hide()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop){hide();e.stopPropagation()}},true);
    window.addEventListener('storage',function(e){if(e.key===KEY||e.key===null)apply()});
    window.addEventListener('resize',hide);
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
