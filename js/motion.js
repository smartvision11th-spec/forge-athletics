(()=>{
  if(!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  const word=document.getElementById("word"), press={v:0};
  // The name always spans the page: as it narrows under load it grows taller and heavier.
  const paint=()=>{
    word.style.fontStretch=125-63*press.v+"%";word.style.fontWeight=Math.round(200+700*press.v);
    word.style.fontSize="100px";
    const fit=100*(word.parentElement.clientWidth*.99)/word.offsetWidth;
    word.style.fontSize=Math.min(fit,innerHeight*.4)+"px";
  };
  addEventListener("resize",paint); document.fonts.ready.then(paint);
  const to=v=>gsap.to(press,{v,duration:v?1.1:.6,ease:v?"power3.in":"power2.out",onUpdate:paint,overwrite:true});
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)",()=>{
    to(1).delay(.6);
    word.onpointerdown=()=>{press.v=0;paint();to(1)};
    word.onpointerup=word.onpointerleave=()=>to(1);
    gsap.fromTo(".hero>img",{scale:1.15},{scale:1,duration:2.4,ease:"power2.out"});
    gsap.to(".heroText",{yPercent:-30,opacity:0,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
    gsap.fromTo(".floor img",{yPercent:-8,scale:1.18},{yPercent:8,scrollTrigger:{trigger:".floor",scrub:true}});
  });
  gsap.matchMedia().add("(prefers-reduced-motion: reduce)",()=>{press.v=1;paint()});
  document.querySelectorAll("#phases li").forEach((li,i)=>ScrollTrigger.create({trigger:li,start:"top 70%",end:"bottom 70%",onToggle:s=>s.isActive&&FORGE.barbell.load(i+1)}));
})();
