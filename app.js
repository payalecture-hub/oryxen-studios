const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + Math.round(n).toLocaleString("en-US");

/* ---------- DATA ---------- */
const IMG = (id, w=1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const INDUSTRIES = [
 { id:"cafe", label:"☕ Cafés & Restaurants", title:"Cafés & Restaurants that fill tables, not just feeds",
   result:"Menus that sell, bookings that confirm themselves, and reels regulars share for you. Your café becomes the place people plan around.",
   items:["Menu-first website with QR menus, online ordering & table booking","Reel & photo shoots — latte art, plated dishes, buzzing interiors","Google profile, reviews engine & local SEO that ranks you #1 nearby","Social calendars: daily stories, weekly reels, zero effort for staff"],
   price:"Websites from $1,490 · Shoots from $590/day", img:IMG("1414235077428-338989a2e8c0"), cap:"Warm, appetite-led design — no stock-photo clichés." },
 { id:"realestate", label:"🏠 Real Estate", title:"Real Estate listings that sell the lifestyle first",
   result:"Property pages buyers linger on, lead funnels that qualify before you call, and video tours that book viewings while you sleep.",
   items:["Listings website with search, filters, maps & mortgage calculator","Cinematic photo + drone & walkthrough video shoots","Lead magnets & WhatsApp funnels that reply in seconds","SEO for 'homes for sale in [your city]' + portal syndication"],
   price:"Websites from $2,490 · Video tours from $390/listing", img:IMG("1560518883-ce09059eeffa"), cap:"Listings presented like products — because in the feed, they are." },
 { id:"jewellery", label:"💎 Jewellery", title:"Jewellery brands people gift — and screenshot",
   result:"Product photography that makes gold glow, e-commerce that feels like a boutique, and campaigns timed for weddings, festivals and anniversaries.",
   items:["Luxury e-commerce with secure checkout, EMI & appointment booking","Macro product shoots: sparkle, hallmarks, on-skin stories","Instagram-first content: unboxings, try-ons, festive drops","SEO for bridal sets, solitaires & gifting searches"],
   price:"Stores from $2,990 · Product shoots from $490", img:IMG("1515562141207-7a88fb7ce338"), cap:"Light, metal and skin — shot like heirlooms, sold like fashion." },
 { id:"diamonds", label:"🔷 Diamond Merchants", title:"Diamond merchants trusted across continents",
   result:"A digital showroom with the gravity your trade deserves — certified listings, private appointment flows and B2B credibility that opens doors.",
   items:["Certificate-linked inventory site (GIA/IGI) with 360° stone views","Private enquiry & appointment system for high-value buyers","B2B portal for retailers, exporters & trade partners","Discreet, premium brand identity in print & digital"],
   price:"Showrooms from $3,490 · Custom portals on quote", img:IMG("1605100804763-247f67b3557e"), cap:"Certified, discreet, impeccable — trust at first click." },
 { id:"saas", label:"🚀 SaaS & Startups", title:"SaaS products users actually stick to",
   result:"From landing page to full product: onboarding that activates, dashboards people love opening, and pricing pages that convert trials to revenue.",
   items:["MVP to full SaaS — auth, billing, roles, dashboards, APIs","Product design system & onboarding flows that lift activation","Launch websites with demos, docs & changelog that sell themselves","Growth loops: SEO content, Product Hunt & launch campaigns"],
   price:"MVPs from $7,500 · Landing pages from $1,290", img:IMG("1551288049-bebda4e38f71"), cap:"Dashboards designed like products, not spreadsheets." },
 { id:"retail", label:"🛍️ Retail & E-commerce", title:"Retail & e-commerce built to ring the till",
   result:"Stores that load in a blink, checkout in two taps, and campaigns that bring shoppers back every payday.",
   items:["Shopify / custom storefronts with upsells & abandoned-cart recovery","Seasonal campaign pages: Diwali, Eid, Christmas, Mother's Day","Product video, UGC & influencer content engines","Ads (Meta + Google) managed against ROAS targets"],
   price:"Stores from $1,990 · Ads from $590/mo", img:IMG("1441986300917-64674bd600d8"), cap:"Merchandising that turns browsers into buyers." },
 { id:"salon", label:"✂️ Salons, Clinics & Fitness", title:"Salons, clinics & studios fully booked ahead",
   result:"Booking funnels, before/after content and review engines that keep your chairs, beds and classes full — with no-show reminders built in.",
   items:["Services website with online booking & deposits","Before/after reels, staff spotlights & treatment explainers","Review engine that turns happy clients into Google stars","WhatsApp reminders & rebooking campaigns"],
   price:"Websites from $1,290 · Content days from $490", img:IMG("1560066984-138dadb4c035"), cap:"Booked-out looks good on you." },
 { id:"generic", label:"✨ Any Business", title:"Any business. Anywhere. One studio.",
   result:"Don't see your industry? We've probably already grown someone like you. Tell us the goal — we'll bring the playbook and invent the rest.",
   items:["Brand identity, website & booking/e-commerce flows","SEO + social + ads run as one growth system","Photo, video & reels on a scheduled shoot day","Monthly reporting: rankings, revenue, next moves"],
   price:"Projects from $1,490 · Retainers from $499/mo", img:IMG("1497366216548-37526070297c"), cap:"Bring the ambition. We'll bring everything else." },
];
const SERVICES = [
 {icon:"🚀",title:"SaaS Development",text:"MVPs, dashboards, billing, APIs and admin panels — designed, built and shipped by senior engineers.",from:"from $7,500"},
 {icon:"🌐",title:"Websites & E-commerce",text:"Lightning-fast, search-ready websites and stores for every trade — cafes to diamond merchants.",from:"from $1,490"},
 {icon:"🔍",title:"SEO",text:"Rank where buyers search. Technical fixes, local SEO, content and authority links that compound.",from:"from $499/mo"},
 {icon:"📣",title:"Digital Marketing & Ads",text:"Meta, Google and WhatsApp campaigns managed against revenue targets — reported in plain English.",from:"from $590/mo"},
 {icon:"🎬",title:"Video Shoots & Reels",text:"Product films, property tours, food reels and brand stories — shot, edited and captioned in-house.",from:"from $390/shoot"},
 {icon:"📱",title:"Social Media Handling",text:"We plan, post and reply. Calendars, stories, reels and community — handled end-to-end.",from:"from $399/mo"},
 {icon:"🎨",title:"Brand Identity",text:"Logos, palettes, packaging and guidelines that make every touchpoint unmistakably yours.",from:"from $890"},
 {icon:"✍️",title:"Copywriting & Content",text:"Words that sell: web copy, blogs, ad scripts and captions in your voice — never generic.",from:"from $290"},
 {icon:"💬",title:"WhatsApp & CRM Funnels",text:"Broadcasts, chatbots and follow-up flows that turn enquiries into appointments automatically.",from:"from $490"},
];
const WORK = [
 {cat:"cafe",label:"Café",title:"Brewline Café — rebrand + reels",metric:"+212% weekend bookings",img:IMG("1509042239860-f550ce710b93",900)},
 {cat:"realestate",label:"Real Estate",title:"Skyline Estates — listings platform",metric:"3.4× more qualified leads",img:IMG("1512917774080-9991f1c4c750",900)},
 {cat:"jewellery",label:"Jewellery",title:"Aurum Jewels — festive campaign",metric:"Diwaali drop sold out in 6 days",img:IMG("1611591437281-460bfbe1220a",900)},
 {cat:"diamonds",label:"Diamonds",title:"Meridian Diamonds — B2B portal",metric:"Private appointments +180%",img:IMG("1599643478518-a784e5dc4c8f",900)},
 {cat:"saas",label:"SaaS",title:"Flowdesk — product + launch site",metric:"Trial-to-paid up 41%",img:IMG("1460925895917-afdab827c2e1",900)},
 {cat:"retail",label:"Retail",title:"Northwind Store — e-commerce relaunch",metric:"ROAS 5.2× in 60 days",img:IMG("1472851294608-062f824d29cc",900)},
 {cat:"salon",label:"Salon & Wellness",title:"Lumière Salon — booking engine",metric:"Fully booked 3 weeks ahead",img:IMG("1522337660859-02fbefca4702",900)},
 {cat:"cafe",label:"Café",title:"Saffron Table — menu + ordering",metric:"Online orders 38% of revenue",img:IMG("1517248135467-4c7edcad34c4",900)},
 {cat:"saas",label:"SaaS",title:"PulseHR — dashboard redesign",metric:"Activation +27%",img:IMG("1551434678-e076c223a692",900)},
];
const TESTIMONIALS = [
 {quote:"\"Oryxen rebuilt our site, shot our menu and now run our Instagram. Weekend bookings doubled — and I haven't touched a post in months.\"",name:"Priya Nair",role:"Owner, Brewline Café"},
 {quote:"\"Our listings went from PDFs in WhatsApp to a proper platform with video tours. Qualified leads tripled; nonsense calls disappeared.\"",name:"Daniel Mercer",role:"Director, Skyline Estates"},
 {quote:"\"They understand jewellery. The macro shots, the festive timing, the trust signals — our Diwali collection sold out in six days.\"",name:"Ananya Mehta",role:"Founder, Aurum Jewels"},
 {quote:"\"As diamond merchants, discretion matters. Oryxen built a portal our buyers and trade partners take seriously across three countries.\"",name:"Rajesh Khanna",role:"MD, Meridian Diamonds"},
 {quote:"\"One team for product, site and launch marketing. Our MVP shipped in nine weeks and trials converted 41% better after the redesign.\"",name:"Sarah Kim",role:"CEO, Flowdesk"},
];
const PLANS = [
 {name:"Essential",price:499,tag:"Get found",features:["<b>SEO</b> essentials + Google profile","<b>12 posts/mo</b> — we handle posting","Monthly report in plain English","Email support"]},
 {name:"Growth",price:999,tag:"Most popular",featured:true,features:["Everything in Essential, plus:","<b>Ads management</b> (Meta/Google)","<b>2 shoot days</b> + reels quarterly","WhatsApp broadcasts & review engine","Priority support"]},
 {name:"Dominate",price:1999,tag:"Own your market",features:["Everything in Growth, plus:","Weekly content & shoot days","Full-funnel campaigns vs revenue targets","Dedicated growth manager","Same-day support"]},
];
const FAQS = [
 {q:"How fast can we launch?",a:"A focused website usually launches in 3–5 weeks; first design concept in 7 days. SaaS MVPs typically ship in 8–12 weeks depending on scope. Rush timelines are available — the estimator above shows the impact."},
 {q:"Do you really do everything in-house?",a:"Yes — design, development, copywriting, photography, video and marketing sit in one team. That's why your site, reels and ads all feel like the same brand, and why hand-offs never drop the ball."},
 {q:"I'm a café / jeweller / agent — will you get my industry?",a:"We've served 18+ industries including cafés, real estate, jewellery and diamond merchants. Every project starts with industry research: your buyers, your seasonality, your competitors."},
 {q:"What does a shoot day look like?",a:"We plan shot lists around your bestselling products/services, bring lighting and styling, and deliver edited photos + reels within days — ready to post. You just keep running the business."},
 {q:"Can you take over our social media completely?",a:"Completely. We plan the calendar, create and post content, reply to comments/DMs within agreed hours, and report monthly. You approve the plan once a month — that's it."},
 {q:"What if I only need one thing?",a:"Perfectly fine. Many clients start with a website or a single shoot day, then add SEO and social when they see results. No lock-ins; retainers can pause or cancel anytime."},
];
const EST_SERVICES = [
 {id:"website",label:"Website / Store",base:1490},
 {id:"saas",label:"SaaS Product",base:7500},
 {id:"branding",label:"Brand Identity",base:890},
 {id:"seo",label:"SEO Setup",base:690},
 {id:"shoot",label:"Photo/Video Shoot Day",base:590},
 {id:"social",label:"Social Media Launch",base:490},
 {id:"ads",label:"Ads Setup",base:590},
 {id:"copy",label:"Copywriting",base:390},
];
const BASE_BY_INDUSTRY = {cafe:1490, realestate:2490, jewellery:2990, diamonds:3490, saas:7500, retail:1990, salon:1290, generic:1490};

/* ---------- MENU ---------- */
const menuBtn=$("#menuBtn"), nav=$("#nav");
menuBtn.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}});

/* ---------- HERO canvas particles ---------- */
const cv=$("#heroCanvas"), ctx=cv.getContext("2d");
let pts=[], W,H; const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function sizeCanvas(){const r=cv.parentElement.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;
  pts=Array.from({length:Math.min(90,W/14)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.6,c:Math.random()<.5?"201,168,106":"124,108,255"}));}
sizeCanvas(); addEventListener("resize",sizeCanvas);
(function draw(){ctx.clearRect(0,0,W,H);
  for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=`rgba(${p.c},.75)`;ctx.fill();}
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<130){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(201,168,106,${(1-d/130)*.16})`;ctx.stroke();}}
  if(!reduced)requestAnimationFrame(draw);})();
cv.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();pts.push({x:e.clientX-r.left,y:e.clientY-r.top,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:2,c:"243,239,230"});if(pts.length>140)pts.splice(0,pts.length-140);});

/* Rotating word + counters */
const WORDS=["CAFÉ WEBSITES","REAL-ESTATE PLATFORMS","JEWELLERY STORES","DIAMOND SHOWROOMS","SAAS PRODUCTS","SEO THAT RANKS","REELS THAT SELL","SOCIAL THAT GROWS"];
let wi=0; setInterval(()=>{wi=(wi+1)%WORDS.length;$("#rotWord").textContent=WORDS[wi]},2600);
$$("[data-count]").forEach(el=>{const target=+el.dataset.count;let n=0;const iv=setInterval(()=>{n+=Math.ceil(target/40);if(n>=target){n=target;clearInterval(iv)}el.textContent=n},30)});
const words=["SaaS","Websites","SEO","Marketing","Video Shoots","Social Media","Branding","E-commerce","Cafés","Real Estate","Jewellery","Diamonds"];
$("#marqueeTrack").innerHTML=[...words,...words].map(w=>`<span>${w} <b>✦</b></span>`).join("");

/* ---------- Industries ---------- */
let curInd="cafe";
$("#indTabs").innerHTML=INDUSTRIES.map(i=>`<button role="tab" data-id="${i.id}" aria-selected="${i.id===curInd}">${i.label}</button>`).join("");
function showInd(id){curInd=id;const i=INDUSTRIES.find(x=>x.id===id);
  $$("#indTabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.id===id));
  $("#indTitle").textContent=i.title;$("#indResult").textContent=i.result;
  $("#indList").innerHTML=i.items.map(t=>`<li>${t}</li>`).join("");
  $("#indPrice").textContent=i.price;$("#indCta").textContent="Build my "+i.label.split(" ").slice(1).join(" ").toLowerCase()+" →";
  const img=$("#indImg");img.src=i.img;img.alt=i.title;$("#indCap").textContent=i.cap;}
$("#indTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)showInd(b.dataset.id)});
showInd("cafe");

/* ---------- Services ---------- */
$("#serviceGrid").innerHTML=SERVICES.map(s=>`<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.text}</p><span class="from">${s.from}</span></article>`).join("");

/* ---------- Work filters ---------- */
const cats=[["all","All work"],...[...new Map(WORK.map(w=>[w.cat,w.label])).entries()]];
$("#filters").innerHTML=cats.map(([id,l],i)=>`<button data-cat="${id}" aria-pressed="${i===0}">${l}</button>`).join("");
function renderWork(cat){$("#workGrid").innerHTML=WORK.filter(w=>cat==="all"||w.cat===cat).map(w=>
 `<figure class="work-card"><img src="${w.img}" alt="${w.title}" loading="lazy"><figcaption><h3>${w.title}</h3><p>${w.label} · <span class="metric">${w.metric}</span></p></figcaption></figure>`).join("");}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("#filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));renderWork(b.dataset.cat)});
renderWork("all");

/* ---------- Chips helpers ---------- */
function chipGroup(el, items, initial=new Set()){el.innerHTML=items.map(i=>`<button type="button" class="chip" data-id="${i.id}" aria-pressed="${initial.has(i.id)}">${i.label}</button>`).join("");
 el.addEventListener("click",e=>{const c=e.target.closest(".chip");if(!c)return;const on=c.getAttribute("aria-pressed")!=="true";c.setAttribute("aria-pressed",on);el.dispatchEvent(new Event("change",{bubbles:true}))});
 return ()=>items.filter(i=>el.querySelector(`[data-id="${i.id}"]`).getAttribute("aria-pressed")==="true");}
const estIndustry=$("#estIndustry");
estIndustry.innerHTML=INDUSTRIES.map(i=>`<option value="${i.id}">${i.label.replace(/^[^ ]+ /,"")}</option>`).join("");
const getEst=chipGroup($("#estServices"),EST_SERVICES,new Set(["website"]));
const getBrief=chipGroup($("#briefServices"),EST_SERVICES,new Set(["website"]));

/* ---------- Estimator ---------- */
const SPEED=[{label:"Relaxed — 6–8 weeks",m:1,months:"6–8 weeks"},{label:"Standard — 4–6 weeks",m:1,months:"4–6 weeks"},{label:"Rush — 2–3 weeks",m:1.25,months:"2–3 weeks"}];
function calcEst(){
  const ind=estIndustry.value, sel=getEst();
  const lines=[]; let sub=0;
  const baseLine={id:"website",label:"Website / store ("+INDUSTRIES.find(i=>i.id===ind).label.replace(/^[^ ]+ /,"")+")",amt:BASE_BY_INDUSTRY[ind]||1490};
  const seen=new Set();
  sel.forEach(s=>{const amt=s.id==="website"?baseLine.amt:s.base;lines.push({label:s.id==="website"?baseLine.label:s.label,amt});sub+=amt;seen.add(s.id);});
  if(!sel.length){lines.push({label:"Consultation & discovery",amt:0});}
  const sp=SPEED[+$("#estSpeed").value];
  const ret=+$("#estRetainer").value;
  const total=(sub*sp.m+ret);
  const lo=total*.85, hi=total*1.15;
  $("#estSpeedOut").textContent=sp.label;
  $("#estPrice").textContent=sel.length||ret?`${money(lo)} – ${money(hi)}`:"Pick a service";
  $("#estMonths").textContent=ret?`One-off build ${sp.months} · then ${money(ret)}/mo retainer`:`Estimated timeline: ${sp.months}`;
  $("#estBreakdown").innerHTML=(lines.map(l=>`<li>${l.label}: <b>${l.amt?money(l.amt):"free"}</b></li>`).join("")+(ret?`<li>Monthly retainer: <b>${money(ret)}/mo</b></li>`:"")+(+$("#estSpeed").value===2?`<li>Rush (25%): <b>included above</b></li>`:""));
  $("#estCta").dataset.summary=`Industry: ${ind}. Services: ${sel.map(s=>s.label).join(", ")||"none"}. Timeline: ${sp.label}. Estimate: ${money(lo)}–${money(hi)}${ret?" + "+money(ret)+"/mo retainer":""}.`;
}
["change","input"].forEach(ev=>{estIndustry.addEventListener(ev,calcEst);$("#estSpeed").addEventListener(ev,calcEst);$("#estRetainer").addEventListener(ev,calcEst);$("#estServices").addEventListener(ev,calcEst);});
calcEst();
$("#estCta").addEventListener("click",()=>{sessionStorage.setItem("oryxen_est",$("#estCta").dataset.summary)});

/* ---------- Testimonials ---------- */
let ti=0,tTimer;
$("#tDots").innerHTML=TESTIMONIALS.map((_,i)=>`<button data-i="${i}" aria-label="Testimonial ${i+1}"></button>`).join("");
function showT(i){ti=(i+TESTIMONIALS.length)%TESTIMONIALS.length;const t=TESTIMONIALS[ti];
 $("#tQuote").textContent=t.quote;$("#tName").textContent=t.name;$("#tRole").textContent=t.role;
 $$("#tDots button").forEach((d,j)=>d.classList.toggle("active",j===ti));}
function autoT(){clearInterval(tTimer);tTimer=setInterval(()=>showT(ti+1),6000)}
$("#tPrev").onclick=()=>{showT(ti-1);autoT()};$("#tNext").onclick=()=>{showT(ti+1);autoT()};
$("#tDots").addEventListener("click",e=>{const b=e.target.closest("button");if(b){showT(+b.dataset.i);autoT()}});
showT(0);autoT();

/* ---------- Plans / FAQ ---------- */
$("#planGrid").innerHTML=PLANS.map(p=>`<article class="plan${p.featured?" featured":""}"><span class="tag">${p.tag}</span><h3>${p.name}</h3><p class="price">${money(p.price)}<small>/month</small></p><ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul><a class="btn ${p.featured?"btn-gold":"btn-ghost"} btn-block" href="#brief" data-plan="${p.name}">Start with ${p.name}</a></article>`).join("");
$("#planGrid").addEventListener("click",e=>{const a=e.target.closest("[data-plan]");if(a)setBriefMsg(`Interested in the ${a.dataset.plan} plan (${money(PLANS.find(p=>p.name===a.dataset.plan).price)}/mo). `)});
$("#faqList").innerHTML=FAQS.map((f,i)=>`<div class="faq-item"><button aria-expanded="false" aria-controls="fa${i}"><span>${f.q}</span><span aria-hidden="true">${i===0?"−":"+"}</span></button><div class="a" id="fa${i}" ${i===0?"":"hidden"}>${f.a}</div></div>`).join("");
$$(".faq-item button").forEach((b,i)=>{if(i===0)b.setAttribute("aria-expanded","true");b.addEventListener("click",()=>{const panel=b.nextElementSibling,open=panel.hidden;panel.hidden=!open;b.setAttribute("aria-expanded",open);b.querySelector("span:last-child").textContent=open?"−":"+"})});

/* ---------- Brief form ---------- */
const briefIndustry=$("#briefIndustry");
briefIndustry.innerHTML=`<option value="">Select your industry…</option>`+INDUSTRIES.map(i=>`<option value="${i.id}">${i.label.replace(/^[^ ]+ /,"")}</option>`).join("")+`<option value="other">Something else</option>`;
function setBriefMsg(txt){const ta=document.querySelector("[name=message]");if(ta&&!ta.value.trim())ta.value=txt;}
const savedEst=sessionStorage.getItem("oryxen_est"); if(savedEst)setBriefMsg("From the estimator: "+savedEst+" ");
let lastBrief=null;
$("#briefForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.target,fD=new FormData(f);
 const name=(fD.get("name")||"").trim(),email=(fD.get("email")||"").trim(),msg=(fD.get("message")||"").trim(),ind=fD.get("industry");
 const err=$("#formError");
 const fail=m=>{err.textContent=m;err.hidden=false;err.scrollIntoView({behavior:"smooth",block:"center"})};
 if(!name)return fail("Please add your name so we know who to reply to.");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail("That email looks incomplete — please check it.");
 if(!ind)return fail("Please choose your industry.");
 if(msg.length<10)return fail("Tell us a little more about your goal (at least a sentence).");
 err.hidden=true;
 const services=getBrief().map(s=>s.label).join(", ")||"Not specified yet";
 const ref="OX-"+Math.random().toString(36).slice(2,7).toUpperCase();
 const brief={name,email,industry:briefIndustry.options[briefIndustry.selectedIndex].text,budget:fD.get("budget"),services,message:msg,ref,est:sessionStorage.getItem("oryxen_est")||""};
 try{const all=JSON.parse(localStorage.getItem("oryxen_briefs")||"[]");all.push(brief);localStorage.setItem("oryxen_briefs",JSON.stringify(all));}catch(_){}
 lastBrief=brief;
 const subject=encodeURIComponent(`New project brief ${ref} — ${brief.industry}`);
 const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\nIndustry: ${brief.industry}\nNeeds: ${services}\nBudget: ${brief.budget}\n${brief.est?"Estimator: "+brief.est+"\n":""}Message:\n${msg}`);
 $("#succMail").href=`mailto:hello@oryxen.studio?subject=${subject}&body=${body}`;
 $("#succName").textContent=name.split(" ")[0];$("#succRef").textContent=ref;
 $("#succText").textContent=`We've noted your ${brief.industry.toLowerCase()} project (${services}). Expect a reply from hello@oryxen.studio within one business day with next steps and a discovery-call link.`;
 $("#briefForm").hidden=true;const s=$("#briefSuccess");s.hidden=false;s.focus();
});
$("#succCopy").addEventListener("click",async()=>{if(!lastBrief)return;const t=`Oryxen brief ${lastBrief.ref}\nName: ${lastBrief.name}\nIndustry: ${lastBrief.industry}\nNeeds: ${lastBrief.services}\nBudget: ${lastBrief.budget}\nGoal: ${lastBrief.message}`;
 try{await navigator.clipboard.writeText(t);$("#copyMsg").textContent="Copied — paste it anywhere to keep a record."}catch(_){$("#copyMsg").textContent="Copy failed — use “Send via email app” instead."}});
$("#succAgain").addEventListener("click",()=>{$("#briefSuccess").hidden=true;const f=$("#briefForm");f.hidden=false;f.reset();$$("#briefServices .chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.id==="website"));f.scrollIntoView({behavior:"smooth"})});
$("#indCta").addEventListener("click",()=>{briefIndustry.value=curInd});
$("#year").textContent="© "+new Date().getFullYear()+" Oryxen Studios. All rights reserved.";
