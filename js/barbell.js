// Procedural 3D barbell. FORGE.barbell.load(n) puts n plate pairs on.
(()=>{
  const canvas=document.getElementById("bar");
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true})}
  catch(e){canvas.parentElement.style.display="none";FORGE.barbell={load(){}};return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(35,1,.1,100), rig=new THREE.Group();
  camera.position.set(0,1.2,13); camera.lookAt(0,0,0); scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xffffff,0x555566,1));
  const key=new THREE.DirectionalLight(0xffffff,1.1); key.position.set(-4,6,6); scene.add(key);
  const rim=new THREE.DirectionalLight(0xffffff,.9); rim.position.set(6,2,4); scene.add(rim);
  const steel=new THREE.MeshStandardMaterial({color:0xc8ccd0,metalness:.75,roughness:.3});
  const tube=(r,len,x,mat)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,48),mat);m.rotation.z=Math.PI/2;m.position.x=x;rig.add(m);return m};
  tube(.09,8,0,steel);
  [-1,1].forEach(s=>{tube(.17,1.9,s*3.05,steel);tube(.27,.14,s*2.1,steel)});
  const plates=FORGE.phases.map(([, color],i)=>{
    const mat=new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.35});
    return [-1,1].map(s=>{const m=tube(1.55-i*.2,.3,s*(2.35+i*.34),mat);m.userData={home:m.position.x,away:s*7.5};return m});
  });
  let loaded=1, angle=-.55, drag=null;
  canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.008;drag=e.clientX}};
  canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(still) loaded=4;
  let visible=true; new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas);
  let w=1,h=1,last=0;
  new ResizeObserver(()=>{w=canvas.clientWidth;h=canvas.clientHeight;renderer.setSize(w,h,false)}).observe(canvas);
  (function frame(now=0){
    requestAnimationFrame(frame); const ease=1-Math.pow(.9,Math.min(now-last,100)/16.7); last=now; if(!visible) return;
    camera.aspect=w/h; camera.fov=2*Math.atan(Math.max(.315,4.4/13/camera.aspect))*180/Math.PI; camera.updateProjectionMatrix();
    plates.forEach((pair,i)=>pair.forEach(m=>{const on=i<loaded;m.position.x+=((on?m.userData.home:m.userData.away)-m.position.x)*ease;m.visible=Math.abs(m.position.x)<7}));
    rig.rotation.y=angle; renderer.render(scene,camera);
  })();
  FORGE.barbell={load(n){if(!still)loaded=n}};
})();
