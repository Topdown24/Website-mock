/* Pop-out: a small expand icon on each data box (chart, histogram, table). View-only enlargement. */
(function(){
  var SEL='.card,.pbox,.chart-box,.histo-svg-box,.chart-wrap,.toggle-wrap,.hsb,.risk-box.populated,'+
    '.sidebar,.lh-sidebar,.sp-lh,.tdp-side';
  var SIDE='.sidebar,.lh-sidebar,.sp-lh,.tdp-side';
  var css=''+
  '.tdp-btn{position:absolute;top:5px;right:5px;width:22px;height:22px;line-height:20px;text-align:center;font-size:14px;'+
  'color:#8fb4d8;background:rgba(10,16,30,.85);border:1px solid rgba(143,180,216,.45);border-radius:3px;cursor:pointer;z-index:20;padding:0;font-family:Arial,sans-serif}'+
  '.tdp-btn:hover{color:#fff;border-color:#fff}'+
  '.tdp-host{position:relative}'+
  '.tdp-overlay{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.72);z-index:10000}'+
  '.tdp-expanded{position:fixed!important;top:50%!important;left:50%!important;transform:translate(-50%,-50%)!important;'+
  'width:min(92vw,1300px)!important;max-width:92vw!important;height:auto!important;max-height:90vh!important;overflow:auto!important;'+
  'z-index:10001!important;margin:0!important;box-shadow:0 10px 60px rgba(0,0,0,.8)!important;background:#0b1220}'+
  '.tdp-expanded.tdp-table{width:fit-content!important;min-width:min(420px,60vw)!important;max-width:min(760px,60vw)!important;zoom:1.5}'+
  '.tdp-expanded .tdp-btn{top:6px;right:6px;font-size:16px}'+
  '.tdp-expanded svg{max-width:100%;height:auto}'+
  '.tdp-hint{position:fixed;left:0;right:0;bottom:10px;text-align:center;color:#9fb2c8;font:12px Arial,sans-serif;z-index:10002;pointer-events:none}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var cur=null;
  function hasData(el){ return !!el.querySelector('canvas,table,svg'); }
  function pick(){
    var all=[].slice.call(document.querySelectorAll(SEL)).filter(hasData);
    return all.filter(function(el){ return !all.some(function(o){return o!==el&&el.contains(o);}); });
  }
  function tallWraps(el){
    var out=[]; [].forEach.call(el.querySelectorAll('canvas'),function(c){ if(c.parentElement&&c.parentElement!==el) out.push(c.parentElement); });
    return out;
  }
  function open(el){
    if(cur) close();
    var ov=document.createElement('div'); ov.className='tdp-overlay';
    var hint=document.createElement('div'); hint.className='tdp-hint'; hint.textContent='Press Esc or click outside to close';
    ov.addEventListener('click',close);
    document.body.appendChild(ov); document.body.appendChild(hint);
    var ph=document.createElement('div'); ph.style.height=el.offsetHeight+'px'; ph.style.width='100%'; ph.style.visibility='hidden';
    if(el.matches(SIDE)){ ph.style.width=el.offsetWidth+'px'; ph.style.flex='none'; }  /* left-hand list: hold its column open */
    el.parentNode.insertBefore(ph,el);
    var saved=tallWraps(el).map(function(w){return [w,w.style.height];});
    saved.forEach(function(p){ if(p[0].offsetHeight>0) p[0].style.height=Math.max(p[0].offsetHeight*2,Math.round(window.innerHeight*0.5))+'px'; });
    var scr=[]; var isTable=!!el.querySelector('table')&&!el.querySelector('canvas,svg');
    var Z=1.5;
    var cf=[];
    if(!isTable&&window.Chart&&Chart.getChart){
      [].forEach.call(el.querySelectorAll('canvas'),function(cv){
        var ch=Chart.getChart(cv); if(!ch) return;
        var co=(ch.config&&ch.config.options)||{}; var sc=co.scales||{}, rec=[];
        Object.keys(sc).forEach(function(k){
          var t=sc[k].ticks=sc[k].ticks||{}; rec.push([k,Object.prototype.hasOwnProperty.call(t,'font')?t.font:undefined]); t.font={size:14};
        });
        cf.push([ch,rec]); ch.update('none');
      });
    }
    el.classList.add('tdp-expanded'); if(isTable) el.classList.add('tdp-table');
    if(isTable){
      el.style.maxHeight=(window.innerHeight*0.88/Z)+'px';
      var sc=[].filter.call(el.querySelectorAll('*'),function(x){var o=getComputedStyle(x).overflowY;return (o==='auto'||o==='scroll')&&(x.scrollHeight>x.clientHeight+4||(el.matches(SIDE)&&x.querySelector('table')));});
      sc.forEach(function(x){
        scr.push([x,x.style.maxHeight,x.style.height,x.scrollTop]);
        var head=el.offsetHeight-x.offsetHeight;
        x.style.height='auto'; x.style.maxHeight=Math.max(160,(window.innerHeight*0.88/Z)-head-8)+'px'; x.scrollTop=0;
      });
      el.scrollTop=0;
    }
    var b=el.querySelector('.tdp-btn'); b.textContent='\u2715'; b.title='Close';
    cur={el:el,ov:ov,hint:hint,ph:ph,saved:saved,scr:scr,cf:cf,isTable:isTable};
    setTimeout(function(){window.dispatchEvent(new Event('resize'));},30);
    setTimeout(function(){window.dispatchEvent(new Event('resize'));},300);
  }
  function close(){
    if(!cur) return;
    var c=cur; cur=null;
    c.el.classList.remove('tdp-expanded');
    c.saved.forEach(function(p){p[0].style.height=p[1];});
    c.scr.forEach(function(p){p[0].style.maxHeight=p[1];p[0].style.height=p[2];p[0].scrollTop=p[3];});
    c.el.classList.remove('tdp-table'); c.el.style.maxHeight='';
    c.cf.forEach(function(p){
      var sc=(p[0].config.options||{}).scales||{};
      p[1].forEach(function(r){ var t=sc[r[0]]&&sc[r[0]].ticks; if(!t) return; if(r[1]===undefined) delete t.font; else t.font=r[1]; });
      p[0].update('none');
    });
    var b=c.el.querySelector('.tdp-btn'); if(b){b.textContent='\u2922'; b.title='Enlarge';}
    c.ph.remove(); c.ov.remove(); c.hint.remove();
    setTimeout(function(){window.dispatchEvent(new Event('resize'));},30);
  }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  function hit(a,r){return !(a.right<r.left||a.left>r.right||a.bottom<r.top||a.top>r.bottom);}
  function dodge(el,b){
    var r=b.getBoundingClientRect(); if(!r.width) return;
    var seen=[];
    [].forEach.call(el.querySelectorAll('button,a,input,select,[onclick]'),function(x){
      if(x===b||b.contains(x)) return;
      if(!hit(x.getBoundingClientRect(),r)) return;
      var p=x.parentElement, n=(p&&p!==el&&p.querySelectorAll('button').length>1)?p:x;
      if(seen.indexOf(n)>-1) return; seen.push(n);
      n.style.position=getComputedStyle(n).position==='static'?'relative':getComputedStyle(n).position;
      n.style.right='30px';
    });
  }
  function setup(){
    pick().forEach(function(el){
      if(el.querySelector(':scope > .tdp-btn')) return;
      var cs=getComputedStyle(el); if(cs.position==='static') el.classList.add('tdp-host');
      var b=document.createElement('button'); b.type='button'; b.className='tdp-btn'; b.textContent='\u2922'; b.title='Enlarge';
      b.addEventListener('click',function(e){e.stopPropagation(); if(el.classList.contains('tdp-expanded')) close(); else open(el);});
      el.appendChild(b);
      dodge(el,b);
    });
  }
  function init(){ setup(); setTimeout(setup,1200); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
