const $=i=>document.getElementById(i), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let T;
try{ T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js'); start(); }
catch(e){ console.error(e); $('cnt').textContent=''; $('msg').textContent='Trình duyệt này không mở được cảnh 3D.'; }

async function start(){
const small=innerWidth<760, N=small?1500:2800;
await Promise.race([document.fonts.load('900 100px Saira','ĐỨC>_'),new Promise(r=>setTimeout(r,2500))]);

/* ---------- cảnh ---------- */
const ren=new T.WebGLRenderer({canvas:$('scene'),antialias:true,powerPreference:'high-performance'});
let dpr=Math.min(devicePixelRatio,small?1.5:1.75);
ren.toneMapping=T.ACESFilmicToneMapping; ren.toneMappingExposure=1.15;
ren.shadowMap.enabled=true; ren.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene(), cam=new T.PerspectiveCamera(32,1,.1,260);
const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const sky=new T.CanvasTexture(paint(4,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#03171c');l.addColorStop(.3,'#07303a');l.addColorStop(.47,'#0e4850');l.addColorStop(1,'#0e4850');g.fillStyle=l;g.fillRect(0,0,w,h)}));
sky.colorSpace=T.SRGBColorSpace; const dome=new T.Mesh(new T.SphereGeometry(230,32,24),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false,depthWrite:false,toneMapped:true}));dome.renderOrder=-1;sc.add(dome); sc.fog=new T.Fog('#0e4850',38,125);
// ánh sáng phản chiếu: vài dãy đèn pha
{const e=new T.Scene();e.background=new T.Color('#0a3138');const put=(c,k,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 put('#fff2d8',9,-8,9,6,7,3);put('#ffd9b0',6,9,7,4,4,4);put('#7fe0ee',4,0,4,-10,14,3);const p=new T.PMREMGenerator(ren);sc.environment=p.fromScene(e,.04).texture;sc.environmentIntensity=.75}
const sun=new T.DirectionalLight('#ffe9cc',3.4);sun.position.set(-16,30,26);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-30,right:30,top:28,bottom:-22,near:1,far:95});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun);
const rim=new T.DirectionalLight('#59d6e6',1.6);rim.position.set(18,10,-24);sc.add(rim);
const flash=new T.PointLight('#ff9a5a',0,26,1.6);sc.add(flash);
// tôn sóng của container
const ribs=(a,b)=>new T.CanvasTexture(paint(256,128,(g,w,h)=>{for(let x=0;x<w;x++){const s=.5+.5*Math.sin(x/w*Math.PI*26);const v=Math.round(a+(b-a)*s);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,1,h)}g.fillStyle=`rgb(${b},${b},${b})`;g.fillRect(0,0,w,9);g.fillRect(0,h-9,w,9);g.fillRect(0,0,7,h);g.fillRect(w-7,0,7,h)}));
const map=ribs(150,255);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
const mat=new T.MeshStandardMaterial({map,bumpMap:ribs(0,255),bumpScale:1.2,roughness:.42,metalness:.3});
const box=new T.BoxGeometry(.96,.47,.47);
const mesh=new T.InstancedMesh(box,mat,N);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
mesh.setColorAt(0,new T.Color(1,1,1));sc.add(mesh);
const twin=new T.InstancedMesh(box,mat,N);twin.instanceMatrix=mesh.instanceMatrix;twin.instanceColor=mesh.instanceColor;twin.frustumCulled=false;twin.scale.y=-1;sc.add(twin);
const floor=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({color:'#062329',roughness:1,metalness:0,transparent:true,opacity:.8,envMapIntensity:.4}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);

let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const C=o=>new T.Color(o), hot=['#ff5a2b','#ff7a3c','#f7b538','#f3eddd','#f3eddd','#e23d28'].map(C), cool=['#1c7f86','#14606b','#2a6fb0','#1d4f86','#c9c3b2'].map(C);
const orange=C('#ff5a2b'),yellow=C('#f7b538'),bone=C('#f3eddd'),teal=C('#22a79c'),blue=C('#2f79c9'),grey=C('#567a80');
const pick=a=>a[Math.floor(rnd()*a.length)];
// bãi phía xa và cẩu
{const n=small?500:1300,y=new T.InstancedMesh(box,mat,n),d=new T.Object3D();let i=0;while(i<n){const x=Math.round((rnd()-.5)*46)*2.7,z=-30-Math.floor(rnd()*7)*6,h=1+Math.floor(rnd()*5);for(let k=0;k<h&&i<n;k++){d.position.set(x,.6+k*1.2,z);d.scale.set(2.6,2.5,2.5);d.updateMatrix();y.setMatrixAt(i,d.matrix);y.setColorAt(i++,pick(cool))}}sc.add(y);
 const steel=new T.MeshStandardMaterial({color:'#c8482a',roughness:.6}),lamp=new T.MeshBasicMaterial({color:new T.Color('#ffe2b0').multiplyScalar(3)});
 const crane=(X,Z,k)=>{const g=new T.Group(),b=(w,h,l,x,yy,z,m=steel)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,l),m);q.position.set(x,yy,z);g.add(q);return q};
  for(const x of[-4,4])for(const z of[-3,3])b(.6,20,.6,x,10,z);b(9,.6,.6,0,13,3);b(9,.6,.6,0,13,-3);b(34,.9,1.2,8,20,0);b(.6,9,.6,0,24.5,0);
  const s=(x,l,r)=>{const q=b(l,.25,.25,x,24.4,0);q.rotation.z=r};s(8,18.4,-.51);s(-4,11,.95);for(const x of[-6,2,10,18,24])b(.5,.25,.5,x,19.3,0,lamp);g.position.set(X,0,Z);g.scale.setScalar(k);sc.add(g)};
 crane(-34,-46,1.25);crane(22,-58,1.35);}

/* ---------- trạng thái mong muốn ---------- */
// mỗi hình là danh sách [x,y,z,quay ngang,quay dọc,màu]
function voxel(w,h,depth,draw,colour){const s=20,c=paint(w*s,h*s,draw),px=c.getContext('2d').getImageData(0,0,w*s,h*s).data,out=[];
 for(let r=0;r<h*2;r++)for(let q=0;q<w;q++){let a=0;for(let j=1;j<10;j+=2)for(let i=1;i<20;i+=3)a+=px[(((r*10+j)*w*s)+(q*20+i))*4+3];
  if(a/255/35>.5)for(let k=0;k<depth;k++)out.push([q-w/2+.5,h-r*.5-.25,(k-(depth-1)/2)*.5,0,0,colour(q,r,k)])}return out}
const forms={},gates=['Build','Quét','Staging','Production'],bad=[0,0,0,0];let flow=0,speed=2.6,stuck=-1;
{const g=paint(8,8,()=>{}).getContext('2d'),wd=c=>{g.font='900 350px Saira, sans-serif';return g.measureText(c).width},tot=wd('ĐỨC'),l=[];
 [['Đ',0,C('#ff5418')],['Ứ',wd('Đ'),bone],['C',wd('ĐỨ'),C('#ffb01f')]].forEach(([ch,x,c])=>l.push(...voxel(36,19,small?2:4,g=>{g.fillStyle='#fff';g.font='900 350px Saira, sans-serif';g.fillText(ch,360-tot/2+x,378)},()=>rnd()<.1?pick(hot):c.clone().multiplyScalar(.82+rnd()*.24))));
 forms.name={list:l,box:[36,19]}}
{const l=[];for(const X of[-12,-4,4,12]){for(const z of[-3,-2.5,2.5,3])for(let y=0;y<12;y++)for(const x of[-.5,.5])l.push([X+x,y*.5+.25,z,0,0,bone]);for(let z=-6;z<=6;z++)for(const y of[12,13])for(const x of[-.5,.5])l.push([X+x,y*.5+.25,z*.5,0,0,orange])}
 const st=l.length,lanes=small?4:7,per=34;for(let a=0;a<lanes;a++)for(let k=0;k<2;k++)for(let q=0;q<per;q++)l.push([q*1.2-20.4,1+k*.5,(a-(lanes-1)/2)*.6,0,0,grey]);
 const en=l.length;for(let q=-20;q<=20;q++)for(let z=-(small?3:5);z<=(small?3:5);z++)l.push([q,.25,z*.5,0,0,cool[1]]);
 const cols=[grey,yellow,orange,blue,teal];
 forms.pipe={list:l,st,box:[32,14],tags:gates.map((n,g)=>[n,()=>[g*8-12,8.4,0]]),move(i,t,o){if(i<st||i>=en)return;const h=l[i],x=((h[0]+20.4+flow)%40.8)-20.4;o.x=x;o.jump=x<-19.6;o.c=cols[x<-12?0:x<-4?1:x<4?2:x<12?3:4]}}}
{const l=[],n=52;for(let a=0;a<n;a++){const f=a/n,half=(f*2)%1;if(half>.93)continue;const wide=half>.72?(.93-half)/.21*4.2+.4:2;for(let u=-8;u<=8;u++)for(let v=-3;v<=3;v++)if(Math.abs(u*.5)<=wide&&Math.abs(v)<(small?2:3))l.push([f*Math.PI*2,8+u*.5,v*.5,0,0,f<.5?orange:teal])}
 forms.loop={list:l,tags:[['Git: trạng thái mong muốn',t=>[Math.cos(1.35+t*.28)*8,12.6+Math.sin(1.35+t*.28)*8,1.6]],['Cụm: trạng thái thật',t=>[Math.cos(4.49+t*.28)*8,12.6+Math.sin(4.49+t*.28)*8,1.6]]],polar:true,box:[25,25],move(i,t,o){const h=l[i],a=h[0]+t*.28;o.x=Math.cos(a)*h[1];o.y=12.6+Math.sin(a)*h[1];o.z=h[2];o.rz=a+Math.PI/2}}}
{const l=[],W=small?20:26,D=small?7:10;for(let x=0;x<W;x++)for(let z=0;z<D;z++)for(let k=0;k<10;k++)l.push([(x-W/2+.5)*1.08,k*.5+.25,(z-D/2)*1.02,0,0,teal,k]);
 forms.graph={list:l,box:[W*1.1,13],move(i,t,o){const h=l[i],p=.5+.28*Math.sin(h[0]*.42+t*.9)+.2*Math.sin(h[2]*.7-t*.6+h[0]*.2)+.12*Math.sin(h[0]*1.3+t*1.7),top=Math.max(1,p*10),k=h[6];o.y=(k<top?k:top-1+(k-top)*.02)*.5+.25+(k<top?k*.35:(top-1)*.35);o.c=k<3?teal:k<6?yellow:orange;}}}
forms.site={list:voxel(30,19,small?2:3,(g)=>{g.scale(20,20);g.strokeStyle=g.fillStyle='#fff';g.fillRect(0,0,30,3.5);g.fillRect(0,0,1,19);g.fillRect(29,0,1,19);g.fillRect(0,18,30,1);g.clearRect(2,1,2,1.5);g.clearRect(5,1,2,1.5);g.clearRect(8,1,2,1.5);g.fillRect(3,5.5,13,2);g.fillRect(3,8.5,10,1);g.fillRect(3,10.5,11,1);g.fillRect(3,13,5,2.5);g.fillRect(18,5.5,9,10)},(q,r)=>r<7?blue:q>=18&&q<27&&r>8&&r<34?pick(hot):r>=26&&r<31&&q<9?orange:bone),box:[30,19]};
{const l=[],L=small?46:62,H=small?6:8;for(let q=0;q<L;q++)for(const s of[-1,1])for(let k=0;k<H;k++)for(let e=0;e<(small?2:3);e++)if(k<H-2||rnd()>.35)l.push([s*(3.4+e*.52),k*.5+.25,9-q*1.05,Math.PI/2,0,pick(rnd()<.55?hot:cool)]);forms.aisle={list:l,box:[8,6]}}
{const l=voxel(26,15,small?2:4,(g)=>{g.scale(20,20);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3.2;g.beginPath();g.moveTo(1.5,2);g.lineTo(10,7.5);g.lineTo(1.5,13);g.stroke();g.fillRect(13,12,12,2.6)},(q)=>q>=12?orange:bone);
 forms.prompt={list:l,box:[26,15],move(i,t,o){if(l[i][0]>-.5&&!still&&t%1.6>1.05)o.s=.02}}}
// container thừa xếp gọn hai bên; sắp theo x để cả bầy chuyển động mềm
for(const k in forms){const f=forms[k],n=f.list.length;const ord=[...Array(Math.min(n,N)).keys()];if(n>N){for(let i=0;i<N;i++)ord[i]=Math.floor(i*n/N)}
 let c=0;f.spare=[];for(let i=ord.length;i<N;i++){const s=c%2?1:-1,j=c>>1,col=Math.floor(j/60);f.spare.push([s*(k==='aisle'?9+(col%8)*1.05:23+(col%9)*1.05),(j%5)*.5+.25,-3-Math.floor(j%60/5)*.55-(k==='aisle'?col*3:0),0,0,pick(cool)]);c++}
 const all=[...ord.map(i=>({i,h:f.list[i]})),...f.spare.map(h=>({i:-1,h}))];all.sort((a,b)=>(f.polar&&a.i>=0?Math.cos(a.h[0])*8:a.h[0])-(f.polar&&b.i>=0?Math.cos(b.h[0])*8:b.h[0])+(rnd()-.5)*4);f.all=all}

/* ---------- vòng lặp đối chiếu ---------- */
const P=new Float32Array(N*3),Vv=new Float32Array(N*3),R=new Float32Array(N*3),W=new Float32Array(N*3),Sz=new Float32Array(N).fill(1),free=new Float32Array(N),wait=new Float32Array(N),stiff=new Float32Array(N),K=mesh.instanceColor.array;
for(let i=0;i<N;i++){const h=forms.name.all[i].h;P[i*3]=h[0]+(rnd()-.5)*30;P[i*3+1]=22+rnd()*34;P[i*3+2]=(rnd()-.5)*24;stiff[i]=30+rnd()*34;wait[i]=still?0:rnd()*.9+(h[0]+18)/36*.8;R[i*3]=rnd()*3;R[i*3+2]=rnd()*3}
let form='name',cause='load',t0=0,done=false,time=0,ok=0;const o={},m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler(),v3=new T.Vector3(),s3=new T.Vector3();
function want(i){const a=forms[form].all[i],h=a.h;o.x=h[0];o.y=h[1];o.z=h[2];o.ry=h[3];o.rz=h[4];o.c=h[5];o.s=1;o.jump=false;if(a.i>=0&&forms[form].move)forms[form].move(a.i,still?2:time,o)}
function shape(f){if(f===form)return;form=f;cause='move';t0=time;done=false;for(let i=0;i<N;i++)wait[i]=still?0:rnd()*.35}
function blast(p,r,pow){cause='blast';t0=time;done=false;flash.position.copy(p);flash.position.z+=2;flash.intensity=900;shake=still?0:.35;
 for(let i=0;i<N;i++){const a=i*3,dx=P[a]-p.x,dy=P[a+1]-p.y,dz=P[a+2]-p.z,d=Math.hypot(dx,dy,dz);if(d>r)continue;const f=pow*(1.15-d/r),n=1/(d+.6);
  Vv[a]=dx*n*f+(Math.random()-.5)*4;Vv[a+1]=dy*n*f+Math.random()*f*.55;Vv[a+2]=dz*n*f*.8+(Math.random()-.25)*f*.6;for(let k=0;k<3;k++)W[a+k]=(Math.random()-.5)*14;free[i]=1.2+Math.random()*1.5+d*.05}}
let shake=0;
function step(dt){ok=0;bad.fill(0);const pipe=form==='pipe',part=forms.pipe.st/4;let was=0;const near=forms[form].move?2.2:.3;
 for(let i=0;i<N;i++){const a=i*3;was=ok;want(i);
  if(free[i]>0){free[i]-=dt;Vv[a+1]-=22*dt;for(let k=0;k<3;k++){P[a+k]+=Vv[a+k]*dt;R[a+k]+=W[a+k]*dt}
   if(P[a+1]<.25){P[a+1]=.25;Vv[a+1]*=-.34;Vv[a]*=.72;Vv[a+2]*=.72;for(let k=0;k<3;k++)W[a+k]*=.55}
   if(free[i]<=0)for(let k=0;k<3;k++)R[a+k]=Math.atan2(Math.sin(R[a+k]),Math.cos(R[a+k]))}
  else if(wait[i]>0)wait[i]-=dt;
  else{if(o.jump||still){P[a]=o.x;P[a+1]=o.y;P[a+2]=o.z;Vv[a]=Vv[a+1]=Vv[a+2]=0}
   else{const s=stiff[i],d=2*Math.sqrt(s)*.86;Vv[a]+=((o.x-P[a])*s-Vv[a]*d)*dt;Vv[a+1]+=((o.y-P[a+1])*s-Vv[a+1]*d)*dt;Vv[a+2]+=((o.z-P[a+2])*s-Vv[a+2]*d)*dt;P[a]+=Vv[a]*dt;P[a+1]=Math.max(.24,P[a+1]+Vv[a+1]*dt);P[a+2]+=Vv[a+2]*dt}
   const e=still?1:1-Math.exp(-7*dt),turn=x=>Math.atan2(Math.sin(x),Math.cos(x));R[a]-=turn(R[a])*e;R[a+1]+=turn(o.ry-R[a+1])*e;R[a+2]+=turn(o.rz-R[a+2])*e;
   if(Math.abs(P[a]-o.x)+Math.abs(P[a+1]-o.y)+Math.abs(P[a+2]-o.z)<near||o.jump)ok++}
  if(pipe&&ok===was){const g=forms.pipe.all[i].i;if(g>=0&&g<part*4)bad[Math.floor(g/part)]++}
  const e=1-Math.exp(-5*dt);K[a]+=(o.c.r-K[a])*e;K[a+1]+=(o.c.g-K[a+1])*e;K[a+2]+=(o.c.b-K[a+2])*e;Sz[i]+=(o.s-Sz[i])*(1-Math.exp(-14*dt));
  m4.compose(v3.set(P[a],P[a+1],P[a+2]),q4.setFromEuler(eu.set(R[a],R[a+1],R[a+2])),s3.setScalar(Sz[i]));m4.toArray(mesh.instanceMatrix.array,i*16)}
 const lim=Math.min(1,N/forms.pipe.list.length)*part*.06;stuck=pipe&&cause==='blast'&&!done?bad.findIndex(n=>n>lim):-1;
 speed+=((stuck<0?2.6:0)-speed)*(1-Math.exp(-9*dt));if(!still)flow+=speed*dt;
 mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}

/* ---------- máy quay theo cuộn trang ---------- */
const secs=[...document.querySelectorAll('section')],eye=new T.Vector3(0,6,70),look=new T.Vector3(0,8,0),off=[0,0],E=new T.Vector3(),L=new T.Vector3(),mouse=[0,0];
const angle={name:[-.16,.05],pipe:[.5,.32],loop:[-.42,.06],graph:[.48,.42],site:[-.38,.08],prompt:[.2,.05]};
let W0=0,H0=0;
function size(){W0=$('scene').clientWidth;H0=$('scene').clientHeight;ren.setPixelRatio(dpr);ren.setSize(W0,H0,false);cam.aspect=W0/H0}
addEventListener('resize',size);size();
function camera(dt){let s=secs[0],p=0;for(const x of secs){const r=x.getBoundingClientRect();if(r.top<H0*.55){s=x;p=Math.min(1,Math.max(0,(H0*.55-r.top)/r.height))}}
 shape(s.dataset.f);if(document.body.dataset.text!==s.dataset.text)document.body.dataset.text=s.dataset.text;
 const phone=W0<760,side=s.dataset.text==='side';let ox=0,oy=0,fd=14;
 if(form==='aisle'){E.set(Math.sin(p*5)*.5,2.1,13-p*44);L.set(0,1.9,E.z-12)}
 else{const[bw,bh]=forms[form].box,fx=side&&!phone?.56:phone?.92:.8,fy=phone?.42:side?.72:.47,tv=Math.tan(cam.fov*Math.PI/360),d=Math.max(bw/(2*tv*cam.aspect*fx),bh/(2*tv*fy))+3;fd=d-6;
  const[a0,b]=angle[form],a=a0+(p-.5)*.5*(form==='name'?.4:1);L.set(0,form==='loop'?12.6:bh*.48,0);E.set(Math.sin(a)*Math.cos(b)*d,Math.max(1.2,L.y+Math.sin(b)*d-(form==='name'?2.5:0)),Math.cos(a)*Math.cos(b)*d);if(side&&!phone)ox=-.2;oy=phone?.2:side?0:.17}
 E.x+=mouse[0]*(form==='aisle'?.4:2.2);E.y+=mouse[1]*(form==='aisle'?.2:1.1);
 const e=still?1:1-Math.exp(-2.6*dt);eye.lerp(E,e);look.lerp(L,e);off[0]+=(ox-off[0])*e;off[1]+=(oy-off[1])*e;
 sc.fog.near+=(fd-sc.fog.near)*e;sc.fog.far=sc.fog.near+(form==='aisle'?46:85);dome.position.set(eye.x,0,eye.z);
 cam.position.copy(eye);if(shake>.002){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake;shake*=Math.exp(-6*dt)}
 cam.lookAt(look);cam.setViewOffset(W0,H0,off[0]*W0,off[1]*H0,W0,H0)}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still){mouse[0]=e.clientX/innerWidth*2-1;mouse[1]=.5-e.clientY/innerHeight}});
const ray=new T.Raycaster();
$('scene').addEventListener('click',e=>{const r=$('scene').getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 const g=ray.ray.origin,d=ray.ray.direction;let best=1e9,b=-1;for(let i=0;i<N;i++){const x=P[i*3]-g.x,y=P[i*3+1]-g.y,z=P[i*3+2]-g.z,t=x*d.x+y*d.y+z*d.z;if(t>0&&t<best&&Math.hypot(x-d.x*t,y-d.y*t,z-d.z*t)<.75){best=t;b=i}}
 if(b<0&&form!=='aisle'&&Math.abs(d.z)>.05){const t=-g.z/d.z,x=g.x+d.x*t,y=g.y+d.y*t,[w,h]=forms[form].box;if(t>0&&Math.abs(x)<w/2+2&&y>-1&&y<h+2)blast(new T.Vector3(x,Math.max(1,y),0),6.5,20)}
 if(b>=0)blast(new T.Vector3(P[b*3],P[b*3+1],P[b*3+2]),form==='aisle'?3.2:5.5,form==='aisle'?9:20)});
$('one').onclick=()=>blast(new T.Vector3((Math.random()-.5)*26,5+Math.random()*6,0),6.5,21);
$('all').onclick=()=>blast(new T.Vector3(0,5,-2),60,25);

$('gate').onclick=()=>blast(new T.Vector3(-4,4,1),4.6,17);
const tags=[0,1,2,3].map(()=>{const e=document.createElement('span');e.className='tag';$('tags').append(e);return e}),tv=new T.Vector3();
function label(){const l=forms[form].tags||[];tags.forEach((e,i)=>{const g=l[i];if(!g||(cause==='move'&&!done)){e.style.opacity=0;return}
 if(e.textContent!==g[0])e.textContent=g[0];tv.set(...g[1](still?2:time)).project(cam);const w=e.offsetWidth/2,x=Math.min(W0-w-8,Math.max(w+8,(tv.x+1)*W0/2)),y=(1-tv.y)*H0/2;
 e.style.transform=`translate(${x-w}px,${y-34-(W0<760&&form==='pipe'?(i%2)*34:0)}px)`;e.style.opacity=1;e.classList.toggle('bad',i===stuck)})}
/* ---------- chạy ---------- */
const nf=new Intl.NumberFormat('vi-VN'),df=new Intl.NumberFormat('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1});
let last=performance.now(),hud=0,slow=0,frames=0,level=0;
ren.setAnimationLoop(now=>{const raw=(now-last)/1000;last=now;const dt=Math.min(raw,.033);time+=dt;
 camera(dt);step(dt);cam.updateMatrixWorld();label();flash.intensity*=Math.exp(-7*dt);ren.render(sc,cam);
 if(raw<.5){slow+=raw;if(++frames===70){if(slow/70>.03&&level<3){level++;if(level===1)dpr=1;if(level===2)twin.visible=false;if(level===3){sun.castShadow=false}size()}slow=frames=0}}
 if((hud+=raw)>.12){hud=0;const good=ok>=N*.985;if(good&&!done){done=true;$('msg').textContent=cause==='blast'?`Tự phục hồi sau ${df.format(time-t0)} giây`:'Mọi thứ ổn định'}else if(!done)$('msg').textContent=stuck>=0?`Cổng ${gates[stuck]} hỏng, đã dừng`:cause==='blast'?`Đang phục hồi, ${df.format(time-t0)} giây`:cause==='move'?'Đang xếp lại':'Đang dỡ hàng';
  $('cnt').textContent=`${nf.format(ok)} / ${nf.format(N)} đúng chỗ`}});
}

// Bản đang chạy: version.json do pipeline ghi ra, không có thì giữ nguyên nội dung mặc định
fetch('version.json').then(r=>r.ok?r.json():null).then(v=>{
 if(!v||!/^[0-9a-f]{40}$/.test(v.commit))return;
 const t=new Date(v.time),d=$('ver');d.textContent=`Commit ${v.commit.slice(0,7)}, deploy ${t.toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})}. `;$('ver-label').textContent='Bản đang chạy';
 if(/^https:\/\/github\.com\//.test(v.run)){const a=document.createElement('a');a.href=v.run;a.textContent='Xem lần chạy pipeline';d.append(a)}
}).catch(()=>{});
