const D=window.D;
const $=id=>document.getElementById(id);
const fail=m=>{const l=$('load');if(l){l.textContent=m;l.style.opacity=1;}};
addEventListener('error',e=>fail('Error: '+e.message));
const ROLES=[
{k:'Programmer',i:'&lt;/&gt;',az:-0.55,h:.7,d:'I turn ideas into working software — clean code, fast interfaces, and tools that make life easier. From websites to automation, I build things that actually get used.',t:['JavaScript','Python','Web apps','Automation']},
{k:'Designer',i:'✒',az:0.5,h:.5,d:'Brands, posters and interfaces made with a careful eye for balance, colour and feeling. Good design should be felt before it is noticed.',t:['UI / UX','Branding','Posters','Typography']},
{k:'Photographer',i:'◉',az:Math.PI/2,h:.55,d:'Island light, sea, people and quiet moments — captured one frame at a time and edited to feel the way the moment felt.',t:['Landscape','Portrait','Street','Editing']},
{k:'Videographer',i:'▶',az:-Math.PI/2,h:.55,d:'Short films, reels and stories — shot, cut and colour-graded from start to finish.',t:['Filming','Editing','Colour grade','Reels']},
{k:'Painter',i:'✎',az:Math.PI,h:.5,d:'Brush, colour and canvas — the slow, hands-on side of my creativity where nothing is rushed.',t:['Acrylic','Watercolour','Sketching','Canvas']}];
const INFO={About:{n:'—',d:'I’m Protapi — a multi-disciplinary creator. I code, design, photograph, film and paint, and I believe all five feed each other. This is my bag of everything I carry with me.',t:['Creator','Storyteller','Lifelong learner']},
Contact:{n:'@',d:'Want to work together or just say hello? Add your email, Instagram or WhatsApp here and it will show on this card.',t:['hello@protapi.com','Instagram','WhatsApp']}};

function b64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
$('bgword').after(renderer.domElement);
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(36,1,.1,100);
const ctl=new THREE.OrbitControls(cam,renderer.domElement);
ctl.enableDamping=true;ctl.enablePan=false;ctl.minDistance=1.8;ctl.maxDistance=9;
scene.add(new THREE.HemisphereLight(0xffffff,0x8a6a4a,1.0));
const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(3,4,5);scene.add(dl);
const dl2=new THREE.DirectionalLight(0xffd9b0,.9);dl2.position.set(-4,2,-4);scene.add(dl2);
function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h);cam.aspect=w/h;
 if(w>760)cam.setViewOffset(w,h,-w*.16,0,w,h);else cam.setViewOffset(w,h,0,h*.06,w,h);cam.updateProjectionMatrix();}
addEventListener('resize',size);size();

const spots=[];let tween=null,cur=-1,mode=null;
const homePos=new THREE.Vector3(),homeTgt=new THREE.Vector3(0,0,0);
function go(p,t){tween={p:p.clone(),t:t.clone()};}
function show(n,t,d,tags){$('pn').textContent=n;$('pt').textContent=t;$('pd').textContent=d;
 $('pg').innerHTML=tags.map(x=>'<span>'+x+'</span>').join('');$('panel').classList.add('open');$('hero').classList.add('off');$('hint').style.opacity=0;ctl.autoRotate=false;}
function open(ix){cur=ix;const s=spots[ix];show('0'+(ix+1),s.r.k,s.r.d,s.r.t);$('next').style.display='';
 document.querySelectorAll('.dock .pill').forEach((b,j)=>b.classList.toggle('a',j===ix));
 go(s.pt.clone().addScaledVector(s.n,2.4),s.pt);}
function info(k){cur=-1;show(INFO[k].n,k,INFO[k].d,INFO[k].t);$('next').style.display='none';document.querySelectorAll('.dock .pill').forEach(b=>b.classList.remove('a'));}
function back(){cur=-1;$('panel').classList.remove('open');$('hero').classList.remove('off');ctl.autoRotate=true;
 document.querySelectorAll('.dock .pill').forEach(b=>b.classList.remove('a'));go(homePos,homeTgt);}
$('close').onclick=back;$('next').onclick=()=>open((cur+1)%ROLES.length);
$('bAbout').onclick=()=>info('About');$('bContact').onclick=()=>info('Contact');

try{
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b64(D.pos)),3));
 g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(b64(D.uv)),2));
 g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(b64(D.nrm)),3));
 g.setIndex(new THREE.BufferAttribute(new Uint32Array(b64(D.idx)),1));
 g.computeBoundingBox();
 const mat=new THREE.MeshStandardMaterial({color:0x6b4426,roughness:.85,metalness:0,side:THREE.DoubleSide});
 const tl=new THREE.TextureLoader();
 const tex=(u,cb)=>tl.load(u,t=>{t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=renderer.capabilities.getMaxAnisotropy();cb(t);},undefined,()=>console.warn('texture failed'));
 tex(D.t[0],t=>{t.encoding=THREE.sRGBEncoding;mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true;});
 tex(D.t[1],t=>{mat.roughnessMap=t;mat.metalnessMap=t;mat.roughness=1;mat.metalness=1;mat.needsUpdate=true;});
 tex(D.t[2],t=>{mat.normalMap=t;mat.needsUpdate=true;});
 const m=new THREE.Mesh(g,mat);
 const b=g.boundingBox,sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
 const s=2.4/sz.y;m.scale.setScalar(s);m.position.copy(c.multiplyScalar(-s));
 scene.add(m);m.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(m),bs=bb.getSize(new THREE.Vector3()),bc=bb.getCenter(new THREE.Vector3());
 const rc=new THREE.Raycaster();
 ROLES.forEach((r,ix)=>{
  const y=bb.min.y+bs.y*r.h,R=Math.max(bs.x,bs.z)*2;
  const o=new THREE.Vector3(bc.x+Math.sin(r.az)*R,y,bc.z+Math.cos(r.az)*R);
  const d=new THREE.Vector3(-Math.sin(r.az),0,-Math.cos(r.az));
  rc.set(o,d);const h=rc.intersectObject(m)[0];let pt,n;
  if(h){pt=h.point.clone();n=h.face.normal.clone().transformDirection(m.matrixWorld);if(n.dot(d)>0)n.negate();}
  else{n=d.clone().negate();pt=bc.clone().addScaledVector(n,Math.max(bs.x,bs.z)/2);}
  pt.addScaledVector(n,.03);
  const el=document.createElement('div');el.className='tat';el.innerHTML='<b>'+r.i+'</b><span>'+r.k+'</span>';
  document.body.appendChild(el);spots.push({r,pt,n,el});el.onclick=()=>open(ix);
  const bt=document.createElement('button');bt.className='pill';bt.innerHTML='<small>0'+(ix+1)+'</small>'+r.k;bt.onclick=()=>open(ix);$('dock').appendChild(bt);
 });
 homePos.set(0,.35,Math.max(5.2,bs.y*2.15));cam.position.copy(homePos);
 ctl.autoRotate=true;ctl.autoRotateSpeed=1.4;
 $('load').style.opacity=0;setTimeout(()=>$('load').remove(),700);
}catch(e){fail('Could not build the bag: '+e.message);console.error(e);}
ctl.addEventListener('start',()=>{ctl.autoRotate=false;tween=null;});

const v=new THREE.Vector3(),tc=new THREE.Vector3();
(function loop(){requestAnimationFrame(loop);
 if(tween){cam.position.lerp(tween.p,.07);ctl.target.lerp(tween.t,.07);if(cam.position.distanceTo(tween.p)<.01)tween=null;}
 ctl.update();
 spots.forEach(s=>{v.copy(s.pt).project(cam);tc.copy(cam.position).sub(s.pt).normalize();
  s.el.classList.toggle('on',s.n.dot(tc)>.25&&v.z<1);
  s.el.style.transform='translate('+((v.x+1)/2*innerWidth)+'px,'+((1-v.y)/2*innerHeight)+'px)';});
 renderer.render(scene,cam);})();
