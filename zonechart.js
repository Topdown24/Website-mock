/* Zone charts: bars start at neutral (the line between Zone 3 and Zone 4), not at the floor.
   Zones 4-6 rise above neutral, Zones 1-3 drop below it. Load right after Chart.js.
   Applies to any chart whose vertical scale is Zone numbers 1 to 6; price and other charts are left alone. */
(function(){
  if(!window.Chart) return;
  var NEUTRAL=3.5;
  function zoneAxis(cfg){
    var y=cfg.options&&cfg.options.scales&&cfg.options.scales.y;
    return y&&(y.max===6.5||y.max===6.6||y.max===7)&&y.min>=0&&y.min<1?y:null;
  }
  Chart.register({
    id:'neutralStart',
    beforeInit:function(chart){
      var cfg=chart.config, y=zoneAxis(cfg);
      if(!y) return;
      chart.$zoneChart=true;
      y.min=0.4; y.max=6.6;              /* same room above and below neutral; Zone numbers land on 1 to 6 */
      (cfg.data.datasets||[]).forEach(function(d){
        var type=d.type||cfg.type;
        if(type==='bar') d.base=NEUTRAL;
        else if(d.fill===true) d.fill={value:NEUTRAL};
      });
    },
    beforeDatasetsDraw:function(chart){
      if(!chart.$zoneChart||!chart.chartArea) return;
      var a=chart.chartArea,c=chart.ctx,p=Math.round(chart.scales.y.getPixelForValue(NEUTRAL))+0.5;
      c.save(); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=1;
      c.beginPath(); c.moveTo(a.left,p); c.lineTo(a.right,p); c.stroke(); c.restore();
    }
  });
})();
