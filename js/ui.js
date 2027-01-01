(({photos,phases,fixes,classes,plans,whatsapp})=>{
  const $=s=>document.querySelector(s);
  const form=$("#enquiry"), topic=form.elements.topic, status=$("#status");
  // Every call to action leads to the one form, pre-filled with what was tapped.
  const pick=t=>{if(![...topic.options].some(o=>o.value===t))topic.add(new Option(t));topic.value=t};
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const {name,phone}=form.elements, digits=phone.value.replace(/\D/g,"");
    const bad=[[name,!name.value.trim(),"Enter your name."],[phone,!/^(91|0)?[6-9]\d{9}$/.test(digits),"Enter a 10-digit mobile number."]];
    bad.forEach(([el,x])=>el.setAttribute("aria-invalid",x));
    const first=bad.find(b=>b[1]);
    if(first){status.textContent=first[2];first[0].focus();return}
    if(!whatsapp){status.textContent="Demo site: no gym WhatsApp number is set yet, so nothing was sent.";return}
    const msg=`Hi Forge, I am ${name.value.trim()} (${digits}). ${topic.value}.`;
    status.textContent="Opening WhatsApp. Press send there to finish.";
    location.href=`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
  });
  const src=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=1600`;

  $("#phases").innerHTML=phases.map(([n,c,d],i)=>`<li style="--c:${c}"><h3>${i+1}. ${n}</h3><p>${d}</p><a class="btn" data-wa="${n} phase">Ask about ${n}</a></li>`).join("");
  $("#fixes").innerHTML=fixes.map(([p,h,d])=>`<div><figure><img data-photo="${p}" alt=""></figure><h3>${h}</h3><p>${d}</p></div>`).join("");
  $("#plans").innerHTML=plans.map(([n,p])=>`<li class="row"><h3>${n}</h3><span>${p}</span><a class="btn" data-wa="Tell me about the ${n} plan">Ask about ${n.toLowerCase()}</a></li>`).join("");

  document.querySelectorAll("[data-photo]").forEach(img=>{
    const [id]=photos[img.dataset.photo];
    img.addEventListener("error",()=>console.error("Photo failed:",img.dataset.photo,id));
    img.alt=img.alt||"Strength training at a gym";
    img.src=src(id);
  });
  $("#credits").textContent="Photos from Unsplash: "+Object.values(photos).map(p=>p[1]).join(", ")+".";

  const links=()=>document.querySelectorAll("[data-wa]").forEach(a=>{a.href="#enquiry";a.onclick=()=>pick(a.dataset.wa)});
  const menu=$("#menu"), nav=$("#links"), toggle=o=>{nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o);if(o)$("#nav").classList.add("solid")};
  menu.onclick=()=>toggle(!nav.classList.contains("open"));
  nav.onclick=()=>toggle(false); addEventListener("keydown",e=>e.key==="Escape"&&toggle(false));
  const dock=$(".dock"), away=new Set();
  const seen=new IntersectionObserver(es=>{es.forEach(e=>away[e.isIntersecting?"add":"delete"](e.target));dock.style.visibility=away.size?"hidden":""});
  seen.observe($(".hero")); seen.observe(form);
  $("#where").textContent=[FORGE.address,FORGE.hours].filter(Boolean).join(" · ");

  const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date());
  const upcoming=classes.find(([t])=>t>parts), [time,p]=upcoming||classes[0];
  $("#next").textContent=`${phases[p][0]} at ${time} ${upcoming?"today":"tomorrow"} (IST)`;

  const show=f=>{
    $("#classes").innerHTML=classes.filter(c=>f<0||c[1]===f).map(([t,i])=>`<li class="row"><strong>${t}</strong><span>${phases[i][0]}</span><a class="btn" data-wa="Can I join the ${t} ${phases[i][0]} class?">Ask for a place</a></li>`).join("")||"<li>No classes in this phase.</li>";
    [...$("#filters").children].forEach((b,i)=>b.setAttribute("aria-pressed",i-1===f));
    links(); window.ScrollTrigger?.refresh();
  };
  ["All",...phases.map(x=>x[0])].forEach((n,i)=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>show(i-1);$("#filters").append(b)});
  show(-1);
  addEventListener("scroll",()=>$("#nav").classList.toggle("solid",scrollY>60),{passive:true});
})(FORGE);
