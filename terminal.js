/* ترمینال */
(()=>{
const log=$("#log"),inp=$("#in"),tb=$("#tbody"),safe=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const HELP=[["whoami","من کی‌ام"],["skills","مهارت‌ها"],["projects","پرونده‌ها"],["experience","سوابق"],["contact","راه‌های تماس"],["ls","فهرست صفحه‌ها"],["cd about","رفتن به صفحه دیگر"],["sudo hire me","امتحانش کن"],["matrix","سرعت باران"],["clear","پاک کردن"],...["fsociety","neofetch","history","pwd","date","status","theme","stealth","normal","hacker","hack","cat secret.txt"].map(c=>[c,""])];
let hist=[],hi=0;
const print=h=>{const d=document.createElement("div");d.className="line";d.innerHTML=h;log.appendChild(d);tb.scrollTop=tb.scrollHeight};
const out=h=>print(`<div class="out">${h}</div>`);
const C={
 help:()=>out(HELP.map(([a,b])=>`<div><span class="mono">${a}</span> : ${b}</div>`).join("")),
 whoami:()=>out(R.who()),skills:()=>out(R.skills()),projects:()=>out(R.projects()),experience:()=>out(R.path()),path:()=>out(R.path()),contact:()=>out(R.contact()),
 ls:()=>out(`<div class="mono">${PAGES.map(p=>p+"/").join("&nbsp;&nbsp;")}</div>`),
 cd:a=>{a=(a||"").replace(/\/$/,"");if(PAGES.includes(a)){out(`در حال رفتن به <span class="mono">${a}</span> ...`);setTimeout(()=>{location.href=(a==="home"?"index":a)+".html"},500)}else out(`<span class="red">cd: ${safe(a)||"؟"}: چنین پوشه‌ای نیست. بنویس ls</span>`)},
 clear:()=>{log.innerHTML=""},
 matrix:()=>{rain.speed=rain.speed>1?1:4;out(rain.speed>1?"باران تندتر شد. دوباره بزن تا آروم بشه.":"آروم شد.")},
 fsociety:()=>out(`<pre class="lat red" style="margin:0;line-height:1.1;overflow-x:auto">  _____ ____   ___   ____ ___ _____ _______   __
 |  ___/ ___| / _ \\ / ___|_ _| ____|_   _\\ \\ / /
 | |_  \\___ \\| | | | |   | ||  _|   | |  \\ V /
 |  _|  ___) | |_| | |___| || |___  | |   | |
 |_|   |____/ \\___/ \\____|___|_____| |_|   |_|</pre><p>«کنترل، توهمه.»</p>`),
 rm:()=>out(`<span class="red">rm: دسترسی رد شد. نه این‌جا، دوست من.</span>`),
 sudo:()=>out(`<span class="red">این‌جا sudo فقط یک جمله جواب می‌ده: <span class="mono">sudo hire me</span></span>`)
};
C.open=C.cd;
const say=x=>()=>out(`<div class="mono">${x}</div>`);
Object.assign(C,{neofetch:say("[fsociety]<br>OS: fsociety OS 1.0<br>USER: elliot<br>SHELL: web"),pwd:say("/home/elliot"),date:()=>say(new Date().toLocaleString("en-GB"))(),history:()=>say(hist.map(safe).join("<br>"))(),status:say("SYSTEM ONLINE | TRACE 0% (fictional)"),theme:say("normal | hacker | stealth"),hack:()=>hack(),cat:a=>a==="secret.txt"?say("control is an illusion. — fictional note")():say("cat: file not found")(),elliot:say("Hello, friend."),mrrobot:say("Are you a one or a zero?"),hello:say("...you're only in my head.")});
for(const m of ["normal","hacker","stealth"])C[m]=()=>{mode(m);say("mode: "+m)()};
function run(raw){
 const c=raw.trim();if(!c)return;
 print(`<div class="cmdline"><b>${SITE.handle}@fsociety:~$</b> ${safe(c)}</div>`);hist.push(c);hi=hist.length;
 const l=c.toLowerCase().replace(/\s+/g," ");
 if(l==="sudo hire me")return hire();
 const [cmd,...rest]=l.split(" ");
 if(Object.prototype.hasOwnProperty.call(C,cmd))return C[cmd](rest.join(" "));
 out(`<span class="red">${safe(c)}</span>: دستور پیدا نشد. بنویس <span class="mono">help</span>`);
}
inp.addEventListener("keydown",e=>{
 if(e.key==="Enter"){run(inp.value);inp.value=""}
 else if(e.key==="ArrowUp"&&hist.length){hi=Math.max(0,hi-1);inp.value=hist[hi];e.preventDefault()}
 else if(e.key==="ArrowDown"){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||""}
 else if(e.key==="Tab"){e.preventDefault();const v=inp.value,m=Object.keys(C).concat(["sudo hire me"]).filter(k=>v&&k.startsWith(v));if(m.length)inp.value=m[0]}
});
tb.addEventListener("click",()=>{getSelection().toString()||inp.focus({preventScroll:true})});
$("#chips").innerHTML=["help","whoami","skills","projects","contact","sudo hire me"].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join("");
$("#chips").addEventListener("click",e=>{const c=e.target.dataset.c;if(c)run(c)});

let done=false,seen=false;try{seen=sessionStorage.getItem("booted")}catch(e){}
function finish(){
 if(done)return;done=true;try{sessionStorage.setItem("booted","1")}catch(e){}
 const b=$("#boot");b&&b.remove();
 print(`<div class="cmdline">fsociety OS 1.0 | بنویس <b>help</b> یا روی دکمه‌ها بزن</div>`);run("whoami");
}
async function boot(){
 const el=$("#bootText"),L=["> initializing fsociety.dat ...","> bypassing firewall ... done","> opening eps1.0_hellofriend.mov ..."];
 for(const l of L){if(done)return;const d=document.createElement("div");el.appendChild(d);for(const ch of l){if(done)return;d.textContent+=ch;await sleep(22)}await sleep(250)}
 if(done)return;
 const h=document.createElement("div");h.className="hi";el.appendChild(h);
 for(const ch of "Hello, friend."){if(done)return;h.textContent+=ch;await sleep(90)}
 await sleep(1000);finish();
}
$("#skip").onclick=finish;
(seen||calm)?finish():boot();
})();

