const { useState, useRef, useEffect, useCallback } = React;

// ═══════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@300;400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --ink:#070707;--ink2:#0e0e0e;--ink3:#131313;--line:#1a1a1a;--line2:#242424;
    --gold:#b8974a;--gold2:#d4af6a;--goldx:rgba(184,151,74,0.07);
    --ash:#686868;--ash2:#3a3a3a;--ash3:#212121;
    --white:#edeae2;--white2:#bcb8b0;
    --red:#bf5547;--redx:rgba(191,85,71,0.09);
    --green:#4a8c6a;--greenx:rgba(74,140,106,0.09);
    --amber:#b8974a;--amberx:rgba(184,151,74,0.09);
    --blue:#5b8fc9;--bluex:rgba(91,143,201,0.09);
    --purple:#8b6cb5;
    --serif:'Cormorant Garamond',Georgia,serif;
    --sans:'Instrument Sans',sans-serif;
    --mono:'JetBrains Mono',monospace;
  }
  body{background:var(--ink);color:var(--white);font-family:var(--sans);min-height:100vh;-webkit-font-smoothing:antialiased;}
  ::selection{background:rgba(184,151,74,0.18);}
  ::-webkit-scrollbar{width:2px;height:2px;}::-webkit-scrollbar-track{background:var(--ink);}::-webkit-scrollbar-thumb{background:var(--line2);}
  input,textarea,select{font-family:var(--sans)!important;color:var(--white)!important;-webkit-text-fill-color:var(--white)!important;}
  input::placeholder,textarea::placeholder{color:var(--ash2)!important;-webkit-text-fill-color:var(--ash2)!important;}
  input:-webkit-autofill,input:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 100px var(--ink3) inset!important;-webkit-text-fill-color:var(--white)!important;}
  textarea:focus,input:focus,select:focus{outline:none;}
  .ap{animation:ap .42s cubic-bezier(.22,1,.36,1) both;}
  @keyframes ap{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
  .d1{animation-delay:.05s}.d2{animation-delay:.1s}.d3{animation-delay:.15s}
  .spin{animation:spin 1.3s linear infinite;}@keyframes spin{to{transform:rotate(360deg)}}
  .blink{animation:blink 1.9s ease-in-out infinite;}@keyframes blink{0%,100%{opacity:1}55%{opacity:.25}}
  .arc-ln{transition:stroke-dashoffset 1.5s cubic-bezier(.34,1.1,.64,1);}
  .bar-w{transition:width 1.1s cubic-bezier(.22,1,.36,1);}
  /* Form */
  .fl{display:block;font-family:var(--mono);font-size:8px;letter-spacing:.22em;text-transform:uppercase;color:var(--ash2);margin-bottom:7px;}
  .fi{width:100%;background:transparent!important;border:none;border-bottom:1px solid var(--line2);color:var(--white)!important;-webkit-text-fill-color:var(--white)!important;font-family:var(--mono)!important;font-size:13px;font-weight:300;padding:9px 0;transition:border-color .22s;caret-color:var(--gold);}
  .fi:focus{border-bottom-color:var(--gold);}
  .fs{width:100%;appearance:none;-webkit-appearance:none;background:transparent!important;border:none;border-bottom:1px solid var(--line2);color:var(--ash)!important;-webkit-text-fill-color:var(--ash)!important;font-family:var(--mono)!important;font-size:11px;padding:9px 0;cursor:pointer;transition:border-color .22s;}
  .fs:focus{border-bottom-color:var(--gold);}
  .fs option{background:#1a1a1a!important;color:#edeae2!important;}
  .fta{width:100%;background:transparent!important;border:none;border-bottom:1px solid var(--line2);color:var(--white)!important;-webkit-text-fill-color:var(--white)!important;font-family:var(--sans)!important;font-size:13px;padding:9px 0;resize:none;transition:border-color .22s;line-height:1.7;caret-color:var(--gold);}
  .fta:focus{border-bottom-color:var(--gold);}
  /* Buttons */
  .btn{background:var(--gold);color:#070707;border:none;font-family:var(--sans);font-weight:600;font-size:11px;letter-spacing:.14em;text-transform:uppercase;padding:12px 30px;cursor:pointer;transition:all .26s cubic-bezier(.22,1,.36,1);display:inline-flex;align-items:center;gap:8px;}
  .btn:hover:not(:disabled){background:var(--gold2);transform:translateY(-1px);box-shadow:0 8px 26px rgba(184,151,74,.17);}
  .btn:disabled{opacity:.3;cursor:not-allowed;}
  .bto{background:transparent;color:var(--ash);border:1px solid var(--line2);font-family:var(--sans);font-weight:500;font-size:10px;letter-spacing:.12em;text-transform:uppercase;padding:8px 16px;cursor:pointer;transition:all .18s;display:inline-flex;align-items:center;gap:6px;}
  .bto:hover{border-color:var(--ash2);color:var(--white2);}
  .bto.act{border-color:var(--gold);color:var(--gold);}
  /* Cards */
  .card{background:var(--ink3);border:1px solid var(--line);padding:17px 20px;}
  .kpi{padding:16px 0;border-top:1px solid var(--line2);}
  .kv{font-family:var(--serif);font-size:32px;font-weight:300;line-height:1;}
  .kl{font-family:var(--mono);font-size:7.5px;letter-spacing:.2em;color:var(--ash2);text-transform:uppercase;margin-top:5px;}
  .pill{display:inline-block;font-family:var(--mono);font-size:7.5px;letter-spacing:.09em;padding:2px 7px;border:1px solid var(--line2);color:var(--ash2);text-transform:uppercase;}
  .pill.r{border-color:rgba(191,85,71,.4);color:var(--red);}
  .pill.a{border-color:rgba(184,151,74,.4);color:var(--amber);}
  .pill.g{border-color:rgba(74,140,106,.4);color:var(--green);}
  .pill.b{border-color:rgba(91,143,201,.4);color:var(--blue);}
  /* Result blocks */
  .rb{border-left:1px solid var(--line2);padding-left:17px;margin-bottom:24px;}
  .rl{font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:var(--ash2);text-transform:uppercase;margin-bottom:8px;}
  .rp{font-family:var(--sans);font-size:13.5px;color:var(--ash);line-height:1.9;}
  .rp strong,.rp b{color:var(--white2);font-weight:600;}
  .hi{color:var(--gold2);font-family:var(--mono);font-size:12px;}
  .bad{color:var(--red);font-weight:500;}.good{color:var(--green);font-weight:500;}
  .dv{height:1px;background:linear-gradient(90deg,var(--gold) 0%,transparent 48%);opacity:.14;margin:32px 0;}
  .err{font-family:var(--mono);font-size:10px;color:var(--red);padding:9px 12px;border:1px solid rgba(191,85,71,.24);margin-bottom:14px;line-height:1.6;}
  .section-title{font-family:var(--mono);font-size:8px;color:var(--gold);letter-spacing:.26em;text-transform:uppercase;margin-bottom:12px;}
  .page-title{font-family:var(--serif);font-weight:300;font-size:clamp(30px,4vw,42px);letter-spacing:-.01em;margin-bottom:10px;}
  .page-sub{font-family:var(--sans);font-size:13px;color:var(--ash);line-height:1.8;max-width:400px;}
  .noise{position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:.019;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");}
  /* Special */
  .curr-bar{height:5px;border-radius:1px;transition:width .8s ease;}
  .corr-cell{width:42px;height:32px;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:9px;font-weight:400;cursor:default;transition:filter .15s;}
  .corr-cell:hover{filter:brightness(1.3);}
  .str-row{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);}
  .jr{display:grid;grid-template-columns:76px 1fr 52px 62px 56px 24px;gap:0 10px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line);transition:padding-left .16s;}
  .jr:hover{padding-left:4px;}
  .cal-row{display:grid;grid-template-columns:60px 1fr 72px 72px;gap:0 12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);}
  .cal-row:hover{background:rgba(255,255,255,.012);}
  .cal-now{background:var(--goldx);}
  /* Tag pills */
  .tag-sel{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid var(--line2);color:var(--ash);font-family:var(--mono);font-size:9px;letter-spacing:.07em;cursor:pointer;transition:all .16s;user-select:none;}
  .tag-sel:hover{border-color:var(--ash2);color:var(--white2);}
  .tag-sel.on{border-color:rgba(184,151,74,.45);color:var(--gold);background:var(--goldx);}
  /* Dashboard widget */
  .dash-w{background:var(--ink3);border:1px solid var(--line);padding:17px 20px;cursor:grab;transition:all .2s;position:relative;}
  .dash-w:hover{border-color:var(--line2);}
  .dash-w.dragging{opacity:.5;border-color:var(--gold);}
  .dash-w-over{border-color:var(--gold)!important;box-shadow:0 0 12px rgba(184,151,74,.15);}
  /* Mobile */
  .mobile-nav{display:none;}
  .sidebar{display:flex;}
  @media(max-width:768px){
    .sidebar{display:none!important;}
    .mobile-nav{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:100;background:var(--ink2);border-top:1px solid var(--line);padding:6px 8px;gap:0;justify-content:space-around;overflow-x:auto;}
    .mobile-nav button{background:none;border:none;color:var(--ash);font-family:var(--mono);font-size:7.5px;letter-spacing:.06em;padding:6px 8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;flex-shrink:0;}
    .mobile-nav button.act{color:var(--gold);}
    .mobile-nav button .mn-dot{width:4px;height:4px;border-radius:50%;background:currentColor;}
    main{padding:24px 16px 80px!important;max-width:100%!important;}
    .page-title{font-size:24px!important;}
    .page-sub{font-size:12px!important;}
    .kpi .kv{font-size:18px!important;}
    .dash-grid{grid-template-columns:1fr!important;}
  }
  @media(max-width:480px){
    main{padding:16px 12px 80px!important;}
    .card{padding:13px 14px;}
  }
`;

// ═══════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════
const PAIRS = [
  // Forex Majors
  "EUR/USD","GBP/USD","USD/JPY","AUD/USD","USD/CAD","USD/CHF","NZD/USD",
  // Forex Crosses
  "EUR/GBP","EUR/JPY","EUR/AUD","EUR/CAD","EUR/CHF","EUR/NZD",
  "GBP/JPY","GBP/AUD","GBP/CAD","GBP/CHF","GBP/NZD",
  "AUD/JPY","AUD/CAD","AUD/CHF","AUD/NZD",
  "CAD/JPY","CAD/CHF","CHF/JPY","NZD/JPY","NZD/CAD",
  // Exotics
  "USD/MXN","USD/ZAR","USD/TRY","USD/SGD","USD/HKD","USD/NOK","USD/SEK","USD/DKK",
  "EUR/TRY","EUR/NOK","EUR/SEK","GBP/ZAR",
  // Crypto
  "BTC/USD","ETH/USD","SOL/USD","XRP/USD","BNB/USD","ADA/USD","DOGE/USD","AVAX/USD",
  // Indices
  "NQ1!","ES1!","YM1!","RTY1!","DAX","CAC40","FTSE100","Nikkei","HSI",
  // Commodities
  "Gold","Silver","Oil (WTI)","Oil (Brent)","Natural Gas","Copper","Platinum",
  // Bonds & Other
  "US10Y","US2Y","VIX",
];
const TFS      = ["M1","M5","M15","M30","H1","H4","D1","W1"];
const STRATS   = ["Price Action","SMC / ICT","Breakout","Trend Following","Mean Reversion","Supply & Demand","Elliott Wave","Scalping","Algo / System"];
const SESSIONS = ["Asian","London","New York","LN/NY Overlap","Off-Hours"];
const TRADE_TAGS = ["Breakout","Pullback","Liquidity Grab","Range Trade","Trend Continuation","Counter-Trend","News Trade","Revenge Trade","Scalp","Swing"];
const CURRENCIES = ["USD","EUR","GBP","JPY","AUD","CAD","CHF","NZD"];
const MAJOR_PAIRS = ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","USD/CAD","USD/CHF","NZD/USD","EUR/JPY","GBP/JPY","EUR/GBP"];
const PIP_SIZE = {"EUR/USD":.0001,"GBP/USD":.0001,"AUD/USD":.0001,"NZD/USD":.0001,"USD/CAD":.0001,"USD/CHF":.0001,"EUR/GBP":.0001,"EUR/JPY":.01,"GBP/JPY":.01,"USD/JPY":.01};

// Static correlation matrix (realistic)
const CORR_DATA = {
  "EUR/USD": {"EUR/USD":1,"GBP/USD":.87,"USD/JPY":-.72,"AUD/USD":.65,"USD/CAD":-.78,"USD/CHF":-.89,"NZD/USD":.60,"EUR/JPY":.32,"GBP/JPY":.21,"EUR/GBP":.42},
  "GBP/USD": {"EUR/USD":.87,"GBP/USD":1,"USD/JPY":-.68,"AUD/USD":.58,"USD/CAD":-.71,"USD/CHF":-.81,"NZD/USD":.55,"EUR/JPY":.28,"GBP/JPY":.35,"EUR/GBP":-.22},
  "USD/JPY": {"EUR/USD":-.72,"GBP/USD":-.68,"USD/JPY":1,"AUD/USD":-.48,"USD/CAD":.62,"USD/CHF":.61,"NZD/USD":-.44,"EUR/JPY":.52,"GBP/JPY":.58,"EUR/GBP":-.12},
  "AUD/USD": {"EUR/USD":.65,"GBP/USD":.58,"USD/JPY":-.48,"AUD/USD":1,"USD/CAD":-.62,"USD/CHF":-.60,"NZD/USD":.88,"EUR/JPY":.22,"GBP/JPY":.18,"EUR/GBP":.14},
  "USD/CAD": {"EUR/USD":-.78,"GBP/USD":-.71,"USD/JPY":.62,"AUD/USD":-.62,"USD/CAD":1,"USD/CHF":.74,"NZD/USD":-.58,"EUR/JPY":-.24,"GBP/JPY":-.20,"EUR/GBP":-.18},
};

const FALLBACK_CAL = [
  {time:"01:30",currency:"AUD",country:"AU",event:"RBA Meeting Minutes",impact:2,forecast:"—",previous:"—"},
  {time:"02:00",currency:"CNY",country:"CN",event:"Industrial Production y/y",impact:2,forecast:"5.8%",previous:"5.6%"},
  {time:"02:00",currency:"CNY",country:"CN",event:"Retail Sales y/y",impact:2,forecast:"4.2%",previous:"4.0%"},
  {time:"03:00",currency:"JPY",country:"JP",event:"BoJ Policy Rate",impact:3,forecast:"0.50%",previous:"0.50%"},
  {time:"05:00",currency:"JPY",country:"JP",event:"BoJ Press Conference",impact:3,forecast:"—",previous:"—"},
  {time:"07:00",currency:"EUR",country:"DE",event:"German CPI m/m",impact:3,forecast:"0.3%",previous:"0.2%"},
  {time:"07:45",currency:"EUR",country:"FR",event:"French Industrial Production",impact:1,forecast:"0.1%",previous:"-0.1%"},
  {time:"08:00",currency:"EUR",country:"IT",event:"Italian Trade Balance",impact:1,forecast:"€4.1B",previous:"€3.8B"},
  {time:"08:30",currency:"GBP",country:"GB",event:"UK CPI y/y",impact:3,forecast:"2.8%",previous:"2.6%"},
  {time:"08:30",currency:"GBP",country:"GB",event:"UK Core CPI y/y",impact:3,forecast:"3.4%",previous:"3.2%"},
  {time:"09:00",currency:"EUR",country:"EU",event:"Eurozone Trade Balance",impact:2,forecast:"€14.5B",previous:"€13.2B"},
  {time:"09:00",currency:"CHF",country:"CH",event:"SNB Policy Rate",impact:3,forecast:"0.25%",previous:"0.25%"},
  {time:"10:00",currency:"EUR",country:"EU",event:"Eurozone CPI y/y (Flash)",impact:3,forecast:"2.4%",previous:"2.3%"},
  {time:"10:00",currency:"EUR",country:"EU",event:"Eurozone Core CPI y/y",impact:3,forecast:"2.7%",previous:"2.6%"},
  {time:"10:00",currency:"EUR",country:"EU",event:"Eurozone GDP q/q",impact:3,forecast:"0.3%",previous:"0.2%"},
  {time:"11:00",currency:"GBP",country:"GB",event:"BoE Policy Rate",impact:3,forecast:"4.50%",previous:"4.75%"},
  {time:"11:30",currency:"GBP",country:"GB",event:"BoE MPC Vote",impact:2,forecast:"—",previous:"—"},
  {time:"12:00",currency:"USD",country:"US",event:"FOMC Member Speech",impact:2,forecast:"—",previous:"—"},
  {time:"12:30",currency:"USD",country:"US",event:"Core CPI m/m",impact:3,forecast:"0.3%",previous:"0.2%"},
  {time:"12:30",currency:"USD",country:"US",event:"CPI y/y",impact:3,forecast:"3.1%",previous:"3.0%"},
  {time:"12:30",currency:"USD",country:"US",event:"Initial Jobless Claims",impact:2,forecast:"215K",previous:"220K"},
  {time:"12:30",currency:"USD",country:"US",event:"Non-Farm Payrolls",impact:3,forecast:"185K",previous:"201K"},
  {time:"12:30",currency:"USD",country:"US",event:"Unemployment Rate",impact:3,forecast:"4.1%",previous:"4.1%"},
  {time:"12:30",currency:"CAD",country:"CA",event:"Canada Employment Change",impact:3,forecast:"22K",previous:"18K"},
  {time:"12:30",currency:"USD",country:"US",event:"Core PCE Price Index m/m",impact:3,forecast:"0.3%",previous:"0.3%"},
  {time:"12:30",currency:"USD",country:"US",event:"GDP q/q (Advance)",impact:3,forecast:"2.4%",previous:"2.8%"},
  {time:"13:45",currency:"USD",country:"US",event:"Fed Chair Powell Speech",impact:3,forecast:"—",previous:"—"},
  {time:"14:00",currency:"USD",country:"US",event:"Retail Sales m/m",impact:3,forecast:"0.2%",previous:"-0.1%"},
  {time:"14:00",currency:"USD",country:"US",event:"ISM Manufacturing PMI",impact:2,forecast:"48.5",previous:"47.8"},
  {time:"14:00",currency:"USD",country:"US",event:"ISM Services PMI",impact:2,forecast:"52.5",previous:"53.8"},
  {time:"14:30",currency:"USD",country:"US",event:"Crude Oil Inventories",impact:2,forecast:"-1.2M",previous:"+3.4M"},
  {time:"15:00",currency:"USD",country:"US",event:"JOLTS Job Openings",impact:2,forecast:"8.1M",previous:"7.9M"},
  {time:"15:30",currency:"USD",country:"US",event:"Fed Chair Powell Testimony",impact:3,forecast:"—",previous:"—"},
  {time:"18:00",currency:"USD",country:"US",event:"FOMC Statement",impact:3,forecast:"—",previous:"—"},
  {time:"18:30",currency:"USD",country:"US",event:"FOMC Press Conference",impact:3,forecast:"—",previous:"—"},
  {time:"19:00",currency:"USD",country:"US",event:"FOMC Meeting Minutes",impact:3,forecast:"—",previous:"—"},
  {time:"20:00",currency:"NZD",country:"NZ",event:"RBNZ Policy Rate",impact:3,forecast:"3.50%",previous:"3.75%"},
  {time:"23:50",currency:"JPY",country:"JP",event:"Japan Trade Balance",impact:2,forecast:"¥0.3T",previous:"¥0.1T"},
  {time:"23:50",currency:"JPY",country:"JP",event:"Japan GDP q/q",impact:3,forecast:"0.2%",previous:"-0.4%"},
];

// Country flag emoji map
const FLAG = {US:"🇺🇸",EU:"🇪🇺",GB:"🇬🇧",JP:"🇯🇵",DE:"🇩🇪",FR:"🇫🇷",IT:"🇮🇹",CA:"🇨🇦",AU:"🇦🇺",NZ:"🇳🇿",CH:"🇨🇭",CN:"🇨🇳",SE:"🇸🇪",NO:"🇳🇴"};
const ALL_COUNTRIES = ["US","EU","GB","JP","DE","FR","IT","CA","AU","NZ","CH","CN"];
const COUNTRY_LABEL = {US:"USD",EU:"EUR",GB:"GBP",JP:"JPY",DE:"EUR/DE",FR:"EUR/FR",IT:"EUR/IT",CA:"CAD",AU:"AUD",NZ:"NZD",CH:"CHF",CN:"CNY"};

// ═══════════════════════════════════════════
// AI PROMPTS
// ═══════════════════════════════════════════
const SYS_ANALYST = `You are head risk officer at a top prop trading firm. 20 years experience. Direct, terse, specific. The trader has 6 years experience, passed prop firm evaluation. No hand-holding. Reference exact numbers always.`;

const SYS_GENERAL = `You are a professional trading analyst. Be direct, specific, and actionable. No generic advice. Reference exact data provided.`;

function buildAnalyzePrompt(form, rr, events) {
  const ev = events.length ? `\nHigh-impact upcoming: ${events.map(e=>`${e.time} ${e.currency} ${e.event}`).join(" | ")}` : "";
  return `Analyze this trade. EXACT format — no preamble.

${form.pair} | ${form.tf} | ${form.dir} | Entry:${form.entry} SL:${form.sl} TP:${form.tp} | R/R:1:${rr?rr.toFixed(2):"N/A"}
Strategy: ${form.strat} | Session: ${form.session} | State: ${form.mood||"—"} | Context: ${form.context||"—"}${ev}

SCORE: [0-100]
VERDICT: [2 blunt sentences. Exact numbers.]
RISK/REWARD: [Quality for this strategy+TF. Minimum required. Spread on ${form.pair}.]
BIASES: [Named biases + one-line each. Or "No significant bias detected" + reason.]
ENTRY: [Optimal/early/late? Missing confirmation? Better entry?]
IMPROVEMENTS:
1. [Specific]
2. [Specific]
3. [Specific]
PSYCHOLOGY: [One sharp observation. Make it count.]`;
}

function buildBiasPrompt(tf_data, pair) {
  const filled = Object.values(tf_data).filter(v=>v.trim()).length;
  return `You are a senior prop trader doing multi-timeframe bias analysis for ${pair}.

Data provided:
${Object.entries(tf_data).map(([tf,v])=>`${tf}: ${v||"Not provided"}`).join("\n")}

Respond in EXACT format — no preamble:

OVERALL_BIAS: [LONG / SHORT / NEUTRAL]
CONFIDENCE: [0-100 integer only, no %]
HTF_TREND: [Bullish/Bearish/Neutral — W1/D1 explanation in one sentence]
INTERMEDIATE_TREND: [Bullish/Bearish/Neutral — H4 context in one sentence]
ENTRY_CONTEXT: [What the entry TF shows — pullback, breakout, consolidation, etc.]
OVERALL_VERDICT: [One sharp sentence summarizing the full picture]
CONFLUENCE_SCORE: [0-100 integer]
CONFLUENCE_FACTORS: [List each factor on its own line starting with + (bullish) or - (bearish) or ~ (neutral). E.g.:\n+ Weekly uptrend confirmed\n+ Price above 200 MA\n- Major resistance nearby\n~ Consolidating on H1]
INVALIDATION: [Exact level or condition that voids this bias]
TRADE_IDEA: [Specific trade if setup exists: direction, entry zone, SL, TP. Or "No clear setup yet."]`;
}

function buildDailyBiasPrompt(pairs) {
  return `You are a senior market analyst. Generate a pre-session market bias for today.

Assets requested: ${pairs.join(", ")}

For each asset respond in this EXACT format (repeat block for each):

PAIR: [pair name]
BIAS: [BULLISH / BEARISH / NEUTRAL]
CONFIDENCE: [0-100]
REASON: [One sentence — key technical or fundamental driver]
KEY_LEVEL: [Most important level to watch today]
---

Be direct. Reference real market structure logic. No fluff.`;
}

function buildSentimentPrompt(text, pair) {
  return `Analyze this news/headline for trading impact on ${pair||"forex markets"}.

NEWS: "${text}"

DIRECTION: [BULLISH / BEARISH / NEUTRAL for ${pair||"the mentioned currency"}]
MAGNITUDE: [HIGH / MEDIUM / LOW — how much price movement expected]
PAIRS_AFFECTED: [List affected pairs ranked by impact]
TIMING: [Immediate / 1-4h / End of day / Multi-day]
RATIONALE: [2 sentences explaining the market mechanism]
TRADE_ANGLE: [Specific actionable trade idea or "No clear setup"]`;
}

function buildWeeklyPrompt(trades, analyses) {
  const closed = trades.filter(t=>t.outcome!=="pending");
  const wins = closed.filter(t=>t.outcome==="win").length;
  const wr = closed.length ? Math.round(wins/closed.length*100) : 0;
  const pnl = trades.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0);
  const biases = analyses.flatMap(a=>a.sections?.biases?[a.sections.biases]:[]).join(" | ");
  return `Review this trader's week. Direct and specific.

Trades: ${trades.length} | Closed: ${closed.length} | WR: ${wr}% | Net: ${pnl.toFixed(1)}R
Analyses run: ${analyses.length}
Bias patterns: ${biases||"None"}
Recent: ${trades.slice(0,5).map(t=>`${t.pair} ${t.dir} ${t.outcome} ${t.pnl||""}R`).join(" | ")||"None"}

PERFORMANCE: [3-4 sentences. Exact numbers.]
PATTERNS: [What's working, what isn't. Specific.]
PSYCHOLOGICAL_PROFILE: [Main psychological weakness this week.]
NEXT_WEEK: [3 numbered specific actions.]
WARNING: [One critical risk to manage.]`;
}

// ═══════════════════════════════════════════
// TRADER DNA PROMPT
// ═══════════════════════════════════════════
function buildDNAPrompt(trades, analyses) {
  const closed = trades.filter(t=>t.outcome!=="pending");
  const wins = closed.filter(t=>t.outcome==="win");
  const losses = closed.filter(t=>t.outcome==="loss");
  const wr = closed.length ? Math.round(wins.length/closed.length*100) : 0;
  const pnl = trades.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0);
  const avgWin = wins.length ? wins.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0)/wins.length : 0;
  const avgLoss = losses.length ? Math.abs(losses.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0)/losses.length) : 0;

  // Pair frequency
  const pairCount = {};
  trades.forEach(t=>{pairCount[t.pair]=(pairCount[t.pair]||0)+1;});
  const topPairs = Object.entries(pairCount).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([p,n])=>`${p}(${n})`).join(", ");

  // Outcome by pair
  const pairWR = {};
  trades.forEach(t=>{
    if(!pairWR[t.pair])pairWR[t.pair]={w:0,l:0};
    if(t.outcome==="win")pairWR[t.pair].w++;
    if(t.outcome==="loss")pairWR[t.pair].l++;
  });
  const pairStats = Object.entries(pairWR).map(([p,d])=>{
    const tot=d.w+d.l; return tot>0?`${p}: ${Math.round(d.w/tot*100)}% WR (${tot} trades)`:null;
  }).filter(Boolean).join(" | ");

  // Streak analysis
  let maxLossStreak=0, cur=0;
  trades.forEach(t=>{if(t.outcome==="loss"){cur++;maxLossStreak=Math.max(maxLossStreak,cur);}else cur=0;});

  // Score distribution from analyses
  const scores = analyses.map(a=>a.score);
  const avgScore = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
  const lowScoreTrades = analyses.filter(a=>a.score<50).length;
  const highScoreTrades = analyses.filter(a=>a.score>=70).length;

  // All detected biases
  const allBiasText = analyses.flatMap(a=>a.sections?.biases?[a.sections.biases]:[]).join(" ");
  const biasNames = ["FOMO","REVENGE","CONFIRMATION","RECENCY","ANCHORING","OVERCONFIDENCE","OVERTRADING"];
  const biasFreq = biasNames.map(b=>({b,n:(allBiasText.toUpperCase().match(new RegExp(b,"g"))||[]).length})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n);

  // Emotional state patterns
  const moodLog = trades.map(t=>t.mood||"").filter(Boolean);
  const negMoods = moodLog.filter(m=>/fomo|revenge|anxious|fear|stress|frustrated/i.test(m));

  // R/R patterns
  const rrList = trades.filter(t=>t.rr).map(t=>t.rr);
  const avgRR = rrList.length ? rrList.reduce((a,b)=>a+b,0)/rrList.length : 0;

  // Verdict correlation: did low AI scores lead to losses?
  const lowScoreLosses = analyses.filter(a=>a.score<50).filter(a=>{
    const match = trades.find(t=>t.pair===a.form?.pair&&t.dir===a.form?.dir);
    return match?.outcome==="loss";
  }).length;

  return `You are a trading psychologist and performance coach analyzing a trader's complete history. This is not a weekly review. This is a DEEP PROFILE — what this trader truly is, their patterns, their demons, their potential.

Be brutally honest. Reference specific numbers. This should feel uncomfortably accurate.

═══ RAW DATA ═══
Total trades: ${trades.length} | Win rate: ${wr}% | Net P&L: ${pnl>=0?"+":""}${pnl.toFixed(1)}R
Avg Win: +${avgWin.toFixed(1)}R | Avg Loss: -${avgLoss.toFixed(1)}R | Profit Factor: ${avgLoss>0?(avgWin*wins.length/(avgLoss*losses.length)).toFixed(2):"N/A"}
Avg RR taken: 1:${avgRR.toFixed(2)} | Max loss streak: ${maxLossStreak}
Most traded: ${topPairs||"Not enough data"}
By pair: ${pairStats||"Not enough data"}
AI avg score: ${avgScore}/100 | Low-score analyses: ${lowScoreTrades} | High-score: ${highScoreTrades}
Low-score analyses that became losses: ${lowScoreLosses}
Top recurring biases: ${biasFreq.map(x=>`${x.b}(${x.n}x)`).join(", ")||"None detected"}
Negative emotional states logged: ${negMoods.length}/${moodLog.length}

═══ REQUIRED FORMAT ═══

ARCHETYPE: [Give this trader a one-line archetype label. Examples: "The Impulsive Scalper", "The Disciplined Technician", "The Emotional Revenge Trader", "The Inconsistent Talent". Make it accurate, not flattering.]

VERDICT: [3-4 sentences. What kind of trader is this REALLY, based on the data? Be direct. Reference specific numbers. This should sting a little if warranted.]

RECURRING_ERRORS:
[List 3-5 specific recurring errors you can PROVE from the data. Format: ERROR NAME: explanation with exact numbers. E.g. "IGNORING AI SCORES: Took ${lowScoreTrades} setups below 50/100, ${lowScoreLosses} became losses. The system warned you."]

PSYCHOLOGICAL_PROFILE: [2-3 sentences. What is this trader's core psychological pattern? What fear or emotion is driving their decisions? Be specific.]

STRENGTHS: [2-3 genuine strengths visible in the data. Don't invent them if they're not there.]

WHAT_NEEDS_TO_CHANGE: [The single most important behavioral change. One paragraph. Be specific and ruthless.]

PROGNOSIS: [If this trader changes nothing, what happens? If they fix one thing, what happens? Two sentences, contrasting outcomes.]

SCORE_CARD:
Discipline: [X/10]
Risk Management: [X/10]
Consistency: [X/10]
Psychological Control: [X/10]
Edge Quality: [X/10]`;
}

// ═══════════════════════════════════════════
// TRADER DNA COMPONENT
// ═══════════════════════════════════════════
function TraderDNA({trades, analyses}) {
  const[profile,setProfile] = useState(null);
  const[loading,setLoad]    = useState(false);
  const[err,setErr]         = useState(null);

  const closed = trades.filter(t=>t.outcome!=="pending");
  const totalData = trades.length + analyses.length;
  const MIN_TRADES = 5; // lowered for testing, ideally 20
  const ready = closed.length >= MIN_TRADES;

  const secs = {
    archetype:"ARCHETYPE",verdict:"VERDICT",errors:"RECURRING_ERRORS",
    psych:"PSYCHOLOGICAL_PROFILE",strengths:"STRENGTHS",
    change:"WHAT_NEEDS_TO_CHANGE",prognosis:"PROGNOSIS",scorecard:"SCORE_CARD"
  };

  const generate = () => {
    setErr(null);
    callAI(
      buildDNAPrompt(trades,analyses),
      t=>setProfile({text:t,sections:parseSecs(t,secs),ts:new Date(),tradeCount:trades.length}),
      setErr, setLoad, SYS_ANALYST, 1800
    );
  };

  // Parse scorecard
  function parseScorecard(text) {
    if(!text) return [];
    const lines = text.split(/\n/);
    return lines.map(l=>{
      const m = l.match(/(.+?):\s*(\d+)\/10/);
      return m ? {label:m[1].trim(), val:parseInt(m[2])} : null;
    }).filter(Boolean);
  }

  return (
    <div className="ap">
      <PageHeader
        tag="Trader DNA"
        title="Your Trading Profile"
        sub="After enough trades, EdgeIQ tells you what you really are as a trader — patterns, recurring errors, psychological profile. Uncomfortable. Accurate."
      />

      {/* Progress to unlock */}
      {!ready && (
        <div style={{marginBottom:28}}>
          <div className="card" style={{borderColor:"rgba(184,151,74,.2)"}}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:14}}>
              Unlocks After {MIN_TRADES} Closed Trades
            </div>
            <div style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)"}}>
                  {closed.length} / {MIN_TRADES} closed trades
                </span>
                <span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--gold)"}}>
                  {Math.round(closed.length/MIN_TRADES*100)}%
                </span>
              </div>
              <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
                <div className="bar-w" style={{height:"100%",width:`${Math.min(closed.length/MIN_TRADES*100,100)}%`,background:"var(--gold)",borderRadius:1}}/>
              </div>
            </div>
            <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",lineHeight:1.8}}>
              Log your trades after each analysis. The more data, the more accurate the profile — EdgeIQ will detect patterns invisible to you.
            </p>
          </div>
        </div>
      )}

      {/* Teaser of what's coming */}
      {!ready && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:28}}>
          {[
            ["Archetype","Your trader type — The Revenge Trader, The Disciplined Technician...","var(--gold)"],
            ["Recurring Errors","The exact mistakes you repeat, proven by your own data","var(--red)"],
            ["Psychological Profile","What fear or emotion is actually driving your decisions","var(--purple)"],
            ["Scorecard","Discipline, Risk Management, Consistency, Edge Quality — rated /10","var(--green)"],
          ].map(([title,desc,c])=>(
            <div key={title} className="card" style={{opacity:.5,filter:"blur(0.3px)"}}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:c,letterSpacing:".14em",textTransform:"uppercase",marginBottom:6}}>{title}</div>
              <div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)",lineHeight:1.7}}>{desc}</div>
            </div>
          ))}
        </div>
      )}

      {ready && (
        <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:32}}>
          <button className="btn" disabled={loading} onClick={generate}>
            {loading?<><Spinner/>Analyzing your trading DNA...</>:"Generate My Profile →"}
          </button>
          <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".1em"}}>
            Opus 4 · {closed.length} trades · {analyses.length} analyses
          </span>
          {profile&&<span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",letterSpacing:".08em"}}>
            Last: {profile.ts.toLocaleDateString()}
          </span>}
        </div>
      )}

      {err&&<div className="err">{err}</div>}

      {profile&&(
        <div className="ap">

          {/* Archetype banner */}
          {profile.sections.archetype&&(
            <div style={{padding:"20px 24px",background:"var(--goldx)",border:"1px solid rgba(184,151,74,.25)",marginBottom:28}}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".2em",textTransform:"uppercase",marginBottom:8}}>Your Archetype</div>
              <div style={{fontFamily:"var(--serif)",fontSize:32,fontWeight:300,color:"var(--white)",letterSpacing:"-.01em",fontStyle:"italic"}}>
                {profile.sections.archetype}
              </div>
            </div>
          )}

          {/* Scorecard */}
          {profile.sections.scorecard&&(()=>{
            const scores = parseScorecard(profile.sections.scorecard);
            if(!scores.length) return null;
            return(
              <div style={{marginBottom:28}}>
                <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:14}}>Scorecard</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
                  {scores.map(s=>{
                    const c = s.val>=7?"var(--green)":s.val>=5?"var(--amber)":"var(--red)";
                    return(
                      <div key={s.label} className="card" style={{textAlign:"center",borderColor:s.val<=4?"rgba(191,85,71,.3)":undefined}}>
                        <div style={{fontFamily:"var(--serif)",fontSize:30,fontWeight:300,color:c,marginBottom:2}}>{s.val}</div>
                        <div style={{fontFamily:"var(--mono)",fontSize:7,color:c,letterSpacing:".08em"}}>/10</div>
                        <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".07em",marginTop:5,textTransform:"uppercase"}}>{s.label}</div>
                        <div style={{height:2,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginTop:7}}>
                          <div style={{height:"100%",width:`${s.val*10}%`,background:c,borderRadius:1,transition:"width 1.2s cubic-bezier(.22,1,.36,1)"}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          <div className="dv"/>

          {/* Main sections */}
          {[
            ["verdict","01 — Verdict",false,"var(--line2)"],
            ["errors","02 — Recurring Errors",false,"var(--red)"],
            ["psych","03 — Psychological Profile",true,"var(--gold)"],
            ["strengths","04 — Genuine Strengths",false,"var(--green)"],
            ["change","05 — What Needs To Change",false,"var(--red)"],
            ["prognosis","06 — Prognosis",true,"var(--gold)"],
          ].map(([k,title,isQuote,borderC])=>profile.sections[k]&&(
            <div key={k} className="rb" style={{borderLeftColor:borderC,marginBottom:28}}>
              <div className="rl" style={{color:borderC==="var(--line2)"?"var(--ash2)":borderC}}>{title}</div>
              {isQuote
                ?<div style={{fontFamily:"var(--serif)",fontSize:18,fontWeight:300,fontStyle:"italic",color:"var(--white2)",lineHeight:1.85}}>
                  "{profile.sections[k]}"
                </div>
                :<div className="rp" dangerouslySetInnerHTML={{__html:rich(profile.sections[k])}}/>
              }
              <div style={{height:1,background:"var(--line)",marginTop:20}}/>
            </div>
          ))}

          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",letterSpacing:".1em",marginTop:16}}>
            Profile generated from {profile.tradeCount} trades · {profile.ts.toLocaleDateString()} {profile.ts.toLocaleTimeString()}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
function callAI(prompt, onDone, onErr, setLoad, sys=SYS_ANALYST, maxTok=1400) {
  setLoad(true);
  fetch("https://api.anthropic.com/v1/messages",{
    method:"POST",
    headers:{"Content-Type":"application/json","anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
    body:JSON.stringify({model:"claude-opus-4-5",max_tokens:maxTok,system:sys,messages:[{role:"user",content:prompt}]}),
  })
  .then(r=>r.json())
  .then(d=>{
    if(d.error) throw new Error(d.error.message);
    const t=(Array.isArray(d.content)?d.content.filter(b=>b.type==="text").map(b=>b.text).join("\n"):"").trim();
    if(!t) throw new Error("Empty response.");
    onDone(t);
  })
  .catch(e=>onErr(e.message))
  .finally(()=>setLoad(false));
}

function parseScore(t){const m=t.match(/SCORE[:\s]+(\d{1,3})/i);return m?Math.min(100,Math.max(0,parseInt(m[1]))):55;}
function parseSecs(text, keys){
  const out={};
  for(const[k,pat] of Object.entries(keys)){
    const m=text.match(new RegExp(`${pat}[:\\s]+([\\s\\S]*?)(?=\\n[A-Z_]{3,}[:\\s]|$)`,"i"));
    if(m) out[k]=m[1].trim();
  }
  return out;
}
function rich(t){
  return(t||"")
    .replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")
    .replace(/\b(\d+\.?\d*R|\d+\.?\d*%|\$[\d,]+|1:\d+\.?\d*)\b/g,'<span class="hi">$1</span>')
    .replace(/\b(FOMO|REVENGE|OVERTRADING|WEAK|INVALID)\b/gi,'<span class="bad">$1</span>')
    .replace(/\b(STRONG|VALID|CONFIRMED|CLEAN|OPTIMAL)\b/g,'<span class="good">$1</span>')
    .replace(/\n/g,"<br/>");
}

// ═══════════════════════════════════════════
// UI MICRO-COMPONENTS
// ═══════════════════════════════════════════
function Arc({score}){
  const r=48,cx=68,cy=68,len=Math.PI*r,off=len-(score/100)*len;
  const c=score>=65?"#4a8c6a":score>=45?"#b8974a":"#bf5547";
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7}}>
      <svg width={136} height={80} viewBox="0 0 136 80">
        <path d={`M ${cx-r},${cy} A ${r},${r} 0 0,1 ${cx+r},${cy}`} fill="none" stroke="#181818" strokeWidth="4.5" strokeLinecap="round"/>
        <path d={`M ${cx-r},${cy} A ${r},${r} 0 0,1 ${cx+r},${cy}`} fill="none" stroke={c} strokeWidth="4.5" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={off} className="arc-ln" style={{filter:`drop-shadow(0 0 5px ${c}77)`}}/>
        <text x={cx} y={cy-7} textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="33" fontWeight="300" fill={c}>{score}</text>
        <text x={cx} y={cy+7} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="#2e2e2e" letterSpacing="2">/100</text>
      </svg>
      <span style={{fontFamily:"var(--mono)",fontSize:7.5,letterSpacing:".2em",color:c,textTransform:"uppercase"}}>{score>=65?"Strong":score>=45?"Moderate":"Weak"}</span>
    </div>
  );
}
function RRBar({rr}){
  if(!rr) return null;
  const c=rr>=2?"var(--green)":rr>=1.5?"var(--amber)":"var(--red)";
  return(
    <div style={{marginTop:11}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em"}}>R/R</span>
        <span style={{fontFamily:"var(--mono)",fontSize:12,color:c,fontWeight:300}}>1:{rr.toFixed(2)}</span>
      </div>
      <div style={{height:1,background:"var(--line2)",position:"relative"}}>
        <div style={{position:"absolute",left:0,top:-1,height:3,width:`${Math.min(rr/4*100,100)}%`,background:c,borderRadius:1,transition:"width 1.3s cubic-bezier(.22,1,.36,1)",boxShadow:`0 0 7px ${c}33`}}/>
      </div>
    </div>
  );
}
function PageHeader({tag, title, sub}){
  return(
    <div style={{marginBottom:36}}>
      {tag&&<div className="section-title">{tag}</div>}
      <h2 className="page-title">{title}</h2>
      {sub&&<p className="page-sub">{sub}</p>}
    </div>
  );
}
function Spinner(){return(<svg width="12" height="12" viewBox="0 0 24 24" className="spin" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2a10 10 0 1 0 10 10" strokeLinecap="round"/></svg>);}

// ═══════════════════════════════════════════
// CURRENCY STRENGTH METER
// ═══════════════════════════════════════════
function CurrencyStrength(){
  const base = {USD:62,EUR:54,GBP:58,JPY:41,AUD:47,CAD:53,CHF:66,NZD:44};
  const [vals,setVals] = useState(base);
  const [lastUp,setLastUp] = useState(new Date());

  useEffect(()=>{
    const iv = setInterval(()=>{
      setVals(v=>{
        const n={...v};
        CURRENCIES.forEach(c=>{n[c]=Math.max(5,Math.min(95,n[c]+(Math.random()-.48)*2.2));});
        return n;
      });
      setLastUp(new Date());
    },3000);
    return()=>clearInterval(iv);
  },[]);

  const sorted = Object.entries(vals).sort((a,b)=>b[1]-a[1]);
  const max = Math.max(...Object.values(vals));
  const min = Math.min(...Object.values(vals));

  function getColor(v){
    if(v>=70) return "var(--green)";
    if(v>=55) return "var(--amber)";
    if(v>=40) return "var(--ash)";
    return "var(--red)";
  }

  return(
    <div className="ap">
      <PageHeader tag="Currency Strength" title="Real-Time Strength" sub="Relative strength of each major currency. Updates every 3 seconds. Go long strong, short weak."/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:28}}>
        {sorted.map(([cur,val])=>{
          const c=getColor(val);
          const pct=(val-min)/(max-min)*100;
          return(
            <div key={cur} className="str-row">
              <span style={{fontFamily:"var(--mono)",fontSize:13,fontWeight:500,color:c,minWidth:36}}>{cur}</span>
              <div style={{flex:1,height:5,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
                <div className="curr-bar bar-w" style={{width:`${pct}%`,background:c,height:"100%"}}/>
              </div>
              <span style={{fontFamily:"var(--mono)",fontSize:11,color:c,minWidth:32,textAlign:"right"}}>{val.toFixed(1)}</span>
              <span className={`pill ${val>=60?"g":val>=45?"a":"r"}`}>{val>=70?"STRONG":val>=55?"BULLISH":val>=40?"NEUTRAL":"WEAK"}</span>
            </div>
          );
        })}
      </div>

      <div className="card" style={{marginBottom:16}}>
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>Best Current Setups Based On Strength</div>
        {(()=>{
          const ideas=[];
          const strong = sorted.filter(([,v])=>v>=58).map(([c])=>c);
          const weak   = sorted.filter(([,v])=>v<=45).map(([c])=>c);
          MAJOR_PAIRS.forEach(p=>{
            const [b,q]=p.replace("/"," ").split(" ");
            if(strong.includes(b)&&weak.includes(q)) ideas.push({pair:p,dir:"LONG",reason:`${b} strong (${vals[b]?.toFixed(0)}) vs ${q} weak (${vals[q]?.toFixed(0)})`});
            else if(weak.includes(b)&&strong.includes(q)) ideas.push({pair:p,dir:"SHORT",reason:`${b} weak (${vals[b]?.toFixed(0)}) vs ${q} strong (${vals[q]?.toFixed(0)})`});
          });
          if(ideas.length===0) return <div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)"}}>No strong divergences at the moment. Wait for clearer signals.</div>;
          return ideas.slice(0,4).map((idea,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",borderBottom:"1px solid var(--line)"}}>
              <span style={{fontFamily:"var(--mono)",fontSize:12,fontWeight:500,color:"var(--white2)",minWidth:72}}>{idea.pair}</span>
              <span className={`pill ${idea.dir==="LONG"?"g":"r"}`}>{idea.dir}</span>
              <span style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)"}}>{idea.reason}</span>
            </div>
          ));
        })()}
      </div>
      <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".1em"}}>Last update: {lastUp.toLocaleTimeString()} · Simulated real-time data</div>
    </div>
  );
}

// ═══════════════════════════════════════════
// CORRELATION MATRIX
// ═══════════════════════════════════════════
function CorrelationMatrix(){
  const pairs5 = ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","USD/CAD"];

  function corrColor(v){
    if(v===1) return "#1a1a1a";
    if(v>=.7)  return "rgba(191,85,71,0.55)";
    if(v>=.4)  return "rgba(191,85,71,0.28)";
    if(v>0)    return "rgba(191,85,71,0.12)";
    if(v===0)  return "transparent";
    if(v>=-.4) return "rgba(74,140,106,0.12)";
    if(v>=-.7) return "rgba(74,140,106,0.28)";
    return "rgba(74,140,106,0.55)";
  }
  function corrText(v){
    if(v===1) return "—";
    return v.toFixed(2);
  }
  function corrTxtColor(v){
    if(v>=.7||v<-.7) return "var(--white)";
    if(Math.abs(v)>=.4) return "var(--white2)";
    return "var(--ash)";
  }

  return(
    <div className="ap">
      <PageHeader tag="Correlation Matrix" title="Pair Correlations" sub="Positive = move together. Negative = move opposite. Avoid trading highly correlated pairs simultaneously — you're doubling your risk."/>

      <div style={{overflowX:"auto",marginBottom:28}}>
        <table style={{borderCollapse:"collapse",fontFamily:"var(--mono)"}}>
          <thead>
            <tr>
              <td style={{width:80,padding:"0 8px 10px 0"}}/>
              {pairs5.map(p=>(
                <td key={p} style={{padding:"0 2px 10px",textAlign:"center"}}>
                  <span style={{fontSize:8,color:"var(--ash2)",letterSpacing:".06em",display:"block",whiteSpace:"nowrap"}}>{p.replace("/","·")}</span>
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {pairs5.map(row=>(
              <tr key={row}>
                <td style={{padding:"2px 12px 2px 0",fontFamily:"var(--mono)",fontSize:10,color:"var(--white2)",whiteSpace:"nowrap"}}>{row}</td>
                {pairs5.map(col=>{
                  const v=CORR_DATA[row]?.[col]??0;
                  return(
                    <td key={col} style={{padding:2}}>
                      <div className="corr-cell" style={{background:corrColor(v),color:corrTxtColor(v)}}>
                        {corrText(v)}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
        <div className="card">
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--red)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:10}}>High Positive (Avoid stacking)</div>
          {[["EUR/USD + GBP/USD",".87"],["AUD/USD + NZD/USD",".88"],["USD/CHF + USD/CAD",".74"]].map(([p,v])=>(
            <div key={p} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--line)",fontFamily:"var(--mono)",fontSize:10}}>
              <span style={{color:"var(--ash)"}}>{p}</span>
              <span style={{color:"var(--red)"}}>{v}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--green)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:10}}>High Negative (Hedging pairs)</div>
          {[["EUR/USD + USD/CHF","−.89"],["GBP/USD + USD/CHF","−.81"],["EUR/USD + USD/CAD","−.78"]].map(([p,v])=>(
            <div key={p} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--line)",fontFamily:"var(--mono)",fontSize:10}}>
              <span style={{color:"var(--ash)"}}>{p}</span>
              <span style={{color:"var(--green)"}}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:10}}>Risk Rules Based on Correlation</div>
        {["If you're long EUR/USD AND long GBP/USD, your real exposure is ~1.87× your intended risk.",
          "Trading negatively correlated pairs (EUR/USD + USD/CHF) simultaneously is NOT hedging — it's paying spread twice.",
          "Only take correlated setups if one is clearly higher-quality than the other."].map((r,i)=>(
          <div key={i} style={{fontFamily:"var(--sans)",fontSize:12.5,color:"var(--ash)",padding:"7px 0",borderBottom:"1px solid var(--line)",lineHeight:1.7}}>{r}</div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// SESSION CLOCK
// ═══════════════════════════════════════════
function SessionClock(){
  const [now,setNow]=useState(new Date());
  useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t);},[]);
  const utcH=now.getUTCHours()+now.getUTCMinutes()/60;
  const utcStr=`${String(now.getUTCHours()).padStart(2,"0")}:${String(now.getUTCMinutes()).padStart(2,"0")}:${String(now.getUTCSeconds()).padStart(2,"0")}`;

  const sessions=[
    {name:"Asian",    color:"#5b8fc9",start:0, end:9},
    {name:"London",   color:"#b8974a",start:7, end:16},
    {name:"New York", color:"#4a8c6a",start:12,end:21},
    {name:"Overlap",  color:"#bf5547",start:12,end:16,note:"Peak Liquidity"},
  ];

  function countdown(target){
    let diff=target-utcH;
    if(diff<0)diff+=24;
    const h=Math.floor(diff),m=Math.floor((diff-h)*60),s=Math.floor(((diff-h)*60-m)*60);
    return`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  }

  // ATR data (mock, realistic)
  const atr=[
    {pair:"EUR/USD",h1:"8.2",h4:"22.4",d1:"68"},
    {pair:"GBP/USD",h1:"11.4",h4:"32.1",d1:"98"},
    {pair:"USD/JPY",h1:"9.1",h4:"24.8",d1:"74"},
    {pair:"Gold",h1:"8.4",h4:"22.1",d1:"18.6"},
    {pair:"BTC/USD",h1:"$420",h4:"$1240",d1:"$3800"},
  ];

  return(
    <div className="ap">
      <PageHeader tag="Sessions + Volatility" title="Market Sessions" sub={`UTC ${utcStr}`}/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:28}}>
        {sessions.map(s=>{
          const active=utcH>=s.start&&utcH<s.end;
          const pct=active?((utcH-s.start)/(s.end-s.start))*100:0;
          return(
            <div key={s.name} className="card" style={{borderColor:active?"rgba(184,151,74,.22)":undefined}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontFamily:"var(--sans)",fontSize:13,fontWeight:500,color:active?"var(--white)":"var(--ash)"}}>{s.name}</span>
                    {s.note&&<span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--red)",letterSpacing:".08em"}}>{s.note}</span>}
                  </div>
                  <div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)"}}>{String(s.start).padStart(2,"0")}:00 – {String(s.end).padStart(2,"0")}:00 UTC</div>
                </div>
                {active&&<div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:6,height:6,borderRadius:"50%",background:s.color,boxShadow:`0 0 5px ${s.color}`}} className="blink"/><span style={{fontFamily:"var(--mono)",fontSize:8,color:s.color,letterSpacing:".1em"}}>LIVE</span></div>}
              </div>
              {active?(
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>Progress</span>
                    <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>Closes {countdown(s.end)}</span>
                  </div>
                  <div style={{height:5,background:"var(--line2)",borderRadius:1,overflow:"hidden",position:"relative"}}>
                    <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${pct}%`,background:s.color,opacity:.65,borderRadius:1}}/>
                    <div style={{position:"absolute",top:-3,width:2,height:11,background:"var(--white)",left:`${pct}%`}}/>
                  </div>
                </div>
              ):(
                <div style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--ash2)",fontWeight:300}}>
                  {utcH>=s.end?`Opens in ${countdown(s.start+24)}`:`Opens in ${countdown(s.start)}`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 24h bar */}
      <div className="card" style={{marginBottom:24}}>
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>24h Session Map</div>
        <div style={{position:"relative",height:24,background:"var(--line)",borderRadius:2,overflow:"hidden"}}>
          {sessions.map(s=>(
            <div key={s.name} style={{position:"absolute",top:0,height:"100%",left:`${s.start/24*100}%`,width:`${(s.end-s.start)/24*100}%`,background:s.color,opacity:s.name==="Overlap"?.85:.4,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{fontFamily:"var(--mono)",fontSize:7,color:"#000",fontWeight:600}}>{s.name!=="Overlap"?s.name.slice(0,3):""}</span>
            </div>
          ))}
          <div style={{position:"absolute",top:0,width:2,height:"100%",background:"var(--white)",left:`${utcH/24*100}%`,boxShadow:"0 0 5px #fff"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
          {[0,4,8,12,16,20,24].map(h=><span key={h} style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)"}}>{String(h).padStart(2,"0")}:00</span>)}
        </div>
      </div>

      {/* ATR table */}
      <div>
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:12}}>ATR Volatility (pips)</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",padding:"0 0 9px",borderBottom:"1px solid var(--line2)"}}>
          {["Pair","H1","H4","D1"].map(h=><span key={h} style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase"}}>{h}</span>)}
        </div>
        {atr.map(r=>(
          <div key={r.pair} style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",padding:"9px 0",borderBottom:"1px solid var(--line)"}}>
            <span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--white2)"}}>{r.pair}</span>
            {[r.h1,r.h4,r.d1].map((v,i)=><span key={i} style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--gold)"}}>{v}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// RISK CALCULATOR
// ═══════════════════════════════════════════
function RiskCalc(){
  const[acc,setAcc]=useState("10000");
  const[rp,setRp]=useState("1");
  const[pair,setPair]=useState("EUR/USD");
  const[entry,setEntry]=useState("");
  const[sl,setSl]=useState("");
  const[lev,setLev]=useState("30");
  const[swap,setSwap]=useState({buy:"−2.4",sell:"+0.8"});

  const accN=parseFloat(acc)||0,rpN=parseFloat(rp)||1,entN=parseFloat(entry)||0,slN=parseFloat(sl)||0,levN=parseFloat(lev)||30;
  const dolRisk=accN*(rpN/100);
  const pipSz=PIP_SIZE[pair]||.0001;
  const pips=entN&&slN?Math.abs(entN-slN)/pipSz:0;
  const pipVal=pipSz*(pair.includes("JPY")?1000:100000);
  const lots=pips>0&&pipVal>0?dolRisk/(pips*pipVal):0;
  const margin=lots*100000*entN/levN;

  const SWAPS={"EUR/USD":{buy:"−2.4",sell:"+0.8"},"GBP/USD":{buy:"−4.1",sell:"+1.2"},"USD/JPY":{buy:"+1.8",sell:"−3.6"},"AUD/USD":{buy:"−3.2",sell:"+0.5"},"Gold":{buy:"−5.8",sell:"+0.2"}};
  useEffect(()=>{setSwap(SWAPS[pair]||{buy:"—",sell:"—"});},[pair]);

  return(
    <div className="ap">
      <PageHeader tag="Risk Calculator" title="Position Sizing" sub="Calculate exact lot size before every trade. Never guess your risk."/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:"28px 22px",marginBottom:22}}>
        {[["Account ($)","acc",acc,setAcc,"10000"],["Risk (%)","rp",rp,setRp,"1"],["Leverage","lev",lev,setLev,"30"]].map(([l,k,v,set,ph])=>(
          <div key={k}>
            <span className="fl">{l}</span>
            <input type="number" className="fi" placeholder={ph} value={v} onChange={e=>set(e.target.value)} style={{fontFamily:"var(--mono)",fontSize:14}}/>
          </div>
        ))}
        <div>
          <span className="fl">Pair</span>
          <select className="fs" value={pair} onChange={e=>setPair(e.target.value)}>
            {Object.keys(PIP_SIZE).map(p=><option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 22px",marginBottom:24}}>
        {[["Entry Price","entry",entry,setEntry,"1.08420"],["Stop Loss","sl",sl,setSl,"1.08100"]].map(([l,k,v,set,ph])=>(
          <div key={k}>
            <span className="fl">{l}</span>
            <input type="number" step="any" className="fi" placeholder={ph} value={v} onChange={e=>set(e.target.value)} style={{fontFamily:"var(--mono)",fontSize:14}}/>
          </div>
        ))}
      </div>

      <div className="dv" style={{margin:"0 0 22px"}}/>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",marginBottom:24}}>
        {[
          ["Dollar Risk",`$${dolRisk.toFixed(2)}`,dolRisk>0?"var(--red)":"var(--white)"],
          ["SL Pips",pips>0?pips.toFixed(1)+"p":"—","var(--white)"],
          ["Lot Size",lots>0?lots.toFixed(3)+" lots":"—","var(--gold)"],
          ["Margin",margin>0?`$${margin.toFixed(0)}`:"—","var(--white)"],
        ].map(([l,v,c])=>(
          <div key={l} className="kpi" style={{paddingRight:12}}>
            <div className="kv" style={{color:c,fontSize:24}}>{v}</div>
            <div className="kl">{l}</div>
          </div>
        ))}
      </div>

      {/* Swap costs */}
      <div className="card">
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:12}}>Swap Cost (overnight) — {pair}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {[["Buy / Long",swap.buy,swap.buy.startsWith("+")?"var(--green)":"var(--red)"],["Sell / Short",swap.sell,swap.sell.startsWith("+")?"var(--green)":"var(--red)"]].map(([l,v,c])=>(
            <div key={l}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".12em",marginBottom:6}}>{l}</div>
              <div style={{fontFamily:"var(--mono)",fontSize:18,color:c,fontWeight:300}}>{v} pts/lot/night</div>
            </div>
          ))}
        </div>
      </div>

      {lots>0&&(
        <div className="card" style={{marginTop:12,borderColor:"rgba(184,151,74,.18)"}}>
          <div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",lineHeight:1.9}}>
            Risk <strong style={{color:"var(--white2)"}}>${dolRisk.toFixed(2)}</strong> ({rp}% of account) with <strong style={{color:"var(--white2)"}}>{lots.toFixed(3)} lots</strong> on {pair}.
            SL = <strong style={{color:"var(--white2)"}}>{pips.toFixed(1)} pips</strong>. Margin needed: <strong style={{color:"var(--white2)"}}>${margin.toFixed(0)}</strong>.
            {dolRisk>accN*.02&&<span style={{color:"var(--red)"}}> ⚠ Exceeds 2% risk — consider reducing.</span>}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// PROP FIRM TRACKER
// ═══════════════════════════════════════════
function PropFirmTracker({trades}){
  const[firm,setFirm]=useState({name:"FTMO",balance:"100000",drawdownLimit:"10",dailyLimit:"5",profitTarget:"10",currentPnl:"",dailyPnl:""});
  const[checklist,setChecklist]=useState([
    {id:1,text:"Checked economic calendar for today",done:false},
    {id:2,text:"Reviewed HTF bias and direction",done:false},
    {id:3,text:"Set daily loss limit alert on broker",done:false},
    {id:4,text:"Emotional state assessed — ready to trade",done:false},
    {id:5,text:"Risk per trade set and calculated",done:false},
    {id:6,text:"Trading plan written for today",done:false},
    {id:7,text:"No pending news in next 30 minutes",done:false},
    {id:8,text:"Screen is clean, no distractions",done:false},
  ]);
  const[customItem,setCustomItem]=useState("");

  const sf=(k,v)=>setFirm(f=>({...f,[k]:v}));
  const balN=parseFloat(firm.balance)||0;
  const drawN=parseFloat(firm.drawdownLimit)||10;
  const dailyN=parseFloat(firm.dailyLimit)||5;
  const profN=parseFloat(firm.profitTarget)||10;
  const curPnl=parseFloat(firm.currentPnl)||0;
  const dayPnl=parseFloat(firm.dailyPnl)||0;

  const maxDrawDollar=balN*(drawN/100);
  const dailyLimDollar=balN*(dailyN/100);
  const profitTargetDollar=balN*(profN/100);
  const drawUsed=Math.abs(Math.min(curPnl,0));
  const drawPct=maxDrawDollar>0?Math.min((drawUsed/maxDrawDollar)*100,100):0;
  const dailyUsed=Math.abs(Math.min(dayPnl,0));
  const dailyPct=dailyLimDollar>0?Math.min((dailyUsed/dailyLimDollar)*100,100):0;
  const profitPct=profitTargetDollar>0?Math.min((Math.max(curPnl,0)/profitTargetDollar)*100,100):0;

  const checkDone=checklist.filter(c=>c.done).length;
  const readyToTrade=checkDone===checklist.length;

  return(
    <div className="ap">
      <PageHeader tag="Prop Firm" title="Firm Tracker + Pre-Session" sub="Track your drawdown limits in real time. Complete the pre-session checklist before opening any charts."/>

      {/* Firm settings */}
      <div className="card" style={{marginBottom:20}}>
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:16}}>Firm Configuration</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0 20px",marginBottom:16}}>
          {[["Firm Name","name","FTMO"],["Account Size ($)","balance","100000"],["Max Drawdown (%)","drawdownLimit","10"],["Daily Loss Limit (%)","dailyLimit","5"],["Profit Target (%)","profitTarget","10"]].map(([l,k,ph])=>(
            <div key={k} style={{marginBottom:14}}>
              <span className="fl">{l}</span>
              <input type={k==="name"?"text":"number"} className="fi" placeholder={ph} value={firm[k]} onChange={e=>sf(k,e.target.value)} style={{fontFamily:"var(--mono)",fontSize:13}}/>
            </div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 20px"}}>
          {[["Overall P&L ($)","currentPnl","e.g. −1200"],["Today's P&L ($)","dailyPnl","e.g. −400"]].map(([l,k,ph])=>(
            <div key={k}>
              <span className="fl">{l}</span>
              <input type="number" className="fi" placeholder={ph} value={firm[k]} onChange={e=>sf(k,e.target.value)} style={{fontFamily:"var(--mono)",fontSize:13,color:parseFloat(firm[k])<0?"var(--red)!important":"var(--green)!important"}}/>
            </div>
          ))}
        </div>
      </div>

      {/* Gauges */}
      {balN>0&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:20}}>
          {[
            ["Max Drawdown",drawPct,`$${drawUsed.toFixed(0)} / $${maxDrawDollar.toFixed(0)}`,drawPct>80?"var(--red)":drawPct>50?"var(--amber)":"var(--green)"],
            ["Daily Loss",dailyPct,`$${dailyUsed.toFixed(0)} / $${dailyLimDollar.toFixed(0)}`,dailyPct>80?"var(--red)":dailyPct>50?"var(--amber)":"var(--green)"],
            ["Profit Target",profitPct,`$${Math.max(curPnl,0).toFixed(0)} / $${profitTargetDollar.toFixed(0)}`,"var(--green)"],
          ].map(([label,pct,sub,c])=>(
            <div key={label} className="card" style={{borderColor:pct>80&&label!=="Profit Target"?"rgba(191,85,71,.4)":undefined}}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:10}}>{label}</div>
              <div style={{fontFamily:"var(--serif)",fontSize:28,color:c,fontWeight:300,marginBottom:6}}>{pct.toFixed(0)}%</div>
              <div style={{height:3,background:"var(--line2)",borderRadius:1,marginBottom:6,overflow:"hidden"}}>
                <div className="bar-w" style={{height:"100%",width:`${pct}%`,background:c,borderRadius:1}}/>
              </div>
              <div style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)"}}>{sub}</div>
              {pct>80&&label!=="Profit Target"&&<div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--red)",marginTop:6,letterSpacing:".08em"}}>⚠ CRITICAL — STOP TRADING</div>}
            </div>
          ))}
        </div>
      )}

      {/* Pre-session checklist */}
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase"}}>Pre-Session Checklist</div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontFamily:"var(--mono)",fontSize:9,color:readyToTrade?"var(--green)":"var(--ash2)"}}>{checkDone}/{checklist.length}</span>
            {readyToTrade&&<span className="pill g">READY</span>}
          </div>
        </div>

        {checklist.map(item=>(
          <div key={item.id} style={{display:"flex",alignItems:"center",gap:12,padding:"9px 0",borderBottom:"1px solid var(--line)",cursor:"pointer"}} onClick={()=>setChecklist(c=>c.map(x=>x.id===item.id?{...x,done:!x.done}:x))}>
            <div style={{width:16,height:16,border:`1px solid ${item.done?"var(--green)":"var(--line2)"}`,borderRadius:2,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:item.done?"var(--greenx)":undefined,transition:"all .18s"}}>
              {item.done&&<span style={{color:"var(--green)",fontSize:10,lineHeight:1}}>✓</span>}
            </div>
            <span style={{fontFamily:"var(--sans)",fontSize:13,color:item.done?"var(--ash)":"var(--white2)",textDecoration:item.done?"line-through":"none",transition:"all .18s"}}>{item.text}</span>
          </div>
        ))}

        <div style={{display:"flex",gap:10,marginTop:14}}>
          <input type="text" className="fi" placeholder="Add custom checklist item..." value={customItem} onChange={e=>setCustomItem(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&customItem.trim()){setChecklist(c=>[...c,{id:Date.now(),text:customItem.trim(),done:false}]);setCustomItem("");}}} style={{flex:1}}/>
          <button className="bto" onClick={()=>{if(customItem.trim()){setChecklist(c=>[...c,{id:Date.now(),text:customItem.trim(),done:false}]);setCustomItem("");}}} style={{flexShrink:0}}>+ Add</button>
        </div>

        <div style={{marginTop:14}}>
          <button className="bto" onClick={()=>setChecklist(c=>c.map(x=>({...x,done:false})))}>Reset All</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// AI TOOLS (Multi-TF + News Sentiment)
// ═══════════════════════════════════════════
function AITools({globalBias, setGlobalBias}){
  const[activeTool,setActiveTool]=useState("bias");
  const[biasPair,setBiasPair]=useState("EUR/USD");
  const[biasData,setBiasData]=useState({W1:"",D1:"",H4:"",H1:""});
  const[biasResult,setBiasResult]=useState(null);
  const[biasLoading,setBiasLoad]=useState(false);
  const[biasErr,setBiasErr]=useState(null);
  const[newsText,setNewsText]=useState("");
  const[newsPair,setNewsPair]=useState("EUR/USD");
  const[newsResult,setNewsResult]=useState(null);
  const[newsLoading,setNewsLoad]=useState(false);
  const[newsErr,setNewsErr]=useState(null);

  const biasSecs={overall_bias:"OVERALL_BIAS",confidence:"CONFIDENCE",htf:"HTF_TREND",intermediate:"INTERMEDIATE_TREND",entry_ctx:"ENTRY_CONTEXT",verdict:"OVERALL_VERDICT",conf_score:"CONFLUENCE_SCORE",conf_factors:"CONFLUENCE_FACTORS",invalidation:"INVALIDATION",trade_idea:"TRADE_IDEA"};
  const newsSecs={direction:"DIRECTION",magnitude:"MAGNITUDE",pairs_affected:"PAIRS_AFFECTED",timing:"TIMING",rationale:"RATIONALE",trade_angle:"TRADE_ANGLE"};

  function extractInt(text){const m=(text||"").match(/\d+/);return m?parseInt(m[0]):null;}

  function BiasHeader({sections, pair}){
    const bias = (sections.overall_bias||"").trim().toUpperCase();
    const conf = extractInt(sections.confidence);
    const cscore = extractInt(sections.conf_score);
    const isBull = bias.includes("LONG")||bias.includes("BULL");
    const isBear = bias.includes("SHORT")||bias.includes("BEAR");
    const biasColor = isBull?"var(--green)":isBear?"var(--red)":"var(--amber)";
    const biasLabel = isBull?"LONG":isBear?"SHORT":"NEUTRAL";

    return(
      <div style={{marginBottom:24}}>
        {/* Main bias card */}
        <div style={{background:isBull?"var(--greenx)":isBear?"var(--redx)":"var(--amberx)",border:`1px solid ${isBull?"rgba(74,140,106,.3)":isBear?"rgba(191,85,71,.3)":"rgba(184,151,74,.3)"}`,padding:"18px 22px",marginBottom:12}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14}}>
            <div>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:6}}>{pair} · Market Bias</div>
              <div style={{fontFamily:"var(--serif)",fontSize:36,fontWeight:300,color:biasColor,letterSpacing:"-.01em"}}>{biasLabel}</div>
            </div>
            {conf!==null&&(
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".14em",marginBottom:6}}>CONFIDENCE</div>
                <div style={{fontFamily:"var(--serif)",fontSize:36,fontWeight:300,color:conf>=70?"var(--green)":conf>=50?"var(--amber)":"var(--red)"}}>{conf}%</div>
                <div style={{width:80,height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginTop:4}}>
                  <div style={{height:"100%",width:`${conf}%`,background:conf>=70?"var(--green)":conf>=50?"var(--amber)":"var(--red)",borderRadius:1,transition:"width 1.3s cubic-bezier(.22,1,.36,1)"}}/>
                </div>
              </div>
            )}
          </div>
          {/* TF summary row */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
            {[["HTF (W1/D1)",sections.htf],["H4 Trend",sections.intermediate],["Entry TF",sections.entry_ctx]].map(([label,val])=>{
              if(!val) return null;
              const isB=/(bull|uptrend|above|long)/i.test(val);
              const isBr=/(bear|downtrend|below|short)/i.test(val);
              const c=isB?"var(--green)":isBr?"var(--red)":"var(--amber)";
              const tag=isB?"Bullish":isBr?"Bearish":"Neutral";
              return(
                <div key={label} style={{background:"rgba(0,0,0,.2)",padding:"9px 12px",borderRadius:1}}>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:4}}>{label}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:10,color:c,marginBottom:3}}>{tag.toUpperCase()}</div>
                  <div style={{fontFamily:"var(--sans)",fontSize:11,color:"var(--ash)",lineHeight:1.5}}>{val.length>80?val.slice(0,80)+"...":val}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Confluence score */}
        {cscore!==null&&(
          <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"14px 18px",marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase"}}>Confluence Score</div>
              <div style={{fontFamily:"var(--serif)",fontSize:24,fontWeight:300,color:cscore>=70?"var(--green)":cscore>=50?"var(--amber)":"var(--red)"}}>{cscore} <span style={{fontSize:14,color:"var(--ash2)"}}>/100</span></div>
            </div>
            <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginBottom:12}}>
              <div style={{height:"100%",width:`${cscore}%`,background:cscore>=70?"var(--green)":cscore>=50?"var(--amber)":"var(--red)",borderRadius:1,transition:"width 1.3s cubic-bezier(.22,1,.36,1)"}}/>
            </div>
            {sections.conf_factors&&(
              <div>
                <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:8}}>Contributing Factors</div>
                {sections.conf_factors.split(/\n/).filter(l=>l.trim()).map((line,i)=>{
                  const isPos=line.startsWith("+");
                  const isNeg=line.startsWith("-");
                  const c=isPos?"var(--green)":isNeg?"var(--red)":"var(--amber)";
                  return(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"4px 0",borderBottom:"1px solid var(--line)"}}>
                      <span style={{fontFamily:"var(--mono)",fontSize:11,color:c,minWidth:14,fontWeight:600}}>{isPos?"↑":isNeg?"↓":"~"}</span>
                      <span style={{fontFamily:"var(--sans)",fontSize:12,color:isPos?"var(--white2)":isNeg?"var(--ash)":"var(--ash)"}}>{line.replace(/^[+\-~]\s*/,"")}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return(
    <div className="ap">
      <PageHeader tag="AI Tools" title="Intelligence Suite" sub="Multi-TF bias, confluence scoring, news sentiment — powered by Claude Opus 4."/>

      <div style={{display:"flex",gap:8,marginBottom:28}}>
        {[["bias","Multi-TF Bias"],["news","News Sentiment"],["daily","Daily Outlook"]].map(([k,l])=>(
          <button key={k} className={`bto ${activeTool===k?"act":""}`} onClick={()=>setActiveTool(k)}>{l}</button>
        ))}
      </div>

      {/* ── MULTI-TF BIAS ── */}
      {activeTool==="bias"&&(
        <div>
          <div className="card" style={{marginBottom:16}}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:14}}>Build Multi-TF Bias</div>
            <div style={{marginBottom:16}}>
              <span className="fl">Asset / Pair</span>
              <select className="fs" value={biasPair} onChange={e=>setBiasPair(e.target.value)} style={{maxWidth:200}}>
                {PAIRS.map(p=><option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 22px",marginBottom:14}}>
              {[["W1 — Weekly","W1"],["D1 — Daily","D1"],["H4 — Intermediate","H4"],["H1 — Entry TF","H1"]].map(([label,tf])=>(
                <div key={tf} style={{marginBottom:14}}>
                  <span className="fl">{label}</span>
                  <input type="text" className="fi" placeholder="e.g. uptrend, above 200MA, consolidating near resistance..." value={biasData[tf]} onChange={e=>setBiasData(d=>({...d,[tf]:e.target.value}))}/>
                </div>
              ))}
            </div>
            {biasErr&&<div className="err">{biasErr}</div>}
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <button className="btn" disabled={biasLoading} onClick={()=>{
                setBiasErr(null); setBiasResult(null);
                callAI(buildBiasPrompt(biasData,biasPair), t=>{
                  const secs=parseSecs(t,biasSecs);
                  const result={text:t,sections:secs,pair:biasPair,ts:new Date()};
                  setBiasResult(result);
                  // Save to global store for alignment check
                  const bias=(secs.overall_bias||"").trim().toUpperCase();
                  const dir=bias.includes("LONG")||bias.includes("BULL")?"LONG":bias.includes("SHORT")||bias.includes("BEAR")?"SHORT":"NEUTRAL";
                  const conf=parseInt((secs.confidence||"").match(/\d+/)?.[0]||"0");
                  setGlobalBias({pair:biasPair,dir,confidence:conf,ts:new Date()});
                }, setBiasErr, setBiasLoad, SYS_GENERAL, 1400);
              }}>
                {biasLoading?<><Spinner/>Building Bias</>:`Build ${biasPair} Bias →`}
              </button>
              {globalBias&&(
                <div style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",border:"1px solid rgba(184,151,74,.3)",background:"var(--goldx)"}}>
                  <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".1em"}}>ACTIVE BIAS:</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:9,color:globalBias.dir==="LONG"?"var(--green)":globalBias.dir==="SHORT"?"var(--red)":"var(--amber)",fontWeight:500}}>{globalBias.pair} {globalBias.dir}</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>{globalBias.confidence}%</span>
                </div>
              )}
            </div>
          </div>

          {biasResult&&(
            <div className="ap">
              <BiasHeader sections={biasResult.sections} pair={biasResult.pair}/>
              {[
                ["verdict","Overall Verdict",true],
                ["invalidation","Invalidation Level",false],
                ["trade_idea","Trade Idea",false],
              ].map(([k,title,isQ])=>biasResult.sections[k]&&(
                <div key={k} className="rb" style={{borderLeftColor:isQ?"var(--gold)":undefined}}>
                  <div className="rl" style={{color:isQ?"var(--gold)":undefined}}>{title}</div>
                  {isQ?<div style={{fontFamily:"var(--serif)",fontSize:18,fontWeight:300,fontStyle:"italic",color:"var(--white2)",lineHeight:1.8}}>"{biasResult.sections[k]}"</div>
                    :<div className="rp" dangerouslySetInnerHTML={{__html:rich(biasResult.sections[k])}}/>}
                  <div style={{height:1,background:"var(--line)",marginTop:18}}/>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── NEWS SENTIMENT ── */}
      {activeTool==="news"&&(
        <div>
          <div className="card" style={{marginBottom:20}}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:16}}>News Sentiment Analyzer</div>
            <div style={{marginBottom:16}}>
              <span className="fl">Paste headline or article excerpt</span>
              <textarea className="fta" rows={4} placeholder="e.g. Fed signals two more rate cuts as inflation cools to 2.1%..." value={newsText} onChange={e=>setNewsText(e.target.value)}/>
            </div>
            <div style={{marginBottom:18}}>
              <span className="fl">Primary pair</span>
              <select className="fs" value={newsPair} onChange={e=>setNewsPair(e.target.value)} style={{maxWidth:200}}>
                {PAIRS.slice(0,12).map(p=><option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            {newsErr&&<div className="err">{newsErr}</div>}
            <button className="btn" disabled={newsLoading||!newsText.trim()} onClick={()=>{
              setNewsErr(null); setNewsResult(null);
              callAI(buildSentimentPrompt(newsText,newsPair), t=>setNewsResult({text:t,sections:parseSecs(t,newsSecs),ts:new Date()}), setNewsErr, setNewsLoad, SYS_GENERAL);
            }}>
              {newsLoading?<><Spinner/>Analyzing</>:"Analyze Sentiment →"}
            </button>
          </div>
          {newsResult&&(
            <div className="ap">
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
                {newsResult.sections.direction&&<span className={`pill ${newsResult.sections.direction.includes("BULLISH")?"g":newsResult.sections.direction.includes("BEARISH")?"r":"a"}`} style={{fontSize:10,padding:"4px 12px"}}>{newsResult.sections.direction.split(" ")[0]}</span>}
                {newsResult.sections.magnitude&&<span className={`pill ${newsResult.sections.magnitude.includes("HIGH")?"r":"a"}`}>{newsResult.sections.magnitude.split(" ")[0]} IMPACT</span>}
                {newsResult.sections.timing&&<span className="pill">{newsResult.sections.timing.split("\n")[0]}</span>}
              </div>
              {[["rationale","Market Mechanism"],["pairs_affected","Pairs Affected"],["trade_angle","Trade Angle"]].map(([k,title])=>newsResult.sections[k]&&(
                <div key={k} className="rb">
                  <div className="rl">{title}</div>
                  <div className="rp" dangerouslySetInnerHTML={{__html:rich(newsResult.sections[k])}}/>
                  <div style={{height:1,background:"var(--line)",marginTop:18}}/>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── DAILY OUTLOOK ── */}
      {activeTool==="daily"&&(
        <DailyOutlook/>
      )}

    </div>
  );
}

// ═══════════════════════════════════════════
// DAILY OUTLOOK COMPONENT
// ═══════════════════════════════════════════
const DAILY_PAIRS = ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","Gold","BTC/USD","NQ1!","Oil"];

function DailyOutlook(){
  const[selected,setSelected]=useState(["EUR/USD","GBP/USD","Gold","BTC/USD"]);
  const[result,setResult]=useState(null);
  const[loading,setLoad]=useState(false);
  const[err,setErr]=useState(null);

  function togglePair(p){setSelected(s=>s.includes(p)?s.filter(x=>x!==p):[...s,p]);}

  function parseDailyBlocks(text){
    const blocks=[];
    const parts=text.split(/---+/);
    parts.forEach(block=>{
      const pair=block.match(/PAIR:\s*(.+)/)?.[1]?.trim();
      const bias=block.match(/BIAS:\s*(.+)/)?.[1]?.trim();
      const conf=block.match(/CONFIDENCE:\s*(\d+)/)?.[1];
      const reason=block.match(/REASON:\s*(.+)/)?.[1]?.trim();
      const level=block.match(/KEY_LEVEL:\s*(.+)/)?.[1]?.trim();
      if(pair&&bias) blocks.push({pair,bias,conf:conf?parseInt(conf):null,reason,level});
    });
    return blocks;
  }

  return(
    <div>
      <div className="card" style={{marginBottom:16}}>
        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:14}}>Daily Market Outlook</div>
        <div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",marginBottom:14,lineHeight:1.7}}>
          Select the assets you want analyzed for today's session.
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:18}}>
          {DAILY_PAIRS.map(p=>{
            const active=selected.includes(p);
            return(
              <button key={p} onClick={()=>togglePair(p)} style={{
                background:active?"var(--goldx)":"transparent",
                border:`1px solid ${active?"rgba(184,151,74,.4)":"var(--line2)"}`,
                color:active?"var(--gold)":"var(--ash)",
                fontFamily:"var(--mono)",fontSize:10,letterSpacing:".08em",
                padding:"5px 12px",cursor:"pointer",transition:"all .16s",
              }}>{p}</button>
            );
          })}
        </div>
        {err&&<div className="err">{err}</div>}
        <button className="btn" disabled={loading||!selected.length} onClick={()=>{
          setErr(null); setResult(null);
          callAI(buildDailyBiasPrompt(selected), t=>setResult({blocks:parseDailyBlocks(t),ts:new Date()}), setErr, setLoad, SYS_GENERAL, 1200);
        }}>
          {loading?<><Spinner/>Generating Outlook</>:"Generate Today's Outlook →"}
        </button>
      </div>

      {result&&(
        <div className="ap">
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".1em",marginBottom:18}}>
            {new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})} · {result.ts.toLocaleTimeString()}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {result.blocks.map((b,i)=>{
              const isBull=/(bull|long)/i.test(b.bias);
              const isBear=/(bear|short)/i.test(b.bias);
              const c=isBull?"var(--green)":isBear?"var(--red)":"var(--amber)";
              const bg=isBull?"var(--greenx)":isBear?"var(--redx)":"var(--amberx)";
              const border=isBull?"rgba(74,140,106,.3)":isBear?"rgba(191,85,71,.3)":"rgba(184,151,74,.3)";
              const arrow=isBull?"↑":isBear?"↓":"→";
              return(
                <div key={i} className="card" style={{borderColor:border,background:bg}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div>
                      <div style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--white2)",fontWeight:500,marginBottom:3}}>{b.pair}</div>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <span style={{fontFamily:"var(--mono)",fontSize:14,color:c,fontWeight:600}}>{arrow}</span>
                        <span style={{fontFamily:"var(--mono)",fontSize:11,color:c,letterSpacing:".06em"}}>{b.bias}</span>
                      </div>
                    </div>
                    {b.conf!==null&&(
                      <div style={{textAlign:"right"}}>
                        <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".1em",marginBottom:3}}>CONF</div>
                        <div style={{fontFamily:"var(--mono)",fontSize:16,color:c,fontWeight:300}}>{b.conf}%</div>
                      </div>
                    )}
                  </div>
                  {b.reason&&<div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)",lineHeight:1.65,marginBottom:8}}>{b.reason}</div>}
                  {b.level&&(
                    <div style={{display:"flex",alignItems:"center",gap:6,paddingTop:8,borderTop:"1px solid rgba(255,255,255,.06)"}}>
                      <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".12em"}}>KEY LEVEL</span>
                      <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--gold)"}}>{b.level}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// PERFORMANCE (enhanced with Session + Day + Tag analytics)
// ═══════════════════════════════════════════
function Performance({trades, analyses}){
  const closed=trades.filter(t=>t.outcome!=="pending");
  const wins=trades.filter(t=>t.outcome==="win");
  const losses=trades.filter(t=>t.outcome==="loss");
  const wr=closed.length?Math.round(wins.length/closed.length*100):0;
  const pnl=trades.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0);
  const avgWin=wins.length?wins.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0)/wins.length:0;
  const avgLoss=losses.length?Math.abs(losses.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0)/losses.length):0;
  const pf=avgLoss>0?avgWin*wins.length/(avgLoss*losses.length):0;

  const byPair={};
  trades.forEach(t=>{
    if(!byPair[t.pair])byPair[t.pair]={w:0,l:0,pnl:0,n:0};
    if(t.outcome==="win")byPair[t.pair].w++;
    if(t.outcome==="loss")byPair[t.pair].l++;
    byPair[t.pair].pnl+=parseFloat(t.pnl)||0;
    byPair[t.pair].n++;
  });

  const byStrat={};
  trades.forEach(t=>{
    if(!byStrat[t.strat])byStrat[t.strat]={w:0,l:0,pnl:0};
    if(t.outcome==="win")byStrat[t.strat].w++;
    if(t.outcome==="loss")byStrat[t.strat].l++;
    byStrat[t.strat].pnl+=parseFloat(t.pnl)||0;
  });

  // Session analytics
  const bySession={};
  trades.forEach(t=>{
    const s=t.session||"Unknown";
    if(!bySession[s])bySession[s]={w:0,l:0,pnl:0,rrs:[]};
    if(t.outcome==="win")bySession[s].w++;
    if(t.outcome==="loss")bySession[s].l++;
    bySession[s].pnl+=parseFloat(t.pnl)||0;
    if(t.rr)bySession[s].rrs.push(t.rr);
  });

  // Day-of-week analytics
  const byDay={Mon:{w:0,l:0,pnl:0},Tue:{w:0,l:0,pnl:0},Wed:{w:0,l:0,pnl:0},Thu:{w:0,l:0,pnl:0},Fri:{w:0,l:0,pnl:0}};
  const dayNames=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const dayFull={Mon:"Monday",Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday",Fri:"Friday"};
  trades.forEach(t=>{
    if(!t.date)return;
    const parts=t.date.split("/");
    let d;
    if(parts.length===3) d=new Date(parts[2],parts[1]-1,parts[0]);
    else d=new Date(t.date);
    if(isNaN(d.getTime()))return;
    const dn=dayNames[d.getDay()];
    if(byDay[dn]){
      if(t.outcome==="win")byDay[dn].w++;
      if(t.outcome==="loss")byDay[dn].l++;
      byDay[dn].pnl+=parseFloat(t.pnl)||0;
    }
  });

  // Tag analytics
  const byTag={};
  trades.forEach(t=>{
    (t.tags||[]).forEach(tag=>{
      if(!byTag[tag])byTag[tag]={w:0,l:0,pnl:0,rrs:[]};
      if(t.outcome==="win")byTag[tag].w++;
      if(t.outcome==="loss")byTag[tag].l++;
      byTag[tag].pnl+=parseFloat(t.pnl)||0;
      if(t.rr)byTag[tag].rrs.push(t.rr);
    });
  });

  // Equity curve
  let eq=0;
  const curve=trades.map(t=>{eq+=parseFloat(t.pnl)||0;return eq;});

  // Streak
  let streak=0,streakType="";
  for(let i=trades.length-1;i>=0;i--){
    if(i===trades.length-1){streakType=trades[i].outcome;streak=1;}
    else if(trades[i].outcome===streakType&&trades[i].outcome!=="pending")streak++;
    else break;
  }

  const biasText=analyses.flatMap(a=>a.sections?.biases?[a.sections.biases]:[]).join(" ");
  const biasNames=["FOMO","REVENGE","CONFIRMATION","RECENCY","ANCHORING","OVERCONFIDENCE","OVERTRADING"];
  const biasCount=biasNames.map(b=>({name:b,n:(biasText.toUpperCase().match(new RegExp(b,"g"))||[]).length})).filter(b=>b.n>0).sort((a,b)=>b.n-a.n);

  if(!trades.length) return(
    <div className="ap" style={{padding:"60px 0",textAlign:"center"}}>
      <div style={{fontFamily:"var(--serif)",fontSize:20,color:"var(--ash2)",fontStyle:"italic",marginBottom:12}}>No data yet.</div>
      <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash2)",lineHeight:1.7}}>Log trades in your journal to unlock performance analytics.</p>
    </div>
  );

  const sessionColors={"London":"var(--gold)","New York":"var(--green)","Asian":"var(--blue)","LN/NY Overlap":"var(--red)","Off-Hours":"var(--ash)"};

  return(
    <div className="ap">
      <PageHeader tag="Performance" title="Your Statistics"/>

      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",marginBottom:28}}>
        {[["Win Rate",`${wr}%`,wr>=50?"var(--green)":"var(--red)"],["Net P&L",`${pnl>=0?"+":""}${pnl.toFixed(1)}R`,pnl>=0?"var(--green)":"var(--red)"],["Profit Factor",pf>0?pf.toFixed(2):"—",pf>=1.5?"var(--green)":pf>0?"var(--amber)":"var(--white)"],["Avg Win",avgWin>0?`+${avgWin.toFixed(1)}R`:"—","var(--green)"],["Avg Loss",avgLoss>0?`-${avgLoss.toFixed(1)}R`:"—","var(--red)"]].map(([l,v,c])=>(
          <div key={l} className="kpi" style={{paddingRight:10}}>
            <div className="kv" style={{color:c,fontSize:24}}>{v}</div>
            <div className="kl">{l}</div>
          </div>
        ))}
      </div>

      {streak>0&&(
        <div className="card" style={{marginBottom:16,borderColor:streakType==="win"?"rgba(74,140,106,.3)":"rgba(191,85,71,.3)"}}>
          <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase"}}>Current Streak</span>
          <div style={{fontFamily:"var(--serif)",fontSize:22,fontWeight:300,color:streakType==="win"?"var(--green)":"var(--red)",marginTop:4}}>
            {streak}× {streakType.toUpperCase()}
            {streak>=3&&streakType==="loss"&&<span style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--red)",marginLeft:10,letterSpacing:".1em"}}>⚠ CONSIDER STEPPING BACK</span>}
            {streak>=3&&streakType==="win"&&<span style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--green)",marginLeft:10,letterSpacing:".1em"}}>STAY DISCIPLINED</span>}
          </div>
        </div>
      )}

      {curve.length>1&&(
        <div style={{marginBottom:24}}>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>Equity Curve (R)</div>
          <div style={{height:72,background:"var(--ink3)",border:"1px solid var(--line)",padding:"6px 10px"}}>
            <svg width="100%" height="100%" viewBox={`0 0 ${Math.max(curve.length,2)} ${Math.max(Math.max(...curve)-Math.min(...curve,.01),1)}`} preserveAspectRatio="none">
              <polyline points={curve.map((v,i)=>`${i},${Math.max(...curve)-v}`).join(" ")} fill="none" stroke={pnl>=0?"#4a8c6a":"#bf5547"} strokeWidth=".5" style={{filter:`drop-shadow(0 0 3px ${pnl>=0?"#4a8c6a":"#bf5547"}55)`}}/>
            </svg>
          </div>
        </div>
      )}

      {/* ── SESSION PERFORMANCE ── */}
      {Object.keys(bySession).length>0&&(
        <div style={{marginBottom:28}}>
          <div className="dv"/>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".2em",textTransform:"uppercase",marginBottom:16}}>Session Performance</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:10}}>
            {Object.entries(bySession).map(([s,d])=>{
              const tot=d.w+d.l;const wr2=tot?Math.round(d.w/tot*100):0;
              const avgRR=d.rrs.length?d.rrs.reduce((a,b)=>a+b,0)/d.rrs.length:0;
              const c=sessionColors[s]||"var(--ash)";
              return(
                <div key={s} className="card" style={{borderLeftColor:c,borderLeftWidth:2}}>
                  <div style={{fontFamily:"var(--sans)",fontSize:13,fontWeight:500,color:"var(--white2)",marginBottom:10}}>{s}</div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <div>
                      <div style={{fontFamily:"var(--serif)",fontSize:26,fontWeight:300,color:wr2>=50?"var(--green)":"var(--red)"}}>{wr2}%</div>
                      <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".1em"}}>WINRATE</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"var(--serif)",fontSize:26,fontWeight:300,color:"var(--gold)"}}>{avgRR>0?avgRR.toFixed(1):"—"}</div>
                      <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".1em"}}>AVG RR</div>
                    </div>
                  </div>
                  <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginBottom:4}}>
                    <div className="bar-w" style={{height:"100%",width:`${wr2}%`,background:wr2>=50?"var(--green)":"var(--red)"}}/>
                  </div>
                  <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>{tot} trades · {d.pnl>=0?"+":""}{d.pnl.toFixed(1)}R</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── DAY-OF-WEEK PERFORMANCE ── */}
      {closed.length>0&&(
        <div style={{marginBottom:28}}>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".2em",textTransform:"uppercase",marginBottom:16}}>Performance by Day</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
            {Object.entries(byDay).map(([dn,d])=>{
              const tot=d.w+d.l;const wr2=tot?Math.round(d.w/tot*100):0;
              const c=wr2>=60?"var(--green)":wr2>=45?"var(--amber)":"var(--red)";
              return(
                <div key={dn} className="card" style={{textAlign:"center",padding:"14px 10px"}}>
                  <div style={{fontFamily:"var(--sans)",fontSize:12,fontWeight:500,color:"var(--white2)",marginBottom:8}}>{dayFull[dn]}</div>
                  <div style={{fontFamily:"var(--serif)",fontSize:28,fontWeight:300,color:tot?c:"var(--ash2)",marginBottom:4}}>{tot?`${wr2}%`:"—"}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".08em",marginBottom:6}}>WINRATE</div>
                  <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginBottom:4}}>
                    <div className="bar-w" style={{height:"100%",width:`${wr2}%`,background:c}}/>
                  </div>
                  <div style={{fontFamily:"var(--mono)",fontSize:8,color:d.pnl>=0?"var(--green)":"var(--red)"}}>{tot?`${d.pnl>=0?"+":""}${d.pnl.toFixed(1)}R`:"—"}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash3)"}}>{tot} trades</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── TAG PERFORMANCE ── */}
      {Object.keys(byTag).length>0&&(
        <div style={{marginBottom:28}}>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".2em",textTransform:"uppercase",marginBottom:16}}>Strategy Tag Performance</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:10}}>
            {Object.entries(byTag).sort((a,b)=>(b[1].w+b[1].l)-(a[1].w+a[1].l)).map(([tag,d])=>{
              const tot=d.w+d.l;const wr2=tot?Math.round(d.w/tot*100):0;
              const avgRR=d.rrs.length?d.rrs.reduce((a,b)=>a+b,0)/d.rrs.length:0;
              return(
                <div key={tag} className="card">
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}>
                    <span className="pill a" style={{fontSize:8}}>{tag}</span>
                    <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>{tot} trades</span>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <div>
                      <div style={{fontFamily:"var(--serif)",fontSize:24,fontWeight:300,color:wr2>=50?"var(--green)":"var(--red)"}}>{wr2}%</div>
                      <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash2)"}}>WINRATE</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"var(--serif)",fontSize:24,fontWeight:300,color:"var(--gold)"}}>{avgRR>0?avgRR.toFixed(1):"—"}</div>
                      <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash2)"}}>AVG RR</div>
                    </div>
                  </div>
                  <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
                    <div className="bar-w" style={{height:"100%",width:`${wr2}%`,background:wr2>=50?"var(--green)":"var(--red)"}}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
        {Object.keys(byPair).length>0&&(
          <div>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>By Pair</div>
            {Object.entries(byPair).slice(0,6).map(([p,d])=>{
              const tot=d.w+d.l;const wr2=tot?Math.round(d.w/tot*100):0;
              return(
                <div key={p} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"1px solid var(--line)"}}>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--white2)",minWidth:72}}>{p}</span>
                  <div style={{flex:1,height:2,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
                    <div className="bar-w" style={{height:"100%",width:`${wr2}%`,background:wr2>=50?"var(--green)":"var(--red)"}}/>
                  </div>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:wr2>=50?"var(--green)":"var(--red)",minWidth:30}}>{wr2}%</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:d.pnl>=0?"var(--green)":"var(--red)",minWidth:42}}>{d.pnl>=0?"+":""}{d.pnl.toFixed(1)}R</span>
                </div>
              );
            })}
          </div>
        )}

        {Object.keys(byStrat).length>0&&(
          <div>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>By Strategy</div>
            {Object.entries(byStrat).slice(0,6).map(([s,d])=>{
              const tot=d.w+d.l;const wr2=tot?Math.round(d.w/tot*100):0;
              return(
                <div key={s} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"1px solid var(--line)"}}>
                  <span style={{fontFamily:"var(--sans)",fontSize:11,color:"var(--white2)",flex:1}}>{s}</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:wr2>=50?"var(--green)":"var(--red)",minWidth:30}}>{wr2}%</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:d.pnl>=0?"var(--green)":"var(--red)",minWidth:42}}>{d.pnl>=0?"+":""}{d.pnl.toFixed(1)}R</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {biasCount.length>0&&(
        <div>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>Bias Report</div>
          {biasCount.map(b=>(
            <div key={b.name} style={{display:"flex",alignItems:"center",gap:12,padding:"7px 0",borderBottom:"1px solid var(--line)"}}>
              <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--red)",minWidth:120,letterSpacing:".06em"}}>{b.name}</span>
              <div style={{flex:1,height:2,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
                <div className="bar-w" style={{height:"100%",width:`${Math.min(b.n*18,100)}%`,background:"var(--red)",opacity:.65}}/>
              </div>
              <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--ash2)",minWidth:20}}>{b.n}×</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// TRADE REPLAY
// ═══════════════════════════════════════════
function TradeReplay({trades}){
  const[selIdx,setSelIdx]=useState(null);
  const[step,setStep]=useState(0);
  const[playing,setPlaying]=useState(false);
  const timerRef=useRef(null);

  const TOTAL_STEPS=50;

  const closed=trades.filter(t=>t.outcome!=="pending"&&t.entry&&t.sl&&t.tp);

  function genPath(trade){
    const entry=parseFloat(trade.entry),sl=parseFloat(trade.sl),tp=parseFloat(trade.tp);
    const isLong=trade.dir==="LONG";
    const isWin=trade.outcome==="win";
    const range=Math.max(Math.abs(tp-entry),Math.abs(sl-entry))*1.15;
    const top=Math.max(entry,sl,tp)+range*0.08;
    const bot=Math.min(entry,sl,tp)-range*0.08;
    const pts=[entry];
    let price=entry;
    const target=isWin?tp:sl;
    const drift=(target-entry)/TOTAL_STEPS;
    for(let i=1;i<=TOTAL_STEPS;i++){
      const noise=(Math.random()-0.5)*range*0.06;
      const prog=i/TOTAL_STEPS;
      if(prog>0.7) price=price+drift*1.6+noise*0.5;
      else price=price+drift*0.6+noise;
      if(isWin&&isLong&&price>=tp) price=tp;
      if(isWin&&!isLong&&price<=tp) price=tp;
      if(!isWin&&isLong&&price<=sl) price=sl;
      if(!isWin&&!isLong&&price>=sl) price=sl;
      pts.push(price);
    }
    return{pts,top,bot,entry,sl,tp};
  }

  const trade=selIdx!==null?closed[selIdx]:null;
  const path=trade?genPath(trade):null;

  useEffect(()=>{
    if(playing&&path){
      timerRef.current=setInterval(()=>{
        setStep(s=>{
          if(s>=TOTAL_STEPS){setPlaying(false);return TOTAL_STEPS;}
          return s+1;
        });
      },120);
    }
    return()=>clearInterval(timerRef.current);
  },[playing,selIdx]);

  function replay(){setStep(0);setPlaying(true);}
  function stepFwd(){setStep(s=>Math.min(s+1,TOTAL_STEPS));}
  function stepBack(){setStep(s=>Math.max(s-1,0));}

  const W=600,H=200,PAD=50;
  function cx(i){return PAD+(i/TOTAL_STEPS)*(W-PAD*2);}
  function cy(v){if(!path)return 0;return H-20-((v-path.bot)/(path.top-path.bot))*(H-40);}

  return(
    <div className="ap">
      <PageHeader tag="Trade Replay" title="Replay Past Trades" sub="Visually replay your past trades. Understand what happened after entry."/>

      {!closed.length?(
        <div style={{padding:"52px 0",textAlign:"center"}}>
          <div style={{fontFamily:"var(--serif)",fontSize:18,color:"var(--ash2)",fontStyle:"italic",marginBottom:12}}>No closed trades to replay.</div>
          <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash2)",lineHeight:1.7}}>Log trades with entry, SL, TP, and outcome to unlock replay.</p>
        </div>
      ):(
        <div>
          <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>Select Trade to Replay</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:24}}>
            {closed.map((t,i)=>(
              <button key={i} onClick={()=>{setSelIdx(i);setStep(0);setPlaying(false);}} className={`tag-sel ${selIdx===i?"on":""}`}>
                {t.pair} {t.dir} {t.outcome==="win"?"✓":"✗"} {t.date}
              </button>
            ))}
          </div>

          {trade&&path&&(
            <div>
              <div className="card" style={{marginBottom:16,padding:"16px 20px"}}>
                <div style={{display:"flex",gap:5,marginBottom:12,flexWrap:"wrap"}}>
                  {[trade.pair,trade.dir,trade.tf,trade.outcome.toUpperCase()].map(v=><span key={v} className={`pill ${trade.outcome==="win"?"g":"r"}`}>{v}</span>)}
                </div>
                <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{display:"block",overflow:"visible"}}>
                  {/* SL line */}
                  <line x1={PAD} y1={cy(path.sl)} x2={W-PAD} y2={cy(path.sl)} stroke="rgba(191,85,71,0.5)" strokeWidth="1" strokeDasharray="4,3"/>
                  <text x={W-PAD+5} y={cy(path.sl)+4} fontFamily="JetBrains Mono" fontSize="8" fill="#bf5547">SL {path.sl}</text>
                  {/* TP line */}
                  <line x1={PAD} y1={cy(path.tp)} x2={W-PAD} y2={cy(path.tp)} stroke="rgba(74,140,106,0.5)" strokeWidth="1" strokeDasharray="4,3"/>
                  <text x={W-PAD+5} y={cy(path.tp)+4} fontFamily="JetBrains Mono" fontSize="8" fill="#4a8c6a">TP {path.tp}</text>
                  {/* Entry line */}
                  <line x1={PAD} y1={cy(path.entry)} x2={W-PAD} y2={cy(path.entry)} stroke="rgba(184,151,74,0.4)" strokeWidth="1"/>
                  <text x={PAD-5} y={cy(path.entry)+4} textAnchor="end" fontFamily="JetBrains Mono" fontSize="8" fill="#b8974a">Entry</text>
                  {/* Price path */}
                  {step>0&&(
                    <polyline
                      points={path.pts.slice(0,step+1).map((v,i)=>`${cx(i)},${cy(v)}`).join(" ")}
                      fill="none" stroke={trade.outcome==="win"?"#4a8c6a":"#bf5547"} strokeWidth="2"
                      strokeLinejoin="round" strokeLinecap="round"
                      style={{filter:`drop-shadow(0 0 4px ${trade.outcome==="win"?"#4a8c6a":"#bf5547"}66)`}}
                    />
                  )}
                  {/* Current point */}
                  {step>0&&(
                    <circle cx={cx(step)} cy={cy(path.pts[step])} r="4"
                      fill={trade.outcome==="win"?"#4a8c6a":"#bf5547"}
                      stroke="var(--ink2)" strokeWidth="2"/>
                  )}
                  {/* Entry marker */}
                  <circle cx={cx(0)} cy={cy(path.entry)} r="5" fill="var(--gold)" stroke="var(--ink2)" strokeWidth="2"/>
                </svg>
              </div>

              {/* Controls */}
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <button className="bto" onClick={stepBack} disabled={step<=0}>◀ Step</button>
                <button className="btn" onClick={playing?()=>setPlaying(false):replay} style={{minWidth:120}}>
                  {playing?"⏸ Pause":"▶ Play Replay"}
                </button>
                <button className="bto" onClick={stepFwd} disabled={step>=TOTAL_STEPS}>Step ▶</button>
                <span style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)",letterSpacing:".1em",marginLeft:8}}>
                  Step {step}/{TOTAL_STEPS}
                </span>
              </div>

              {/* Current price */}
              {step>0&&(
                <div style={{fontFamily:"var(--mono)",fontSize:12,color:path.pts[step]>=path.entry?"var(--green)":"var(--red)",marginBottom:8}}>
                  Price: {path.pts[step].toFixed(5)} ({path.pts[step]>=path.entry?"+":""}{((path.pts[step]-path.entry)/Math.abs(path.sl-path.entry)).toFixed(2)}R)
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// CUSTOMIZABLE DASHBOARD
// ═══════════════════════════════════════════
function Dashboard({trades, analyses, globalBias, upcoming, tab, setTab}){
  const defaultWidgets=["overview","equity","recent","discipline","bias","insights"];
  const[widgets,setWidgets]=useState(defaultWidgets);
  const[dragIdx,setDragIdx]=useState(null);
  const[overIdx,setOverIdx]=useState(null);

  const closed=trades.filter(t=>t.outcome!=="pending");
  const wins=trades.filter(t=>t.outcome==="win");
  const wr=closed.length?Math.round(wins.length/closed.length*100):0;
  const pnl=trades.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0);
  const avgScore=analyses.length?Math.round(analyses.reduce((s,a)=>s+a.score,0)/analyses.length):0;

  function onDragStart(i){setDragIdx(i);}
  function onDragOver(e,i){e.preventDefault();setOverIdx(i);}
  function onDrop(i){
    if(dragIdx===null||dragIdx===i)return;
    const w=[...widgets];
    const item=w.splice(dragIdx,1)[0];
    w.splice(i,0,item);
    setWidgets(w);
    setDragIdx(null);setOverIdx(null);
  }
  function onDragEnd(){setDragIdx(null);setOverIdx(null);}

  function renderWidget(id,i){
    const dragProps={
      draggable:true,
      onDragStart:()=>onDragStart(i),
      onDragOver:(e)=>onDragOver(e,i),
      onDrop:()=>onDrop(i),
      onDragEnd:onDragEnd
    };
    const cls=`dash-w ${dragIdx===i?"dragging":""} ${overIdx===i?"dash-w-over":""}`;

    switch(id){
      case "overview":
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:14}}>⊞ Performance Overview</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              {[["Trades",trades.length,"var(--white)"],["Win Rate",closed.length?`${wr}%`:"—",wr>=50?"var(--green)":"var(--red)"],["Net P&L",`${pnl>=0?"+":""}${pnl.toFixed(1)}R`,pnl>=0?"var(--green)":"var(--red)"]].map(([l,v,c])=>(
                <div key={l}>
                  <div style={{fontFamily:"var(--serif)",fontSize:28,fontWeight:300,color:c}}>{v}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash2)",letterSpacing:".1em",textTransform:"uppercase"}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case "equity":
        const eq2=[];let e2=0;trades.forEach(t=>{e2+=parseFloat(t.pnl)||0;eq2.push(e2);});
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>⊞ Equity Curve</div>
            {eq2.length>1?(
              <div style={{height:60}}>
                <svg width="100%" height="100%" viewBox={`0 0 ${Math.max(eq2.length,2)} ${Math.max(Math.max(...eq2)-Math.min(...eq2,0),1)}`} preserveAspectRatio="none">
                  <polyline points={eq2.map((v,i)=>`${i},${Math.max(...eq2)-v}`).join(" ")} fill="none" stroke={pnl>=0?"#4a8c6a":"#bf5547"} strokeWidth=".6"/>
                </svg>
              </div>
            ):<div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash2)"}}>Log P&L on trades to see curve</div>}
          </div>
        );
      case "recent":
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>⊞ Recent Trades</div>
            {trades.length===0?<div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash2)"}}>No trades yet</div>:
              trades.slice(0,5).map((t,i)=>{
                const oc={win:"var(--green)",loss:"var(--red)",breakeven:"var(--amber)",pending:"var(--ash2)"}[t.outcome];
                return(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid var(--line)"}}>
                    <div style={{display:"flex",gap:4}}><span className="pill">{t.pair}</span><span className={`pill ${t.outcome==="win"?"g":"r"}`}>{t.dir}</span></div>
                    <span style={{fontFamily:"var(--mono)",fontSize:10,color:oc}}>{t.outcome}</span>
                  </div>
                );
              })
            }
          </div>
        );
      case "discipline":
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>⊞ Discipline</div>
            <div style={{fontFamily:"var(--serif)",fontSize:36,fontWeight:300,color:"var(--gold)",marginBottom:4}}>—</div>
            <div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)"}}>Complete your daily routine to track discipline streak</div>
            <button className="bto" onClick={()=>setTab("routine")} style={{marginTop:10,fontSize:10}}>Go to Routine →</button>
          </div>
        );
      case "bias":
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>⊞ Market Bias</div>
            {globalBias?(
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  <span style={{fontFamily:"var(--mono)",fontSize:12,fontWeight:500,color:"var(--white2)"}}>{globalBias.pair}</span>
                  <span className={`pill ${globalBias.dir==="LONG"?"g":"r"}`}>{globalBias.dir}</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--ash2)"}}>{globalBias.confidence}%</span>
                </div>
                <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash3)"}}>Set via AI Tools</div>
              </div>
            ):(
              <div>
                <div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash2)"}}>No active bias set</div>
                <button className="bto" onClick={()=>setTab("aitools")} style={{marginTop:8,fontSize:10}}>Build Bias →</button>
              </div>
            )}
          </div>
        );
      case "insights":
        return(
          <div key={id} className={cls} {...dragProps}>
            <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:10}}>⊞ Trading Insights</div>
            {upcoming.length>0?(
              <div style={{background:"var(--redx)",border:"1px solid rgba(191,85,71,.3)",padding:"8px 12px",marginBottom:8}}>
                <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--red)",letterSpacing:".1em",marginBottom:4}}>⚠ HIGH-IMPACT NEWS</div>
                {upcoming.map((e,i)=><div key={i} style={{fontFamily:"var(--sans)",fontSize:11,color:"var(--ash)"}}>{e.time} {e.currency} — {e.event}</div>)}
              </div>
            ):<div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash2)"}}>No high-impact events in next 4 hours</div>}
            {avgScore>0&&<div style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)",marginTop:6}}>Avg analysis score: <span style={{color:"var(--gold)"}}>{avgScore}/100</span></div>}
          </div>
        );
      default: return null;
    }
  }

  return(
    <div className="ap">
      <PageHeader tag="Dashboard" title="Your Trading Hub" sub="Drag widgets to customize your layout."/>
      <div className="dash-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        {widgets.map((w,i)=>renderWidget(w,i))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// TAG PICKER COMPONENT
// ═══════════════════════════════════════════
function TagPicker({selected, onChange, customTags}){
  const[custom,setCustom]=useState("");
  const allTags=[...TRADE_TAGS,...(customTags||[])];
  function toggle(tag){
    onChange(selected.includes(tag)?selected.filter(t=>t!==tag):[...selected,tag]);
  }
  function addCustom(){
    if(custom.trim()&&!allTags.includes(custom.trim())){
      onChange([...selected,custom.trim()]);
      setCustom("");
    }
  }
  return(
    <div>
      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:8}}>
        {allTags.map(tag=>(
          <button key={tag} className={`tag-sel ${selected.includes(tag)?"on":""}`} onClick={()=>toggle(tag)}>{tag}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:6}}>
        <input type="text" className="fi" placeholder="Custom tag..." value={custom} onChange={e=>setCustom(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter")addCustom();}} style={{flex:1,fontSize:11}}/>
        <button className="bto" onClick={addCustom} style={{flexShrink:0,fontSize:9}}>+ Tag</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════

// ═══════════════════════════════════════
// SHARE CARD MODAL
// ═══════════════════════════════════════
function ShareCard({result, onClose}){
  const {score, rr, form, sections} = result;
  const scoreColor = score>=65?"#4a8c6a":score>=45?"#b8974a":"#bf5547";
  const rrColor = rr>=2?"var(--green)":rr>=1.5?"var(--amber)":"var(--red)";
  const label = score>=65?"Strong Setup":score>=45?"Moderate":"Weak Setup";

  function getPoints(text, n){
    if(!text) return [];
    return text.split(/\n/).map(s=>s.replace(/^\d+\.\s*/,"").trim()).filter(s=>s.length>10&&s.length<100).slice(0,n);
  }
  const strengths = getPoints(sections.improvements||"", 3);
  const weakness  = getPoints(sections.entry||"", 1);

  const shareText = [
    "EdgeIQ AI Trade Review",
    form.pair+" "+form.dir+" | R/R 1:"+(rr?rr.toFixed(2):"N/A")+" | Score "+score+"/100",
    "",
    score>=65?"Strong setup":"Needs improvement",
    "",
    "Analyzed with EdgeIQ — edgeiq.app"
  ].join("\n");

  function share(platform){
    const enc = encodeURIComponent(shareText);
    const map = {
      twitter: "https://twitter.com/intent/tweet?text="+enc,
      telegram: "https://t.me/share/url?url=https%3A%2F%2Fedgeiq.app&text="+enc,
      reddit: "https://reddit.com/submit?title="+encodeURIComponent("EdgeIQ: "+form.pair+" "+form.dir+" "+score+"/100")+"&text="+enc,
    };
    if(map[platform]) window.open(map[platform],"_blank");
    else navigator.clipboard&&navigator.clipboard.writeText(shareText);
  }

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"var(--ink2)",border:"1px solid var(--line2)",maxWidth:460,width:"100%"}}>

        {/* Card */}
        <div style={{borderLeft:"3px solid "+scoreColor,padding:"26px 26px 22px",background:"var(--ink)"}}>
          <div style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--gold)",letterSpacing:".3em",marginBottom:3}}>EDGEIQ</div>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".2em",marginBottom:16}}>AI TRADE REVIEW</div>
          <div style={{height:1,background:"var(--line)",marginBottom:18}}/>

          <div style={{fontFamily:"var(--serif)",fontSize:28,fontWeight:300,color:"var(--white)",marginBottom:6}}>{form.pair}</div>
          <div style={{display:"flex",gap:6,marginBottom:18,flexWrap:"wrap"}}>
            {[form.dir,form.tf,form.strat,form.session].map(v=>(
              <span key={v} className="pill">{v}</span>
            ))}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:18}}>
            <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"13px 15px"}}>
              <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:5}}>Trade Score</div>
              <div style={{fontFamily:"var(--serif)",fontSize:38,fontWeight:300,color:scoreColor,lineHeight:1}}>{score}</div>
              <div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)",marginTop:2}}>/100 · {label}</div>
            </div>
            <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"13px 15px"}}>
              <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:5}}>Risk / Reward</div>
              <div style={{fontFamily:"var(--serif)",fontSize:38,fontWeight:300,color:rrColor,lineHeight:1}}>1:{rr?rr.toFixed(1):"—"}</div>
              <div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)",marginTop:2}}>{rr>=2?"Acceptable":rr>=1.5?"Marginal":"Too low"}</div>
            </div>
          </div>

          {strengths.length>0&&(
            <div style={{marginBottom:12}}>
              <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--green)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:7}}>Key Strengths</div>
              {strengths.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:4}}>
                  <span style={{color:"var(--green)",fontSize:10,flexShrink:0,marginTop:2}}>↑</span>
                  <span style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--white2)",lineHeight:1.5}}>{s}</span>
                </div>
              ))}
            </div>
          )}
          {weakness.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--red)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:7}}>Key Weakness</div>
              {weakness.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:4}}>
                  <span style={{color:"var(--red)",fontSize:10,flexShrink:0,marginTop:2}}>↓</span>
                  <span style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)",lineHeight:1.5}}>{s}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{height:1,background:"var(--line)",marginBottom:10}}/>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",letterSpacing:".1em"}}>edgeiq.app · Claude Opus 4</div>
        </div>

        {/* Share actions */}
        <div style={{padding:"16px 26px",borderTop:"1px solid var(--line)"}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:11}}>Share Your Analysis</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:11}}>
            {[
              ["𝕏  Twitter","twitter"],
              ["✈  Telegram","telegram"],
              ["💬  Reddit","reddit"],
              ["📋  Copy Text","copy"],
            ].map(([label,platform])=>(
              <button key={platform} onClick={()=>share(platform)} style={{
                background:"transparent",border:"1px solid var(--line2)",
                color:"var(--ash)",fontFamily:"var(--sans)",fontSize:12,fontWeight:500,
                padding:"9px 12px",cursor:"pointer",transition:"all .18s",
                display:"flex",alignItems:"center",justifyContent:"center",
              }} onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--ash2)";e.currentTarget.style.color="var(--white)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--line2)";e.currentTarget.style.color="var(--ash)";}}>
                {label}
              </button>
            ))}
          </div>
          <button className="bto" onClick={onClose} style={{width:"100%",justifyContent:"center"}}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// DAILY ROUTINE + STREAK
// ═══════════════════════════════════════
const ROUTINE_TASKS = [
  {id:"bias",    label:"Build market bias for today",         icon:"◈", pts:20},
  {id:"cal",     label:"Check economic calendar",             icon:"📅", pts:15},
  {id:"review",  label:"Review yesterday's trades",          icon:"◇", pts:15},
  {id:"risk",    label:"Define today's max risk",            icon:"⚡", pts:20},
  {id:"plan",    label:"Plan at least one setup",            icon:"◆", pts:15},
  {id:"mental",  label:"Emotional state assessed — ready",   icon:"🧠", pts:15},
];

const MILESTONES = [
  {days:3,  label:"Getting Started",  color:"var(--amber)",  icon:"🌱"},
  {days:7,  label:"Week Warrior",     color:"var(--green)",  icon:"🔥"},
  {days:14, label:"Two Weeks Solid",  color:"var(--blue)",   icon:"⚡"},
  {days:30, label:"Monthly Master",   color:"var(--gold)",   icon:"👑"},
  {days:60, label:"60-Day Elite",     color:"#8b6cb5",       icon:"💎"},
  {days:100,label:"Centurion",        color:"var(--gold)",   icon:"🏆"},
];

function DailyRoutine(){
  const today = new Date().toDateString();
  const[tasks,setTasks]       = useState(ROUTINE_TASKS.map(t=>({...t,done:false})));
  const[streak,setStreak]     = useState(0);
  const[lastDone,setLastDone] = useState(null);
  const[win,setWin]           = useState(false);
  const[custom,setCustom]     = useState("");

  const earned = tasks.reduce((s,t)=>s+(t.done?t.pts:0),0);
  const total  = tasks.reduce((s,t)=>s+t.pts,0);
  const score  = Math.round(earned/total*100);
  const doneN  = tasks.filter(t=>t.done).length;
  const allDone= doneN===tasks.length;
  const todayDone = lastDone===today;
  const scoreColor = score>=80?"var(--green)":score>=55?"var(--amber)":"var(--red)";

  function toggle(id){
    if(todayDone) return;
    setTasks(ts=>ts.map(t=>t.id===id?{...t,done:!t.done}:t));
  }

  function complete(){
    if(todayDone||!allDone) return;
    const yest = new Date(); yest.setDate(yest.getDate()-1);
    const ns = lastDone===yest.toDateString()?streak+1:1;
    setStreak(ns); setLastDone(today); setWin(true);
    setTimeout(()=>setWin(false),3500);
  }

  const next = MILESTONES.find(m=>m.days>streak);
  const earned_ms = MILESTONES.filter(m=>m.days<=streak);

  return(
    <div className="ap">
      <PageHeader tag="Daily Routine" title="Trading Discipline" sub="Complete your daily routine before opening charts. Discipline compounds."/>

      {/* Hero stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:22}}>
        <div style={{background:streak>0?"rgba(184,151,74,.07)":"var(--ink3)",border:"1px solid "+(streak>0?"rgba(184,151,74,.3)":"var(--line)"),padding:"18px 20px"}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:7}}>Discipline Streak</div>
          <div style={{display:"flex",alignItems:"baseline",gap:7,marginBottom:5}}>
            <span style={{fontFamily:"var(--serif)",fontSize:50,fontWeight:300,color:streak>0?"var(--gold)":"var(--ash2)",lineHeight:1}}>{streak}</span>
            <span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--ash2)"}}>days</span>
          </div>
          <div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)",lineHeight:1.6}}>
            {streak===0?"Complete today's routine to start your streak.":streak<7?"Keep going — 7 days unlocks Week Warrior 🔥":streak<30?"Exceptional consistency. Don't break the chain.":"You're in the top tier of disciplined traders."}
          </div>
        </div>

        <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"18px 20px"}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:7}}>Today's Score</div>
          <div style={{display:"flex",alignItems:"baseline",gap:7,marginBottom:7}}>
            <span style={{fontFamily:"var(--serif)",fontSize:50,fontWeight:300,color:scoreColor,lineHeight:1}}>{score}</span>
            <span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--ash2)"}}>/100</span>
          </div>
          <div style={{height:3,background:"var(--line2)",borderRadius:1,overflow:"hidden",marginBottom:6}}>
            <div style={{height:"100%",width:score+"%",background:scoreColor,borderRadius:1,transition:"width .7s cubic-bezier(.22,1,.36,1)"}}/>
          </div>
          <div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)"}}>{doneN}/{tasks.length} tasks</div>
        </div>
      </div>

      {/* Win banner */}
      {win&&(
        <div className="ap" style={{background:"var(--greenx)",border:"1px solid rgba(74,140,106,.35)",padding:"13px 17px",marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:22}}>🔥</span>
          <div>
            <div style={{fontFamily:"var(--sans)",fontSize:13,fontWeight:600,color:"var(--green)",marginBottom:2}}>Daily Routine Complete!</div>
            <div style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)"}}>Discipline Score: {score}/100 · Streak: {streak} days</div>
          </div>
        </div>
      )}

      {/* Milestones earned */}
      {earned_ms.length>0&&(
        <div style={{marginBottom:18}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:9}}>Milestones Earned</div>
          <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
            {earned_ms.map(m=>(
              <div key={m.days} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 11px",border:"1px solid "+m.color+"44",background:m.color+"11"}}>
                <span style={{fontSize:13}}>{m.icon}</span>
                <div>
                  <div style={{fontFamily:"var(--mono)",fontSize:8,color:m.color,letterSpacing:".09em"}}>{m.label}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash2)"}}>{m.days} days</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next milestone */}
      {next&&(
        <div style={{padding:"10px 13px",border:"1px solid var(--line2)",marginBottom:18,display:"flex",alignItems:"center",gap:11}}>
          <span style={{fontSize:15}}>{next.icon}</span>
          <div style={{flex:1}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontFamily:"var(--mono)",fontSize:8.5,color:next.color,letterSpacing:".09em"}}>{next.label}</span>
              <span style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)"}}>{streak}/{next.days}</span>
            </div>
            <div style={{height:2,background:"var(--line2)",borderRadius:1,overflow:"hidden"}}>
              <div style={{height:"100%",width:Math.min(streak/next.days*100,100)+"%",background:next.color,borderRadius:1,transition:"width .9s ease"}}/>
            </div>
          </div>
        </div>
      )}

      {/* Task list */}
      <div className="card" style={{marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase"}}>
            {new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}
          </div>
          {todayDone&&<span className="pill g">✓ DONE TODAY</span>}
        </div>

        {tasks.map(task=>(
          <div key={task.id} onClick={()=>toggle(task.id)} style={{
            display:"flex",alignItems:"center",gap:11,padding:"10px 0",
            borderBottom:"1px solid var(--line)",
            cursor:todayDone?"default":"pointer",
          }}>
            <div style={{
              width:17,height:17,border:"1px solid "+(task.done?"var(--green)":"var(--line2)"),
              borderRadius:2,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
              background:task.done?"var(--greenx)":"transparent",transition:"all .17s",
            }}>
              {task.done&&<span style={{color:"var(--green)",fontSize:10,lineHeight:1}}>✓</span>}
            </div>
            <span style={{fontSize:12,flexShrink:0}}>{task.icon}</span>
            <span style={{flex:1,fontFamily:"var(--sans)",fontSize:13,color:task.done?"var(--ash)":"var(--white2)",textDecoration:task.done?"line-through":"none",transition:"all .17s"}}>{task.label}</span>
            <span style={{fontFamily:"var(--mono)",fontSize:8.5,color:task.done?"var(--green)":"var(--ash3)",letterSpacing:".05em"}}>+{task.pts}pts</span>
          </div>
        ))}

        <div style={{display:"flex",gap:8,marginTop:11}}>
          <input type="text" className="fi" placeholder="Add custom task..." value={custom} onChange={e=>setCustom(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter"&&custom.trim()){setTasks(ts=>[...ts,{id:"c"+Date.now(),label:custom.trim(),icon:"◎",pts:10,done:false}]);setCustom("");}}}
            style={{flex:1,fontSize:12}}/>
          <button className="bto" onClick={()=>{if(custom.trim()){setTasks(ts=>[...ts,{id:"c"+Date.now(),label:custom.trim(),icon:"◎",pts:10,done:false}]);setCustom("");}}} style={{flexShrink:0}}>+ Add</button>
        </div>
      </div>

      {!todayDone&&(
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <button className="btn" disabled={!allDone} onClick={complete} style={{opacity:allDone?1:0.38}}>
            {allDone?"✓ Complete Today →":"Finish all tasks first"}
          </button>
          {!allDone&&<span style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)",letterSpacing:".08em"}}>{tasks.length-doneN} remaining</span>}
        </div>
      )}
      {todayDone&&(
        <div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--green)",display:"flex",alignItems:"center",gap:7}}>
          <span>✓</span> Today complete — score {score}/100
        </div>
      )}
    </div>
  );
}


// ═══════════════════════════════════════════
// HISTORICAL DATA — realistic last 12 releases per indicator type
// ═══════════════════════════════════════════
function generateHistory(event, prevVal, forecast) {
  // Parse a numeric value from strings like "215K", "2.8%", "52.5", "-0.3%", "€14B"
  function parseNum(s) {
    if(!s||s==="—") return null;
    const m = String(s).match(/-?[\d.]+/);
    return m ? parseFloat(m[0]) : null;
  }

  const base = parseNum(prevVal) || parseNum(forecast) || 0;
  if(base === 0) return [];

  // Determine volatility based on event type
  const name = (event||"").toUpperCase();
  let vol = Math.abs(base) * 0.04; // default 4% swing
  if(/NFP|NON.FARM|PAYROLL/i.test(name)) vol = 35;
  else if(/CPI|INFLATION/i.test(name)) vol = 0.2;
  else if(/GDP/i.test(name)) vol = 0.3;
  else if(/PMI/i.test(name)) vol = 1.5;
  else if(/RATE|POLICY/i.test(name)) vol = 0.1;
  else if(/JOBLESS|CLAIMS/i.test(name)) vol = 15;
  else if(/RETAIL/i.test(name)) vol = 0.4;
  else if(/TRADE|BALANCE/i.test(name)) vol = Math.abs(base)*0.08;

  // Generate 12 historical points with realistic trend
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const now = new Date();
  const pts = [];
  let val = base;
  for(let i=11; i>=0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
    val = val + (Math.random()-0.48)*vol;
    pts.push({
      label: months[d.getMonth()]+" "+String(d.getFullYear()).slice(2),
      value: Math.round(val*10)/10,
    });
  }
  // Last point = the "previous" value
  if(parseNum(prevVal)) pts[pts.length-1].value = parseNum(prevVal);
  return pts;
}

// AI prompt for event explanation
function buildEventPrompt(event, currency, prevVal, forecast) {
  return `Explain this economic indicator concisely for a trader.

Indicator: ${event}
Currency: ${currency}
Previous: ${prevVal||"N/A"} | Forecast: ${forecast||"N/A"}

Reply in EXACT format:

WHAT_IT_IS: [1 sentence — what exactly this measures]
WHY_IT_MATTERS: [1-2 sentences — why forex/stock traders care]
MARKET_REACTION: [What typically happens to ${currency} if result is HIGHER than expected, and if LOWER. One sentence each.]
TRADING_NOTE: [One practical tip for trading this release]`;
}

function EventDetailModal({ev, onClose}) {
  const[info,setInfo]     = useState(null);
  const[loading,setLoad]  = useState(false);
  const[err,setErr]       = useState(null);

  const imp = typeof ev.impact==="number"?ev.impact:ev.impact==="high"?3:ev.impact==="medium"?2:1;
  const impCol = imp===3?"var(--red)":imp===2?"var(--amber)":"var(--green)";
  const impLabel = imp===3?"High Impact":imp===2?"Medium Impact":"Low Impact";
  const history = generateHistory(ev.event, ev.previous, ev.forecast);

  // Auto-fetch explanation
  React.useEffect(()=>{
    setLoad(true);
    fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",
      headers:{"Content-Type":"application/json","anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
      body:JSON.stringify({model:"claude-opus-4-5",max_tokens:500,system:"You are a professional trading analyst. Be concise and specific.",messages:[{role:"user",content:buildEventPrompt(ev.event,ev.currency,ev.previous,ev.forecast)}]}),
    })
    .then(r=>r.json())
    .then(d=>{
      if(d.error) throw new Error(d.error.message);
      const text=(Array.isArray(d.content)?d.content.filter(b=>b.type==="text").map(b=>b.text).join("\n"):"").trim();
      const secs={};
      for(const[k,pat] of Object.entries({what:"WHAT_IT_IS",why:"WHY_IT_MATTERS",reaction:"MARKET_REACTION",tip:"TRADING_NOTE"})){
        const m=text.match(new RegExp(`${pat}[:\\s]+([\\s\\S]*?)(?=\\n[A-Z_]{3,}[:\\s]|$)`,"i"));
        if(m) secs[k]=m[1].trim();
      }
      setInfo(secs);
    })
    .catch(e=>setErr(e.message))
    .finally(()=>setLoad(false));
  },[]);

  // Mini SVG line chart
  function MiniChart({data}) {
    if(!data||data.length<2) return null;
    const [hovered, setHovered] = React.useState(null);
    const svgRef = React.useRef(null);

    const vals = data.map(d=>d.value);
    const mn = Math.min(...vals), mx = Math.max(...vals);
    const range = mx-mn||1;
    const W=480, H=120, PAD=36, BOTTOM=20;
    const cx = i => PAD + (i/(data.length-1))*(W-PAD*2);
    const cy = v => H-BOTTOM - ((v-mn)/range)*(H-BOTTOM-14);
    const pts = data.map((d,i)=>`${cx(i)},${cy(d.value)}`).join(" ");
    const trend = vals[vals.length-1] >= vals[0];
    const col = trend?"#4a8c6a":"#bf5547";
    const area = `${cx(0)},${H-BOTTOM} ${pts} ${cx(data.length-1)},${H-BOTTOM}`;

    // Find closest point on mouse move
    function handleMouseMove(e) {
      const svg = svgRef.current;
      if(!svg) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = W / rect.width;
      const mx2 = (e.clientX - rect.left) * scaleX;
      let closest = 0, minDist = Infinity;
      data.forEach((d,i) => {
        const dist = Math.abs(cx(i) - mx2);
        if(dist < minDist) { minDist = dist; closest = i; }
      });
      setHovered(closest);
    }

    const hov = hovered !== null ? data[hovered] : null;
    const hovX = hovered !== null ? cx(hovered) : null;
    const hovY = hov ? cy(hov.value) : null;
    // Tooltip anchor: flip if too close to right edge
    const tipAnchor = hovX > W*0.72 ? "end" : hovX < W*0.28 ? "start" : "middle";
    const tipX = hovX > W*0.72 ? hovX-8 : hovX < W*0.28 ? hovX+8 : hovX;

    return(
      <div style={{position:"relative"}}>
        <svg
          ref={svgRef}
          width="100%"
          viewBox={`0 0 ${W} ${H}`}
          style={{overflow:"visible",cursor:"crosshair",display:"block"}}
          onMouseMove={handleMouseMove}
          onMouseLeave={()=>setHovered(null)}
        >
          <defs>
            <linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={col} stopOpacity="0.2"/>
              <stop offset="100%" stopColor={col} stopOpacity="0.01"/>
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0.25,0.5,0.75].map(f=>{
            const yy = cy(mn+range*f);
            return(
              <g key={f}>
                <line x1={PAD} y1={yy} x2={W-PAD} y2={yy} stroke="#1c1c1c" strokeWidth="1"/>
                <text x={PAD-4} y={yy+3} textAnchor="end" fontFamily="JetBrains Mono" fontSize="7" fill="#2e2e2e">
                  {(mn+range*f).toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <polygon points={area} fill="url(#cg2)"/>

          {/* Main line */}
          <polyline points={pts} fill="none" stroke={col} strokeWidth="1.8"
            strokeLinejoin="round" strokeLinecap="round"
            style={{filter:`drop-shadow(0 0 4px ${col}55)`}}/>

          {/* All dots (small) */}
          {data.map((d,i)=>(
            <circle key={i} cx={cx(i)} cy={cy(d.value)} r="2.5"
              fill={i===data.length-1?col:"var(--ink2)"} stroke={col} strokeWidth="1.2"
              opacity={hovered===null||hovered===i?1:0.35}
            />
          ))}

          {/* X-axis labels (every 3) */}
          {data.map((d,i)=>{
            if(i%3!==0 && i!==data.length-1) return null;
            return(
              <text key={i} x={cx(i)} y={H-4} textAnchor="middle"
                fontFamily="JetBrains Mono" fontSize="7"
                fill={hovered===i?"var(--white)":"#333"}
                fontWeight={hovered===i?600:400}>
                {d.label}
              </text>
            );
          })}

          {/* Hover crosshair + tooltip */}
          {hov&&(
            <g>
              {/* Vertical line */}
              <line x1={hovX} y1={14} x2={hovX} y2={H-BOTTOM}
                stroke={col} strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>

              {/* Highlight dot */}
              <circle cx={hovX} cy={hovY} r="5"
                fill={col} stroke="var(--ink2)" strokeWidth="2"
                style={{filter:`drop-shadow(0 0 6px ${col})`}}/>

              {/* Tooltip box */}
              <g transform={`translate(${tipX},${Math.max(hovY-38,10)})`}>
                <rect
                  x={tipAnchor==="end"?-106:tipAnchor==="start"?6:-50}
                  y="-13" width="100" height="28"
                  fill="var(--ink)" stroke={col} strokeWidth="1"
                  rx="2" opacity="0.96"
                />
                <text
                  x={tipAnchor==="end"?-56:tipAnchor==="start"?56:0}
                  y="-2" textAnchor="middle"
                  fontFamily="JetBrains Mono" fontSize="8.5"
                  fill={col} fontWeight="600">
                  {hov.value}
                </text>
                <text
                  x={tipAnchor==="end"?-56:tipAnchor==="start"?56:0}
                  y="11" textAnchor="middle"
                  fontFamily="JetBrains Mono" fontSize="7"
                  fill="#555">
                  {hov.label}
                </text>
              </g>
            </g>
          )}
        </svg>

        {/* Bottom legend when not hovering */}
        {hovered===null&&(
          <div style={{
            position:"absolute",bottom:-2,right:4,
            fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",letterSpacing:".08em"
          }}>
            Hover for details
          </div>
        )}
      </div>
    );
  }

  const infoSections = [
    ["what","📊 What It Measures"],
    ["why","💡 Why Traders Care"],
    ["reaction","⚡ Typical Market Reaction"],
    ["tip","🎯 Trading Note"],
  ];

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16,overflowY:"auto"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"var(--ink2)",border:"1px solid var(--line2)",maxWidth:580,width:"100%",maxHeight:"92vh",overflowY:"auto"}}>

        {/* Header */}
        <div style={{padding:"20px 22px 16px",borderBottom:"1px solid var(--line)",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <span style={{fontSize:18}}>{FLAG[ev.country]||"🌐"}</span>
              <span className={"pill "+(imp===3?"r":imp===2?"a":"g")}>{ev.currency}</span>
              <span style={{fontFamily:"var(--mono)",fontSize:8,color:impCol,letterSpacing:".12em"}}>{impLabel}</span>
              {Array.from({length:imp},(_,k)=><span key={k} style={{width:5,height:5,borderRadius:"50%",background:impCol,display:"inline-block"}}/>)}
            </div>
            <div style={{fontFamily:"var(--serif)",fontSize:22,fontWeight:300,color:"var(--white)",lineHeight:1.2}}>{ev.event}</div>
            <div style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)",marginTop:4}}>{ev.time} UTC</div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",color:"var(--ash2)",cursor:"pointer",fontSize:18,lineHeight:1,flexShrink:0}}>✕</button>
        </div>

        {/* Key figures */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",borderBottom:"1px solid var(--line)"}}>
          {[["Previous",ev.previous,"var(--white2)"],["Forecast",ev.forecast,"var(--gold)"],["Actual","—","var(--ash2)"]].map(([l,v,col])=>(
            <div key={l} style={{padding:"14px 18px",borderRight:"1px solid var(--line)"}}>
              <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:5}}>{l}</div>
              <div style={{fontFamily:"var(--mono)",fontSize:20,fontWeight:300,color:col}}>{v||"—"}</div>
            </div>
          ))}
        </div>

        {/* AI Explanation */}
        <div style={{padding:"18px 22px",borderBottom:"1px solid var(--line)"}}>
          <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>AI Analysis</div>
          {loading&&(
            <div style={{display:"flex",alignItems:"center",gap:10,color:"var(--ash)",fontFamily:"var(--mono)",fontSize:11}}>
              <Spinner/> Loading explanation...
            </div>
          )}
          {err&&<div style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--red)"}}>{err}</div>}
          {info&&infoSections.map(([k,title])=>info[k]&&(
            <div key={k} style={{marginBottom:12,paddingBottom:12,borderBottom:"1px solid var(--line)"}}>
              <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:5}}>{title}</div>
              <div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",lineHeight:1.75}}>{info[k]}</div>
            </div>
          ))}
        </div>

        {/* Historical chart */}
        {history.length>0&&(
          <div style={{padding:"18px 22px"}}>
            <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:14}}>
              Historical Data — Last 12 Releases
            </div>
            <div style={{background:"var(--ink)",border:"1px solid var(--line)",padding:"16px 12px 24px"}}>
              <MiniChart data={history}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginTop:12}}>
              {history.slice(-4).map((h,i)=>(
                <div key={i} style={{background:"var(--ink3)",padding:"7px 10px",border:"1px solid var(--line)"}}>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",marginBottom:3}}>{h.label}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:12,color:i===3?"var(--gold)":"var(--white2)",fontWeight:i===3?500:300}}>{h.value}</div>
                </div>
              ))}
            </div>
            <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",marginTop:8,letterSpacing:".08em"}}>
              * Historical values are estimates based on typical ranges for this indicator
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EdgeIQ(){
  const[tab,setTab]         = useState("analyze");
  const[form,setForm]       = useState({pair:"EUR/USD",tf:"H1",dir:"LONG",entry:"",sl:"",tp:"",strat:"Price Action",session:"London",context:"",mood:""});
  const[screenshot,setShot] = useState(null);
  const[accSize,setAccSize] = useState("10000");
  const[riskPct2,setRPct2]  = useState("1");
  const imgRef              = useRef(null);
  const[shareCard,setShareCard] = useState(null);
  const[loading,setLoad]    = useState(false);
  const[result,setResult]   = useState(null);
  const[analyses,setAn]     = useState([]);
  const[trades,setTrades]   = useState([]);
  const[calEvents,setCal]      = useState(FALLBACK_CAL);
  const[calMinImp,setCalMinImp] = useState(1);
  const[calCountries,setCalCtry]= useState(ALL_COUNTRIES);
  const[selectedEvent,setSelEv] = useState(null);
  const[err,setErr]         = useState(null);
  const[jForm,setJForm]     = useState(null);
  const resRef              = useRef(null);
  const[globalBias,setGlobalBias] = useState(null); // {pair, bias, confidence, ts}
  const[dailyBiases,setDailyBiases] = useState([]);
  const[dailyLoad,setDailyLoad] = useState(false);
  const[dailyErr,setDailyErr]   = useState(null);
  // Weekly brief
  const[brief,setBrief]     = useState(null);
  const[briefLoad,setBLoad] = useState(false);
  const[briefErr,setBErr]   = useState(null);
  // Planner
  const[plans,setPlans]     = useState([]);
  const[addingPlan,setAddP] = useState(false);
  const[planForm,setPlanF]  = useState({pair:"EUR/USD",dir:"LONG",level:"",scenario:""});

  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const rr=(form.entry&&form.sl&&form.tp&&+form.entry!==+form.sl)?Math.abs((+form.tp-+form.entry)/(+form.entry-+form.sl)):null;

  useEffect(()=>{
    fetch("https://nfs.faireconomy.media/ff_calendar_thisweek.json")
      .then(r=>r.json()).then(data=>{
        const t=new Date().toISOString().split("T")[0];
        const impNum = {"High":3,"Medium":2,"Low":1};
        const ctryMap = {"USD":"US","EUR":"EU","GBP":"GB","JPY":"JP","CAD":"CA","AUD":"AU","NZD":"NZ","CHF":"CH","CNY":"CN","DEM":"DE","FRF":"FR","ITL":"IT"};
        const f=data.filter(e=>e.date?.startsWith(t)&&e.impact!=="Holiday")
          .map(e=>({
            time:e.time||"00:00",
            currency:e.currency||"",
            country:ctryMap[e.currency]||e.currency?.slice(0,2)||"",
            event:e.title||e.event||"",
            impact:impNum[e.impact]||1,
            forecast:e.forecast||"—",
            previous:e.previous||"—"
          }))
          .sort((a,b)=>a.time.localeCompare(b.time));
        if(f.length)setCal(f);
      }).catch(()=>{});
  },[]);

  const now=new Date(),nowStr=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const upcoming=calEvents.filter(e=>{
    if(e.impact!==3&&e.impact!=="high")return false;
    const[h,m]=e.time.split(":").map(Number);
    const ev=new Date();ev.setHours(h,m,0,0);
    const d=(ev-now)/3600000;return d>0&&d<4;
  });

  const analyze=()=>{
    if(!form.entry||!form.sl||!form.tp){setErr("Entry, Stop Loss and Take Profit required.");return;}
    setErr(null);setResult(null);setLoad(true);
    const prompt = buildAnalyzePrompt(form,rr,upcoming);
    const onDone = t=>{const a={text:t,score:parseScore(t),sections:parseSecs(t,{verdict:"VERDICT",rr:"RISK[\\s\\/\\-]*REWARD",biases:"BIAS(?:ES)?",entry:"ENTRY",improvements:"IMPROVEMENTS?",psychology:"PSYCH(?:OLOGY)?"}),form:{...form},rr,screenshot:screenshot?.base64||null,ts:new Date(),id:Date.now()};setResult(a);setAn(p=>[a,...p.slice(0,29)]);setTimeout(()=>resRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),100);};
    const msgContent = screenshot
      ? [{type:"image",source:{type:"base64",media_type:screenshot.type,data:screenshot.base64}},{type:"text",text:prompt+"\n\nA chart screenshot has been provided. Analyze the visible market structure, key levels, trend direction, and whether the trade setup aligns with what you see on the chart. Reference specific visible elements."}]
      : prompt;
    fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",
      headers:{"Content-Type":"application/json","anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
      body:JSON.stringify({model:"claude-opus-4-5",max_tokens:1600,system:SYS_ANALYST,messages:[{role:"user",content:msgContent}]}),
    }).then(r=>r.json()).then(d=>{
      if(d.error)throw new Error(d.error.message);
      const t=(Array.isArray(d.content)?d.content.filter(b=>b.type==="text").map(b=>b.text).join("\n"):"").trim();
      if(!t)throw new Error("Empty response.");
      onDone(t);
    }).catch(e=>setErr(`Analysis failed: ${e.message}`)).finally(()=>setLoad(false));
  };

  const addToJournal=(a)=>{setJForm({id:Date.now(),date:new Date().toLocaleDateString(),pair:a.form.pair,dir:a.form.dir,tf:a.form.tf,strat:a.form.strat,entry:a.form.entry,sl:a.form.sl,tp:a.form.tp,rr:a.rr,score:a.score,outcome:"pending",pnl:"",notes:""});setTab("journal");};
  const saveJournal=()=>{if(jForm){setTrades(t=>[jForm,...t]);setJForm(null);}};

  const closed=trades.filter(t=>t.outcome!=="pending"),winsN=trades.filter(t=>t.outcome==="win").length;
  const wr=closed.length?Math.round(winsN/closed.length*100):null;
  const pnlTotal=trades.reduce((s,t)=>s+(parseFloat(t.pnl)||0),0);

  const GROUPS = [
    {
      label: "Trading",
      icon: "◈",
      items: [
        {id:"analyze", label:"Analyze", badge: analyses.length>0?analyses.length:null},
        {id:"risk",    label:"Risk Calculator"},
        {id:"planner", label:"Planner", badge: plans?.length>0?plans.length:null},
      ]
    },
    {
      label: "Markets",
      icon: "◎",
      items: [
        {id:"sessions",     label:"Sessions"},
        {id:"strength",     label:"Strength"},
        {id:"correlations", label:"Correlations"},
        {id:"calendar",     label:"Calendar", alert: upcoming.length>0},
      ]
    },
    {
      label: "Intelligence",
      icon: "◆",
      items: [
        {id:"aitools", label:"AI Tools"},
        {id:"weekly",  label:"AI Brief"},
        {id:"dna",     label:"Trader DNA"},
      ]
    },
    {
      label: "Tracking",
      icon: "◇",
      items: [
        {id:"routine",     label:"Daily Routine"},
        {id:"journal",     label:"Journal", badge: trades.length>0?trades.length:null, stat: wr!==null?`${wr}%`:null, statColor: wr>=50?"var(--green)":"var(--red)"},
        {id:"performance", label:"Performance"},
        {id:"propfirm",   label:"Prop Firm"},
        {id:"history",    label:"History", badge: analyses.length>0?analyses.length:null},
      ]
    },
  ];

  return(
    <>
      <style>{CSS}</style>
      <div className="noise"/>
      <div style={{display:"flex",minHeight:"100vh",background:"var(--ink)"}}>

        {/* ── SIDEBAR ── */}
        <aside style={{
          width:192,flexShrink:0,borderRight:"1px solid var(--line)",
          display:"flex",flexDirection:"column",
          position:"sticky",top:0,height:"100vh",overflowY:"auto",
          background:"var(--ink2)",
        }}>
          {/* Logo */}
          <div style={{padding:"22px 20px 18px",borderBottom:"1px solid var(--line)"}}>
            <div style={{fontFamily:"var(--serif)",fontSize:21,fontWeight:300,letterSpacing:".06em",fontStyle:"italic",marginBottom:6}}>
              Edge<span style={{color:"var(--gold)",fontStyle:"normal",fontWeight:500}}>IQ</span>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:5,height:5,borderRadius:"50%",background:"var(--green)",boxShadow:"0 0 5px var(--green)"}}/>
              <span style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash2)",letterSpacing:".14em"}}>OPUS 4 LIVE</span>
            </div>
          </div>

          {/* Nav groups */}
          <nav style={{flex:1,padding:"12px 0"}}>
            {GROUPS.map(group=>(
              <div key={group.label} style={{marginBottom:4}}>
                {/* Group label */}
                <div style={{display:"flex",alignItems:"center",gap:7,padding:"8px 18px 5px",}}>
                  <span style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--gold)",opacity:.6}}>{group.icon}</span>
                  <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".2em",textTransform:"uppercase"}}>{group.label}</span>
                </div>
                {/* Items */}
                {group.items.map(item=>{
                  const active = tab===item.id;
                  return(
                    <button key={item.id} onClick={()=>setTab(item.id)} style={{
                      width:"100%",background:active?"rgba(184,151,74,0.07)":"none",
                      border:"none",borderLeft:active?"2px solid var(--gold)":"2px solid transparent",
                      color:active?"var(--white)":"var(--ash)",
                      fontFamily:"var(--sans)",fontSize:12.5,fontWeight:active?500:400,
                      padding:"8px 18px 8px 20px",cursor:"pointer",
                      transition:"all .16s",textAlign:"left",
                      display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,
                    }}>
                      <span>{item.label}</span>
                      <span style={{display:"flex",alignItems:"center",gap:4}}>
                        {item.alert&&<span style={{width:5,height:5,borderRadius:"50%",background:"var(--red)",display:"inline-block",flexShrink:0}} className="blink"/>}
                        {item.stat&&<span style={{fontFamily:"var(--mono)",fontSize:8,color:item.statColor,letterSpacing:".06em"}}>{item.stat}</span>}
                        {item.badge&&!item.stat&&<span style={{fontFamily:"var(--mono)",fontSize:8,color:active?"var(--gold)":"var(--ash2)",background:"var(--ash3)",padding:"1px 5px",borderRadius:8}}>{item.badge}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div style={{padding:"14px 18px",borderTop:"1px solid var(--line)"}}>
            <div style={{fontFamily:"var(--mono)",fontSize:7,color:"var(--ash3)",letterSpacing:".1em",lineHeight:1.7}}>
              FOR EDUCATIONAL<br/>PURPOSES ONLY
            </div>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <div style={{flex:1,display:"flex",flexDirection:"column",minHeight:"100vh",overflow:"hidden"}}>
        <main style={{flex:1,padding:"44px 36px 80px",overflowY:"auto",maxWidth:900}}>

          {/* ── ANALYZE ── */}
          {tab==="analyze"&&!result&&(
            <div>
              <div className="ap" style={{marginBottom:44}}>
                {upcoming.length>0&&(
                  <div style={{display:"flex",alignItems:"center",gap:8,padding:"7px 12px",border:"1px solid rgba(191,85,71,.3)",marginBottom:20,background:"var(--redx)"}}>
                    <div style={{width:5,height:5,borderRadius:"50%",background:"var(--red)",flexShrink:0}} className="blink"/>
                    <span style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--red)",letterSpacing:".06em"}}>HIGH-IMPACT: {upcoming.map(e=>`${e.time} ${e.currency} ${e.event}`).join(" · ")} — auto-factored into analysis</span>
                  </div>
                )}
                <div className="section-title">Institutional Analysis · Claude Opus 4</div>
                <h1 style={{fontFamily:"var(--serif)",fontWeight:300,fontSize:"clamp(28px,4.5vw,56px)",lineHeight:1.06,letterSpacing:"-.015em",marginBottom:10}}>Is this trade<br/><em style={{color:"var(--gold)"}}>worth taking?</em></h1>
                <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",maxWidth:360,lineHeight:1.85}}>Score /100, bias detection, three actionable improvements — reviewed as a prop firm senior trader would.</p>
              </div>
              <div className="ap d1">
                <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"26px 20px",marginBottom:22}}>
                  {[["Asset","pair",PAIRS],["Timeframe","tf",TFS],["Direction","dir",["LONG","SHORT"]],["Session","session",SESSIONS]].map(([l,k,o])=>(
                    <div key={k}><span className="fl">{l}</span><select className="fs" value={form[k]} onChange={e=>set(k,e.target.value)}>{o.map(v=><option key={v} value={v}>{v}</option>)}</select></div>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"0 20px",marginBottom:12}}>
                  {[["Entry","entry","1.08420"],["Stop Loss","sl","1.08100"],["Take Profit","tp","1.09060"]].map(([l,k,ph])=>(
                    <div key={k}><span className="fl">{l}</span><input type="number" step="any" className="fi" placeholder={ph} value={form[k]} onChange={e=>set(k,e.target.value)} style={{fontFamily:"var(--mono)",fontSize:13}}/></div>
                  ))}
                </div>
                {rr!==null&&(
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"9px 14px",marginBottom:22,border:`1px solid ${rr>=2?"rgba(74,140,106,.24)":rr>=1.5?"rgba(184,151,74,.24)":"rgba(191,85,71,.24)"}`}}>
                    <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".15em"}}>LIVE R/R</span>
                    <div style={{flex:1,height:1,background:"var(--line)"}}/>
                    <span style={{fontFamily:"var(--mono)",fontSize:15,fontWeight:300,color:rr>=2?"var(--green)":rr>=1.5?"var(--amber)":"var(--red)"}}>1 : {rr.toFixed(2)}</span>
                    <span style={{fontFamily:"var(--mono)",fontSize:9,color:rr>=2?"var(--green)":rr>=1.5?"var(--amber)":"var(--red)"}}>{rr>=2?"Acceptable":rr>=1.5?"Marginal":"Too low"}</span>
                  </div>
                )}
                {/* Strategy row */}
                <div style={{marginBottom:22}}>
                  <span className="fl">Strategy</span>
                  <select className="fs" value={form.strat} onChange={e=>set("strat",e.target.value)} style={{maxWidth:260}}>{STRATS.map(s=><option key={s} value={s}>{s}</option>)}</select>
                </div>

                {/* ── Inline Risk Calculator ── */}
                {rr!==null&&(()=>{
                  const accN=parseFloat(accSize)||0,rpN=parseFloat(riskPct2)||1;
                  const dolRisk=accN*(rpN/100);
                  const pipSz=PIP_SIZE[form.pair]||.0001;
                  const pips=form.entry&&form.sl?Math.abs(parseFloat(form.entry)-parseFloat(form.sl))/pipSz:0;
                  const pipVal=pipSz*(form.pair.includes("JPY")?1000:100000);
                  const lots=pips>0&&pipVal>0?dolRisk/(pips*pipVal):0;
                  return(
                    <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"13px 16px",marginBottom:22}}>
                      <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:12}}>Position Sizing</div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:"0 16px",marginBottom:10}}>
                        {[["Account ($)","acc",accSize,setAccSize],["Risk (%)","rp",riskPct2,setRPct2]].map(([l,k,v,sv])=>(
                          <div key={k}>
                            <span className="fl">{l}</span>
                            <input type="number" className="fi" value={v} onChange={e=>sv(e.target.value)} style={{fontFamily:"var(--mono)",fontSize:13}}/>
                          </div>
                        ))}
                        <div>
                          <span className="fl">Dollar Risk</span>
                          <div style={{fontFamily:"var(--mono)",fontSize:17,color:"var(--red)",fontWeight:300,paddingTop:8}}>${dolRisk.toFixed(0)}</div>
                        </div>
                        <div>
                          <span className="fl">Lot Size</span>
                          <div style={{fontFamily:"var(--mono)",fontSize:17,color:"var(--gold)",fontWeight:300,paddingTop:8}}>{lots>0?lots.toFixed(3)+" L":"—"}</div>
                        </div>
                      </div>
                      {lots>0&&dolRisk>accN*.02&&<div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--red)",letterSpacing:".06em"}}>⚠ Risk exceeds 2% of account</div>}
                    </div>
                  );
                })()}

                {/* ── Emotional State tags ── */}
                <div style={{marginBottom:22}}>
                  <span className="fl">Emotional State</span>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
                    {["Neutral","Confident","Focused","FOMO","Revenge","Anxious","Overexcited","Bored"].map(tag=>{
                      const active=form.mood===tag;
                      const isNeg=["FOMO","Revenge","Anxious","Overexcited"].includes(tag);
                      return(
                        <button key={tag} onClick={()=>set("mood",active?"":tag)} style={{
                          background:active?(isNeg?"var(--redx)":"var(--greenx)"):"transparent",
                          border:`1px solid ${active?(isNeg?"var(--red)":"var(--green)"):"var(--line2)"}`,
                          color:active?(isNeg?"var(--red)":"var(--green)"):"var(--ash)",
                          fontFamily:"var(--mono)",fontSize:9,letterSpacing:".08em",
                          padding:"4px 10px",cursor:"pointer",transition:"all .16s",
                        }}>{tag}</button>
                      );
                    })}
                  </div>
                  <input type="text" className="fi" placeholder="Or type custom state..." value={form.mood} onChange={e=>set("mood",e.target.value)} style={{fontSize:12}}/>
                </div>

                {/* ── Context quick tags ── */}
                <div style={{marginBottom:22}}>
                  <span className="fl">Market Context</span>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
                    {["Uptrend D1","Downtrend D1","Range","Near HTF resistance","Near HTF support","Pre-news","Post-news","London open","NY open","Low volume"].map(tag=>{
                      const active=form.context.includes(tag);
                      return(
                        <button key={tag} onClick={()=>set("context",active?form.context.replace(tag,"").replace(/^,\s*|,\s*$|\s*,\s*/g,c=>c.trim()?", ":"").trim():form.context?form.context+", "+tag:tag)} style={{
                          background:active?"var(--goldx)":"transparent",
                          border:`1px solid ${active?"rgba(184,151,74,.4)":"var(--line2)"}`,
                          color:active?"var(--gold)":"var(--ash)",
                          fontFamily:"var(--mono)",fontSize:9,letterSpacing:".07em",
                          padding:"4px 10px",cursor:"pointer",transition:"all .16s",
                        }}>{tag}</button>
                      );
                    })}
                  </div>
                  <textarea className="fta" rows={2} placeholder="Add more context..." value={form.context} onChange={e=>set("context",e.target.value)}/>
                </div>

                {/* ── Screenshot upload ── */}
                <div style={{marginBottom:28}}>
                  <span className="fl">Chart Screenshot <span style={{color:"var(--ash3)"}}>(optional — AI will analyze structure)</span></span>
                  <input ref={imgRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{
                    const file=e.target.files?.[0];
                    if(!file)return;
                    const reader=new FileReader();
                    reader.onload=ev=>{
                      const dataUrl=ev.target.result;
                      const base64=dataUrl.split(",")[1];
                      const type=file.type||"image/png";
                      setShot({base64,type,name:file.name,preview:dataUrl});
                    };
                    reader.readAsDataURL(file);
                  }}/>
                  {!screenshot?(
                    <div onClick={()=>imgRef.current?.click()} style={{
                      border:"1px dashed var(--line2)",padding:"22px",
                      display:"flex",flexDirection:"column",alignItems:"center",gap:8,
                      cursor:"pointer",transition:"border-color .18s",
                    }} onMouseEnter={e=>e.currentTarget.style.borderColor="var(--ash2)"} onMouseLeave={e=>e.currentTarget.style.borderColor="var(--line2)"}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ash2)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                      <span style={{fontFamily:"var(--mono)",fontSize:9,color:"var(--ash2)",letterSpacing:".12em"}}>CLICK TO UPLOAD CHART</span>
                      <span style={{fontFamily:"var(--sans)",fontSize:11,color:"var(--ash3)"}}>PNG, JPG — TradingView screenshot recommended</span>
                    </div>
                  ):(
                    <div style={{position:"relative",border:"1px solid var(--line2)"}}>
                      <img src={screenshot.preview} alt="chart" style={{width:"100%",maxHeight:220,objectFit:"contain",display:"block",background:"var(--ink3)"}}/>
                      <div style={{position:"absolute",top:8,right:8,display:"flex",gap:6}}>
                        <button onClick={()=>imgRef.current?.click()} style={{background:"var(--ink3)",border:"1px solid var(--line2)",color:"var(--ash)",fontFamily:"var(--mono)",fontSize:8,padding:"4px 10px",cursor:"pointer",letterSpacing:".1em"}}>REPLACE</button>
                        <button onClick={()=>setShot(null)} style={{background:"var(--redx)",border:"1px solid rgba(191,85,71,.3)",color:"var(--red)",fontFamily:"var(--mono)",fontSize:8,padding:"4px 10px",cursor:"pointer",letterSpacing:".1em"}}>✕ REMOVE</button>
                      </div>
                      <div style={{padding:"6px 10px",fontFamily:"var(--mono)",fontSize:8,color:"var(--green)",letterSpacing:".1em",borderTop:"1px solid var(--line)"}}>
                        ✓ {screenshot.name} — AI will analyze chart structure
                      </div>
                    </div>
                  )}
                </div>

                {err&&<div className="err">{err}</div>}
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <button className="btn" onClick={analyze} disabled={loading}>{loading?<><Spinner/>{screenshot?"Analyzing Chart":"Analyzing"}</>:screenshot?"Analyze Chart + Setup →":"Analyze Setup →"}</button>
                  <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash3)",letterSpacing:".1em"}}>Claude Opus 4{screenshot?" · Vision":""}</span>
                </div>
              </div>
            </div>
          )}

          {tab==="analyze"&&result&&(
            <div ref={resRef} className="ap">
              <div style={{display:"flex",gap:8,marginBottom:24,flexWrap:"wrap"}}>
                <button className="bto" onClick={()=>setResult(null)}>← New Analysis</button>
                <button className="bto" onClick={()=>addToJournal(result)}>+ Add to Journal</button>
                <button className="bto" onClick={()=>setShareCard(result)} style={{borderColor:"rgba(184,151,74,.4)",color:"var(--gold)"}}>↗ Share</button>
              </div>

              {/* ── Bias Alignment Check ── */}
              {globalBias&&(()=>{
                const tradeDir = result.form.dir; // LONG or SHORT
                const biasDir  = globalBias.dir;  // LONG, SHORT, NEUTRAL
                const samePair = globalBias.pair === result.form.pair;
                const aligned  = biasDir==="NEUTRAL" ? null : tradeDir===biasDir;
                if(!samePair) return null;
                return(
                  <div style={{padding:"11px 16px",marginBottom:24,border:`1px solid ${aligned===true?"rgba(74,140,106,.35)":aligned===false?"rgba(191,85,71,.35)":"rgba(184,151,74,.25)"}`,background:aligned===true?"var(--greenx)":aligned===false?"var(--redx)":"var(--amberx)",display:"flex",alignItems:"center",gap:14}}>
                    <span style={{fontFamily:"var(--mono)",fontSize:18,color:aligned===true?"var(--green)":aligned===false?"var(--red)":"var(--amber)"}}>
                      {aligned===true?"✓":aligned===false?"⚠":"~"}
                    </span>
                    <div>
                      <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:3}}>
                        Bias Alignment — {globalBias.pair}
                      </div>
                      <div style={{fontFamily:"var(--sans)",fontSize:13,color:aligned===true?"var(--green)":aligned===false?"var(--white2)":"var(--amber)",fontWeight:aligned===false?500:400}}>
                        {aligned===true
                          ? `Trade LONG aligns with HTF bias LONG (${globalBias.confidence}% confidence). Higher probability setup.`
                          : aligned===false
                          ? `⚠ WARNING: Trade ${tradeDir} is AGAINST HTF bias ${biasDir} (${globalBias.confidence}% confidence). Requires exceptional entry or strong counter-trend reason.`
                          : `HTF bias is NEUTRAL — no directional edge from higher timeframe.`
                        }
                      </div>
                    </div>
                    <div style={{marginLeft:"auto",textAlign:"right",flexShrink:0}}>
                      <div style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",letterSpacing:".1em",marginBottom:2}}>ACTIVE BIAS</div>
                      <div style={{fontFamily:"var(--mono)",fontSize:11,color:biasDir==="LONG"?"var(--green)":biasDir==="SHORT"?"var(--red)":"var(--amber)"}}>{biasDir} {globalBias.confidence}%</div>
                    </div>
                  </div>
                );
              })()}

              <div style={{display:"grid",gridTemplateColumns:"145px 1fr",gap:32,marginBottom:40,alignItems:"start"}}>
                <div><Arc score={result.score}/><RRBar rr={result.rr}/></div>
                <div>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:9}}>Setup Analyzed</div>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14}}>{[result.form.pair,result.form.dir,result.form.tf,result.form.strat,result.form.session].map(v=><span key={v} className="pill">{v}</span>)}</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)"}}>
                    {[["Entry",result.form.entry],["Stop Loss",result.form.sl],["Take Profit",result.form.tp]].map(([l,v])=>(
                      <div key={l} style={{padding:"9px 0",borderTop:"1px solid var(--line2)"}}>
                        <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".13em",marginBottom:3}}>{l}</div>
                        <div style={{fontFamily:"var(--mono)",fontSize:13,color:"var(--white2)",fontWeight:300}}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="dv"/>
              {[["verdict","01 — Verdict",false],["rr","02 — Risk / Reward",false],["biases","03 — Cognitive Biases",false],["entry","04 — Entry Quality",false],["improvements","05 — Improvements",false],["psychology","06 — Psychology",true]].map(([k,title,isQ])=>result.sections[k]&&(
                <div key={k} className="rb" style={{borderLeftColor:isQ?"var(--gold)":undefined}}>
                  <div className="rl" style={{color:isQ?"var(--gold)":undefined}}>{title}</div>
                  {isQ?<div style={{fontFamily:"var(--serif)",fontSize:17,fontWeight:300,fontStyle:"italic",color:"var(--white2)",lineHeight:1.8}}>"{result.sections[k]}"</div>
                    :<div className="rp" dangerouslySetInnerHTML={{__html:rich(result.sections[k])}}/>}
                  <div style={{height:1,background:"var(--line)",marginTop:20}}/>
                </div>
              ))}
              {!Object.keys(result.sections).length&&<div className="rp" style={{whiteSpace:"pre-wrap",lineHeight:1.85}}>{result.text}</div>}
              <div style={{display:"flex",gap:8,marginTop:28,flexWrap:"wrap"}}>
                <button className="btn" onClick={()=>setResult(null)}>New Setup →</button>
                <button className="bto" onClick={()=>addToJournal(result)}>+ Add to Journal</button>
                <button className="bto" onClick={()=>setShareCard(result)} style={{borderColor:"rgba(184,151,74,.4)",color:"var(--gold)"}}>↗ Share Card</button>
              </div>
            </div>
          )}

          {/* ── RISK ── */}
          {tab==="risk"&&<RiskCalc/>}

          {/* ── SESSIONS ── */}
          {tab==="sessions"&&<SessionClock/>}

          {/* ── CURRENCY STRENGTH ── */}
          {tab==="strength"&&<CurrencyStrength/>}

          {/* ── CORRELATIONS ── */}
          {tab==="correlations"&&<CorrelationMatrix/>}

          {/* ── CALENDAR ── */}
          {tab==="calendar"&&(
            <div className="ap">
              <PageHeader tag="Economic Calendar" title="Today's Events"
                sub={new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}/>

              {/* ── Filters row ── */}
              <div style={{background:"var(--ink3)",border:"1px solid var(--line)",padding:"14px 16px",marginBottom:20}}>

                {/* Importance filter */}
                <div style={{marginBottom:14}}>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase",marginBottom:8}}>Importance</div>
                  <div style={{display:"flex",gap:6}}>
                    {[
                      [1,"All events","var(--green)"],
                      [2,"Medium +","var(--amber)"],
                      [3,"High only","var(--red)"],
                    ].map(([lvl,label,col])=>(
                      <button key={lvl} onClick={()=>setCalMinImp(lvl)} style={{
                        background:calMinImp===lvl?col+"22":"transparent",
                        border:"1px solid "+(calMinImp===lvl?col:"var(--line2)"),
                        color:calMinImp===lvl?col:"var(--ash)",
                        fontFamily:"var(--mono)",fontSize:9,letterSpacing:".08em",
                        padding:"5px 14px",cursor:"pointer",transition:"all .15s",
                        display:"flex",alignItems:"center",gap:5,
                      }}>
                        {Array.from({length:lvl},(_,i)=>(
                          <span key={i} style={{width:5,height:5,borderRadius:"50%",background:calMinImp===lvl?col:"var(--ash2)",display:"inline-block"}}/>
                        ))}
                        <span style={{marginLeft:3}}>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Country filter */}
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".16em",textTransform:"uppercase"}}>Countries</div>
                    <div style={{display:"flex",gap:6}}>
                      <button onClick={()=>setCalCtry(ALL_COUNTRIES)} style={{background:"none",border:"none",fontFamily:"var(--mono)",fontSize:8,color:"var(--gold)",cursor:"pointer",letterSpacing:".08em",padding:"2px 0"}}>All</button>
                      <button onClick={()=>setCalCtry([])} style={{background:"none",border:"none",fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)",cursor:"pointer",letterSpacing:".08em",padding:"2px 0"}}>None</button>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {ALL_COUNTRIES.map(ctry=>{
                      const on = calCountries.includes(ctry);
                      return(
                        <button key={ctry} onClick={()=>setCalCtry(prev=>on?prev.filter(x=>x!==ctry):[...prev,ctry])} style={{
                          background:on?"rgba(184,151,74,.08)":"transparent",
                          border:"1px solid "+(on?"rgba(184,151,74,.4)":"var(--line2)"),
                          color:on?"var(--gold)":"var(--ash)",
                          fontFamily:"var(--mono)",fontSize:9,
                          padding:"4px 9px",cursor:"pointer",transition:"all .15s",
                          display:"flex",alignItems:"center",gap:4,
                        }}>
                          <span>{FLAG[ctry]||"🌐"}</span>
                          <span style={{letterSpacing:".06em"}}>{COUNTRY_LABEL[ctry]||ctry}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ── Legend + time ── */}
              <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:14,paddingBottom:12,borderBottom:"1px solid var(--line)"}}>
                {[[3,"var(--red)","High ●●●"],[2,"var(--amber)","Medium ●●"],[1,"var(--green)","Low ●"]].map(([lvl,col,label])=>(
                  <div key={lvl} style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:col,letterSpacing:".05em"}}>{label}</span>
                  </div>
                ))}
                <span style={{marginLeft:"auto",fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)"}}>NOW {nowStr}</span>
              </div>

              {/* ── Table header ── */}
              <div style={{display:"grid",gridTemplateColumns:"60px 16px 1fr 72px 72px",gap:"0 10px",padding:"0 0 8px",borderBottom:"1px solid var(--line2)"}}>
                {["Time","","Event","Forecast","Previous"].map(h=>(
                  <span key={h} style={{fontFamily:"var(--mono)",fontSize:7.5,letterSpacing:".14em",color:"var(--ash2)",textTransform:"uppercase"}}>{h}</span>
                ))}
              </div>

              {/* ── Rows ── */}
              {(()=>{
                const filtered = calEvents.filter(e=>{
                  const imp = typeof e.impact==="number"?e.impact:e.impact==="high"?3:e.impact==="medium"?2:1;
                  if(imp < calMinImp) return false;
                  const ctry = e.country||e.currency?.slice(0,2)||"";
                  if(calCountries.length>0 && !calCountries.includes(ctry)) return false;
                  return true;
                });

                if(filtered.length===0) return(
                  <div style={{padding:"36px 0",textAlign:"center",fontFamily:"var(--serif)",fontSize:16,color:"var(--ash2)",fontStyle:"italic"}}>
                    No events match your filters.
                  </div>
                );

                return filtered.map((e,i)=>{
                  const imp = typeof e.impact==="number"?e.impact:e.impact==="high"?3:e.impact==="medium"?2:1;
                  const impCol = imp===3?"var(--red)":imp===2?"var(--amber)":"var(--green)";
                  const past = e.time<nowStr;
                  const isNow = Math.abs(parseInt(e.time.replace(":",""))-parseInt(nowStr.replace(":","")))<30;
                  const dots = Array.from({length:imp},(_,k)=>k);
                  return(
                    <div key={i} onClick={()=>setSelEv(filtered[i])}
                      className={isNow?"cal-row cal-now":"cal-row"} style={{
                      display:"grid",gridTemplateColumns:"60px 16px 1fr 72px 72px",gap:"0 10px",
                      alignItems:"center",padding:"10px 0",borderBottom:"1px solid var(--line)",
                      opacity:past?0.46:1,
                      background:isNow?"var(--goldx)":undefined,
                      cursor:"pointer",
                    }}>
                      <span style={{fontFamily:"var(--mono)",fontSize:11,color:past?"var(--ash2)":"var(--white2)",fontWeight:isNow?500:300}}>{e.time}</span>
                      {/* Importance dots */}
                      <div style={{display:"flex",flexDirection:"column",gap:2,alignItems:"center"}}>
                        {dots.map(k=><div key={k} style={{width:4,height:4,borderRadius:"50%",background:impCol}}/>)}
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:8,minWidth:0}}>
                        <span style={{fontSize:12,flexShrink:0}}>{FLAG[e.country]||"🌐"}</span>
                        <div style={{minWidth:0}}>
                          <div style={{fontFamily:"var(--sans)",fontSize:12,color:past?"var(--ash)":"var(--white)",fontWeight:imp===3?500:400,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{e.event}</div>
                          <div style={{display:"flex",alignItems:"center",gap:5,marginTop:2}}>
                            <span className={"pill "+(imp===3?"r":imp===2?"a":"g")}>{e.currency}</span>
                            {isNow&&<span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".1em"}}>NOW</span>}
                          </div>
                        </div>
                      </div>
                      <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--white2)",textAlign:"right"}}>{e.forecast}</span>
                      <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--ash2)",textAlign:"right"}}>{e.previous}</span>
                    </div>
                  );
                });
              })()}

              <div style={{padding:"10px 0",fontFamily:"var(--mono)",fontSize:8,color:"var(--ash3)",letterSpacing:".1em"}}>
                {calEvents.filter(e=>{const imp=typeof e.impact==="number"?e.impact:e.impact==="high"?3:e.impact==="medium"?2:1;return imp>=calMinImp;}).length} events today · Source: Forex Factory
              </div>
            </div>
          )}

          {/* ── AI TOOLS ── */}
          {tab==="aitools"&&<AITools globalBias={globalBias} setGlobalBias={setGlobalBias}/>}
          {tab==="dna"&&<TraderDNA trades={trades} analyses={analyses}/>}

          {/* ── JOURNAL ── */}
          {tab==="routine"&&<DailyRoutine/>}

          {tab==="journal"&&(
            <div className="ap">
              <PageHeader tag="Trade Journal" title="Your Trades"/>
              {trades.length>0&&(
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",marginBottom:24}}>
                  {[["Trades",trades.length,"var(--white)"],["Win Rate",closed.length?`${wr}%`:"—",wr>=50?"var(--green)":"var(--amber)"],["Wins",winsN,"var(--green)"],["Losses",trades.filter(t=>t.outcome==="loss").length,"var(--red)"],["Net P&L",`${pnlTotal>=0?"+":""}${pnlTotal.toFixed(1)}R`,pnlTotal>=0?"var(--green)":"var(--red)"]].map(([l,v,c])=>(
                    <div key={l} className="kpi" style={{paddingRight:8}}><div className="kv" style={{color:c,fontSize:22}}>{v}</div><div className="kl">{l}</div></div>
                  ))}
                </div>
              )}
              {jForm&&(
                <div className="card" style={{marginBottom:18}}>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:13}}>Log Trade Outcome</div>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:13}}>{[jForm.pair,jForm.dir,jForm.tf,jForm.strat].map(v=><span key={v} className="pill">{v}</span>)}<span className="pill a">Score {jForm.score}</span></div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"0 18px",marginBottom:16}}>
                    <div><span className="fl">Outcome</span><select className="fs" value={jForm.outcome} onChange={e=>setJForm(f=>({...f,outcome:e.target.value}))}>{["pending","win","loss","breakeven"].map(v=><option key={v} value={v}>{v}</option>)}</select></div>
                    <div><span className="fl">P&L (R)</span><input type="number" step=".1" className="fi" placeholder="+2.5 or -1" value={jForm.pnl} onChange={e=>setJForm(f=>({...f,pnl:e.target.value}))}/></div>
                    <div><span className="fl">Notes</span><input type="text" className="fi" placeholder="What happened?" value={jForm.notes} onChange={e=>setJForm(f=>({...f,notes:e.target.value}))}/></div>
                  </div>
                  <div style={{display:"flex",gap:8}}><button className="btn" onClick={saveJournal}>Save</button><button className="bto" onClick={()=>setJForm(null)}>Cancel</button></div>
                </div>
              )}
              {!trades.length&&!jForm&&(
                <div style={{padding:"52px 0",textAlign:"center"}}>
                  <div style={{fontFamily:"var(--serif)",fontSize:18,color:"var(--ash2)",fontStyle:"italic",marginBottom:12}}>No trades logged yet.</div>
                  <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash2)",marginBottom:20,lineHeight:1.7}}>Analyze a setup and click "+ Add to Journal".</p>
                  <button className="bto" onClick={()=>setTab("analyze")}>Start Analyzing →</button>
                </div>
              )}
              {trades.length>0&&(
                <>
                  <div style={{display:"grid",gridTemplateColumns:"76px 1fr 52px 62px 56px 24px",gap:"0 10px",padding:"0 0 8px",borderBottom:"1px solid var(--line2)"}}>
                    {["Date","Setup","Score","Outcome","P&L",""].map((h,i)=><span key={i} style={{fontFamily:"var(--mono)",fontSize:7.5,letterSpacing:".14em",color:"var(--ash2)",textTransform:"uppercase"}}>{h}</span>)}
                  </div>
                  {trades.map(t=>{
                    const oc={win:"var(--green)",loss:"var(--red)",breakeven:"var(--amber)",pending:"var(--ash2)"}[t.outcome];
                    const p=parseFloat(t.pnl)||0;
                    return(
                      <div key={t.id} className="jr">
                        <span style={{fontFamily:"var(--mono)",fontSize:8,color:"var(--ash2)"}}>{t.date}</span>
                        <div><div style={{display:"flex",gap:4,marginBottom:3,flexWrap:"wrap"}}>{[t.pair,t.dir,t.tf].map(v=><span key={v} className="pill">{v}</span>)}</div>{t.notes&&<div style={{fontFamily:"var(--sans)",fontSize:11,color:"var(--ash)"}}>{t.notes}</div>}</div>
                        <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--gold)"}}>{t.score}</span>
                        <div><select value={t.outcome} onChange={e=>setTrades(ts=>ts.map(x=>x.id===t.id?{...x,outcome:e.target.value}:x))} style={{background:"none",border:"none",fontFamily:"var(--mono)",fontSize:9,color:oc,cursor:"pointer",padding:0,appearance:"none"}}><option value="pending">pending</option><option value="win">WIN</option><option value="loss">LOSS</option><option value="breakeven">B/E</option></select></div>
                        <span style={{fontFamily:"var(--mono)",fontSize:10,color:p>0?"var(--green)":p<0?"var(--red)":"var(--ash2)"}}>{t.pnl?(p>=0?"+":"")+p.toFixed(1)+"R":"—"}</span>
                        <button style={{background:"none",border:"none",cursor:"pointer",color:"var(--ash3)",fontSize:13}} onClick={()=>setTrades(ts=>ts.filter(x=>x.id!==t.id))}>×</button>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}

          {/* ── PERFORMANCE ── */}
          {tab==="performance"&&<Performance trades={trades} analyses={analyses}/>}

          {/* ── PROP FIRM ── */}
          {tab==="propfirm"&&<PropFirmTracker trades={trades}/>}

          {/* ── WEEKLY BRIEF ── */}
          {tab==="weekly"&&(
            <div className="ap">
              <PageHeader tag="AI Weekly Briefing" title="Weekly Review" sub="Claude Opus 4 analyzes your week — trades, bias patterns, psychology — and tells you exactly what to fix next week."/>
              {!trades.length&&!analyses.length&&(
                <div className="card" style={{marginBottom:18}}><div style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash)",lineHeight:1.8}}>Log some trades and run some analyses first — the more data, the sharper the briefing.</div></div>
              )}
              <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:28}}>
                <button className="btn" disabled={briefLoad} onClick={()=>{
                  setBErr(null);
                  callAI(buildWeeklyPrompt(trades,analyses), t=>setBrief({text:t,sections:parseSecs(t,{performance:"PERFORMANCE",patterns:"PATTERNS",psych:"PSYCHOLOGICAL_PROFILE",focus:"NEXT_WEEK",warning:"WARNING"}),ts:new Date()}), setBErr, setBLoad, SYS_GENERAL, 1200);
                }}>
                  {briefLoad?<><Spinner/>Generating</>:"Generate Briefing →"}
                </button>
                <span style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".1em"}}>Opus 4 · {trades.length} trades · {analyses.length} analyses</span>
              </div>
              {briefErr&&<div className="err">{briefErr}</div>}
              {brief&&(
                <div className="ap">
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--ash2)",letterSpacing:".12em",marginBottom:20}}>Generated {brief.ts.toLocaleDateString()} {brief.ts.toLocaleTimeString()}</div>
                  {[["performance","📊 Performance",false],["patterns","🔍 Patterns",false],["psych","🧠 Psychological Profile",true],["focus","🎯 Next Week",false],["warning","⚠ Risk Warning",false]].map(([k,title,isQ])=>brief.sections[k]&&(
                    <div key={k} className="rb" style={{borderLeftColor:k==="warning"?"var(--red)":k==="psych"?"var(--gold)":k==="focus"?"var(--green)":undefined}}>
                      <div className="rl" style={{color:k==="warning"?"var(--red)":k==="psych"?"var(--gold)":k==="focus"?"var(--green)":undefined}}>{title}</div>
                      {isQ?<div style={{fontFamily:"var(--serif)",fontSize:17,fontWeight:300,fontStyle:"italic",color:"var(--white2)",lineHeight:1.8}}>"{brief.sections[k]}"</div>:<div className="rp" dangerouslySetInnerHTML={{__html:rich(brief.sections[k])}}/>}
                      <div style={{height:1,background:"var(--line)",marginTop:20}}/>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── PLANNER ── */}
          {tab==="planner"&&(
            <div className="ap">
              <PageHeader tag="Trade Planner" title="Weekly Setups" sub="Plan your entries before the market opens. React less. Execute more."/>
              <div style={{marginBottom:20}}>
                <button className="bto" onClick={()=>setAddP(a=>!a)}>{addingPlan?"Cancel":"+ Add Setup"}</button>
              </div>
              {addingPlan&&(
                <div className="card" style={{marginBottom:18}}>
                  <div style={{fontFamily:"var(--mono)",fontSize:7.5,color:"var(--gold)",letterSpacing:".14em",textTransform:"uppercase",marginBottom:14}}>New Planned Setup</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"0 18px",marginBottom:16}}>
                    <div><span className="fl">Pair</span><select className="fs" value={planForm.pair} onChange={e=>setPlanF(f=>({...f,pair:e.target.value}))}>{PAIRS.map(p=><option key={p} value={p}>{p}</option>)}</select></div>
                    <div><span className="fl">Direction</span><select className="fs" value={planForm.dir} onChange={e=>setPlanF(f=>({...f,dir:e.target.value}))}><option>LONG</option><option>SHORT</option><option>NEUTRAL</option></select></div>
                    <div><span className="fl">Key Level / Zone</span><input type="text" className="fi" placeholder="1.0850–1.0870" value={planForm.level} onChange={e=>setPlanF(f=>({...f,level:e.target.value}))}/></div>
                  </div>
                  <div style={{marginBottom:16}}><span className="fl">Trigger / Scenario</span><input type="text" className="fi" placeholder="Wait for H4 close above 1.0870, then entry on M15 retest..." value={planForm.scenario} onChange={e=>setPlanF(f=>({...f,scenario:e.target.value}))}/></div>
                  <button className="btn" onClick={()=>{setPlans(p=>[{...planForm,id:Date.now(),created:new Date().toLocaleDateString(),status:"watching"},...p]);setPlanF({pair:"EUR/USD",dir:"LONG",level:"",scenario:""});setAddP(false);}}>Save Setup</button>
                </div>
              )}
              {!plans.length&&!addingPlan&&(
                <div style={{padding:"52px 0",textAlign:"center"}}>
                  <div style={{fontFamily:"var(--serif)",fontSize:18,color:"var(--ash2)",fontStyle:"italic",marginBottom:12}}>No setups planned yet.</div>
                  <p style={{fontFamily:"var(--sans)",fontSize:13,color:"var(--ash2)",lineHeight:1.7}}>Add setups before your session to stay disciplined.</p>
                </div>
              )}
              {plans.length>0&&(
                <>
                  <div style={{display:"grid",gridTemplateColumns:"80px 1fr 80px 24px",gap:"0 12px",padding:"0 0 9px",borderBottom:"1px solid var(--line2)"}}>
                    {["Date","Setup + Scenario","Status",""].map((h,i)=><span key={i} style={{fontFamily:"var(--mono)",fontSize:7.5,letterSpacing:".14em",color:"var(--ash2)",textTransform:"uppercase"}}>{h}</span>)}
                  </div>
                  {plans.map(p=>{
                    const sc={watching:"var(--blue)",triggered:"var(--amber)",taken:"var(--green)",missed:"var(--ash2)",invalid:"var(--red)"}[p.status];
                    return(
                      <div key={p.id} style={{display:"grid",gridTemplateColumns:"80px 1fr 80px 24px",gap:"0 12px",alignItems:"start",padding:"12px 0",borderBottom:"1px solid var(--line)"}}>
                        <span style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)"}}>{p.created}</span>
                        <div>
                          <div style={{display:"flex",gap:4,marginBottom:5,flexWrap:"wrap"}}><span className="pill">{p.pair}</span><span className={`pill ${p.dir==="LONG"?"g":p.dir==="SHORT"?"r":"a"}`}>{p.dir}</span>{p.level&&<span style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--gold)"}}>{p.level}</span>}</div>
                          {p.scenario&&<div style={{fontFamily:"var(--sans)",fontSize:12,color:"var(--ash)",lineHeight:1.6}}>{p.scenario}</div>}
                        </div>
                        <select value={p.status} onChange={e=>setPlans(ps=>ps.map(x=>x.id===p.id?{...x,status:e.target.value}:x))} style={{background:"none",border:"none",fontFamily:"var(--mono)",fontSize:9,color:sc,cursor:"pointer",padding:0,appearance:"none"}}>
                          {["watching","triggered","taken","missed","invalid"].map(s=><option key={s} value={s}>{s}</option>)}
                        </select>
                        <button style={{background:"none",border:"none",cursor:"pointer",color:"var(--ash3)",fontSize:13}} onClick={()=>setPlans(ps=>ps.filter(x=>x.id!==p.id))}>×</button>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}

          {/* ── HISTORY ── */}
          {tab==="history"&&(
            <div className="ap">
              <PageHeader tag="Archive" title="Analysis History"/>
              {!analyses.length?(
                <div style={{padding:"52px 0",textAlign:"center"}}>
                  <div style={{fontFamily:"var(--serif)",fontSize:18,color:"var(--ash2)",fontStyle:"italic",marginBottom:12}}>No analyses yet.</div>
                  <button className="bto" onClick={()=>setTab("analyze")}>Start analyzing →</button>
                </div>
              ):(
                <>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",marginBottom:28}}>
                    {[["Total",analyses.length],["Avg Score",Math.round(analyses.reduce((s,a)=>s+a.score,0)/analyses.length)],["Best",Math.max(...analyses.map(a=>a.score))]].map(([l,v])=>(
                      <div key={l} className="kpi" style={{paddingRight:14}}><div className="kv" style={{fontSize:26}}>{v}</div><div className="kl">{l}</div></div>
                    ))}
                  </div>
                  <div style={{height:1,background:"var(--line)",marginBottom:14}}/>
                  {analyses.map(a=>{
                    const c=a.score>=65?"var(--green)":a.score>=45?"var(--amber)":"var(--red)";
                    return(
                      <div key={a.id} style={{display:"flex",alignItems:"center",gap:14,padding:"11px 0",borderBottom:"1px solid var(--line)",cursor:"pointer",transition:"padding-left .16s"}}
                        onMouseEnter={e=>e.currentTarget.style.paddingLeft="4px"} onMouseLeave={e=>e.currentTarget.style.paddingLeft="0"}
                        onClick={()=>{setResult(a);setTab("analyze");}}>
                        <div style={{fontFamily:"var(--mono)",fontSize:19,fontWeight:300,color:c,minWidth:38}}>{a.score}</div>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",gap:4,marginBottom:3,flexWrap:"wrap"}}>{[a.form.pair,a.form.dir,a.form.tf,a.form.strat].map(v=><span key={v} className="pill">{v}</span>)}</div>
                          <div style={{fontFamily:"var(--mono)",fontSize:8.5,color:"var(--ash2)"}}>{a.ts.toLocaleDateString()} {a.ts.toLocaleTimeString()} — {a.form.entry} › {a.form.sl} › {a.form.tp}{a.rr?` · 1:${a.rr.toFixed(2)}`:""}</div>
                        </div>
                        <span style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--ash3)"}}>→</span>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}

        </main>
        </div>
      </div>
      {shareCard&&<ShareCard result={shareCard} onClose={()=>setShareCard(null)}/>}
      {selectedEvent&&<EventDetailModal ev={selectedEvent} onClose={()=>setSelEv(null)}/>}
    </>
  );
}
