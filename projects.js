(()=>{
  const section=typeof $==="function"?$(".pg"):null;
  const firstCase=typeof $==="function"?$(".case"):null;
  if(!section || !firstCase || typeof $$!=="function") return;
  const F={all:"همه",sec:"امنیت سایبری",net:"شبکه",major:"عملیات بزرگ"},
        TAGS=[["net"],["net","sec"],["sec"],["sec","major"]];
  const bar=document.createElement("div");
  bar.className="filters";
  bar.innerHTML=Object.entries(F).map(([k,v])=>`<button type="button" data-f="${k}" aria-pressed="${k==="all"}">${v}</button>`).join("");
  firstCase.before(bar);
  bar.addEventListener("click",e=>{
    const target=e.target;
    if(!(target instanceof Element)) return;
    const f=target.dataset.f;
    if(!f) return;
    section.classList.remove("scanning");
    $$('button',bar).forEach(b=>b.setAttribute("aria-pressed",String(b===target)));
    $$(".case",section).forEach(c=>{const i=Number(c.dataset.i);c.hidden=f!=="all" && !(TAGS[i]||[]).includes(f)});
  });
  if(typeof calm!=="undefined" && !calm){
    section.classList.add("scanning");
    setTimeout(()=>{const sys=$(".sys",section);if(sys)sys.textContent="> ARCHIVE READY"},1500);
  }
})();
