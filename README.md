# HelixSolution.co.ke
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Helix Solution: M-Pesa payout fee calculator</title>
<meta name="description" content="Helix Solution helps Kenyan online sellers see what they keep from every M-Pesa sale. Payout fee calculator and profit simulator in US dollars.">
<meta property="og:title" content="Helix Solution">
<meta property="og:description" content="Know what you keep from every M-Pesa sale.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Instrument+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#f6f6fb;--surface:#fff;--ink:#1c2050;--muted:#586084;--line:#d9dbea;--accent:#2b4eff;--onaccent:#fff;--mint:#d3f4e6;--onmint:#0f4a36;--cost:#9aa3c7;--other:#d9b57a;--bad:#b3402a;--gain:#14876a;--loss:#b3402a;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#10122b;--surface:#191c42;--ink:#eceefc;--muted:#a0a8d0;--line:#2d3163;--accent:#7f95ff;--onaccent:#10122b;--mint:#16403a;--onmint:#aef0d4;--cost:#5a638f;--other:#c79a55;--bad:#ef8a73;--gain:#4cc9a2;--loss:#ef8a73;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#10122b;--surface:#191c42;--ink:#eceefc;--muted:#a0a8d0;--line:#2d3163;--accent:#7f95ff;--onaccent:#10122b;--mint:#16403a;--onmint:#aef0d4;--cost:#5a638f;--other:#c79a55;--bad:#ef8a73;--gain:#4cc9a2;--loss:#ef8a73;color-scheme:dark}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.55;font-variant-numeric:tabular-nums}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 0}
.logo{display:flex;align-items:center;gap:8px;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-weight:800;font-size:1.25rem;letter-spacing:-.02em}
.logo svg{width:26px;height:26px}
.btn{display:inline-block;background:var(--accent);color:var(--onaccent);text-decoration:none;padding:12px 20px;border-radius:8px;border:0;font:inherit;font-weight:600;cursor:pointer}
.btn.small{padding:8px 14px;font-size:.9rem}
a:focus-visible,input:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
h1{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-weight:800;font-size:clamp(2.1rem,6vw,3.3rem);line-height:1.03;letter-spacing:-.035em;margin:28px 0 14px}
.sub{font-size:1.08rem;color:var(--muted);margin:0 0 26px;max-width:56ch}
h2{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:1.6rem;letter-spacing:-.025em;margin:0 0 18px}
h3{font-size:.95rem;margin:20px 0 8px}
.calc{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
label{display:block;font-size:.85rem;color:var(--muted)}
input{width:100%;margin-top:4px;padding:10px 12px;font:inherit;font-size:1rem;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px}
.out{margin-top:20px;padding-top:6px;border-top:1px solid var(--line)}
.keep{background:var(--mint);color:var(--onmint);border-radius:8px;padding:14px 16px;margin-top:14px}
.keep small{display:block;font-size:.82rem}
.keep b{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:2.2rem;letter-spacing:-.02em}
.bar{display:flex;height:20px;border-radius:4px;overflow:hidden;margin:16px 0 8px;background:var(--line)}
.bar div{height:100%;transition:width .25s}
.legend{list-style:none;margin:0;padding:0}
.legend li,.row{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px dashed var(--line);font-size:.92rem}
.legend li:first-child{border-top:0}
.dot{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:8px}
.row{border-top:1px solid var(--line)}
.warn{color:var(--bad);font-weight:600;margin:10px 0 0}
.note{color:var(--muted);font-size:.82rem;margin-top:14px}
section{padding:36px 0;border-top:1px solid var(--line);margin-top:36px}
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;counter-reset:s}
.steps li{counter-increment:s;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px}
.steps li::before{content:counter(s);display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--onaccent);font-weight:700;margin-bottom:10px}
.steps b{display:block;margin-bottom:4px}
.steps span{color:var(--muted);font-size:.95rem}
footer{padding:26px 0 48px;color:var(--muted);font-size:.85rem;border-top:1px solid var(--line)}
@media (max-width:640px){.grid,.steps{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.bar div{transition:none}}

nav{display:flex;gap:4px;flex-wrap:wrap}
nav a{color:var(--muted);text-decoration:none;padding:7px 11px;border-radius:8px;font-size:.92rem}
nav a[aria-current="page"]{background:var(--mint);color:var(--onmint);font-weight:600}
.view[hidden]{display:none}
.g3{grid-template-columns:repeat(3,1fr)}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:8px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
.card small{display:block;color:var(--muted);font-size:.82rem}
.card b{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:1.65rem;letter-spacing:-.02em}
.card.key{background:var(--mint);color:var(--onmint);border-color:transparent}
.card.key small{color:var(--onmint)}
.neg{color:var(--loss)}.pos{color:var(--gain)}
.chart{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px;margin-top:12px}
.chart svg{display:block;width:100%;height:auto}
.chart svg text{fill:var(--muted);font-size:11px;font-family:inherit}
.key-row{display:flex;gap:16px;font-size:.85rem;color:var(--muted);margin-top:8px;flex-wrap:wrap}
.sw{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:6px 0 0}
.tile{display:block;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:18px;text-decoration:none;color:var(--ink)}
.tile b{display:block;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:1.2rem;margin-bottom:4px}
.tile span{color:var(--muted);font-size:.95rem}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
table.cmp{width:100%;min-width:540px;border-collapse:collapse;font-size:.88rem}
table.cmp th{text-align:left;color:var(--muted);font-weight:600;padding:6px 8px;border-bottom:1px solid var(--line)}
table.cmp td{padding:8px;border-bottom:1px dashed var(--line)}
.pre{font:inherit;font-weight:600;color:var(--onmint);background:var(--mint);border:0;border-radius:6px;padding:5px 10px;cursor:pointer}
.pre:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.cta{display:flex;gap:10px;flex-wrap:wrap}
@media (max-width:640px){.g3{grid-template-columns:1fr 1fr}.cards,.tiles{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
<header>
<a href="#home" style="color:inherit;text-decoration:none"><span class="logo"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 2c0 8 14 8 14 11s-14 3-14 11"/><path d="M20 2c0 8-14 8-14 11s14 3 14 11" stroke="var(--accent)"/></svg>Helix Solution</span></a>
<nav aria-label="Main"><a href="#home" data-v="home">Home</a><a href="#calculator" data-v="calculator">Calculator</a><a href="#simulator" data-v="simulator">Simulator</a></nav>
</header>

<div class="view" id="view-home">
<h1>Know what you keep from every M-Pesa sale.</h1>
<p class="sub">Helix Solution helps Kenyan online sellers collect payments with M-Pesa. Work out the fees on a single sale, or test whether the whole business makes money.</p>
<div class="cta"><a class="btn" href="#calculator">Open the calculator</a><a class="btn ghost" href="#simulator">Open the simulator</a></div>
<section>
<h2>Two tools</h2>
<div class="tiles">
<a class="tile" href="#calculator"><b>Payout fee calculator</b><span>What a seller receives per sale, what Helix earns, and how many sales hit your monthly goal.</span></a>
<a class="tile" href="#simulator"><b>Profit simulator</b><span>Month-by-month projection of sellers, profit and the cash needed before the business pays back.</span></a>
</div>
</section>
<section>
<h2>How it works</h2>
<ol class="steps">
<li><b>Add your product</b><span>Set the price and describe what you sell.</span></li>
<li><b>Share your link</b><span>Post it on WhatsApp, Instagram or TikTok. Customers pay with M-Pesa.</span></li>
<li><b>Track and get paid</b><span>See each sale and your balance, then receive your payout.</span></li>
</ol>
</section>

<section id="contact">
<h2>Talk to Helix Solution</h2>
<p class="sub" style="margin-top:-6px">Tell us what you sell and we will get back to you.</p>
<div class="cta"><a class="btn" href="mailto:marketingnetwork633@gmail.com?subject=Helix%20Solution">Email us</a><a class="btn ghost" href="tel:+254773903266">Call 0773903266</a></div>
</section>
</div>

<div class="view" id="view-calculator" hidden><h1>Payout fee calculator</h1><p class="sub">See what a seller receives per sale and what Helix earns after costs. Everything is in US dollars.</p><div class="calc" id="calc">

<div class="grid">
<label>Sale price (USD)<input id="price" type="number" min="0" step="0.01" value="20"></label>
<label>Sales per month<input id="count" type="number" min="0" step="1" value="1000"></label>
</div>
<h3>Helix fee</h3>
<div class="grid">
<label>Percentage fee (%)<input id="feePct" type="number" min="0" step="0.1" value="4.5"></label>
<label>Fixed fee per sale (USD)<input id="feeFix" type="number" min="0" step="0.05" value="0.50"></label>
</div>
<h3>Costs</h3>
<p class="note" style="margin:0 0 10px">M-Pesa till fee is built in: free up to KES 500, then 0.55%, capped at KES 200 per payment. It is converted using the exchange rate below.</p>
<div class="grid">
<label>Other costs (%): reversals, tax filing, support<input id="otherPct" type="number" min="0" step="0.1" value="1"></label>
<label>Fixed cost per sale (USD): SMS, payout transfers<input id="otherFix" type="number" min="0" step="0.01" value="0.02"></label>
<label>Monthly profit goal (USD)<input id="goal" type="number" min="0" step="100" value="1500"></label>
<label>Exchange rate (KES per 1 USD)<input id="rate" type="number" min="1" step="0.5" value="129"></label>
</div>

<div class="out" aria-live="polite">
<div class="keep"><small>Seller receives per sale</small><b id="payout"></b></div>
<div class="bar" id="bar" role="img" aria-label="Where each sale goes"></div>
<ul class="legend" id="legend"></ul>
<p class="warn" id="warn" hidden></p>
<h3>Per month</h3>
<div class="row"><span>Total sales by sellers</span><b id="volume"></b></div>
<div class="row"><span>Fees collected</span><b id="fees"></b></div>
<div class="row"><span>Helix profit after costs</span><b id="profit"></b></div>
<div class="row"><span>Sales needed to hit the goal</span><b id="needed"></b></div>
</div>
<p class="note">Estimates only. Set the exchange rate to today’s rate. Safaricom’s till fee rules are from the August 2026 tariff update and may change, so check current tariffs. Bank settlement and withdrawals cost extra and are not included.</p>
</div>

</div>

<div class="view" id="view-simulator" hidden><h1>Profit simulator</h1><p class="sub">Project how many sellers you need before Helix makes money. Everything is in US dollars.</p><h2>Growth</h2>
<div class="grid g3">
<label>Starting sellers<input id="s_sellers" type="number" min="0" step="1" value="20"></label>
<label>Net seller growth per month (%)<input id="s_growth" type="number" min="0" step="1" value="15"></label>
<label>Months to simulate<input id="s_months" type="number" min="3" max="36" step="1" value="18"></label>
<label>Sales per seller per month<input id="s_spm" type="number" min="0" step="1" value="30"></label>
<label>Average sale price (USD)<input id="s_price" type="number" min="0" step="0.5" value="20"></label>
<label>Exchange rate (KES per USD)<input id="s_rate" type="number" min="1" step="0.5" value="129"></label>
</div>

<h2>Fees and costs</h2>
<div class="grid g3">
<label>Helix fee (%)<input id="s_feePct" type="number" min="0" step="0.1" value="4.5"></label>
<label>Helix fixed fee per sale (USD)<input id="s_feeFix" type="number" min="0" step="0.05" value="0.50"></label>
<label>Other costs (% of sale)<input id="s_otherPct" type="number" min="0" step="0.1" value="1"></label>
<label>Fixed cost per sale (USD)<input id="s_otherFix" type="number" min="0" step="0.01" value="0.02"></label>
<label>Monthly running costs (USD)<input id="s_fixed" type="number" min="0" step="50" value="1200"></label>
</div>

<h2>Result</h2>
<div class="cards" aria-live="polite">
<div class="card key"><small>Monthly profit turns positive in</small><b id="s_be"></b></div>
<div class="card key"><small>Total cash needed before it pays back</small><b id="s_fund"></b></div>
<div class="card"><small>Monthly profit in the last month</small><b id="s_last"></b></div>
<div class="card"><small>Total profit over the period</small><b id="s_total"></b></div>
<div class="card"><small>Profit per sale after M-Pesa and other costs</small><b id="s_per"></b></div>
<div class="card"><small>Sellers in the last month</small><b id="s_sel"></b></div>
</div>

<div class="chart">
<svg id="s_chart" viewBox="0 0 640 280" role="img" aria-label="Monthly and cumulative profit by month"></svg>
<div class="key-row"><span><span class="sw" style="background:var(--gain)"></span>Monthly profit</span><span><span class="sw" style="background:var(--loss)"></span>Monthly loss</span><span><span class="sw" style="background:var(--accent)"></span>Running total</span></div>
</div>

<h2>Three scenarios</h2>
<p class="sub" style="margin-top:-4px">Same prices and costs as above, with different growth and sales per seller. These are example assumptions. Tap a name to load it into the fields.</p>
<div class="chart" style="overflow-x:auto"><table class="cmp" id="s_cmp"></table></div>

<p class="note">A projection, not a forecast. M-Pesa till fees use Safaricom’s August 2026 rule (free to KES 500, then 0.55%, capped at KES 200) and may change. Bank settlement, taxes, licensing and refunds are not included.</p>
</div>

<footer>Helix Solution is an early idea, not yet a live payment service. Contact: marketingnetwork633@gmail.com</footer>
</div>
<script>

(function(){
var $=function(id){return document.getElementById(id)};
var kes=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
var int=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
function n(id){var v=parseFloat($(id).value);return isFinite(v)&&v>=0?v:0}
function calc(){
var P=n("price"),N=n("count"),fee=P*n("feePct")/100+n("feeFix");
var R=n("rate")||1,pk=P*R,proc=pk<=500?0:Math.min(pk*0.0055,200)/R,other=P*n("otherPct")/100+n("otherFix");
var payout=P-fee,net=fee-proc-other;
$("payout").textContent=kes.format(payout);
var parts=[["Seller payout",payout,"var(--accent)"],["M-Pesa till fee",proc,"var(--cost)"],["Other costs",other,"var(--other)"],["Helix profit",Math.max(net,0),"var(--ink)"]];
var total=parts.reduce(function(s,p){return s+p[1]},0)||1;
$("bar").innerHTML=parts.map(function(p){return '<div style="width:'+(p[1]/total*100)+'%;background:'+p[2]+'"></div>'}).join("");
$("legend").innerHTML=parts.map(function(p){return '<li><span><span class="dot" style="background:'+p[2]+'"></span>'+p[0]+'</span><b>'+kes.format(p[1])+'</b></li>'}).join("");
var w=$("warn");
if(net<0){w.hidden=false;w.textContent="At these numbers Helix loses "+kes.format(-net)+" on every sale. Raise the fee or lower costs."}else{w.hidden=true}
$("volume").textContent=kes.format(P*N);
$("fees").textContent=kes.format(fee*N);
$("profit").textContent=kes.format(net*N);
$("needed").textContent=net>0?int.format(Math.ceil(n("goal")/net)):"Not reachable";
}
document.querySelectorAll("#view-calculator input").forEach(function(i){i.addEventListener("input",calc)});
calc();
})();


(function(){
var $=function(id){return document.getElementById(id)};
var usd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
var usd2=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
var int=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
function n(id){var v=parseFloat($(id).value);return isFinite(v)&&v>=0?v:0}
function money(v){return (v<0?"-":"")+usd.format(Math.abs(v))}
function run(){
var P=n("s_price"),R=n("s_rate")||1,M=Math.min(Math.max(Math.round(n("s_months")),3),36);
var kes=P*R,till=kes<=500?0:Math.min(kes*0.0055,200)/R;
var fee=P*n("s_feePct")/100+n("s_feeFix"),other=P*n("s_otherPct")/100+n("s_otherFix");
var per=fee-till-other;
var sellers=n("s_sellers"),g=n("s_growth")/100,spm=n("s_spm"),fixed=n("s_fixed");
var mp=[],cum=[],acc=0,be=0,min=0,total=0,s=sellers;
for(var m=1;m<=M;m++){
var profit=s*spm*per-fixed;
acc+=profit;mp.push(profit);cum.push(acc);
if(!be&&profit>0)be=m;
if(acc<min)min=acc;
if(m<M)s=s*(1+g);
}
total=acc;
$("s_be").textContent=be?"Month "+be:"Not within "+M+" months";
$("s_fund").textContent=min<0?usd.format(-min):"None";
var last=mp[M-1];
$("s_last").textContent=money(last);$("s_last").className=last<0?"neg":"pos";
$("s_total").textContent=money(total);$("s_total").className=total<0?"neg":"pos";
$("s_per").textContent=usd2.format(per);$("s_per").className=per<0?"neg":"";
$("s_sel").textContent=int.format(s);
draw(mp,cum,M);
compare(sellers,per,fixed,M);
}
var SC=[["Cautious",5,15],["Expected",15,30],["Optimistic",25,50]];
function simulate(s,g,spm,per,fixed,M){
var acc=0,be=0,min=0,last=0;
for(var m=1;m<=M;m++){var p=s*spm*per-fixed;acc+=p;last=p;if(!be&&p>0)be=m;if(acc<min)min=acc;if(m<M)s*=1+g}
return{be:be,min:min,last:last};
}
function compare(sellers,per,fixed,M){
var h='<thead><tr><th>Scenario</th><th>Growth / month</th><th>Sales per seller</th><th>Profit turns positive</th><th>Cash needed</th><th>Last month</th></tr></thead><tbody>';
SC.forEach(function(c,i){
var r=simulate(sellers,c[1]/100,c[2],per,fixed,M);
h+='<tr><td><button type="button" class="pre" data-i="'+i+'">'+c[0]+'</button></td><td>'+c[1]+'%</td><td>'+c[2]+'</td><td>'+(r.be?"Month "+r.be:"Not in "+M+" mo")+'</td><td>'+(r.min<0?usd.format(-r.min):"None")+'</td><td class="'+(r.last<0?"neg":"pos")+'">'+money(r.last)+'</td></tr>';
});
$("s_cmp").innerHTML=h+'</tbody>';
}
function draw(mp,cum,M){
var W=640,H=280,L=58,Rr=10,T=12,B=28,pw=W-L-Rr,ph=H-T-B;
var all=mp.concat(cum,[0]),lo=Math.min.apply(null,all),hi=Math.max.apply(null,all);
if(hi===lo){hi=lo+1}
var y=function(v){return T+(hi-v)/(hi-lo)*ph},bw=pw/M,out="";
out+='<line x1="'+L+'" x2="'+(W-Rr)+'" y1="'+y(0)+'" y2="'+y(0)+'" stroke="var(--line)" stroke-width="1.5"/>';
[hi,lo].forEach(function(v){out+='<text x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+money(v)+'</text>'});
out+='<text x="'+(L-6)+'" y="'+(y(0)+4)+'" text-anchor="end">$0</text>';
mp.forEach(function(v,i){
var x=L+i*bw+bw*.18,w=bw*.64,y0=y(0),y1=y(v);
out+='<rect x="'+x+'" y="'+Math.min(y0,y1)+'" width="'+w+'" height="'+Math.max(Math.abs(y1-y0),1)+'" fill="'+(v<0?"var(--loss)":"var(--gain)")+'" opacity=".85"/>';
if(M<=18||i%2===0)out+='<text x="'+(x+w/2)+'" y="'+(H-8)+'" text-anchor="middle">'+(i+1)+'</text>';
});
var d=cum.map(function(v,i){return (i?"L":"M")+(L+i*bw+bw/2)+" "+y(v)}).join("");
out+='<path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>';
$(
