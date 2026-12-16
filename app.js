const SITE={
  name:"الیوت آلدرسون",
  handle:"elliot",
  role:"مهندس امنیت سایبری، هکر شبانه",
  lead:"روزها از شبکه‌ی شرکت‌های بزرگ محافظت می‌کنم و شب‌ها دنبال کسانی می‌گردم که از آدم‌ها سوءاستفاده می‌کنن. با آدم‌ها راحت نیستم، با سیستم‌ها چرا.",
  about:"مهندس امنیت سایبری‌ام. توی Allsafe (آل‌سیف) از مشتری‌های بزرگی مثل E Corp (ایول کورپ) محافظت می‌کنم و شب‌ها بی‌سروصدا هکر آزاد می‌شم. با لینوکس و پایتون بیشتر از آدم‌ها کنار میام.",
  file:[["نام","الیوت آلدرسون"],["بازیگر","رامی مالک"],["شغل","مهندس امنیت سایبری، Allsafe Cybersecurity"],["شماره‌ی کارمندی","ER28-0652"],["محل زندگی","نیویورک"],["شخصیت دوم","Mr. Robot"],["نقطه‌ضعف","اضطراب اجتماعی"]],
  path:[
    {t:"مهندس امنیت سایبری",p:"Allsafe Cybersecurity",d:"محافظت از شبکه‌ی مشتری‌های بزرگ، از جمله E Corp (ایول کورپ)."},
    {t:"عضو fsociety",p:"",d:"گروه هکتیویست زیرزمینی که با Mr. Robot شکل گرفت؛ همراه با خواهرم دارلین."},
    {t:"هکر کلاه‌سفید",p:"شرکت امنیت سایبری، پیش از Allsafe",d:"دنبال حفره‌های سیستم می‌گشتم تا نفوذناپذیر بشه."}
  ],
  skills:[
    {g:"فنی",items:[["Linux",5],["Python",5],["Bash",5],["Pentesting",5],["مهندسی اجتماعی",5]]},
    {g:"غیرفنی",items:[["مهارت‌های اجتماعی",1],["اعتماد به دیگران",2]]}
  ],
  tools:["Kali Linux","Metasploit","Nmap","Social-Engineer Toolkit","GNOME","ProtonMail"],
  projects:[
    {n:"Ron’s Coffee",st:"فصل ۱",d:"با نفوذ به شبکه‌ی کافه‌ی Ron’s Coffee فهمیدم صاحبش پشت فعالیت مجرمانه‌ای هست و ماجرا رو به پلیس رسوندم.",stack:"رمزشکنی، تحلیل شبکه",l:""},
    {n:"حمله‌ی DDoS به Allsafe",st:"فصل ۱",d:"حمله‌ی DDoS به Allsafe رو مهار کردم و فهمیدم فقط پوششی برای هک بزرگ‌تریه.",stack:"مدیریت حادثه، تحلیل لاگ",l:""},
    {n:"Steel Mountain",st:"فصل ۱",d:"نفوذ به مرکز داده‌ی Steel Mountain که نسخه‌های پشتیبان E Corp رو نگه می‌داشت؛ با پیامک جعلی و مهندسی اجتماعی.",stack:"Kali Linux، Social-Engineer Toolkit",l:""},
    {n:"هک ۵/۹",st:"فصل ۱",d:"رمزگذاری داده‌های مالی E Corp؛ بزرگ‌ترین عملیات fsociety.",stack:"رمزگذاری، حمله‌ی هماهنگ",l:""}
  ],
  email:"elliot@fsociety.example",
  contact:[["ایمیل","elliot@fsociety.example","mailto:elliot@fsociety.example"],["موقعیت","نیویورک، آمریکا"],["بهترین زمان","شب، وقتی همه خوابن"]]
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PAGES=["home","about","skills","projects","contact"],LBL={home:"خانه",about:"درباره من",skills:"مهارت‌ها",projects:"پرونده‌ها",contact:"تماس"};
const LV=["","شروع","مقدماتی","متوسط","پیشرفته","حرفه‌ای"],CL={email:"ایمیل",github:"گیت‌هاب",telegram:"تلگرام",linkedin:"لینکدین"};
const rain={speed:1};

const R={
 who:()=>`<dl class="dos">${SITE.file.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><p>${SITE.about}</p>`,
 path:()=>`<div class="tl">${SITE.path.map(e=>`<div><b>${e.t}</b>${e.p?` | <span class="lat">${e.p}</span>`:""}<br>${e.d}</div>`).join("")}</div>`,
 skills:()=>SITE.skills.map(g=>`<div class="grp"><h3>${g.g}</h3>${g.items.map(([n,v])=>`<div class="sk"><span>${n}</span><span class="seg">${'<i class="on"></i>'.repeat(v)+"<i></i>".repeat(5-v)}</span><em>${LV[v]}</em></div>`).join("")}</div>`).join("")+`<h2>ابزارها</h2><div class="tags">${SITE.tools.map(t=>`<span>${t}</span>`).join("")}</div>`,
 projects:()=>SITE.projects.map((p,i)=>`<article class="case" data-i="${i}" style="--i:${i}"><span class="id lat">FILE_${String(i+1).padStart(3,"0")}</span><h3>${p.n}<span class="badge">${p.st}</span></h3><p>${p.d}</p><p>حوزه و ابزار: <button type="button" class="redact" aria-pressed="false">${p.stack}</button></p>${p.l?`<a href="${p.l}" target="_blank" rel="noopener">مشاهده</a>`:""}<button type="button" data-open>جزئیات پرونده</button></article>`).join(""),
 contact:()=>SITE.contact.map(([k,v,h])=>`<div class="row"><span>${k}</span><span>${h?`<a class="mono" href="${h}">${v}</a>`:v}</span></div>`).join("")
};
const head=(t,s,st)=>`<div class="stamp lat">${st}</div><br><h1 class="glitch" data-text="${t}">${t}</h1><p class="sub">${s}</p>`;
const BODY={
 about:()=>head("درباره من","پرونده‌ی محرمانه‌ی ER28-0652","CLASSIFIED")+R.who()+`<h2>سوابق</h2>`+R.path(),
 skills:()=>head("مهارت‌ها","ابزارهایی که باهاشون زندگی می‌کنم","ACCESS LEVEL")+R.skills(),
 projects:()=>head("پرونده‌ها","عملیات‌هایی که انجام دادم","CASE FILES")+`<p class="hint">هشدار: اسپویلر فصل ۱. روی نوار سیاه نگه دار یا لمسش کن تا سانسور برداشته بشه.</p>`+R.projects(),
 contact:()=>head("تماس","اگه واقعاً لازمه، این‌جا","OPEN CHANNEL")+R.contact()+`<p class="hint">این ایمیل خیالی است (.example) و پیامی دریافت نمی‌کند.</p><button class="btn" data-copy="1" type="button">کپی ایمیل</button> <button class="btn big" id="hb" type="button">sudo hire me</button>`
};
/* استخدام */
async function hire(){
 if($("#hire"))return;
 const o=document.createElement("div");o.id="hire";o.setAttribute("role","dialog");o.innerHTML='<div class="mono" id="hl2"></div>';document.body.appendChild(o);
 const hl=$("#hl2"),close=()=>{o.remove();removeEventListener("keydown",esc)},esc=e=>e.key==="Escape"&&close();addEventListener("keydown",esc);
 const type=async(t,ms)=>{const d=document.createElement("div");hl.appendChild(d);for(const c of t){d.textContent+=c;await sleep(ms)}};
 await type("$ sudo hire me",50);await type("[sudo] password for "+SITE.handle+": ••••••••",35);await sleep(500);
 if(!$("#hire"))return;
 const em=SITE.email;
 hl.innerHTML=`<div class="granted">ACCESS GRANTED</div><p>انتخاب درستی بود. الیوت آماده‌ی همکاریه.</p><p>${em?`<a class="btn" href="mailto:${em}">ارسال ایمیل</a><button class="btn" id="cp" type="button">کپی ایمیل</button>`:`<span class="hint">راه تماس به‌زودی اضافه می‌شه.</span><br>`}<button class="btn" id="cl" type="button">بستن</button></p>`;
 $("#cl").onclick=close;$("#cl").focus();
 const cp=$("#cp");if(cp)cp.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(em).then(()=>{cp.textContent="کپی شد"}).catch(()=>{});
}


const page=document.body.dataset.page;
const calm=!!(window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches);
const pageRoot=$(".pg");
// Progressive enhancement: retain the HTML fallback if a renderer cannot run.
if(pageRoot && BODY[page]){try{pageRoot.innerHTML=BODY[page]()}catch(err){console.error("Page content rendering failed:",err)}}
const hireButton=$("#hb");if(hireButton)hireButton.onclick=hire;
function mode(m){document.documentElement.dataset.theme=m;rain.speed=m==="hacker"?3:1;try{localStorage.setItem("mode",m)}catch(e){}$$("[data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m))}
if(page==="home"){$("#hn").textContent=$("#hn").dataset.text=SITE.name;$("#hr").textContent=SITE.role;$("#hl").textContent=SITE.lead;$("#tt").textContent=SITE.handle+"@fsociety: ~";$("#ps").textContent=SITE.handle+"@fsociety:~$"}
let saved;try{saved=localStorage.getItem("mode")}catch(e){}mode(saved||"normal");
function modal(html){const d=document.createElement("dialog");d.innerHTML=html+'<p><button type="button" class="btn" data-x>بستن</button></p>';document.body.append(d);d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d||e.target.closest("[data-x]"))d.close()};d.showModal();return d}
function hack(){const d=modal('<p class="mono red">TARGET: E_CORP | FIREWALL: ACTIVE | ACCESS: DENIED</p><p>معمای خیالی: هر حرف سه پله جلو رفته. کلمه‌ی اصلی رو پیدا کن.</p><p class="mono">IULHQG</p><input aria-label="کد" autocomplete="off"><button type="button" class="btn" data-go>رمزگشایی</button> <button type="button" class="btn" data-h>راهنما</button> <button type="button" class="btn" data-r>از نو</button><p role="status"></p>');
const i=$("input",d),o=$("[role=status]",d),go=()=>o.textContent=i.value.trim().toUpperCase()==="FRIEND"?"ACCESS GRANTED — WELCOME TO FSOCIETY.":"کد اشتباهه. دوباره امتحان کن.";
$("[data-go]",d).onclick=go;i.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();go()}};$("[data-h]",d).onclick=()=>o.textContent="سه حرف به عقب: I → F";$("[data-r]",d).onclick=()=>{i.value=o.textContent="";i.focus()}}
document.addEventListener("click",e=>{const t=e.target;if(!(t instanceof Element))return;
 if(t.matches(".redact"))t.setAttribute("aria-pressed",t.getAttribute("aria-pressed")!=="true");
 if(t.dataset.m)mode(t.dataset.m);
 if(t.matches("[data-open]")){const i=+t.closest(".case").dataset.i,p=SITE.projects[i];modal(`<p class="lat red">FILE_00${i+1}</p><h2>${p.n}</h2><p>${p.st}</p><p>${p.d}</p><p>حوزه و ابزار: ${p.stack}</p>`)}
 if(t.dataset.copy)navigator.clipboard?.writeText(SITE.email).then(()=>t.textContent="کپی شد")});
addEventListener("keydown",e=>{if(e.altKey&&e.shiftKey&&e.code==="KeyH")mode("hacker")});
/* افکت‌ها: نور دنبال‌کننده، باران، زمان اتصال */
addEventListener("pointermove",e=>{const glow=$(".glow");if(!glow)return;glow.style.setProperty("--mx",e.clientX+"px");glow.style.setProperty("--my",e.clientY+"px")});
const t0=Date.now();setInterval(()=>{const up=$("#up");if(!up)return;const s=(Date.now()-t0)/1000|0;up.textContent=String(s/60|0).padStart(2,"0")+":"+String(s%60).padStart(2,"0")},1000);
const cv=document.createElement("canvas");cv.id="rain";cv.setAttribute("aria-hidden","true");document.body.prepend(cv);
const cx=cv.getContext("2d");let drops=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;drops=Array.from({length:Math.ceil(cv.width/16)},()=>Math.random()*-50)}
addEventListener("resize",size);size();
const GL="01アイウエオカキクケコサシスセソ<>{}/\\$#";let last=0;
function frame(t){requestAnimationFrame(frame);if(!cx||document.documentElement.dataset.theme==="stealth"||t-last<55/rain.speed)return;last=t;
 cx.fillStyle="rgba(9,9,10,.13)";cx.fillRect(0,0,cv.width,cv.height);cx.fillStyle="#ec2231";cx.font="14px monospace";
 drops.forEach((y,i)=>{cx.fillText(GL[Math.random()*GL.length|0],i*16,y*16);drops[i]=y*16>cv.height&&Math.random()>.975?0:y+1})}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)requestAnimationFrame(frame);
console.log("%cHello, friend.","font:700 22px monospace;color:#ec2231");
