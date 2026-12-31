/* Help: a small "?" in the top left corner of each data box, with a short description on rollover (tap on a phone).
   "Turn Off Help" removes every "?" across the site; the left-hand menu turns it back on. Text lives in HELP below. */
(function(){
  var GUIDE='about.html';                 /* About Us, What's on Each Page tab */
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
    "weakest-90":{t:"Weakest 90-Day Implied Risk",x:"The 15 stocks furthest below their moving averages on a 90-day basis. Weakest means lowest in its expected range. It says nothing about the quality of the company."},
    "weakest-10":{t:"Weakest 10-Day Implied Risk",x:"The 15 stocks furthest below their moving averages on a 10-day basis. Weakest means lowest in its expected range. It says nothing about the quality of the company."},
    "strongest-90":{t:"Strongest 90-Day Implied Risk",x:"The 15 stocks furthest above their moving averages on a 90-day basis. Strongest means highest in its expected range, so there may be less room left to rise."},
    "strongest-10":{t:"Strongest 10-Day Implied Risk",x:"The 15 stocks furthest above their moving averages on a 10-day basis. Strongest means highest in its expected range, so there may be less room left to rise."},
    "oex-history":{t:"S&P 100 (OEX) history",x:"The S&P 100 index over the last 90 days: one hundred of the largest companies in the S&P 500, taken as a single group."},
    "ndx-history":{t:"Nasdaq 100 (NDX) history",x:"The Nasdaq 100 index over the last 90 days: the 100 largest non-financial companies on the Nasdaq, taken as a single group."},
    "broadbased-world-etfs-and-indexes-msci-ftse":{t:"Broadbased World ETFs and Indexes",x:"The big yardsticks for stocks outside the U.S., from two companies that measure world markets, MSCI and FTSE. Use them to see whether money is favoring America or the rest of the world."},
    "broadbased-indexes-and-etfs-us-broad-market":{t:"Broadbased Indexes and ETFs",x:"Funds and indexes that cover a wide slice of the U.S. market, from the very largest companies to the smallest. Use them to see which size is leading."},
    "phase-chart-market-barometer":{t:"Phase Chart",x:"Our proprietary 90-day market indicator, shown over the last 90 days. It answers one question: where is the market in its range?"},
    "the-cost-of-money":{t:"The Cost of Money",x:"Short-term and long-term interest rates, side by side. Short rates follow the Federal Reserve. Long rates follow what investors expect."},
    "the-pulse-of-the-market-vix":{t:"The Pulse of the Market",x:"The VIX measures how much movement option traders expect from the S&P 500 over the next 30 days. People call it the fear gauge."},
    "dow-bitcoin-gold-and-silver":{t:"Dow, Bitcoin, gold and silver",x:"Four other markets people watch. The Dow is 30 famous companies. CBTX follows U.S. Bitcoin funds. GLD and SLV hold gold and silver."},
    "s-p-indexes-and-etfs":{t:"S&P Indexes and ETFs",x:"The S&P 500, its eleven sectors, the MidCap 400 and SmallCap 600, and gold and silver, all on one list."},
    "nasdaq-etfs-and-indexes":{t:"Nasdaq ETFs and Indexes",x:"The Nasdaq 100, plus funds that follow Nasdaq's own industry indexes, from semiconductors and banks to cybersecurity and robotics."},
    "nyse-arca-indexes":{t:"NYSE Arca Indexes",x:"Fifteen indexes run by the New York Stock Exchange, each following one industry, such as airlines, oil or gold miners. Look here when a sector is too broad."},
    "nyse-intellidex-etfs":{t:"NYSE Intellidex ETFs",x:"Most index funds buy the biggest companies. Funds in this group follow indexes that score stocks on momentum, earnings, quality, management and value, and pick again every quarter."},
    "interest-rate-etfs-and-indexes":{t:"Interest Rate ETFs and Indexes",x:"Treasury bond funds from under one year to 20 years and longer, plus three indexes that follow interest rates themselves."},
    "commodity-etfs":{t:"Commodity ETFs",x:"Oil, natural gas, gasoline and the major crops. Each fund follows the price of one commodity, except TAGS, which holds the four crop funds."},
    "matchup-market-snapshots":{t:"Matchup Market Snapshots",x:"Six pairs, one drawn as bars and the other as a line. Look for the places where the two separate."},
    "s-p-broad-indexes-and-etfs":{t:"S&P Broad Indexes and ETFs",x:"Thirteen ways to look at the S&P family: by size, by growth or value, equal-weighted, and high dividend."},
    "russell-etfs":{t:"Russell ETFs",x:"Russell sorts U.S. companies by size, then splits them into growth and value. This list covers both."},
    "dorsey-wright-momentum-etfs":{t:"Dorsey Wright Momentum ETFs",x:"Funds that buy stocks because they have been going up faster than others. They cover sectors, regions and mixed styles."},
    "alphadex-sector-etfs":{t:"AlphaDEX Sector ETFs",x:"Sector funds from First Trust that rank stocks on growth and value, drop the weakest, and give the highest scores the most weight."},
    "alphadex-factor-etfs":{t:"AlphaDEX Factor ETFs",x:"The AlphaDEX scoring rules applied by company size and style: large, mid, small and multi-cap, in core, growth and value."},
    "alphadex-international-etfs":{t:"AlphaDEX International ETFs",x:"The AlphaDEX scoring rules applied outside the U.S., by country and region, from Germany and Japan to the emerging markets."},
    "msci-country-etfs":{t:"MSCI Country ETFs",x:"One fund for each country, more than 40 in all. The quickest way to see which parts of the world are high or low in their ranges."},
    "philly-sector-indexes":{t:"Philly Sector Indexes",x:"Six well-known sector indexes from the Philadelphia exchange, now part of Nasdaq: semiconductors, banks, housing, oil service, utilities, and gold and silver miners."},
    "govt-bond-etfs":{t:"Gov’t Bond ETFs",x:"Funds that lend to the U.S. government, from a few months to 20 years and longer. The longer the term, the more the price moves."},
    "corp-muni-bond-etfs":{t:"Corp / Muni Bond ETFs",x:"Funds that lend to companies and to states and cities. They pay more than Treasury bonds because there is more risk of not being repaid."},
    "crypto-etfs":{t:"Crypto ETFs",x:"Funds and trusts that hold Bitcoin, Ethereum, Solana and other digital coins, plus a few that hold crypto futures."},
    "currency-etfs":{t:"Currency ETFs",x:"Funds that follow one currency against the U.S. dollar, such as the euro, yen or pound. Three follow the dollar itself."},
    "commodity-etfs-by-group-energy-metals-ag":{t:"Commodity ETFs",x:"Funds that follow raw materials. Energy is oil and natural gas, Metals runs from gold to copper and uranium, and Ag is the farm crops."},
    "new-wave-etfs-robotics-digital-economy-sustainability-future-living":{t:"New Wave ETFs",x:"Funds built around an idea instead of an industry: robotics and AI, digital business, clean energy and water, and how people will live."},
    "equity-sector-etfs-by-sponsor":{t:"Equity Sector ETFs",x:"Sector and industry funds, grouped by the company that runs them. Many sponsors offer the same industry, built in different ways."},
    "world-etfs-by-region":{t:"World ETFs",x:"Country and regional funds in five groups: China and India, Asia, U.S. allies, Europe and Latin America."},
    "sponsor-pages-with-members-without-members":{t:"ETF sponsor",x:"Every fund we follow from this sponsor. With Members means the fund's page also lists the companies it holds."},
    "s-p-500-midcap-and-smallcap-pages-factor-etfs":{t:"Factor ETFs",x:"Funds that pick from one S&P index by a single trait, such as value, growth, momentum, quality, low volatility or dividends."},
    "trading-alert-list-buy-call-buy-put":{t:"Trading Alert List",x:"Stocks at the far ends of their ranges. Buy Call lists the ones in Zone 1. Buy Put lists the ones in Zone 6."},
    "implied-volatility-indexes":{t:"Implied Volatility Indexes",x:"The VIX and its relatives. Each one shows how much movement option traders expect, for the stock market, for bonds, gold or oil, or for a single stock."},
    "option-strategy-etfs-and-indexes":{t:"Option Strategy ETFs and Indexes",x:"What would have happened if you had used one option strategy on the S&P 500, month after month. Each index follows one strategy."},
    "spx-sector-buy-write-etfs":{t:"SPX Sector Buy/Write ETFs",x:"One fund for each S&P 500 sector. It holds the regular sector fund and sells call options on it to collect income."},
    "buy-write-etfs-indexes":{t:"Buy/Write ETFs & Indexes",x:"Funds and indexes that hold something and sell call options on it, covering the S&P 500, Nasdaq, Russell 2000, Treasury bonds, corporate bonds, Bitcoin and gold."},
    "stocks-by-zone":{t:"Stocks by Zone",x:"Every stock we follow, sorted into its Zone. The sign beside each one shows whether it is above or below its 10-day average."},
    "s-p-major-indexes":{t:"S&P Major Indexes",x:"The main S&P indexes and sectors, ranked from weakest to strongest, so you can compare a stock with the market around it."},
    "momentum-reversals-watchlist":{t:"Momentum Reversals Watchlist",x:"Stocks at the far ends, in Zone 1 or Zone 6, whose 10-day reading has just crossed to the other side of its average."},
    "zone-sector-rotation-six-zone-analysis":{t:"Zone Sector Rotation",x:"Our own twenty sectors, narrower than the usual eleven. Each reading is the average of the stocks inside it."},
    "djia-etf-dia-members-home-page":{t:"DJIA ETF (DIA) Members",x:"The 30 companies in the Dow Jones Industrial Average, plus DIA, the fund that holds all of them."},
    "companion-securities-and-compare-and-contrast-issue-pages":{t:"Companion Securities",x:"Other funds or indexes that are close relatives of this one. Compare them to see what is different underneath."},
    "sponsor":{t:"ETF sponsor",x:"Every fund we follow from this sponsor.",g:"sponsor-pages-with-members-without-members"}
  };
  /* Where each "?" goes, page by page: [box or heading, words it starts with ("*" = every match), description, use the box's own title, sits beside a heading] */
  var PAGES={
    "market":[[".histo-ttl","S&P 100","oex",0,1],[".pbox","Broadbased World","broadbased-world-etfs-and-indexes-msci-ftse",0,0],[".pbox","Broadbased Indexes","broadbased-indexes-and-etfs-us-broad-market",0,0],[".pbox","Market Barometer","phase-chart-market-barometer",0,0],[".pbox","The Cost of Money","the-cost-of-money",0,0],[".pbox","The Pulse","the-pulse-of-the-market-vix",0,0],[".pbox","Dow Jones","dow-bitcoin-gold-and-silver",1,0],[".pbox","Bitcoin US","dow-bitcoin-gold-and-silver",1,0],[".pbox","Gold Price (GLD) vs Silver","dow-bitcoin-gold-and-silver",1,0],[".pbox","Gold Price (GLD) vs Bitcoin","dow-bitcoin-gold-and-silver",1,0]],
    "sector":[[".toggle-wrap","S&P Indexes","s-p-indexes-and-etfs",0,0],[".toggle-wrap","Nasdaq","nasdaq-etfs-and-indexes",0,0],[".toggle-wrap","NYSE Arca","nyse-arca-indexes",0,0],[".toggle-wrap","NYSE Intellidex","nyse-intellidex-etfs",0,0],[".toggle-wrap","Interest Rate","interest-rate-etfs-and-indexes",0,0],[".toggle-wrap","Commodity","commodity-etfs",0,0],[".matchup-title","","matchup-market-snapshots",0,1]],
    "index_groups":[[".toggle-wrap","S&P Broad","s-p-broad-indexes-and-etfs",0,0],[".toggle-wrap","Russell","russell-etfs",0,0],[".toggle-wrap","S&P Select","select",0,0],[".toggle-wrap","S&P SPDR","spdr",0,0],[".toggle-wrap","Dorsey","dorsey-wright-momentum-etfs",0,0],[".toggle-wrap","AlphaDEX Sector","alphadex-sector-etfs",0,0],[".toggle-wrap","AlphaDEX International","alphadex-international-etfs",0,0],[".toggle-wrap","MSCI","msci-country-etfs",0,0],[".toggle-wrap","AlphaDEX Factor","alphadex-factor-etfs",0,0],[".toggle-wrap","Philly","philly-sector-indexes",0,0]],
    "fin":[[".chart-wrap","Short Term","the-cost-of-money",0,0],[".chart-wrap","Ten Year","the-cost-of-money",0,0],[".toggle-wrap","Gov't","govt-bond-etfs",0,0],[".toggle-wrap","Corp","corp-muni-bond-etfs",0,0],[".toggle-wrap","Crypto","crypto-etfs",0,0],[".toggle-wrap","Currency","currency-etfs",0,0]],
    "commodity_etfs":[[".sidebar","","commodity-etfs-by-group-energy-metals-ag",0,0],[".histo-wrap .section-title","","commodity-etfs-by-group-energy-metals-ag",0,1],[".toggle-wrap","*","commodity-etfs-by-group-energy-metals-ag",1,0]],
    "new_wave_etfs":[[".sidebar","","new-wave-etfs-robotics-digital-economy-sustainability-future-living",0,0],[".histo-wrap .section-title","","new-wave-etfs-robotics-digital-economy-sustainability-future-living",0,1],[".toggle-wrap","*","new-wave-etfs-robotics-digital-economy-sustainability-future-living",1,0],[".cmp-title","*","new-wave-etfs-robotics-digital-economy-sustainability-future-living",0,1]],
    "equity_sector_etfs":[[".sidebar","","equity-sector-etfs-by-sponsor",0,0],[".histo-wrap .section-title","","equity-sector-etfs-by-sponsor",0,1],[".toggle-wrap","*","equity-sector-etfs-by-sponsor",0,0]],
    "world":[[".sidebar","","world-etfs-by-region",0,0],[".histo-wrap .section-title","","world-etfs-by-region",0,1],[".toggle-wrap","*","world-etfs-by-region",1,0]],
    "buywrites":[[".sidebar","","buy-write-etfs-indexes",0,0],[".histo-wrap .section-title","","buy-write-etfs-indexes",0,1],[".matchup-section-hdr>span","*","buy-write-etfs-indexes",0,1]],
    "ivindexes":[[".lh-sidebar","","implied-volatility-indexes",0,0],[".histo-wrap .section-title","","implied-volatility-indexes",0,1],[".combo-ttl-main","*","implied-volatility-indexes",1,1]],
    "optstrat":[[".lh-sidebar","","option-strategy-etfs-and-indexes",0,0],[".histo-wrap .section-title","","option-strategy-etfs-and-indexes",0,1],[".toggle-wrap","SPX Option","option-strategy-etfs-and-indexes",0,0],[".toggle-wrap","SPX Sector","spx-sector-buy-write-etfs",0,0],[".combo-ttl-main","*","option-strategy-etfs-and-indexes",1,1]],
    "options":[[".toggle-wrap","Trading Alert List Buy Call","trading-alert-list-buy-call-buy-put",0,0],[".toggle-wrap","Trading Alert List Buy Put","trading-alert-list-buy-call-buy-put",0,0],[".toggle-wrap","Implied Vol","implied-volatility-indexes",0,0],[".graph-wrap","","the-pulse-of-the-market-vix",0,0]],
    "stock":[[".section-hdr-title","Stocks by Zone","stocks-by-zone",0,1],[".section-hdr-title","S&P Major","s-p-major-indexes",0,1],[".section-hdr-title","Momentum","momentum-reversals-watchlist",0,1]],
    "zone_sectors":[[".panel-card","Zone Phase Chart","phase-chart-market-barometer",0,0],[".panel-card","Zone Sector Rotation","zone-sector-rotation-six-zone-analysis",0,0],[".section-heading","","zone-sector-rotation-six-zone-analysis",0,1]],
    "sp500":[[".chart-wrap","S&P 500 Pure Growth","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".chart-wrap","S&P 500 Pure Value","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".rt-wrap","Select Sector","select",0,0],[".rt-wrap","S&P Specialty","spdr",0,0]],
    "sp400":[[".chart-wrap","S&P MidCap 400 Pure Growth","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".chart-wrap","S&P MidCap 400 Pure Value","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".chart-wrap","S&P MidCap Momentum","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".chart-wrap","S&P MidCap Quality","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0]],
    "sp600":[[".chart-wrap","S&P SmallCap 600 Pure Growth","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".chart-wrap","S&P SmallCap 600 Pure Value","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0],[".toggle-wrap","SML Factor","s-p-500-midcap-and-smallcap-pages-factor-etfs",0,0]],
    "portfolio":[["#histo-title-row","","histogram",0,1]],
    "index":[[".toggle-panel","","djia-etf-dia-members-home-page",0,0],[".histo-panel","","djia-etf-dia-members-home-page",0,0]],
    "OEX":[[".sidebar","","oex",0,0],[".companion-label","","companion-securities-and-compare-and-contrast-issue-pages",0,1],[".cc-title","","companion-securities-and-compare-and-contrast-issue-pages",0,1]],
    "XLF":[[".companion-label","","companion-securities-and-compare-and-contrast-issue-pages",0,1],[".cc-title","","companion-securities-and-compare-and-contrast-issue-pages",0,1]],
    "PBE":[[".companion-label","","companion-securities-and-compare-and-contrast-issue-pages",0,1],[".section-heading","Compare and Contrast","companion-securities-and-compare-and-contrast-issue-pages",0,1]],
    "VIX":[[".cc-header-box","","companion-securities-and-compare-and-contrast-issue-pages",0,1]],
    "invesco":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "ishares":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "firsttrust":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "globx":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "proshares":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "statestreet":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "vaneck":[[".sidebar","","sponsor-pages-with-members-without-members",1,0],[".histo-wrap .section-title","","sponsor-pages-with-members-without-members",1,1],[".toggle-wrap","*","sponsor-pages-with-members-without-members",1,0]],
    "vanguard":[[".sidebar","","sponsor",1,0],[".histo-wrap .section-title","","sponsor",1,1],[".toggle-wrap","*","sponsor",1,0]],
    "others":[[".sidebar","","sponsor",1,0],[".histo-wrap .section-title","","sponsor",1,1],[".toggle-wrap","*","sponsor",1,0]]
  };
  var SOON='Description to come.';
  var css=''+
  '.tdh-host{position:relative}'+
  '.tdh-q{display:none;position:absolute;top:7px;left:7px;width:18px;height:18px;line-height:16px;text-align:center;font:bold 11px/16px Arial,sans-serif;'+
  'color:#8fb4d8;background:transparent;border:1px solid #8fb4d8;border-radius:50%;cursor:help;z-index:20;padding:0;opacity:.5;transition:opacity .15s}'+
  '.tdh-q::after{content:"";position:absolute;left:-8px;top:-8px;right:-8px;bottom:-8px}'+
  '.tdh-q:hover,.tdh-q:focus-visible,.tdh-q.on{opacity:1;color:#fff;border-color:#fff;outline:none}'+
  'body.tdh-on .tdh-q{display:block}'+
  '.tdh-q.tdh-in{position:relative;top:-1px;left:auto;margin:0 0 0 8px;vertical-align:middle;letter-spacing:0}'+
  'body.tdh-on .tdh-q.tdh-in{display:inline-block}'+
  'body.tdh-on .tdh-shift{padding-left:26px!important}'+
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
    var m=document.getElementById('tdhMenu');if(m)m.textContent=off?'Turn On Help':'Turn Off Help';shift();
  }
  function note(s){var n=document.createElement('div');n.className='tdh-note';n.setAttribute('role','status');n.textContent=s;document.body.appendChild(n);setTimeout(function(){n.remove()},4500)}
  function set(off){save(off);apply();if(off)note('Help is off. To bring it back, open the \u2630 menu'+(document.getElementById('tdpMenu')?'':' on the Front page')+' and choose Turn On Help.')}
  function hide(){clearTimeout(tOpen);clearTimeout(tClose);if(pop){pop.remove();pop=null}if(btn){btn.classList.remove('on');btn.setAttribute('aria-expanded','false');btn=null}pinned=false}
  function later(){clearTimeout(tClose);if(!pinned)tClose=setTimeout(hide,300)}
  function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
  function show(b,key,title){
    clearTimeout(tClose);if(btn===b)return;hide();btn=b;b.classList.add('on');b.setAttribute('aria-expanded','true');
    var h=HELP[key]||{t:title,x:SOON};if(b.tdhTitle)h={t:b.tdhTitle,x:h.x,g:h.g};
    pop=mk('div','tdh-pop');pop.appendChild(mk('div','tdh-t',h.t));pop.appendChild(mk('div','tdh-x',h.x));
    var f=mk('div','tdh-f'),a=mk('a','','Learn more \u2192');a.href=GUIDE+'#'+(h.g||key);a.target='aboutPage';
    var o=mk('button','','Turn Off Help');o.type='button';o.onclick=function(){set(true)};
    f.appendChild(a);f.appendChild(o);pop.appendChild(f);
    pop.addEventListener('pointerenter',function(){clearTimeout(tClose)});
    pop.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')later()});
    document.body.appendChild(pop);
    var r=b.getBoundingClientRect(),W=document.documentElement.clientWidth,H=window.innerHeight,w=pop.offsetWidth,hh=pop.offsetHeight;
    var y=r.bottom+8;if(y+hh>H-6&&r.top-8-hh>6)y=r.top-8-hh;
    pop.style.left=(Math.max(10,Math.min(r.left,W-w-10))+window.pageXOffset)+'px';pop.style.top=(y+window.pageYOffset)+'px';
  }
  function words(el){return (el.innerText||'').replace(/[\u2922?]/g,'').replace(/\u2019/g,"'").replace(/\s+/g,' ').trim().toLowerCase()}
  function own(el,self){var t=self?el:el.querySelector('.toggle-title,.pt1,[class*="title"]');return t?t.textContent.replace(/\s+/g,' ').split(' \u2014 ')[0].trim():''}
  function add(el,key,title,inl){
    if(el.querySelector('.tdh-q')) return;
    var b=mk('button','tdh-q'+(inl?' tdh-in':''),'?');b.type='button';b.setAttribute('aria-label','About '+(title||(HELP[key]||{}).t||''));b.setAttribute('aria-expanded','false');
    b.tdhTitle=el.hasAttribute('data-help')?'':title;
    b.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tClose);clearTimeout(tOpen);tOpen=setTimeout(function(){show(b,key,title)},150)});
    b.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tOpen);later()});
    b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();clearTimeout(tOpen);if(btn===b&&pinned){hide();return}show(b,key,title);pinned=true});
    if(inl){el.appendChild(b);return}
    if(getComputedStyle(el).position==='static')el.classList.add('tdh-host');
    el.insertBefore(b,el.firstChild);
  }
  /* move a left-hand title over so the "?" doesn't sit on it */
  function shift(){
    if(!document.body.classList.contains('tdh-on'))return;
    [].forEach.call(document.querySelectorAll('.tdh-q:not(.tdh-in)'),function(b){
      var el=b.parentNode;if(b.tdhDone||el.hasAttribute('data-help'))return;
      var r=b.getBoundingClientRect();if(!r.width)return;b.tdhDone=true;
      [].forEach.call(el.querySelectorAll('*'),function(x){
        if(x===b||x.closest('svg,table')||![].some.call(x.childNodes,function(n){return n.nodeType===3&&n.nodeValue.trim()}))return;
        var g=document.createRange();g.selectNodeContents(x);var q=g.getBoundingClientRect();
        if(q.width&&q.left<r.right+3&&q.right>r.left&&q.top<r.bottom+3&&q.bottom>r.top-3)x.classList.add('tdh-shift');
      });
    });
  }
  function place(){
    [].forEach.call(document.querySelectorAll('[data-help]'),function(el){
      el.classList.add('tdh-host');var te=el.querySelector('.toggle-title,.card-title,.portfolio-title,.stock-list-title');
      add(el,el.getAttribute('data-help'),te?te.textContent.trim():'',false);
    });
    var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
    (PAGES[page]||[]).forEach(function(p){
      var all=[].filter.call(document.querySelectorAll(p[0]),function(el){return p[1]===''||p[1]==='*'||words(el).indexOf(p[1].toLowerCase())===0});
      (p[1]==='*'?all:all.slice(0,1)).forEach(function(el){add(el,p[2],p[3]?own(el,p[4]):'',!!p[4])});
    });
  }
  function init(){
    place();setTimeout(function(){place();shift()},1300);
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
