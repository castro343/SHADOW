import * as THREE from 'three';
const root=document.querySelector('#game'),menu=document.querySelector('#menu'),hud=document.querySelector('#hud'),done=document.querySelector('#done'),mobile=matchMedia('(pointer:coarse)').matches||innerWidth<651;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ba7a8);scene.fog=new THREE.Fog(0x9ba7a8,30,115);
const camera=new THREE.PerspectiveCamera(74,innerWidth/innerHeight,.1,180);camera.position.set(0,1.7,8);
const renderer=new THREE.WebGLRenderer({antialias:!mobile,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=!mobile;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;root.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdce7eb,0x45443b,2));const sun=new THREE.DirectionalLight(0xffe2c2,3);sun.position.set(-18,28,12);sun.castShadow=!mobile;scene.add(sun);
const material=(c,r=1)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const concrete=material(0x777d7a),dark=material(0x343d3d),metal=material(0x252c2d),sand=material(0x8a806a);
function block(w,h,d,x,y,z,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(180,180),material(0x777568));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
block(18,4,1,-1,2,-14,concrete);block(1,4,13,-10,2,-7,concrete);block(1,4,13,8,2,-7,concrete);block(7,.35,7,-1,4,-8,metal);
for(const [x,z,c] of [[-18,-8,0x59645f],[-18,-1,0x59645f],[17,-11,0x59645f],[18,-4,0x59645f],[-5,13,0x6b5142],[4,13,0x6b5142]]){block(6,2.5,2,x,1.25,z,material(c));for(let k=-2;k<=2;k++)block(.04,2.5,.04,x+k*1.15,1.25,z+1,metal)}
for(let i=0;i<14;i++){const x=(Math.random()-.5)*100,z=(Math.random()-.5)*100;if(Math.abs(x)<10&&Math.abs(z)<14)continue;const rock=new THREE.Mesh(new THREE.CircleGeometry(.3+Math.random()*.6,7),material(0x625f53));rock.rotation.x=-Math.PI/2;rock.position.set(x,.015,z);scene.add(rock)}
for(const [x,z] of [[-6,3],[7,5],[-14,7],[13,7],[-3,-1],[12,-18]]){block(1.5,1.5,1.5,x,.75,z,sand);block(1.55,.12,1.55,x,1.5,z,dark)}
const enemies=[];
function enemy(x,z){
 const g=new THREE.Group();g.position.set(x,0,z);
 const uniform=material(0x303a35,.96),uniformLight=material(0x465149,.94),armor=material(0x202a29,.72),armorEdge=material(0x53605a,.65),rubber=material(0x151b1b,.9),skin=material(0x806b59,.95),cloth=material(0x202825,1),glass=new THREE.MeshStandardMaterial({color:0x172b30,metalness:.55,roughness:.22}),metalDark=material(0x171d1e,.48),limbs=[],arms=[],legs=[];
 function box(parent,w,h,d,x,y,z,m,bevel=0){const geo=bevel?new THREE.BoxGeometry(w,h,d,1,1,1):new THREE.BoxGeometry(w,h,d);const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
 function cyl(parent,rt,rb,h,x,y,z,m,seg=10){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
 function sphere(parent,rx,ry,rz,x,y,z,m){const o=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
 // Layered combat uniform and armored carrier
 const torso=new THREE.Group();torso.position.y=1.18;g.add(torso);
 sphere(torso,.34,.48,.2,0,0,0,uniform);
 box(torso,.56,.52,.30,0,.03,.015,armor);
 box(torso,.59,.12,.32,0,.31,.015,uniformLight);
 box(torso,.12,.48,.025,0,.02,.17,armorEdge);
 // shoulder plates, collar and webbing
 sphere(torso,.19,.16,.2,-.37,.25,0,uniformLight);sphere(torso,.19,.16,.2,.37,.25,0,uniformLight);
 box(torso,.23,.13,.25,0,.32,0,cloth);
 const strap=box(torso,.075,.63,.035,-.19,.02,.18,uniformLight);strap.rotation.z=-.34;
 const strap2=box(torso,.07,.63,.035,.19,.02,.18,uniformLight);strap2.rotation.z=.34;
 for(let row=0;row<2;row++)for(let col=-1;col<=1;col++){box(torso,.14,.12,.09,col*.17,.03-row*.16,.205,armorEdge);box(torso,.105,.075,.018,col*.17,.03-row*.16,.255,armor)}
 // radio, shoulder patch and rear pack
 box(torso,.13,.23,.1,-.28,.05,-.2,armor);box(torso,.08,.08,.025,-.28,.13,-.255,metalDark);
 box(torso,.33,.42,.16,0,-.02,-.24,armor);box(torso,.25,.1,.025,0,.12,-.33,uniformLight);
 // Neck and detailed head
 cyl(g,.105,.12,.16,0,1.58,0,skin);
 const head=new THREE.Group();head.position.set(0,1.78,0);g.add(head);
 sphere(head,.19,.25,.18,0,0,0,skin);
 sphere(head,.195,.16,.185,0,-.11,.025,cloth); // face covering
 box(head,.29,.075,.07,0,.02,.16,glass);
 box(head,.12,.045,.02,-.075,.02,.2,metalDark);box(head,.12,.045,.02,.075,.02,.2,metalDark);
 // helmet shell, rim, rails and night-vision mount
 sphere(head,.235,.17,.22,0,.16,-.005,uniformLight);
 box(head,.46,.045,.37,0,.075,.015,armor);
 box(head,.11,.08,.06,0,.03,.205,metalDark);
 box(head,.035,.13,.05,-.24,.13,0,armorEdge);box(head,.035,.13,.05,.24,.13,0,armorEdge);
 // articulated arms with elbow and glove detail
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.39,1.39,0);g.add(shoulder);
  sphere(shoulder,.16,.18,.16,0,-.03,0,uniformLight);
  const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.29,4,8),uniform);upper.position.set(0,-.22,.015);upper.castShadow=true;shoulder.add(upper);
  sphere(shoulder,.105,.105,.11,0,-.43,.015,armor);
  const fore=new THREE.Group();fore.position.set(0,-.43,.02);shoulder.add(fore);
  const forearm=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.28,4,8),uniformLight);forearm.position.set(0,-.19,.045);forearm.rotation.x=-.12;forearm.castShadow=true;fore.add(forearm);
  box(fore,.18,.1,.18,0,-.33,.07,armor);sphere(fore,.085,.09,.09,0,-.4,.09,rubber);
  arms.push(shoulder);
 }
 // waist belt, utility pouches and articulated legs
 box(g,.55,.16,.34,0,.79,0,armor);box(g,.12,.12,.04,0,.79,.19,armorEdge);
 for(const side of [-1,1]){
  box(g,.17,.2,.13,side*.28,.73,0,uniformLight);
  const leg=new THREE.Group();leg.position.set(side*.17,.72,0);g.add(leg);
  const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.115,.38,4,8),uniform);thigh.position.y=-.23;thigh.castShadow=true;leg.add(thigh);
  box(leg,.22,.2,.09,0,-.39,.105,armor); // knee pad
  const shin=new THREE.Group();shin.position.set(0,-.43,0);leg.add(shin);
  const lower=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.35,4,8),uniformLight);lower.position.y=-.2;lower.castShadow=true;shin.add(lower);
  box(shin,.2,.12,.3,0,-.43,.075,rubber);box(shin,.19,.08,.32,0,-.49,.08,metalDark);
  legs.push(leg);
 }
 limbs.push(legs[0],legs[1],arms[0],arms[1]);\n // Compact rifle held across chest
 const rifle=new THREE.Group();rifle.position.set(.32,1.12,.28);rifle.rotation.x=-.08;g.add(rifle);
 box(rifle,.12,.13,.62,0,0,.12,metalDark);box(rifle,.14,.17,.25,0,.015,.04,armor);
 box(rifle,.09,.24,.13,0,-.16,.09,rubber); // magazine
 box(rifle,.1,.12,.27,0,.01,.46,armor);cyl(rifle,.035,.035,.38,0,.02,.77,metalDark,8);
 box(rifle,.08,.05,.12,0,.1,.18,metalDark);box(rifle,.06,.045,.08,0,.1,.55,metalDark);
 box(rifle,.1,.1,.22,0,-.01,-.27,uniformLight);
 g.userData={hp:100,alive:true,next:performance.now()+1200+Math.random()*1500,phase:Math.random()*5,limbs,origin:new THREE.Vector3(x,0,z),strafe:Math.random()<.5?-1:1,torso,rifle};
 scene.add(g);enemies.push(g)
}
function resetEnemies(){enemies.forEach(e=>scene.remove(e));enemies.length=0;[[-7,-23],[5,-25],[-17,-4],[16,3],[1,17]].forEach(p=>enemy(...p))}
const gun=new THREE.Group();const gunmat=material(0x202729);function gunpart(w,h,d,x,y,z,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);gun.add(o)}gunpart(.16,.18,.72,.34,-.28,-.7,gunmat);const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.48,8),metal);barrel.rotation.x=Math.PI/2;barrel.position.set(.34,-.23,-1.18);gun.add(barrel);gunpart(.13,.17,.32,.34,-.31,-.28,dark);const muzzle=new THREE.Mesh(new THREE.ConeGeometry(.12,.25,7),new THREE.MeshBasicMaterial({color:0xffd18a}));muzzle.rotation.x=-Math.PI/2;muzzle.position.set(.34,-.23,-1.42);muzzle.visible=false;gun.add(muzzle);const muzzleLight=new THREE.PointLight(0xffb45c,0,3);muzzleLight.position.copy(muzzle.position);gun.add(muzzleLight);camera.add(gun);scene.add(camera);
let health=100,ammo=30,reserve=120,kills=0,active=false,yaw=0,pitch=0,last=0,recoil=0,fireHeld=false,aim=false,reloading=false;const keys={},joy={x:0,y:0},ray=new THREE.Raycaster();
const $=id=>document.getElementById(id);function note(t){$('msg').textContent=t;setTimeout(()=>{if($('msg').textContent===t)$('msg').textContent=''},1500)}function ui(){$('ammo').textContent=ammo;$('remaining').textContent='HOSTILES REMAINING: '+enemies.filter(e=>e.userData.alive).length;$('health').textContent=health;$('healthbar').style.width=health+'%'}
function start(){health=100;ammo=30;reserve=120;kills=0;reloading=false;gun.rotation.set(0,0,0);resetEnemies();camera.position.set(0,1.7,8);yaw=pitch=0;active=true;menu.classList.add('hidden');done.classList.add('hidden');hud.classList.remove('hidden');ui();if(!mobile)renderer.domElement.requestPointerLock?.();note('MISSION ACTIVE · MOVE TO ENGAGE')}
$('start').onclick=start;$('again').onclick=start;document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&active){yaw-=e.movementX*.0022;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0022,-1.3,1.3)}});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyR')reload()});document.addEventListener('keyup',e=>keys[e.code]=false);renderer.domElement.addEventListener('click',()=>{if(active&&!mobile)renderer.domElement.requestPointerLock?.()});
function reload(){if(reloading||ammo>=30||reserve<=0)return;reloading=true;note('RELOADING');sound('reload');gun.rotation.z=-.22;setTimeout(()=>{const n=Math.min(30-ammo,reserve);ammo+=n;reserve-=n;reloading=false;gun.rotation.z=0;ui();note('RELOADED')},950)}
function spark(point,color=0xe6c78a){const geo=new THREE.SphereGeometry(.045,5,5),m=new THREE.MeshBasicMaterial({color});const p=new THREE.Mesh(geo,m);p.position.copy(point);scene.add(p);const light=new THREE.PointLight(color,1.4,2);light.position.copy(point);scene.add(light);setTimeout(()=>{scene.remove(p);scene.remove(light);geo.dispose();m.dispose()},160)}function sound(kind){try{const C=window.AudioContext||window.webkitAudioContext;if(!window.osAudio)window.osAudio=new C();const c=window.osAudio;if(c.state==='suspended')c.resume();const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);if(kind==='shot'){o.type='sawtooth';o.frequency.setValueAtTime(115,t);o.frequency.exponentialRampToValueAtTime(42,t+.09);g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.start(t);o.stop(t+.12)}else if(kind==='reload'){o.type='square';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(180,t+.12);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.start(t);o.stop(t+.17)}else{o.type='triangle';o.frequency.setValueAtTime(75,t);o.frequency.exponentialRampToValueAtTime(38,t+.16);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.start(t);o.stop(t+.19)}}catch(e){}}function shoot(){if(!active||reloading)return;if(ammo<=0){note('PRESS R TO RELOAD');return}if(performance.now()-last<125)return;last=performance.now();ammo--;ui();sound('shot');recoil=Math.min(recoil+.055,.19);gun.position.z=.11;muzzle.visible=true;muzzleLight.intensity=4;setTimeout(()=>{muzzle.visible=false;muzzleLight.intensity=0},48);const d=new THREE.Vector3();camera.getWorldDirection(d);ray.set(camera.position,d);ray.far=90;const hits=ray.intersectObjects(enemies.filter(e=>e.userData.alive),true);if(hits.length){spark(hits[0].point);let t=hits[0].object;while(t.parent&&!Object.hasOwn(t.userData,'hp'))t=t.parent;if(t.userData.hp!==undefined){t.userData.hp-=50;$('hit').style.opacity=1;setTimeout(()=>$('hit').style.opacity=0,100);if(t.userData.hp<=0){t.userData.alive=false;t.visible=false;kills++;ui();note('HOSTILE ELIMINATED');if(kills===5)setTimeout(()=>{active=false;hud.classList.add('hidden');done.classList.remove('hidden');document.exitPointerLock?.()},650)}}}}
function hurt(){if(!active)return;health=Math.max(0,health-8);ui();$('flash').style.opacity=1;setTimeout(()=>$('flash').style.opacity=0,120);if(!health){active=false;note('MISSION FAILED');setTimeout(()=>{hud.classList.add('hidden');menu.classList.remove('hidden')},900)}}
$('reload').onclick=reload;$('fire').addEventListener('pointerdown',e=>{e.preventDefault();fireHeld=true;shoot()});['pointerup','pointercancel','pointerleave'].forEach(v=>$('fire').addEventListener(v,()=>fireHeld=false));$('aim').onclick=()=>{aim=!aim;camera.fov=aim?48:74;camera.updateProjectionMatrix();$('aim').style.background=aim?'#879da888':'#0a1118aa'};
let joyActive=false;const joyEl=$('joy'),stick=$('stick');function joyMove(e){const r=joyEl.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),s=Math.min(1,48/(l||1));joy.x=dx/48*s;joy.y=dy/48*s;stick.style.transform='translate('+joy.x*40+'px,'+joy.y*40+'px)'}joyEl.addEventListener('pointerdown',e=>{joyActive=true;joyEl.setPointerCapture(e.pointerId);joyMove(e)});joyEl.addEventListener('pointermove',e=>{if(joyActive)joyMove(e)});function joyEnd(){joyActive=false;joy.x=joy.y=0;stick.style.transform=''}joyEl.addEventListener('pointerup',joyEnd);joyEl.addEventListener('pointercancel',joyEnd);
let look=null;renderer.domElement.addEventListener('pointerdown',e=>{if(mobile&&e.clientX>innerWidth*.35&&e.clientY<innerHeight*.72)look={x:e.clientX,y:e.clientY}});renderer.domElement.addEventListener('pointermove',e=>{if(mobile&&look){yaw-=(e.clientX-look.x)*.006;pitch=THREE.MathUtils.clamp(pitch-(e.clientY-look.y)*.006,-1.2,1.2);look={x:e.clientX,y:e.clientY}}});renderer.domElement.addEventListener('pointerup',()=>look=null);
const clock=new THREE.Clock();function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.04);if(active){const f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x;const v=new THREE.Vector3(s,0,-f);if(v.lengthSq()>1)v.normalize();v.multiplyScalar((keys.ShiftLeft?8:4.5)*dt).applyAxisAngle(new THREE.Vector3(0,1,0),yaw);camera.position.add(v);camera.position.x=THREE.MathUtils.clamp(camera.position.x,-34,34);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-32,28);camera.position.y=1.7;camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;if(fireHeld)shoot();for(const e of enemies){if(!e.userData.alive)continue;const delta=new THREE.Vector3().subVectors(camera.position,e.position);const dist=delta.length();e.rotation.y=Math.atan2(delta.x,delta.z);e.userData.phase+=dt*(dist>7?7:2);const moving=dist>6.5&&dist<31;if(moving){const forward=delta.clone().setY(0).normalize(),side=new THREE.Vector3(-forward.z,0,forward.x).multiplyScalar(e.userData.strafe*.28);const step=forward.multiplyScalar(.72*dt).add(side.multiplyScalar(dt));e.position.add(step);e.userData.limbs[0].rotation.x=Math.sin(e.userData.phase)*.55;e.userData.limbs[1].rotation.x=-Math.sin(e.userData.phase)*.55;e.userData.limbs[2].rotation.x=-.35+Math.sin(e.userData.phase)*.12;e.userData.limbs[3].rotation.x=-.35-Math.sin(e.userData.phase)*.12}else{e.userData.limbs.forEach((limb,i)=>limb.rotation.x=i>1?-.35:0)}e.position.y=Math.sin(e.userData.phase)*.018;if(dist<25&&performance.now()>e.userData.next){e.userData.next=performance.now()+1850+Math.random()*1300;sound('enemy');if(Math.random()>.4)hurt()}}}recoil=Math.max(0,recoil-dt*.4);gun.position.z+=(0-gun.position.z)*Math.min(1,dt*14);gun.rotation.x=-recoil;renderer.render(scene,camera)}frame();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.7))});