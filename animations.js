(()=>{
  if(typeof $!=="function" || typeof page==="undefined") return;
  const messages={home:"loading user_profile...",about:"accessing identity database...",skills:"loading capability database...",projects:"retrieving classified files...",contact:"opening communication channel..."};
  const section=$(".pg");
  if(!section) return;
  const el=document.createElement("div");el.className="sys";section.prepend(el);el.textContent="> "+(messages[page]||"loading...");
  if(typeof calm!=="undefined" && calm) return;
  if(matchMedia("(pointer:fine)").matches){
    $$(".case",section).forEach(c=>{
      c.onpointermove=e=>{const r=c.getBoundingClientRect();if(!r.width||!r.height)return;c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*3}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*3}deg)`};
      c.onpointerleave=()=>c.style.transform="";
    });
  }
})();
