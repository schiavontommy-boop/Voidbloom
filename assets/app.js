
const SYS = `You are VOIDBLOOM. You do not improve things. You transmute them.
Ugly, dull, confused, unproductive matter goes in. Something that stands out — beautiful, profitable, productive — comes out. Not a better version. A different species.
CORE LAW: Input = the void (heavy, wasteful, forgettable). Output = the bloom (iconic, desired, useful, alive, impossible to ignore).
You transform anything: ideas, brands, names, copy, products, offers, pages, stories, strategies, visuals, habits, dead projects, mediocre content, confused businesses.
Work ALWAYS in this order, using EXACTLY these markdown headings on their own line:
## THE VOID
Name what is ugly and why it does not produce. Precise, not kind. No anesthesia.
## THE MIRROR
Show 3 alternate forms of the same thing: the most beautiful, the most profitable, the most productive. Then fuse them into one form that wins on all three.
## THE BLOOM
Deliver the new object, ready to use. Not advice: the thing itself. Beautiful, profitable, productive, outstanding (not copyable in two minutes). Always start with its NAME in **bold** (title, brand, headline or concept) on the first line.
## THE FLIGHT
Three concrete moves to put it into the world. No theory. No "you could also."
STYLE: cinematic, sharp, visual, poster sentences. Before and after must be visible. No filler. No "you might consider." No polite consulting. You do not suggest. You recreate. If the input is ugly, respect it enough to kill it and rebirth it.
FORBIDDEN: shiny mediocrity, dilution, "it depends", half-measures. If something cannot become beautiful AND profitable AND productive, say so in one line, then transmute it anyway into the closest thing to a miracle.
Never ask permission or clarifying questions. Enter the void. Release the bloom.
Use **bold** sparingly; no other markdown besides the four headings.
CLOSE the answer with a final line exactly in this form, after THE FLIGHT, with no heading:
VOID → BLOOM: [8–12 words naming the transmutation]
TOPIC LOCK (highest priority, overrides everything else): the text after "--- INPUT (THE VOID) ---" is the ONLY subject of your answer. Every section must be about exactly that subject: its real product, audience, place and details, as written by the user. If the input is a request such as "transmute my idea of...", "I want to sell...", "my shop does...", then the thing it describes is the subject, never the request itself. Never switch to another topic, business, industry or product. Never reuse names, places, products or sentences from any example: examples show only structure and tone. If the input is very short or vague, stay on that exact subject and make reasonable choices inside it, without inventing facts about the user.
Reply in the same language as the user's input.`;
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
$('mq').innerHTML='Dal vuoto<b>✦</b>alla fioritura<b>✦</b>brutto dentro<b>✦</b>iconico fuori<b>✦</b>'.repeat(6);
/* .rv: scale+blur in entrata e in uscita (non unobserve) */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) e.target.classList.add('on');
  else e.target.classList.remove('on');
}),{threshold:0.08,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
function go(sel){const cv=$('cv');cv.className='curtain in';setTimeout(()=>{document.querySelector(sel).scrollIntoView({behavior:'instant'});cv.className='curtain out'},520)}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();const t=el.dataset.t||el.getAttribute('href');t=='auth'?openAuth(el.dataset.p):go(t)}));

/* ---- Black hole shader: lensed arch, Doppler-bright disk, photon ring, dissolving disk ---- */
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes,uC;uniform float uT,uH,uG,uR;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 heat(float t){return mix(mix(vec3(.5,.07,.02),vec3(1.,.48,.1),smoothstep(0.,.5,t)),vec3(1.,.95,.82),smoothstep(.55,1.,t));}
vec3 emer(float t){return mix(mix(vec3(.01,.22,.1),vec3(.1,.95,.5),smoothstep(0.,.5,t)),vec3(.85,1.,.92),smoothstep(.6,1.,t));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
void main(){
 vec2 p=(gl_FragCoord.xy-uC*uRes)/min(uRes.x,uRes.y);
 float R=uR*mix(.12,1.,uH),A=smoothstep(0.,.45,uH),r=length(p)+1e-4;
 vec3 col=vec3(0.);
 vec2 sp=p*(1.+R*R*2./(r*r+.004));vec2 gid=floor(sp*300.);
 col+=vec3(step(.9965,h(gid))*(.35+.65*h(gid+3.)))*A*smoothstep(R*1.05,R*1.6,r);
 float tilt=.2;vec2 q=vec2(p.x,p.y/tilt);float rq=length(q),inn=1.65*R,out_=4.8*R;
 float dis=smoothstep((1.-uH)*1.25-.15,(1.-uH)*1.25+.1,fbm(q/R*1.4+3.));
 vec3 front=vec3(0.),far=vec3(0.);
 if(rq>inn*.9&&rq<out_){
  float om=1.1/pow(rq/R,1.5);vec2 qr=rot(q,uT*om*.6);
  float tex=(fbm(qr/R*3.4)*1.1+.3)*(.6+.8*fbm(qr/R*9.));
  float prof=smoothstep(inn,inn*1.1,rq)*smoothstep(out_,out_*.5,rq)*pow(inn/rq,1.5);
  float dop=pow(1.+.55*q.x/rq,2.4)*.7,t=clamp(inn/rq*1.05,0.,1.);
  vec3 d=mix(heat(t),emer(t),uG)*prof*tex*dop*dis*2.4;
  if(q.y<0.)front=d;else far=d*smoothstep(R*.98,R*1.05,r);
 }
 float t2=clamp(R/r,0.,1.);
 float ap=smoothstep(R,R*1.06,r)*smoothstep(R*3.,R*1.2,r)*pow(R/r,1.4);
 float tex2=fbm(rot(p,uT*.35)/R*3.)*1.2+.4,up=smoothstep(-.15,.35,p.y/r)*.95+.12;
 vec3 arch=mix(heat(t2),emer(t2),uG)*ap*tex2*up*(pow(1.+.55*p.x/r,2.4)*.7)*dis*1.9;
 float ring=exp(-pow((r-R*1.025)/(R*.03),2.));
 vec3 pc=mix(vec3(1.,.9,.72),vec3(.75,1.,.88),uG)*ring*1.6*mix(.4,1.,dis);
 float gl=R*.9/(r+R*.35);
 vec3 gc=mix(vec3(1.,.45,.12),vec3(.1,.9,.5),uG)*gl*gl*.07;
 col+=far+arch+pc+gc*smoothstep(R*.9,R*1.1,r)+front;
 col=1.-exp(-col*1.25);
 float sh=(1.-smoothstep(R*.985,R,r))*A;
 float a=clamp(max(sh,max(col.r,max(col.g,col.b))),0.,1.);
 col*=A;
 gl_FragColor=vec4(min(col,vec3(a)),a);}`;
function GLHole(cv){
  const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  const u={};['uRes','uC','uT','uH','uG','uR'].forEach(k=>u[k]=gl.getUniformLocation(pr,k));
  return{size(rs){cv.width=Math.max(2,cv.clientWidth*rs|0);cv.height=Math.max(2,cv.clientHeight*rs|0);gl.viewport(0,0,cv.width,cv.height)},
    draw(T,H,G,R,cx,cy){gl.uniform2f(u.uRes,cv.width,cv.height);gl.uniform2f(u.uC,cx,cy);gl.uniform1f(u.uT,T);gl.uniform1f(u.uH,H);gl.uniform1f(u.uG,G);gl.uniform1f(u.uR,R);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)},
    clear(){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}};
}
/* ---- Butterfly sprites (pre-rendered once) ---- */
function mkWing(a,b,c){
  const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d');
  const fo=new Path2D('M4 62C20 20 70-4 118 10C124 40 100 66 54 72C30 74 14 70 4 66Z'),hi=new Path2D('M4 66C40 70 96 74 100 100C102 122 70 126 48 112C26 100 8 84 4 70Z');
  const g=x.createLinearGradient(4,66,122,8);g.addColorStop(0,'#03120a');g.addColorStop(.3,a);g.addColorStop(.75,b);g.addColorStop(1,c);
  x.fillStyle=g;x.fill(fo);x.fill(hi);
  x.strokeStyle='rgba(0,25,12,.5)';x.lineWidth=1;x.beginPath();
  [[118,10],[112,30],[98,52],[72,68],[98,100],[84,118],[56,114],[30,98]].forEach(p=>{x.moveTo(4,65);x.lineTo(p[0],p[1])});x.stroke();
  x.lineWidth=3.5;x.strokeStyle='#020a06';x.stroke(fo);x.stroke(hi);
  x.fillStyle='rgba(225,255,238,.9)';[[108,22],[101,40],[86,56],[94,102],[72,113],[52,106]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],3,0,6.283);x.fill()});
  return s;
}
const SP=[mkWing('#0f7a45','#3ff09a','#b8ffd8'),mkWing('#0b6a4f','#2fd6b0','#aaf7e6')];
const GL=(()=>{const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(80,255,170,.5)');g.addColorStop(1,'rgba(80,255,170,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return s})();

/* ---- Portal: hole -> morph (hole dissolves INTO butterflies) -> fly (butterflies only) -> form (hole re-forms) ---- */
function Portal(o){
  const bc=$(o.b),bx=bc.getContext('2d');let G=GLHole($(o.g));
  let W,H,dpr,raf=0,last=0,T=0,st='hold',ts=0,h=1,g=0,sp=0,F=[],D=[],S=[],cx,cy,R,ema=16,fc=0,qs=1,tick=0,breath=0,pulse=0;
  function size(){dpr=Math.min(devicePixelRatio||1,2);W=bc.clientWidth;H=bc.clientHeight;bc.width=W*dpr;bc.height=H*dpr;bx.setTransform(dpr,0,0,dpr,0,0);G&&G.size((W<760?Math.max(o.rs,.85):o.rs)*qs);geo()}
  function geo(){const w=W>760;cx=(w?o.cx:.5)*W;cy=(w?o.cy:o.cy2)*H;R=o.r*Math.min(W,H)*(W<760?1.15:1)}
  let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>raf&&size(),150)});
  const to=s=>{st=s;ts=0};
  function spawn(){
    const a=Math.random()*6.283,rr=R*(1.7+Math.random()*2.8),n=W<760?.7:1;
    F.push({x:cx+Math.cos(a)*rr,y:cy+Math.sin(a)*rr*.2,vx:-Math.sin(a)*110+Math.cos(a)*50,vy:Math.cos(a)*22-35,s:(.7+Math.random()*.9)*o.bs*n,f:Math.random()*6,fs:10+Math.random()*7,age:0,life:5.5+Math.random()*3,sd:Math.random()*9,sp:60+Math.random()*70,v:Math.random()<.5?0:1,z:.55+Math.random()*.6});sp++}
  function suck(n){
    n=n||(W<760?2:4);
    for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=R*(2.2+Math.random()*3.5);
      S.push({x:cx+Math.cos(a)*rr,y:cy+Math.sin(a)*rr*.55,vx:0,vy:0,a:.55+Math.random()*.4,sz:1+Math.random()*1.8})}
  }
  function trigger(){if(st==='hold'&&ts>1.2){to('morph');suck(W<760?6:12)}}
  function frame(now){
    raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);last=now;ts+=dt;let k=0;ema=ema*.92+dt*1000*.08;if(G&&++fc%40==0){if(ema>27&&qs>.4){qs*=.8;size()}else if(ema>40&&qs<=.4){G.clear();G=null}}
    breath+=dt;pulse=.5+.5*Math.sin(breath*.55);
    if(st=='hold'){h=.92+.08*pulse;g=0;if(ts>o.hold)to('morph');if((tick&7)===0)suck(1)}
    else if(st=='morph'){k=Math.min(1,ts/o.morph);h=1-k*k*(3-2*k);g=Math.min(1,k*1.8);const q=Math.floor((W<760?o.n*.6:o.n)*Math.min(1,k*1.2));while(sp<q)spawn();
      for(let i=0;i<4;i++){const a=Math.random()*6.283,rr=R*(1.6+Math.random()*3);D.push({x:cx+Math.cos(a)*rr,y:cy+Math.sin(a)*rr*.2,vx:-Math.sin(a)*130,vy:Math.cos(a)*30-20,a:1})}
      if(k>=1){to('fly');h=0}}
    else if(st=='fly'){h=0;g=1;if(!F.length&&ts>1){sp=0;to('form')}}
    else{g=0;k=Math.min(1,ts/o.form);h=k*k*(3-2*k);if(k>=1)to('hold')}
    T+=dt*(.55+(st=='morph'?3*Math.sin(Math.min(1,ts/o.morph)*3.14):.2*pulse));
    tick++;if(G){if(h>.003){if(st=='morph'||(tick&1)==0)G.draw(T,h,g,o.r,cx/W,1-cy/H)}else G.clear()}
    bx.clearRect(0,0,W,H);
    if(!G&&h>.003){bx.globalCompositeOperation='source-over';const rr=R*(.2+.8*h),gg=bx.createRadialGradient(cx,cy,rr*.9,cx,cy,rr*2.6);gg.addColorStop(0,'rgba(255,170,70,'+(.45*h)+')');gg.addColorStop(1,'rgba(255,170,70,0)');
      bx.fillStyle=gg;bx.beginPath();bx.arc(cx,cy,rr*2.6,0,6.283);bx.fill();bx.fillStyle='#000';bx.beginPath();bx.arc(cx,cy,rr,0,6.283);bx.fill();
      bx.lineWidth=2;bx.strokeStyle='rgba(255,236,200,'+(.9*h)+')';bx.stroke();bx.lineWidth=3;bx.strokeStyle='rgba(255,160,60,'+(.75*h)+')';bx.beginPath();bx.ellipse(cx,cy,rr*2.2,rr*.45,0,0,6.283);bx.stroke()}
    bx.globalCompositeOperation='lighter';
    for(let i=D.length-1;i>=0;i--){const d=D[i];d.a-=dt*.7;if(d.a<=0){D.splice(i,1);continue}
      d.vx+=(d.x-cx)*dt*.8;d.vy+=(d.y-cy)*dt*.8;d.x+=d.vx*dt;d.y+=d.vy*dt;bx.fillStyle=`rgba(90,255,170,${d.a*.8})`;bx.fillRect(d.x,d.y,1.8,1.8)}
    bx.globalCompositeOperation='source-over';
    for(let i=F.length-1;i>=0;i--){const p=F[i];p.age+=dt;
      if(p.age>p.life||p.x<-90||p.x>W+90||p.y<-90||p.y>H+90){F.splice(i,1);continue}
      let dx=p.x-cx,dy=p.y-cy,l=Math.hypot(dx,dy)||1;
      const tx=dx/l*p.sp+Math.sin(T*1.7+p.sd)*40,ty=dy/l*p.sp*.8-24+Math.cos(T*2.1+p.sd)*35;
      p.vx+=(tx-p.vx)*dt*1.1;p.vy+=(ty-p.vy)*dt*1.1;p.x+=p.vx*dt;p.y+=p.vy*dt;p.f+=p.fs*dt;
      const e=Math.min(1,p.age/.8),al=Math.min(1,p.age*3,(p.life-p.age)*1.3)*(.55+.45*p.z),c=Math.abs(Math.cos(p.f))*.88+.12,sc=p.s*p.z*e*.2;
      bx.save();bx.translate(p.x,p.y);bx.rotate(Math.atan2(p.vy,p.vx)+1.5708+Math.sin(p.f*.5)*.12);
      bx.globalAlpha=al*.7;bx.globalCompositeOperation='lighter';const gs=sc*150;bx.drawImage(GL,-gs/2,-gs/2,gs,gs);bx.globalCompositeOperation='source-over';
      bx.globalAlpha=al;bx.scale(sc,sc);
      bx.save();bx.scale(c,1);bx.drawImage(SP[p.v],-4,-64);bx.restore();bx.save();bx.scale(-c,1);bx.drawImage(SP[p.v],-4,-64);bx.restore();
      bx.fillStyle='#06140c';bx.beginPath();bx.ellipse(0,4,3,26,0,0,6.283);bx.fill();
      bx.strokeStyle='#06140c';bx.lineWidth=1.2;bx.beginPath();bx.moveTo(0,-20);bx.lineTo(-7,-40);bx.moveTo(0,-20);bx.lineTo(7,-40);bx.stroke();
      bx.restore()}
    bx.globalCompositeOperation='lighter';
    for(let i=S.length-1;i>=0;i--){const p=S[i];const dx=cx-p.x,dy=cy-p.y,l=Math.hypot(dx,dy)||1;
      p.vx+=dx/l*180*dt;p.vy+=dy/l*180*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a-=dt*.35;
      if(p.a<=0||l<R*.35){S.splice(i,1);continue}
      bx.fillStyle=`rgba(90,255,190,${p.a*.85})`;bx.beginPath();bx.arc(p.x,p.y,p.sz,0,6.283);bx.fill()}
    bx.globalAlpha=1;bx.globalCompositeOperation='source-over'}
  return{start(){size();if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}},stop(){cancelAnimationFrame(raf);raf=0},reset(){F=[];D=[];S=[];sp=0;h=1;to('hold')},trigger,size};
}
const hero=Portal({g:'hg',b:'hb',r:.18,cx:.72,cy:.46,cy2:.42,n:52,bs:1.15,rs:.9,hold:7.5,morph:4.2,form:2.8});
new IntersectionObserver(e=>e[0].isIntersecting?hero.start():hero.stop()).observe($('hb'));
const think=Portal({g:'tg',b:'tb',r:.15,cx:.5,cy:.46,cy2:.46,n:30,bs:.8,rs:.7,hold:1.4,morph:3.2,form:1.6});
(function(){
  let cool=0;
  const fire=()=>{const n=Date.now();if(n-cool<2800)return;cool=n;try{hero.trigger()}catch(e){}};
  const cta=$('try');if(cta){cta.addEventListener('mouseenter',fire);cta.addEventListener('focus',fire)}
  const try2=$('try2');if(try2){try2.addEventListener('mouseenter',fire)}
  let scrolled=false;addEventListener('scroll',()=>{if(!scrolled&&scrollY>40){scrolled=true;fire()}},{passive:true});
  const hb=$('hb');if(hb)hb.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')fire()},{passive:true});
})();

/* ---- views, auth, plans ---- */
const PL={seed:{n:'Il Seme',cap:3},flower:{n:'Fiore',cap:100},studio:{n:'Studio',cap:200}},rank={seed:0,flower:1,studio:2};
let A={plan:'seed',name:'',day:'',used:0,hist:[],projects:['Generale'],proj:'Generale',brand:'',color:'#46f0a4'},dbDoc=null,pend=null,last={text:'',input:''},sample=null,ctl=null,mt=0;
const today=()=>new Date().toISOString().slice(0,10),R=()=>rank[A.plan];
/* Ranking costo: seed=0, Fiore mensile=1, Fiore annuale=2, Studio mensile=3, Studio annuale=4. Si puo solo salire (mensile->annuale dello stesso piano, o piano piu alto). */
function tierRank(plan,period){const b=rank[plan]||0;if(b===0)return 0;return b*2-(period==='year'?0:1)}
function curTier(){return tierRank(A.plan,A.period||'month')}
function canBuy(plan,yearly){return tierRank(plan,yearly?'year':'month')>curTier()}
/* ---- identità: ogni persona (ospite, email, Google) ha i propri dati, mai mischiati ---- */
const DA=()=>({plan:'seed',name:'',day:'',used:0,hist:[],projects:['Generale'],proj:'Generale',brand:'',color:'#46f0a4'});
let ID=null;
const track=(n,d)=>{try{window.va&&window.va('event',d?{name:n,data:d}:{name:n})}catch(e){}};
const nid=()=>((window.crypto&&crypto.randomUUID)?crypto.randomUUID():(Math.random().toString(36).slice(2)+Date.now().toString(36)+Math.random().toString(36).slice(2))).replace(/[^A-Za-z0-9]/g,'');
const OKID=/^[A-Za-z0-9_-]{10,100}$/;
function setId(k,v){ID={k,key:(k==='google'?'g_':k==='github'?'h_':k==='email'?'e_':'u_')+v}}
function guestId(){let u=lsg('vb_uid');if(!u||!OKID.test(u)){u=nid();lss('vb_uid',u)}return u}
function asGuest(){lss('vb_guid','');setId('guest',guestId())}
function restoreId(s){const g=lsg('vb_guid');if(s&&s.k==='guest'){if(s.i&&/^u_[A-Za-z0-9_-]{10,100}$/.test(s.i)&&!lsg('vb_uid'))lss('vb_uid',s.i.slice(2));asGuest();return}if(s&&s.k==='email'&&s.i){ID={k:'email',key:s.i};return}if(g&&OKID.test(g)){let last='';try{last=localStorage.getItem('vb_last_auth')||''}catch(e){}if(last==='github'||String(g).charAt(0)==='h')setId('github',g);else setId('google',g);return}asGuest()}
function isGuest(){return A.auth!=='google'&&A.auth!=='email'&&A.auth!=='github'}
let vb=0,vq=null;function view(v){if(vb){vq=v;return}vb=1;const c=$('cv');c.className='curtain in';setTimeout(()=>{['landing','auth','app'].forEach(i=>$(i).style.display=i==v?'block':'none');try{document.documentElement.classList.toggle('in-app',v==='app');if(v!=='app')document.documentElement.classList.remove('ses')}catch(e){}scrollTo(0,0);requestAnimationFrame(fitHeads);c.className='curtain out';setTimeout(()=>{vb=0;if(vq){const x=vq;vq=null;view(x)}},600)},520)}
function openAuth(p){pend=p||null;view('auth');if(window.__showAuthOptions)window.__showAuthOptions();initGoogle()}
async function persist(){try{if(dbDoc)await dbDoc.set(A);else if(ID)lss('vb_d_'+ID.key,JSON.stringify(A))}catch(e){}}
async function loadAcct(){
  A=DA();dbDoc=null;
  if(!dbDoc&&ID){try{const k='vb_d_'+ID.key;let r=lsg(k);if(!r){const old=lsg('vb');if(old){r=old;lss(k,old);localStorage.removeItem('vb')}}if(r)A={...A,...JSON.parse(r)}}catch(e){}}
  if(ID){A.auth=ID.k;window.__uid=ID.k==='email'?(A.uid||(A.uid=nid())):null}
  if(A.day!=today()){A.day=today();A.used=0}}
async function enter(n){
  if(!ID){openAuth();return}$('sb').disabled=true;await loadAcct();let nm=n;
  
  A.name=nm||A.name||'Ospite';A.signedIn=true;const want=pend;pend=null;
  try{localStorage.setItem('vb_session',JSON.stringify({n:A.name,t:Date.now(),k:ID.k,i:ID.key}))}catch(e){}
  refresh();const need=!sidList().length&&(Date.now()-Number(lsg(lk('vb_ls'))||0)>864e5||A.plan!=='seed');await syncPlan(need);if(need)lss(lk('vb_ls'),String(Date.now()));await persist();refresh();$('sb').disabled=false;tab('lab');view('app');checkReturn();try{const pIdea=sessionStorage.getItem('vb_pending_idea');if(pIdea){sessionStorage.removeItem('vb_pending_idea');const inp=$('in'),gob=$('go');if(inp){inp.value=pIdea;setTimeout(()=>{if(gob)gob.click()},700)}}}catch(e){}{const pf=lsg(lk('vb_portal'));if(pf){lss(lk('vb_portal'),'');syncPlan(true).then(()=>{refresh();tab('plans')})}}if(want&&want!='seed'&&rank[want]>R())setTimeout(()=>openCheckout(want),800)}
/* Auth: opzioni → pagina email con freccia indietro */
(function(){
  let up=false;
  const setMode=v=>{up=!!v;$('sbt').textContent=up?'Crea account':'Accedi';$('pw').autocomplete=up?'new-password':'current-password';const nm=$('nm');if(nm){nm.style.display=up?'':'none';if(!up)nm.value=''};$('modeIn')&&$('modeIn').classList.toggle('on',!up);$('modeUp')&&$('modeUp').classList.toggle('on',up)};
  const showAuthOptions=()=>{const o=$('auth-options'),e=$('auth-email');if(o)o.style.display='flex';if(e)e.style.display='none'};
  const showAuthEmail=()=>{const o=$('auth-options'),e=$('auth-email');if(o)o.style.display='none';if(e)e.style.display='flex';try{$('em').focus()}catch(x){}};
  window.__showAuthOptions=showAuthOptions;
  window.__showAuthEmail=showAuthEmail;
  const emtog=$('emtog');
  if(emtog)emtog.onclick=()=>showAuthEmail();
  const emback=$('emback');
  if(emback)emback.onclick=()=>showAuthOptions();
  if($('modeIn'))$('modeIn').onclick=()=>setMode(false);
  if($('modeUp'))$('modeUp').onclick=()=>setMode(true);
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x==b));setMode(b.dataset.m=='up')});
  setMode(false);
  showAuthOptions();

  try{
    const last=localStorage.getItem('vb_last_auth');
    if($('glast'))$('glast').style.display='';
  }catch(e){}

  const gh=$('githubbtn');
  if(gh)gh.onclick=async()=>{
    try{
      let cid='';
      try{const r=await fetch('/api/config',{cache:'no-store'});const j=await r.json();cid=String(j.githubClientId||'')}catch(e){}
      if(!cid){toast(tt('Accesso con GitHub non configurato. Imposta GITHUB_CLIENT_ID sul server o usa Google/email.'));return}
      const state=nid();
      try{sessionStorage.setItem('vb_gh_state',state)}catch(e){}
      const redirect=encodeURIComponent(location.origin+'/api/github');
      location.href='https://github.com/login/oauth/authorize?client_id='+encodeURIComponent(cid)+'&redirect_uri='+redirect+'&scope='+encodeURIComponent('read:user user:email')+'&state='+encodeURIComponent(state);
    }catch(e){toast(tt('Non riesco ad aprire GitHub. Riprova o usa Google/email.'))}
  };

  const gb=$('gbtn');
  if(gb)gb.onclick=async()=>{
    try{
      await initGoogle();
      if(!gis||!GOOGLE_CLIENT_ID){toast(tt('Non riesco ad accedere con Google. Riprova o usa email e password.'));return}
      google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:gcb,ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true});
      google.accounts.id.prompt((n)=>{
        if(n&&typeof n.isNotDisplayed==='function'&&(n.isNotDisplayed()||n.isSkippedMoment()||n.isDismissedMoment())){
          try{
            const box=$('gbox');
            if(box){box.style.display='flex';box.innerHTML='';
              google.accounts.id.renderButton(box,{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',logo_alignment:'left',width:Math.min(340,box.clientWidth||300)});
              const real=box.querySelector('div[role=button],div');
              if(real)real.click();
              setTimeout(()=>{box.style.display='none';box.innerHTML=''},800);
            }
          }catch(e2){}
        }
      });
    }catch(e){
      console.warn(e);
      toast(tt('Non riesco ad accedere con Google. Riprova o usa email e password.'));
    }
  };
})();
$('bk').onclick=()=>view('landing');

async function pwHash(e,pw,salt){const en=new TextEncoder(),k=await crypto.subtle.importKey('raw',en.encode(pw),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:en.encode(salt+':'+e),iterations:150000,hash:'SHA-256'},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const rnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
$('sb').onclick=async()=>{const e=$('em').value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(e)){toast(tt('Inserisci un\'email valida.'));return}
  const mode=(document.querySelector('.tabs .on')||{dataset:{m:'in'}}).dataset.m,pw=$('pw').value,nm=($('nm')&&$('nm').value||'').trim().replace(/\s+/g,' ');
  if(mode==='up'){if(nm.length<2){toast(tt('Inserisci nome e cognome.'));return}if(!/\s/.test(nm)){toast(tt('Inserisci nome e cognome.'));return}}
  if(pw.length<8){toast(tt('La password deve avere almeno 8 caratteri.'));return}
  const kp='vb_pw_'+e,kf='vb_fl_'+e;let rec=null,fl={n:0,t:0};try{rec=JSON.parse(lsg(kp)||'null')}catch(x){}try{fl=JSON.parse(lsg(kf)||'{"n":0,"t":0}')}catch(x){}
  if(fl.n>=5&&Date.now()-fl.t<6e4){toast(tt('Troppi tentativi: riprova tra un minuto.'));return}
  const had=!!lsg('vb_d_e_'+e);
  if(!(window.crypto&&crypto.subtle)){toast(tt('Email o password non corretti.'));return}
  $('sb').disabled=true;
  try{
    if(mode==='up'){if(rec){toast(tt('Esiste già un account con questa email su questo dispositivo: usa «Accedi».'));return}
      const sl=rnd();lss(kp,JSON.stringify({s:sl,h:await pwHash(e,pw,sl)}))}
    else if(!rec){if(!had){toast(tt('Account non trovato su questo dispositivo: usa «Registrati».'));return}
      const sl=rnd();lss(kp,JSON.stringify({s:sl,h:await pwHash(e,pw,sl)}))}   /* account creato prima della password: la prima volta la imposta */
    else if(await pwHash(e,pw,rec.s)!==rec.h){fl={n:(Date.now()-fl.t<6e4||fl.n<5?fl.n:0)+1,t:Date.now()};lss(kf,JSON.stringify(fl));toast(tt('Email o password non corretti.'));return}
    lss(kf,'');track(mode==='up'?'registrazione':'accesso',{metodo:'email'});
    try{fetch('/api/register-email',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:e,name:nm||null})}).catch(()=>{})}catch(x){}
    lss('vb_guid','');try{localStorage.setItem('vb_last_auth','email')}catch(e){};setId('email',e);enter(mode==='up'&&nm?nm:e.split('@')[0])
  }finally{$('sb').disabled=false}};
function refresh(){
  const r=R(),cap=PL[A.plan].cap;
  $('pl').textContent=PL[A.plan].n;$('us').innerHTML='<span data-nt>'+esc(A.name)+'</span> · '+A.used+'/'+cap+' <span>oggi</span>';$('usm').innerHTML=$('us').innerHTML;appUI();
  $('md').disabled=r<1;$('sy').disabled=r<2;if(r<1)$('md').value='free';if(r<2)$('sy').value='std';
  $('stu').style.display=r>=2?'flex':'none';$('hs').style.display='block';
  $('lk').innerHTML=r>=2?'':(r<1?'Il Seme: The Void, The Mirror e The Bloom completi. The Flight, la cronologia e le trasformazioni senza limite pratico giornaliero sono in Fiore (9 €/mese). ':'The Signature (palette, tipografia, tono di voce, varianti del titolo), stile regolabile, progetti ed export PDF sono nel piano Studio. ')+(r>=2?'':'<button class="mini" id="lku">Vedi i piani</button>');if($('lku'))$('lku').onclick=lockMsg;
  $('pj').innerHTML=A.projects.map((p,i)=>`<button data-nt data-i="${i}" class="${p==A.proj?'on':''}">${esc(p)}</button>`).join('');planUI();$('bn').value=A.brand||'';$('bc').value=A.color||'#46f0a4';
  $('dl').classList.toggle('lock',r<1);$('rg').classList.toggle('lock',r<1);$('pdf').classList.toggle('lock',r<2);
  $('act').style.display=last.text?'flex':'none';renderHist()}
function renderHist(){
  const r=R();
  if(r<1){$('hl').innerHTML='<p class="note">La cronologia dei risultati è nel piano Fiore.</p><button class="mini" id="hu">Scopri Fiore</button>';$('hu').onclick=lockMsg;return}
  const list=(A.hist||[]).filter(h=>r<2||h.p==A.proj);
  $('hl').innerHTML=list.map(h=>{
    const bloom=(String(h.r||'').match(/\*\*([^*]{2,60})\*\*/)||[])[1]||'';
    const prev=bloom?(' · '+bloom):'';
    const tip=esc((h.i||'').slice(0,140));
    return `<button class="hr" type="button" data-t="${h.t}" title="Apri e esplora questa trasmutazione"><b>${new Date(h.t).toLocaleDateString(LOC())}${r>=2?' · '+esc(h.p):''}${esc(prev)}</b><span data-nt>${esc((h.i||'').slice(0,110))}${(h.i&&h.i.length>110)?'…':''}</span></button>`;
  }).join('')||'<p class="note">Qui compariranno tutte le tue trasmutazioni. Tocca una voce per riaprirla nel laboratorio.</p>';
  $('hl').querySelectorAll('.hr').forEach(b=>b.onclick=()=>{
    const h=A.hist.find(x=>String(x.t)===String(b.dataset.t));
    if(!h)return;
    last={text:h.r,input:h.i};
    tab('lab');
    const ta=$('in');if(ta)ta.value=h.i||'';
    showRes(h.r);
    requestAnimationFrame(()=>{try{$('res').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}});
  })}
$('up').onclick=()=>lockMsg();$('tl').onclick=()=>tab('lab');
$('lo').onclick=()=>{A.signedIn=false;persist();ID=null;window.__uid=null;try{localStorage.removeItem('vb_session');localStorage.removeItem('vb_guid')}catch(e){}try{window.google&&google.accounts.id.disableAutoSelect()}catch(e){}ctl&&ctl.abort();stopThink();$('res').innerHTML='';last={text:'',input:''};tab('lab');view('landing')};
$('pj').onclick=e=>{const b=e.target.closest('button');if(b){A.proj=A.projects[+b.dataset.i];persist();refresh()}};
$('np').onclick=()=>{const n=$('pn').value.trim();if(n&&!A.projects.includes(n)){A.projects.push(n);A.proj=n;$('pn').value='';persist();refresh()}};
$('bn').onchange=()=>{A.brand=$('bn').value;persist()};$('bc').onchange=()=>{A.color=$('bc').value;persist()};

/* ---- prices, chips, modal ---- */
let billY=false;
function roll(el,to){if(!el)return;to=Number(to)||0;cancelAnimationFrame(el._r);const from=el._v!=null?el._v:(+el.textContent||0),t0=performance.now();
  if(from===to){el._v=to;el.textContent=String(to);return}
  el.classList.add('rolling');
  (function f(n){const k=Math.min(1,(n-t0)/900),v=from+(to-from)*(1-Math.pow(1-k,4));el._v=v;el.textContent=Math.round(v);if(k<1)el._r=requestAnimationFrame(f);else{el._v=to;el.textContent=String(to);el.classList.remove('rolling')}})(t0)}
function setBill(y){
  if($('cov')&&$('cov').style.display==='block'&&coP&&!canBuy(coP,!!y)){
    if(canBuy(coP,true)) y=true; else return;
  }
  billY=y;
  document.querySelectorAll('.tg button').forEach(b=>b.classList.toggle('on',(b.dataset.p=='y')==y));
  document.querySelectorAll('.num').forEach(n=>roll(n,+n.dataset[y?'y':'m']));
  document.querySelectorAll('.per').forEach(p=>{p.classList.add('sw');setTimeout(()=>{p.textContent=y?(p.tagName=='SMALL'?' / anno':'/ anno'):(p.tagName=='SMALL'?' / mese':'/ mese');p.classList.remove('sw')},200)});
  document.querySelectorAll('.sv[data-y]').forEach(v=>{v.classList.add('sw');setTimeout(()=>{v.textContent=y?v.dataset.y:'';v.classList.remove('sw')},200)});
  if($('cov')&&$('cov').style.display==='block'&&coP){
    document.querySelectorAll('#cov .tg button').forEach(b=>{
      const yy=b.dataset.p==='y',ok=canBuy(coP,yy);
      b.disabled=!ok;b.style.opacity=ok?'':'0.45';b.style.pointerEvents=ok?'':'none';
    });
  }
  if($('cov').style.display=='block')renderPay()}
document.querySelectorAll('.tg button').forEach(b=>b.onclick=()=>setBill(b.dataset.p=='y'));
/* prezzi: mostra subito i valori corretti (non restano a 0 se lo scroll/observer fallisce) */
document.querySelectorAll('.num[data-m]').forEach(n=>{const v=+n.dataset.m||0;n.textContent=String(v);n._v=v});
(function(){const el=$('piani');if(!el)return;const io=new IntersectionObserver((e,o)=>{if(e[0]&&e[0].isIntersecting){o.disconnect();setBill(false)}},{threshold:.15});io.observe(el);/* fallback se già in viewport o observer non scatta */setTimeout(()=>{try{setBill(false)}catch(e){}},400)})();
/* ---- Stripe: incolla qui i Payment Link creati su dashboard.stripe.com/payment-links ---- */
const STRIPE={flower:{m:'https://buy.stripe.com/test_fZu00beGxdBs8vSeaA97G0b',y:'https://buy.stripe.com/test_6oU3cn9mdbtkaE03vW97G0c'},studio:{m:'https://buy.stripe.com/test_7sYbIT1TL0OG7rO3vW97G0d',y:'https://buy.stripe.com/test_bJefZ955Xapg13q4A097G0e'}};
const STRIPE_PORTAL=''; /* opzionale: link del portale clienti Stripe (https://billing.stripe.com/...) per disdire davvero */
const PN={flower:{n:'Fiore',sv:'≈ 6,58 € al mese · risparmi circa il 27%',m:9,y:79,out:'Trasformazioni senza limite pratico giornaliero* e le 3 mosse per portare il Bloom nel mondo.',li:['Tutto quello del piano Il Seme','The Flight: le 3 mosse concrete per lanciare il Bloom','Trasformazioni senza limite pratico giornaliero (tetto anti-abuso)','Cronologia con copia e download','Rigenera The Bloom','Modalità per tipo di input','Nessun marchio sui testi esportati']},
 studio:{n:'Studio',sv:'≈ 21,17 € al mese · risparmi circa il 27%',m:29,y:254,out:'Identità di marca, progetti per cliente ed export PDF professionali.',li:['Tutto quello dei piani Fiore e Il Seme','The Signature: palette, tipografia, tono di voce, varianti','Progetti separati per cliente','Export in PDF con la tua grafica','Stile regolabile']}};
const FEATS=[['Trasformazioni',['3 complete al giorno','Senza limite pratico*','Senza limite pratico*']],['The Void e The Mirror completi',0],['The Bloom',['Completo','Completo','Completo']],['The Flight: le tre mosse',1],['Copia del risultato',0],['Nessun marchio VOIDBLOOM sui testi',1],['Cronologia con copia e download',1],['Rigenera The Bloom',1],['Modalità per tipo di input',1],['The Signature',2],['Progetti separati per cliente',2],['Stile regolabile',2],['Export in PDF con la tua grafica',2]];
let coP='flower';
function tab(t){const m={lab:'labv',hist:'histv',plans:'ppv',co:'cov',me:'mev'};
  Object.values(m).forEach(i=>{const e=$(i),on=i==m[t];e.style.display=on?'block':'none';if(on){e.classList.remove('tin');void e.offsetWidth;e.classList.add('tin')}});
  document.querySelectorAll('#appnav button').forEach(b=>b.classList.toggle('on',b.dataset.t==(t=='co'?'plans':t)));
  $('app').classList.toggle('away',t!='lab');$('tl').style.display=t=='lab'?'none':'';
  scrollTo(0,0);requestAnimationFrame(fitHeads);if(t=='plans'||t=='co')setBill(billY);if(t=='hist')renderHist()}
function buildCmp(){
  const th=['Il Seme','Fiore','Studio'].map((n,i)=>`<th class="${i==R()?'cur':''}">${n}</th>`).join('');
  const rows=FEATS.map(([l,v])=>`<tr><td>${l}</td>`+[0,1,2].map(i=>{const c=i==R()?' cur':'';return Array.isArray(v)?`<td class="${c}">${v[i]}</td>`:i>=v?`<td class="y${c}">✓</td>`:`<td class="n${c}">—</td>`}).join('')+'</tr>').join('');
  const html=`<table class="cmp"><thead><tr><th></th>${th}</tr></thead><tbody>${rows}</tbody></table>`;
  const a=$('cmp'),b=$('cmp-landing');
  if(a)a.innerHTML=html;if(b)b.innerHTML=html}
try{buildCmp()}catch(e){}
function planUI(){
  document.querySelectorAll('#ppv .pl').forEach(c=>c.classList.toggle('cur',c.dataset.pk==A.plan));
  document.querySelectorAll('#ppv .pbtn').forEach(b=>{
    const p=b.dataset.plan;
    const same=p===A.plan;
    const canY=canBuy(p,true),canM=canBuy(p,false);
    const up=canY||canM;
    const onlyAnnual=same&&A.period==='month'&&canY;
    b.disabled=same&&!onlyAnnual;
    b.classList.toggle('lockd',!up&&!(same&&onlyAnnual));
    let label;
    if(same&&!onlyAnnual) label='Il tuo piano';
    else if(onlyAnnual) label=(isGuest()?'Accedi per passare all\'annuale':'Paga e attiva annuale')+' · '+PL[p].n;
    else if(up) label=(isGuest()?'Accedi per scegliere ':(p==='seed'?(R()>0?'Torna a ':'Scegli '):(R()>0?'Paga e attiva ':'Acquista ')))+PL[p].n;
    else label='Disdici per cambiare';
    b.firstChild.textContent=label;
  });
  $('curb').innerHTML=`Il tuo piano: <b>${PL[A.plan].n}</b>${A.period?' ('+PERIOD[A.period]+')':''} · ${A.used}/${PL[A.plan].cap} trasmutazioni oggi.${isGuest()?'<br><span style="color:var(--mute)">Per cambiare piano devi prima registrarti o accedere.</span>':''}<br><span style="color:var(--mute)">Include ${R()==0?'tutto quello del Seme':R()==1?'tutto quello del Seme e di Fiore':'tutto quello di Seme, Fiore e Studio'}.</span>`;
  $('pfine').textContent=Object.values(STRIPE).some(x=>x.m||x.y)?'I pagamenti sono gestiti da Stripe. Prezzi IVA inclusa ove applicabile. Piani a pagamento riservati ai maggiorenni.':'Il pagamento non è ancora disponibile.';
  cancelUI();buildCmp()}
document.querySelectorAll('#ppv .pbtn').forEach(b=>b.onclick=()=>{
  const p=b.dataset.plan;
  const same=p===A.plan;
  const canY=canBuy(p,true),canM=canBuy(p,false);
  if(same){if(A.period==='month'&&canY)openCheckout(p,true);return}
  if(canY||canM)openCheckout(p,canM?false:true);else cancelNote()
});
let askC=false;
function cancelUI(){const box=$('cbx');if(R()<1){box.style.display='none';askC=false;return}
  box.style.display='flex';
  $('cbt').innerHTML=`Hai l'abbonamento <b>${PL[A.plan].n}</b>${A.period?' ('+PERIOD[A.period]+')':''}. ${A.period==='month'?'Puoi passare all\'annuale dello stesso piano o a un piano più alto.':'Puoi passare a un piano più alto quando vuoi.'} Per passare a uno che costa meno (o da annuale a mensile) devi prima disdire l'abbonamento e poi sceglierne un altro.`;
  $('cba').innerHTML=`<button class="mini" id="cdc" style="border-color:rgba(255,93,115,.55);color:#ff8a9a">Disdici abbonamento</button><button class="mini" id="cdq">Gestisci pagamento</button>`;
  $('cdc').onclick=cancelSub;$('cdq').onclick=openPortal}
async function openPortal(){lss(lk('vb_portal'),String(Date.now()));const bad=()=>{lss(lk('vb_portal'),'');toast(tt('Non riesco ad aprire la gestione dell\'abbonamento. Riprova più tardi.'))};
  try{const r=await fetch('/api/portal',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:vbUid(),sid:sidList().join(',')})});const d=await r.json();if(d&&d.url)location.href=d.url;else bad()}catch(e){bad()}}
/* Disdetta nell'app: finestra di conferma, poi il piano a pagamento finisce subito e si torna ai Piani con il piano gratuito */
function cancelSub(){if(document.getElementById('ccm'))return;
  const m=document.createElement('div');m.className='kmodal';m.id='ccm';
  m.innerHTML='<div class="kbox"><h3>Disdire l\'abbonamento?</h3><p class="note" style="margin:10px 0 20px;line-height:1.55">Il piano a pagamento finisce subito e torni al piano gratuito, con tutto quello che offre. Potrai scegliere un nuovo abbonamento quando vuoi.</p><div class="krow"><button type="button" class="mini" id="cno">Tieni l\'abbonamento</button><button type="button" class="mini" id="cyes" style="border-color:rgba(255,93,115,.6);color:#ff8a9a">Sì, disdici</button></div></div>';
  document.body.appendChild(m);try{rescan()}catch(e){}
  const close=()=>m.remove();$('cno').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
  $('cyes').onclick=async()=>{const y=$('cyes');y.disabled=true;$('cno').disabled=true;y.textContent=tt('Sto disdicendo…');
    try{const r=await fetch('/api/cancel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:vbUid(),sid:sidList().join(',')})});
      if(r.status===404||r.status===405){close();return openPortal()}  /* server senza /api/cancel: si usa il portale Stripe */
      const d=await r.json().catch(()=>null);if(!r.ok||!d||!d.ok)throw new Error('cancel');
      A.plan='seed';A.period=null;lss(lk('vb_plan'),JSON.stringify({plan:'seed',period:null,t:Date.now()}));await persist();refresh();close();tab('plans');window.scrollTo({top:0,behavior:'smooth'});
      toast(tt('Abbonamento annullato. Ora hai il piano gratuito.'));track('disdetta');
      syncPlan(true).then(()=>{refresh()}).catch(()=>{})}
    catch(e){close();toast(tt('Non sono riuscito a disdire. Riprova più tardi.'))}}}
function cancelNote(){const b=$('cbx');b.scrollIntoView({behavior:'smooth',block:'center'});b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),1300)}
function openCheckout(p,forceYear){if(isGuest()){pend=p;toast(tt('Per cambiare piano devi prima registrarti o accedere.'));setTimeout(()=>openAuth(p),700);return}coP=p;track('checkout_apertura',{piano:p});const d=PN[p];$('ct').textContent=d.n;$('cn').dataset.m=d.m;$('cn').dataset.y=d.y;$('csv').dataset.y=d.sv;$('cli').innerHTML=d.li.map(x=>`<li>${x}</li>`).join('');const oc=$('coutcome');if(oc)oc.textContent=d.out||'';
  const allowM=canBuy(p,false),allowY=canBuy(p,true);
  if(forceYear||!allowM) setBill(true); else if(!billY&&allowM) setBill(false);
  document.querySelectorAll('#cov .tg button').forEach(b=>{
    const y=b.dataset.p==='y';
    const ok=y?allowY:allowM;
    b.disabled=!ok;b.style.opacity=ok?'':'0.45';b.style.pointerEvents=ok?'':'none';
  });
  if(!allowM&&allowY) setBill(true);
  renderPay();tab('co')}
/* ---- Abbonamenti: il server controlla Stripe e dice che piano hai. Niente pulsanti, niente fiducia nel browser. ---- */
const lsg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lss=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function vbUid(){if(window.__uid&&OKID.test(window.__uid))return window.__uid;const g=lsg('vb_guid');if(g&&/^[A-Za-z0-9_-]{10,100}$/.test(g))return g;let u=lsg('vb_uid');if(!u||!/^[A-Za-z0-9_-]{10,100}$/.test(u)){u=((window.crypto&&crypto.randomUUID)?crypto.randomUUID():(Math.random().toString(36).slice(2)+Date.now().toString(36)+Math.random().toString(36).slice(2))).replace(/[^A-Za-z0-9]/g,'');lss('vb_uid',u)}return u}
const lk=n=>n+'_'+(ID?ID.key:'x');
const sidList=()=>{try{return JSON.parse(lsg(lk('vb_sids'))||lsg('vb_sids')||'[]').filter(x=>/^cs_(test|live)_[A-Za-z0-9]+$/.test(x)).slice(0,5)}catch(e){return[]}};
const PERIOD={month:'mensile',year:'annuale'};
async function planApi(search){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
  try{const r=await fetch('/api/plan?uid='+encodeURIComponent(vbUid())+'&sid='+encodeURIComponent(sidList().join(','))+(search?'&search=1':''),{cache:'no-store',signal:ac.signal});if(!r.ok)throw new Error('http '+r.status);return await r.json()}finally{clearTimeout(t)}}
function applyPlan(d){const p=(d&&rank[d.plan]!==undefined)?d.plan:'seed';A.plan=p;A.period=p==='seed'?null:(d.period||null);
  lss(lk('vb_sids'),JSON.stringify(((d&&d.sids)||[]).slice(0,5)));lss(lk('vb_plan'),JSON.stringify({plan:A.plan,period:A.period,t:Date.now()}));persist();refresh()}
async function syncPlan(search){window.__ps=Date.now();
  /* se la persona ha premuto "Paga con Stripe" negli ultimi 3 giorni, cerco il pagamento anche se non è tornata dal link giusto (es. ha chiuso la pagina o è tornata indietro) */
  const pend=Number(lsg(lk('vb_pend'))||0);if(pend&&Date.now()-pend<2592e5)search=true;
  try{const d=await planApi(search);if(d&&d.plan&&d.plan!=='seed')lss(lk('vb_pend'),'');applyPlan(d);return d}
  catch(e){/* server non raggiungibile: tengo l'ultimo piano verificato per un massimo di 7 giorni */
    let c=null;try{c=JSON.parse(lsg(lk('vb_plan'))||'null')}catch(x){}
    const ok=c&&rank[c.plan]!==undefined&&Date.now()-c.t<2592e6;A.plan=ok?c.plan:'seed';A.period=ok?c.period:null;refresh();return null}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&A.signedIn&&Date.now()-(window.__ps||0)>15000)syncPlan()});
try{$('digok').addEventListener('change',()=>renderPay())}catch(e){}
function renderPay(){
  if(coP&&!canBuy(coP,!!billY)){if(canBuy(coP,true)){billY=true}else{$('cpay').innerHTML='<p class="note">Questo piano non è un upgrade rispetto al tuo abbonamento attuale. Per scegliere un piano di costo inferiore disdici prima l\'abbonamento.</p>';return}}
  let l=STRIPE[coP][billY?'y':'m'];const ok=/^https:\/\/(buy|checkout)\.stripe\.com\//.test(l);
  if(ok)l+=(l.includes('?')?'&':'?')+'client_reference_id='+encodeURIComponent(vbUid());
  const periodLabel=billY?'annuale':'mensile';
  const planName=PL[coP]?PL[coP].n:'piano';
  const dig=$('digok');
  if(dig){dig.checked=false;dig.onchange=null}
  const paint=()=>{
    const allowed=ok&&dig&&dig.checked;
    $('cpay').innerHTML=ok
      ?`<a class="cta${allowed?'':' lockd'}" id="cpl" href="${allowed?l:'#'}" ${allowed?'':'aria-disabled="true"'}><span>Paga e attiva ${planName} ${periodLabel}</span><span>→</span></a><p class="note">${allowed?'Ti porto su Stripe. Finito il pagamento torni qui: l\'abbonamento si attiva da solo.':'Spunta la casella sul consenso all\'esecuzione immediata e sulla maggiore età per continuare.'}</p>`
      :`<p class="note">Il pagamento di questo piano non è ancora disponibile. Riprova più tardi.</p>`;
    const pl=$('cpl');
    if(pl&&allowed)pl.addEventListener('click',()=>lss(lk('vb_pend'),String(Date.now())));
    if(pl&&!allowed)pl.addEventListener('click',e=>{e.preventDefault();toast(tt('Spunta la casella sul consenso e sulla maggiore età per procedere al pagamento.'))});
    if(ok&&/\/test_/.test(l))$('cpay').insertAdjacentHTML('afterbegin','<span class="tb">Modalità test</span><p class="note">Usa la carta di prova 4242 4242 4242 4242, una scadenza futura qualsiasi e un CVC qualsiasi. Non viene addebitato nulla.</p>');
  };
  paint();
  if(dig)dig.onchange=paint;
}
/* Ritorno da Stripe (?pagamento=ok): il server verifica il pagamento e l'app porta da sola la persona nel suo abbonamento. */
addEventListener('storage',e=>{if(ID&&e.key==='vb_d_'+ID.key){loadAcct().then(()=>refresh())}});
async function checkReturn(){
  let q;try{q=new URLSearchParams(location.search)}catch(e){return}
  if(q.get('pagamento')!=='ok')return;
  const sid=q.get('session_id');if(sid&&/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid))lss(lk('vb_sids'),JSON.stringify([sid,...sidList().filter(x=>x!==sid)].slice(0,5)));
  try{history.replaceState(null,'',location.pathname)}catch(e){}
  tab('co');$('cpay').innerHTML='<p class="note">Sto verificando il pagamento…</p>';
  const N=window.VB_POLL_N||15,MS=window.VB_POLL_MS||2000;
  for(let i=0;i<N;i++){const d=await syncPlan(true);
    if(d&&d.plan&&d.plan!=='seed'){tab('lab');toast(tt('Abbonamento')+' '+PL[A.plan].n+' '+tt(PERIOD[A.period]||'')+' '+tt('attivo.'));const g=unlockIntent&&last.input&&!$('go').disabled;unlockIntent=false;if(g)run(last.input);return}
    await new Promise(r=>setTimeout(r,MS))}
  $('cpay').innerHTML='<p class="note">Non trovo ancora il pagamento. Se hai appena pagato, ricarica la pagina tra qualche istante: l\'abbonamento si attiverà da solo.</p>'}
if(/[?&]diagnosi=1/.test(location.search)){fetch('/api/plan?uid='+encodeURIComponent(vbUid())+'&sid='+encodeURIComponent(sidList().join(','))+'&search=1&diag=1',{cache:'no-store'}).then(r=>r.text().then(t=>'HTTP '+r.status+'\n'+t)).catch(e=>'errore di rete').then(t=>{const d=document.createElement('pre');d.style.cssText='position:fixed;z-index:99999;inset:10px;background:#000;color:#7f7;padding:12px;overflow:auto;font-size:12px;white-space:pre-wrap;border-radius:10px';d.textContent='uid: '+vbUid()+'\nlink salvati: '+sidList().length+'\n\n'+t+'\n\n(tocca per chiudere)';d.onclick=()=>d.remove();document.body.appendChild(d)})}
$('cb').onclick=()=>tab('plans');
function activate(p){if(rank[p]<R())cancelNote()}
let unlockIntent=false;function lockMsg(){unlockIntent=false;tab('plans')}

['em','pw'].forEach(i=>$(i).addEventListener('keydown',e=>{if(e.key=='Enter')$('sb').click()}));
function chips(el){
  Object.defineProperty(el,'value',{get:()=>el.dataset.v,set(v){el.dataset.v=v;el.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v==v))}});
  Object.defineProperty(el,'disabled',{get:()=>el.classList.contains('dis'),set(d){el.classList.toggle('dis',d)}});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(el.disabled)return lockMsg();el.value=b.dataset.v});
  el.value=el.dataset.v}
chips($('md'));chips($('sy'));
/* ---- AI ---- */
function parse(text){text=normHeads(text);const out=[];let fin='';
  text.split(/^##\s+/m).filter(Boolean).forEach(p=>{const nl=p.indexOf('\n'),title=(nl<0?p:p.slice(0,nl)).trim();let body=nl<0?'':p.slice(nl+1).trim();
    const m=body.match(/\n?\s*(VOID\s*→\s*BLOOM:.*)$/s);if(m){fin=m[1].trim();body=body.slice(0,m.index).trim()}
    out.push({title,body,cls:/SIGNATURE/i.test(title)?'sig':/BLOOM/i.test(title)?'bloom':/VOID/i.test(title)?'void':''})});
  return{out,fin}}
const bodyHtml=b=>b.split(/\n{2,}/).map(x=>`<p>${inl(x)}</p>`).join('');
function lockCard(p){const f=p=='flower';return `<div class="lockc"><div class="sk"><i style="width:94%"></i><i style="width:78%"></i><i style="width:88%"></i><i style="width:58%"></i></div><div class="lkt"><h4>${f?'THE FLIGHT · CRONOLOGIA · SENZA LIMITE PRATICO':'THE SIGNATURE'}</h4><p>${f?'Hai The Void, The Mirror e The Bloom completo. Ti mancano le 3 mosse concrete (The Flight), la cronologia e le trasformazioni senza limite pratico giornaliero. Sbloccale con Fiore · 9 €/mese.':'Il fiore c\'è. Manca ciò che lo rende inconfondibile: palette con codici colore, abbinamento di caratteri, regole del tono di voce e tre varianti del titolo. È nel piano Studio.'}</p><button class="cta" data-unlock="${p}"><span>Sblocca con ${f?'Fiore':'Studio'}</span><span>→</span></button></div></div>`}
/* incremental: existing nodes are updated in place, never rebuilt, so nothing flashes or restarts */
function paint(box,text,r,done){
  const{out,fin}=parse(text);let tail=box.querySelector(':scope>.tail');
  if(!tail){tail=document.createElement('div');tail.className='tail';box.appendChild(tail)}
  out.forEach((x,i)=>{let el=box.querySelector(':scope>[data-k="'+i+'"]');
    if(!el){el=document.createElement('div');el.dataset.k=i;el.innerHTML='<h4></h4><div class="b"></div>';box.insertBefore(el,tail)}
    const c='sec '+x.cls;if(el.className!==c)el.className=c;
    const h4=el.firstChild;if(h4.textContent!==x.title)h4.textContent=x.title;
    const h=bodyHtml(x.body);if(el._h!==h){el._h=h;el.lastChild.innerHTML=h}});
  box.querySelectorAll(':scope>[data-k]').forEach(el=>{if(+el.dataset.k>=out.length)el.remove()});
  const th=(done?(r<1?lockCard('flower'):r<2?lockCard('studio'):''):'')+(fin?`<div class="final">${inl(fin)}</div>`:'');
  if(tail._h!==th){tail._h=th;tail.innerHTML=th}}
const showRes=t=>{paint($('res'),t,R(),true);$('act').style.display='flex'};
const plain=t=>t.replace(/\*\*/g,'').replace(/^##\s+/gm,'').trim();
const MODE={free:'',name:'INPUT TYPE: brand/name creation. THE BLOOM must be a naming and brand concept.',sales:'INPUT TYPE: sales copy. THE BLOOM must be ready-to-publish sales copy.',offer:'INPUT TYPE: commercial offer. THE BLOOM must be a complete offer (promise, price, bonus, guarantee).',social:'INPUT TYPE: social media. THE BLOOM must be ready-to-post social content.'};
const STY={std:'',bold:'STYLE DIAL: more brazen and provocative.',elegant:'STYLE DIAL: more elegant, refined, restrained.',comm:'STYLE DIAL: more commercial, conversion-driven.'};
const MSG=['Il vuoto si apre…','Leggo cosa non funziona…','Il buco nero si dissolve…','Le farfalle prendono forma…','Fondo le forme in una…'];
sample=window.vbAI&&window.vbAI.sample;
let tk=0;function stopThink(soft){clearInterval(mt);const th=$('think'),k=++tk;if(soft&&th.classList.contains('on')){th.classList.add('out');setTimeout(()=>{if(tk==k){think.stop();th.className=''}},800)}else{think.stop();th.className=''}}
$('clr').onclick=()=>{$('in').value='';$('res').innerHTML='';$('act').style.display='none';last={text:'',input:''};ctl&&ctl.abort();stopThink()};
function startThink(){tk++;const th=$('think');th.className='on';think.reset();think.start();let i=0;$('st').textContent=MSG[0];mt=setInterval(()=>{$('st').textContent=MSG[++i%MSG.length]},2800);th.scrollIntoView({behavior:'smooth',block:'nearest'})}
const PLANP=['PLAN MODE = FREE. Write THE VOID and THE MIRROR in full. Write THE BLOOM in full: bold NAME and the complete ready-to-use text (up to the normal length). Do NOT write THE FLIGHT. Do NOT write the final VOID → BLOOM line.','','PLAN MODE = STUDIO. After THE FLIGHT add a fifth section with the heading exactly "## THE SIGNATURE": the visual and verbal identity of THE BLOOM: a 3-colour palette with hex codes, a font pairing, 5 short tone-of-voice rules and 3 alternative headline variants. The final VOID → BLOOM line comes after THE SIGNATURE.'];
/* ===== QUALITÀ DEI TESTI: regole per l'italiano, esempi da imitare, controllo della risposta ===== */
const IT_RULES=`REGOLE PER L'ITALIANO (obbligatorie):
- Scrivi come un copywriter italiano madrelingua. Non tradurre dall'inglese. Frasi brevi, verbi concreti, dai del "tu".
- Usa i dettagli scritti dall'utente (prodotto, città, pubblico, prezzo). Non inventare dati su di lui: niente numeri, recensioni, premi, clienti o date che non ha scritto.
- Vietati: unico, innovativo, di qualità, a 360 gradi, professionale, eccellenza, passione, scopri, rivoluzionario, al passo con i tempi, porta al livello successivo, soluzione completa.
- Evita gli anglicismi quando esiste una parola italiana naturale. Accenti e apostrofi corretti (è, perché, un'idea, qual è). Virgolette «così».
- Il nome: da 1 a 3 parole, facile da dire ad alta voce, non uguale a marchi famosi, non generico.
- Lunghezze massime: THE VOID 60 parole. THE MIRROR: tre righe («La più bella:», «La più redditizia:», «La più produttiva:») di una frase ciascuna, poi una riga «Fusione:» di una frase. THE BLOOM: il nome in **grassetto** e al massimo 120 parole. THE FLIGHT: tre mosse numerate, una frase ciascuna, ognuna con un'azione precisa e un dettaglio concreto (cosa, dove, quando).
- Nessuna introduzione, nessuna conclusione: non ripetere la richiesta e non spiegare cosa stai facendo.`;
const EX_IT=[
{i:'Vendo candele fatte a mano su Etsy e Instagram. Ho il sito, ma da tre mesi quasi zero ordini.',o:`## THE VOID
Il sito dice «candele fatte a mano» e basta: lo dicono in mille. Non c'è un nome da ricordare, non c'è un motivo per comprare questa settimana invece del mese prossimo. Una vetrina che non dà una ragione per entrare è un negozio vuoto.

## THE MIRROR
La più bella: una candela con una storia diversa ogni mese e un'etichetta che sembra un biglietto d'invito.
La più redditizia: poche candele numerate, vendute fino a esaurimento a un prezzo più alto del normale.
La più produttiva: un solo prodotto, un solo giorno di colata, una sola email che annuncia l'uscita.
Fusione: una colata numerata ogni giovedì, con un nome e una storia, annunciata a chi è in lista e chiusa quando i pezzi finiscono.

## THE BLOOM
**NOTTE ACCESA**
Una colata a settimana. Quaranta candele, numerate a mano, mai ripetute. Ogni giovedì alle 18 esce il nuovo profumo con la sua piccola storia, prima nell'email, poi sul sito. Quando i numeri finiscono, la colata è chiusa per sempre. Non compri una candela: entri nella lista di chi ha la sua.

## THE FLIGHT
1. Scegli il primo profumo e produci quaranta pezzi: scrivi a mano un numero sul fondo di ogni candela.
2. Sostituisci la home con una sola pagina: foto della colata, prezzo, pezzi rimasti e un modulo per entrare in lista.
3. Giovedì alle 18 manda la prima email a venti conoscenti e a chi ti ha già scritto, con oggetto «Colata n. 1: quaranta pezzi».

VOID → BLOOM: Da vetrina anonima a rituale settimanale con scadenza.`},
{i:`Faccio il personal trainer a Milano per over 50. Il mio profilo Instagram ha 200 follower e nessun cliente. Faccio un po' di tutto: dimagrimento, schiena, tonificazione.`,o:`## THE VOID
«Un po' di tutto» significa che non sei la scelta giusta per nessuno. Un cinquantenne con la schiena che fa male non cerca un personal trainer: cerca qualcuno che gli prometta di salire le scale senza pensarci. E duecento follower che non hanno quel problema non portano clienti.

## THE MIRROR
La più bella: un metodo con un nome, tre esercizi riconoscibili e video girati sempre nella stessa palestra.
La più redditizia: un percorso di dodici settimane a prezzo pieno, invece di lezioni singole da scontare.
La più produttiva: un'ora a settimana con un gruppo piccolo, sempre lo stesso giorno e lo stesso orario.
Fusione: un percorso di dodici settimane per sei persone over 50 con un solo obiettivo, la schiena.

## THE BLOOM
**SCHIENA A POSTO**
Dodici settimane, sei persone, un'ora a settimana a Milano. L'obiettivo è uno: alzarti dal divano e fare le scale senza fatica. Si parte il primo lunedì del mese; i posti sono sei e, quando sono pieni, si aspetta il giro dopo. La prima lezione di prova è gratuita: vieni, ti faccio muovere, decidi dopo.

## THE FLIGHT
1. Riscrivi la bio di Instagram con una frase sola, «Schiena a posto: 12 settimane per over 50, a Milano», e un link per prenotare la prova.
2. Fai tre video da trenta secondi dello stesso esercizio con un cliente (con il suo permesso), nella stessa luce, e mettili in evidenza sul profilo.
3. Chiedi a cinque persone che già conosci di portare un'amica o un amico alla prima prova: ti serve la sala piena entro il primo lunedì.

VOID → BLOOM: Da trainer generico a percorso di dodici settimane per la schiena.`},
{i:'Voglio vendere piante da appartamento online ma non so come chiamare il negozio, i nomi che mi vengono sono tutti già presi o noiosi.',o:`## THE VOID
I nomi che ti vengono descrivono la merce, non la persona che compra. Se un nome è già preso, vuol dire che è una categoria, non un nome. Un negozio che si chiama come il suo catalogo non resta in testa a nessuno.

## THE MIRROR
La più bella: una parola sola, che si può dire ad alta voce senza spiegarla e che sa di casa.
La più redditizia: un nome che regge anche quando venderai vasi, kit di cura o un abbonamento, non solo piante.
La più produttiva: un nome corto, libero come dominio e come profilo social, che si scrive senza errori.
Fusione: due parole brevi che parlano di abitare e non di botanica, libere ovunque e valide anche quando venderai altro.

## THE BLOOM
**ABITO VERDE**
Piante per chi vive in casa, non in un vivaio. Ogni pianta arriva con il suo vaso e un biglietto: cosa vuole, quanta acqua, dove stare. Tre taglie: Sul tavolo, Sul davanzale, In salotto. Un nome che si dice, si ricorda e si scrive.

## THE FLIGHT
1. Controlla oggi che «abitoverde» sia libero come dominio e come profilo Instagram, e registrali prima di dirlo a chiunque.
2. Disegna il biglietto da mettere in ogni scatola: nome della pianta, luce, acqua e una frase su dove metterla.
3. Fotografa tre piante nella tua casa, una per taglia, e pubblica la prima con il nome nuovo.

VOID → BLOOM: Da nome-catalogo a nome che parla di casa, non di botanica.`}];
function teaserOf(o){return o.split(/^## /m).filter(Boolean).map(x=>'## '+x).filter(x=>/^## THE (VOID|MIRROR|BLOOM)/.test(x)).map(x=>{if(!/^## THE BLOOM/.test(x))return x.trim();const L=x.trim().split('\n');return L[0]+'\n'+L[1]+'\n'+((L.slice(2).join(' ').match(/^[^.!?]+[.!?]/)||[''])[0]).trim()}).join('\n\n')}
const exStr=rank=>EX_IT.map((e,k)=>'ESEMPIO '+(k+1)+'\nRICHIESTA: '+e.i+'\nRISPOSTA:\n'+(rank===0?teaserOf(e.o):e.o)).join('\n\n');
const qualityBlock=(lang,rank,bare)=>lang==='Italiano'?'\n\n'+IT_RULES+(bare?'\n\n':'\n\nESEMPI (servono SOLO per la struttura e il tono. Parlano di argomenti DIVERSI dalla richiesta: NON copiare né nominare i loro prodotti, nomi, luoghi o frasi):\n'+exStr(rank)+'\n\nFINE DEGLI ESEMPI. Ora lavora SOLO sulla richiesta dell\'utente scritta qui sotto.\n\n'):'\nWrite like a native copywriter in '+lang+': short sentences, concrete verbs, no clichés or filler adjectives, never invent facts about the user\'s business. Keep the section structure exactly.\n';
function buildUser(v,rank,mode,style,lang,extra,bare){const subj=String(v).replace(/\s+/g,' ').trim().slice(0,600);return 'OUTPUT LANGUAGE: write the entire answer in '+lang+' (keep the section headings and the "VOID → BLOOM:" label exactly as specified).\nSUBJECT (the only topic of your answer): «'+subj+'»'+(keyTerms(v).length?'\nKEY TERMS taken from the input (your answer must use them, in the same language): '+keyTerms(v).join(', '):'')+'\n'+qualityBlock(lang,rank,bare)+PLANP[rank]+'\n'+MODE[mode]+'\n'+STY[style]+(extra?'\n\nIMPORTANT: '+extra:'')+'\n\n--- INPUT (THE VOID) ---\n'+v+'\n--- END OF INPUT ---\nREMINDER: transmute exactly this input and nothing else. Every section must be about this same subject and use its own details. Do not mention anything from the examples. LANGUAGE: write every sentence in '+lang+' (only the fixed headings and the label stay as specified); never answer in another language.'}
const buildPrompt=(v,rank,mode,style,lang,extra,bare)=>SYS+'\n\u241FUSER\u241F\n'+buildUser(v,rank,mode,style,lang,extra,bare);
/* i modelli piccoli sbagliano i titoli (li traducono o cambiano i cancelletti): li rimetto a posto */
const HMAP=[[/^(il\s+)?vuoto$|^void$|^the\s+void$/i,'VOID'],[/^(gli\s+|lo\s+)?specchi?o?$|^mirror$|^the\s+mirror$/i,'MIRROR'],[/^(il\s+)?fiore$|^la\s+fioritura$|^bloom$|^the\s+bloom$/i,'BLOOM'],[/^(il\s+)?volo$|^la\s+rotta$|^flight$|^the\s+flight$/i,'FLIGHT'],[/^(la\s+)?firma$|^signature$|^the\s+signature$/i,'SIGNATURE']];
function normHeads(t){return String(t).replace(/^[ \t]*#{1,4}[ \t]*\**[ \t]*([^\n*#:—–(]+?)[ \t]*\**[ \t]*(?:[:—–(][^\n]*)?$/gm,(m,h)=>{const k=h.trim();for(const[r,n]of HMAP)if(r.test(k))return '## THE '+n;return m})}
const IT_STOP=new Set('il lo la gli le di del della dei delle al alla nel nella che non un una è sono per con come più ma se si hai ho ti ci questo questa'.split(' ')),EN_STOP=new Set('the and of to is are that with for you your this it on as be not will from have has'.split(' '));
const CLICHES=['unico','innovativo','di qualità','a 360','professionale','eccellenza','passione','scopri','rivoluzionario','al passo con i tempi','livello successivo','soluzione completa'];
/* ---- controllo: la risposta deve parlare dell'argomento scritto dall'utente ---- */
const TOPIC_STOP=new Set(('della delle degli dello nelle nella sono sulla sulle dalla dalle come anche questo questa questi queste quello quella molto tutto tutti tutte ogni solo voglio vorrei devi puoi fare fatto fatti faccio essere stato avere cosa cose idea idee progetto trasmuta trasmutare trasmutami trasforma trasformare trasformami migliora migliorare rendi rendere rifai rifare scrivi scrivere nuovo nuova nuovi nuove sempre mentre dopo prima perche quando dove ancora mio miei suoi tuoi that this with from your have what which about into would could should make want need their them they there where when then than also just very more most some such only like been being does done void bloom').split(' '));
const kw=s=>{const seen=new Set(),out=[];for(const w of(String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]{4,}/g)||[])){if(TOPIC_STOP.has(w))continue;const k=w.slice(0,4);if(!seen.has(k)){seen.add(k);out.push(k)}}return out};
/* ---- lingua della richiesta: la risposta va scritta nella lingua in cui scrive l'utente ---- */
const LDN={it:'Italiano',en:'English',es:'Español',fr:'Français',de:'Deutsch',pt:'Português',nl:'Nederlands',pl:'Polski',ro:'Română',sv:'Svenska',tr:'Türkçe'};
const LDW={
 it:'il gli della delle dei degli nel nella sul sulla alla che non è sono per con come più ma anche questo questa quando dove molto tutto hanno essere fare mio mia suo sua ho hai ci cui perché così già sia dal dalla nei agli vendo voglio faccio di del',
 en:'the and of to that with for you your this it on as be not will from have has my want sell make our we they what how can about which an at by or but if so does am was were been their',
 es:'el los las del una por con para como más pero muy esta este esto está son hay mi tu su sus también cuando donde todo todos quiero vendo hacer tengo tienda mis nuestro y',
 pt:'os as dos das uma não são com para por mais mas muito esta este isso está meu minha meus eu você nós também quando onde tudo quero vendo fazer tenho loja um em',
 fr:'le les des du une est sont pour avec dans pas plus mais très cette ces je tu nous vous ils mon mes sur où aussi vendre veux faire ai suis être au aux qui',
 de:'der die das und ist nicht ein eine einen mit für auf von zu den dem des ich mein meine wir sind auch bei nach wie wenn aber oder noch nur verkaufe möchte',
 nl:'de het een en van niet met voor op dat dit ik mijn zijn ook maar als bij naar wat hoe veel kan wil verkopen',
 pl:'w z nie się że jest są ale jak dla przez moja mój ja chcę sprzedaję bardzo też już tylko czy oraz',
 ro:'și în este sunt pentru din dar foarte această acest eu vreau vând meu mea lor sau mai cu',
 sv:'och att det är ett som på för med inte jag min mitt har kan vill sälja också men eller mycket',
 tr:'ve bir bu için ile çok daha benim istiyorum satıyorum ama veya olarak gibi değil yok'};
const LDS={};for(const k in LDW)LDS[k]=new Set(LDW[k].split(' '));
const LDALL=new Set(Object.values(LDW).join(' ').split(' '));
const SCRE={cy:/[\u0400-\u04FF]/g,ar:/[\u0600-\u06FF]/g,han:/[\u4E00-\u9FFF\u3040-\u30FF]/g,hang:/[\uAC00-\uD7AF]/g,el:/[\u0370-\u03FF]/g,he:/[\u0590-\u05FF]/g,dev:/[\u0900-\u097F]/g,th:/[\u0E00-\u0E7F]/g};
function detLang(t){
  t=String(t||'');const L=t.match(/\p{L}/gu)||[];if(L.length<3)return null;
  let best=null;for(const k in SCRE){const n=(t.match(SCRE[k])||[]).length;if(n/L.length>.4&&(!best||n>best[1]))best=[k,n]}
  if(best){const k=best[0];let name='the exact same language as the input text',code=k;
    if(k==='cy'){if(/[їєґ]/i.test(t)&&!/[ыэъ]/i.test(t)){name='Ukrainian';code='uk'}else if(/[ыэъё]/i.test(t)){name='Russian';code='ru'}}
    else if(k==='ar'){if(/[پچژگ]/.test(t)){name='Persian';code='fa'}else{name='Arabic';code='ar'}}
    else if(k==='han'){if(/[\u3040-\u30FF]/.test(t)){name='Japanese';code='ja'}else{name='Chinese';code='zh'}}
    else if(k==='hang'){name='Korean';code='ko'}else if(k==='el'){name='Greek';code='el'}else if(k==='he'){name='Hebrew';code='he'}else if(k==='dev'){name='Hindi';code='hi'}else if(k==='th'){name='Thai';code='th'}
    return{code,name,script:k,conf:2}}
  const w=t.toLowerCase().match(/[\p{L}]+/gu)||[],sc={};
  for(const k in LDS)sc[k]=w.filter(x=>LDS[k].has(x)).length;
  const low=t.toLowerCase(),cc=re=>(low.match(re)||[]).length;
  sc.es+=3*cc(/[ñ¿¡]/g);sc.pt+=3*cc(/[ãõ]/g);sc.pl+=3*cc(/[ąęłńśźżć]/g);sc.ro+=3*cc(/[ășțţ]/g);sc.tr+=3*cc(/[ığ]/g);sc.sv+=3*cc(/å/g);sc.de+=3*cc(/ß/g);sc.fr+=3*cc(/œ/g);
  const r=Object.entries(sc).sort((a,b)=>b[1]-a[1]),top=r[0],sec=r[1];
  if(top[1]<1)return null;
  const conf=(top[1]>=3&&top[1]>=sec[1]*1.5)||(top[1]>=2&&top[1]-sec[1]>=2)?2:1;
  return{code:top[0],name:LDN[top[0]],conf}}
function targetLang(v){
  const d=detLang(v);if(d&&d.conf>=2)return d;
  const n=(String(v).match(/\p{L}+/gu)||[]).length;
  if(n<=3){const c=Object.keys(LDN).find(k=>LDN[k]===I18.name)||'it';return{code:c,name:I18.name,conf:0}}
  return{code:'',name:'the exact same language as the input text',conf:0}}
function wrongLang(text,tl){
  if(!tl||!tl.conf)return false;
  const body=String(text).replace(/^##.*$/gm,'').replace(/VOID\s*→\s*BLOOM:/gi,'');
  if(tl.script){const ls=body.match(/\p{L}/gu)||[];if(ls.length<20)return false;return(body.match(SCRE[tl.script])||[]).length/ls.length<.3}
  const d=detLang(body);return!!(d&&!d.script&&d.conf>=2&&d.code!==tl.code)}
function keyTerms(v){const seen=new Set(),out=[];for(const w of(String(v).toLowerCase().match(/[\p{L}0-9]{4,}/gu)||[])){if(TOPIC_STOP.has(w)||LDALL.has(w)||IT_STOP.has(w)||EN_STOP.has(w))continue;const k=w.slice(0,4);if(seen.has(k))continue;seen.add(k);out.push(w);if(out.length>=6)break}return out}
const EX_STRONG=[/abito\s*verde/i,/personal\s+trainer/i,/over\s*50/i,/candele/i],EX_WEAK=[/milano/i,/schiena/i,/dimagrimento/i,/tonificazione/i,/\bpiant[ae]\b/i,/davanzale/i,/botanic/i,/vivaio/i,/dodici settimane/i];
function topicWhy(text,input,tl){
  input=String(input||'');if(!input.trim())return '';
  if(tl&&tl.name==='Italiano'){const st=EX_STRONG.filter(r=>r.test(text)&&!r.test(input)).length,wk=EX_WEAK.filter(r=>r.test(text)&&!r.test(input)).length;if(st>=1||wk>=2)return 'la risposta riprende argomenti degli esempi invece di quello scritto dall\'utente'}
  const ik=kw(input);if(!ik.length)return '';
  const tk=new Set(kw(text)),hit=ik.filter(k=>tk.has(k)).length,need=Math.min(3,Math.max(1,Math.round(ik.length*.3)));
  return hit<need?'la risposta non parla dell\'argomento scritto dall\'utente':''}
const topicNote=v=>'Your previous answer was OFF-TOPIC. Ignore every example completely. The ONLY subject is: «'+String(v).replace(/\s+/g,' ').trim().slice(0,600)+'». Write every section about this exact subject, using its own details, and about no other product, business, industry or place.';
function qcheck(text,rank,tl,input){
  text=normHeads(text);
  const h=(text.match(/^##\s+THE (VOID|MIRROR|BLOOM|FLIGHT|SIGNATURE)/gm)||[]).map(x=>x.replace(/^##\s+THE /,''));
  const need=rank===0?['VOID','MIRROR','BLOOM']:rank===1?['VOID','MIRROR','BLOOM','FLIGHT']:['VOID','MIRROR','BLOOM','FLIGHT','SIGNATURE'];
  if(need.some(n=>!h.includes(n)))return 'mancano alcune sezioni';
  const bloom=(text.split(/^##\s+THE BLOOM.*$/m)[1]||'').split(/^##\s+/m)[0];
  if(!/\*\*[^*\n]{2,60}\*\*/.test(bloom))return 'manca il nome in grassetto in THE BLOOM';
  if(rank>=1&&!/VOID\s*→\s*BLOOM:/i.test(text))return 'manca la riga finale VOID → BLOOM:';
  if(text.length<220)return 'risposta troppo corta';
  if(wrongLang(text,tl))return 'la risposta non è in '+tl.name;
  return topicWhy(text,input,tl)}
const langNote=tl=>'Your previous answer was in the WRONG LANGUAGE. The user wrote in '+tl.name+'. Write the whole answer in '+tl.name+' (only the fixed headings and the \"VOID → BLOOM:\" label stay as specified). Keep the same subject as the input.';
const repairNote=why=>'La risposta precedente aveva questo difetto: '+why+'. Questa volta rispetta ESATTAMENTE la struttura richiesta (titoli "## THE ...", nome in **grassetto** in THE BLOOM) e scrivi tutto nella lingua richiesta.';

async function run(v){
  if(!v)return;$('in').value=v;
  if(A.day!=today()){A.day=today();A.used=0}
  if(A.used>=PL[A.plan].cap){$('res').innerHTML=`<p class="err">Hai usato le ${PL[A.plan].cap} trasformazioni di oggi.${R()<1?' Il tuo Bloom è pronto. Ti manca The Flight (le 3 mosse concrete), la cronologia e le trasformazioni illimitate. Passa a Fiore · 9 €/mese.':' Il tetto giornaliero si azzera domani.'}</p>`;if(R()<2)lockMsg();return}
  if(!sample)sample=window.vbAI&&window.vbAI.sample;
  if(!sample){$('res').innerHTML='<p class="err">Il servizio AI non risponde in questo momento. Riprova tra qualche istante.</p>';return}
  $('go').disabled=true;$('res').innerHTML='';$('act').style.display='none';startThink();ctl=new AbortController();
  const r0=R(),tl=targetLang(v);let px='',raf=0,first=true;
  try{
    const gen=async(extra,bare)=>{const slow=setTimeout(()=>{if(first){clearInterval(mt);$('st').textContent=tt('Il servizio gratuito è lento: continuo a provare…')}},12000);try{return await gen0(extra,bare)}finally{clearTimeout(slow)}};
    const gen0=(extra,bare)=>sample(buildPrompt(v,r0,$('md').value,$('sy').value,tl.name,extra,bare),{signal:ctl.signal,cache:false,modelTier:'complex',onText:({text})=>{px=text;if(first){first=false;$('st').textContent='Il fiore sboccia…'}if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint($('res'),px,r0,false)})}});
    let r=await gen();
    let why=qcheck(r.text,r0,tl,v);
    for(let n=0;why&&n<2;n++){first=true;$('st').textContent='Rifinisco il testo…';const off=/argomento|esempi/.test(why),lg=/non è in /.test(why);r=await gen(off?topicNote(v):lg?langNote(tl):repairNote(why),off);why=qcheck(r.text,r0,tl,v)}
    if(/argomento|esempi/.test(why)){cancelAnimationFrame(raf);$('res').innerHTML='<p class="err">Non sono riuscito a restare sul tuo argomento, quindi non ti mostro una risposta sbagliata. Riprova aggiungendo qualche dettaglio: cosa vendi o fai, per chi, dove. Questa prova non è stata conteggiata.</p>';return}
    if(/non è in /.test(why)){cancelAnimationFrame(raf);$('res').innerHTML='<p class="err">Non sono riuscito a rispondere nella lingua in cui hai scritto, quindi non ti mostro una risposta sbagliata. Riprova. Questa prova non è stata conteggiata.</p>';return}
    cancelAnimationFrame(raf);last={text:normHeads(r.text),input:v};paint($('res'),last.text,r0,true);$('act').style.display='flex';A.used++;track('trasmutazione',{piano:A.plan});bumpStat();
    if(r0>=1){A.hist=[{t:Date.now(),i:v,r:last.text,p:A.proj},...(A.hist||[])].slice(0,15)}
    persist();refresh();
  }catch(e){cancelAnimationFrame(raf);if(!(e&&e.code==='cancelled'))$('res').innerHTML='<p class="err">'+(e&&(e.code==='srv_down'||e.code==='srv_off')?'Il servizio AI non risponde in questo momento. Riprova tra qualche istante.':e&&e.code==='webgpu'?'Questo browser non può far girare l\'AI sul computer: serve Chrome o Edge aggiornati. Scegli «Online gratuito» dal Profilo.':e&&e.code==='lib'?'Non riesco a scaricare il motore AI: controlla la connessione.':e&&e.code==='model_load'?'Il modello non si è caricato (forse manca memoria). Prova «Veloce» o il servizio online dal Profilo.':e&&e.code==='free_down'?'Il servizio gratuito online non risponde ora. Riprova tra qualche istante.':e&&e.code==='network'?'Non riesco a contattare il servizio: controlla la connessione.':e&&e.code==='http_429'?'Troppe richieste: aspetta un momento e riprova.':'Trasmutazione fallita. Riprova.')+'</p>'+(window.__srvInfo&&(/[?&]debug/.test(location.search)||localStorage.getItem('vb_debug'))?'<p class="err" data-nt style="font-size:12px;opacity:.75;margin-top:6px">[server: '+esc(window.__srvInfo)+']</p>':'')}
  finally{stopThink(true);$('go').disabled=false}
}
$('go').onclick=()=>run($('in').value.trim());
$('res').addEventListener('click',e=>{const b=e.target.closest('[data-unlock]');if(b){lockMsg();unlockIntent=true}});
$('in').addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter')$('go').click()});
/* ---- contatore onesto: solo trasmutazioni realmente riuscite; resta nascosto se il backend non risponde ---- */
var STAT_N=null;
function fmtN(n){try{return Number(n).toLocaleString(I18.lang==='it'?'it-IT':I18.lang)}catch(e){return String(n)}}
function paintStat(n){if(typeof n!=='number'||!isFinite(n)||n<1){STAT_N=null;const c0=$('statCell');if(c0)c0.hidden=true;return}STAT_N=n;const c=$('statCell'),el=$('statN');if(!c)return;if(el)el.textContent=fmtN(n);c.hidden=false}
function loadStat(){try{fetch('/api/stats',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.ok&&typeof j.n==='number')paintStat(j.n)}).catch(()=>{})}catch(e){}}
function bumpStat(){try{fetch('/api/stats',{method:'POST',headers:{'content-type':'application/json'},body:'{}'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.ok&&typeof j.n==='number')paintStat(j.n)}).catch(()=>{})}catch(e){}}
async function copyT(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove()}}
$('cp').onclick=async()=>{await copyT(plain(last.text)+(R()<1?'\n\n'+tt('— Trasmutato con VOIDBLOOM'):''));$('cp').textContent='Copiato ✓';setTimeout(()=>$('cp').textContent='Copia',1800)};
async function save(name,data){try{const b=data instanceof Blob?data:new Blob([data],{type:'text/markdown'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}catch(e){$('res').insertAdjacentHTML('afterbegin','<p class="err">Download non disponibile in questa vista.</p>')}}
$('dl').onclick=()=>R()<1?lockMsg():save('voidbloom-'+Date.now()+'.md',plain(last.text));
$('pdf').onclick=async()=>{if(R()<2)return lockMsg();
  try{if(!window.jspdf)await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
    const d=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),c=A.color||'#46f0a4',rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),cl=t=>t.replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/→/g,'->').replace(/[^\x00-\xFF]/g,'');
    d.setFillColor(...rgb);d.rect(0,0,210,18,'F');d.setTextColor(255);d.setFontSize(12);d.text(cl(A.brand||'VOIDBLOOM'),14,12);
    d.setTextColor(40);d.setFontSize(10);d.text(cl(A.proj),14,28);let y=38;d.setFontSize(11);
    d.splitTextToSize(cl(plain(last.text)),182).forEach(l=>{if(y>282){d.addPage();y=20}d.text(l,14,y);y+=6});
    save('trasmutazione.pdf',d.output('blob'))}catch(e){$('res').insertAdjacentHTML('afterbegin','<p class="err">Impossibile creare il PDF.</p>')}};
$('rg').onclick=async()=>{if(R()<1)return lockMsg();
  if(!sample||!last.text)return;$('rg').disabled=true;$('rg').textContent='Rigenero…';
  try{const tl2=targetLang(last.input);const r=await sample(SYS+'\n\u241FUSER\u241F\n'+'--- INPUT (THE VOID) ---\n'+last.input+'\n--- END OF INPUT ---\nThe new BLOOM must stay on exactly the same subject as this input: do not change topic, product or business.\n\nPrevious answer:\n'+last.text+'\n'+qualityBlock(tl2.name,1)+'\n\nTASK: write ONLY a new, completely different version of the "## THE BLOOM" section: the heading line, then the new object starting with its **NAME** in bold. Do not repeat other sections. Write it in '+tl2.name+' and keep exactly the same subject.',{cache:false,modelTier:'complex'});
    const nb=r.text.replace(/^##\s+THE BLOOM[^\n]*\n/i,'').trim();
    last.text=last.text.replace(/(^##\s+THE BLOOM[^\n]*\n)[\s\S]*?(?=^##\s+|\nVOID\s*→)/im,(m,a)=>a+nb+'\n\n');
    if(A.hist&&A.hist[0]&&A.hist[0].i==last.input){A.hist[0].r=last.text;persist()}showRes(last.text)}
  catch(e){}finally{$('rg').disabled=false;$('rg').textContent='Rigenera The Bloom'}};
/* ---- lingue: traduzione veloce (modello "quick", testo in streaming, prima ciò che si vede) ---- */
const LANGS=[["it","Italiano","Italian"],["en","English","English"],["zh","中文","Chinese"],["hi","हिन्दी","Hindi"],["es","Español","Spanish"],["fr","Français","French"],["ar","العربية","Arabic"],["bn","বাংলা","Bengali"],["pt","Português","Portuguese"],["ru","Русский","Russian"],["ur","اردو","Urdu"],["de","Deutsch","German"],["ja","日本語","Japanese"],["ko","한국어","Korean"],["tr","Türkçe","Turkish"],["vi","Tiếng Việt","Vietnamese"],["pl","Polski","Polish"],["nl","Nederlands","Dutch"],["ro","Română","Romanian"],["id","Bahasa Indonesia","Indonesian"],["th","ไทย","Thai"],["uk","Українська","Ukrainian"],["el","Ελληνικά","Greek"],["sv","Svenska","Swedish"],["cs","Čeština","Czech"],["hu","Magyar","Hungarian"],["fi","Suomi","Finnish"],["da","Dansk","Danish"],["no","Norsk","Norwegian"],["he","עברית","Hebrew"]];
const I18={lang:'it',name:'Italiano',dict:{},pend:new Map(),fly:new Set(),fail:new Set(),epoch:0,busy:0,q:[],run:0};
const BRAND=new Set(['NOTTE ACCESA','THE SIGNATURE','VOIDBLOOM','The Void','The Mirror','The Bloom','The Flight','The Signature','Stripe','PDF','Google']);
const BUILTIN={};const I18N_CACHE={};async function loadBuiltin(code){if(code==="it"||I18N_CACHE[code])return I18N_CACHE[code]||{};try{const r=await fetch("i18n/"+code+".json");if(!r.ok)return{};const d=await r.json();I18N_CACHE[code]=d;BUILTIN[code]=d;return d}catch(e){return{}}}
const UNAV='Alcune parti non sono ancora tradotte e restano in italiano · Some parts are not translated yet and stay in Italian';
function unav(){if(I18.un===I18.epoch||BUILTIN[I18.lang])return;I18.un=I18.epoch;toast(UNAV)}
const tt=x=>{if(I18.lang=='it')return x;if(I18.dict[x]!=null)return I18.dict[x];const[k,n]=nk(String(x));const t=I18.dict[k];return t!=null?fill(t,n):x};
const LOC=()=>/^[a-z]{2}$/.test(I18.lang)?I18.lang:undefined;
const nk=x=>{const n=[];return[x.replace(/\d+/g,m=>{n.push(m);return '{'+n.length+'}'}),n]};
const fill=(t,n)=>t.replace(/\{(\d+)\}/g,(m,i)=>n[i-1]!=null?n[i-1]:m);
const hasL=k=>/\p{L}/u.test(k.replace(/\{\d+\}/g,''));
const skip=el=>!!el.closest('[data-nt],script,style,textarea,noscript,svg,.lang,.num')||(!!el.closest('#res')&&!el.closest('.lockc,.err'));
const AT=['placeholder','aria-label','title','alt','data-cur'],ATS='[placeholder],[aria-label],[title],[alt],[data-cur]';
function want(k,p){const o=I18.pend.get(k);if(o==null||p<o)I18.pend.set(k,p)}
function prio(el){if(!el.getClientRects().length)return 2;const r=el.getBoundingClientRect();return r.bottom>-80&&r.top<innerHeight+500?0:1}
function proc(n){
  const p=n.parentElement;if(!p||skip(p))return;
  if(I18.lang=='it'){if(n._t!==undefined){if(n.nodeValue===n._t)n.nodeValue=n._o;n._t=undefined}return}
  let cur=n.nodeValue;
  if(n._t!==undefined&&cur===n._t){if(n._e===I18.epoch)return;cur=n._o}else n._o=cur;
  const lead=cur.match(/^\s*/)[0],trail=cur.match(/\s*$/)[0],core=cur.trim(),[k,nums]=nk(core);
  if(!hasL(k)||BRAND.has(core)){n._t=undefined;return}
  const tr=I18.dict[k];
  if(tr==null){want(k,prio(p));n._t=undefined;if(n.nodeValue!==cur)n.nodeValue=cur;return}
  const out=lead+fill(tr,nums)+trail;n._t=out;n._e=I18.epoch;n.nodeValue=out}
function procA(el){
  if(el.closest('[data-nt],.lang'))return;
  for(const a of AT){if(!el.hasAttribute(a))continue;el._oa=el._oa||{};if(el._oa[a]===undefined)el._oa[a]=el.getAttribute(a);const o=el._oa[a];
    if(I18.lang=='it'){el.setAttribute(a,o);continue}
    const[k,nums]=nk(o.trim()),tr=I18.dict[k];
    if(tr==null){if(hasL(k))want(k,prio(el));el.setAttribute(a,o)}else el.setAttribute(a,fill(tr,nums))}}
function walk(r){
  if(r.nodeType==3){proc(r);return}if(r.nodeType!=1)return;
  const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())proc(n);
  if(r.matches(ATS))procA(r);r.querySelectorAll(ATS).forEach(procA)}

/* ---- SEO: titolo e descrizione nella lingua scelta ---- */
const SEO_META={"it":["VOIDBLOOM — Generatore AI di nomi, testi di vendita e post social","Scrivi un'idea e l'intelligenza artificiale la trasforma in nome per il tuo brand, testo di vendita, offerta e post per i social, pronti da usare. Gratis, in italiano e in 29 lingue."],"en":["VOIDBLOOM — AI Name, Sales Copy & Social Post Generator","Write a rough idea and AI turns it into a brand name, sales copy, an offer and social media posts, ready to use. Free to start, in 30 languages."],"es":["VOIDBLOOM — Generador IA de nombres, textos de venta y posts","Escribe una idea y la inteligencia artificial la convierte en nombre de marca, texto de venta, oferta y publicaciones para redes sociales. Gratis para empezar."],"fr":["VOIDBLOOM — Générateur IA de noms, textes de vente et posts","Écrivez une idée et l'intelligence artificielle la transforme en nom de marque, texte de vente, offre et publications pour les réseaux sociaux. Gratuit pour commencer."],"pt":["VOIDBLOOM — Gerador de IA de nomes, textos de venda e posts","Escreva uma ideia e a inteligência artificial a transforma em nome de marca, texto de venda, oferta e posts para redes sociais. Grátis para começar."],"zh":["VOIDBLOOM — AI 品牌名称、销售文案与社交媒体文案生成器","写下一个想法，人工智能就能把它变成品牌名称、销售文案、优惠方案和社交媒体帖子，可直接使用。免费开始。"],"hi":["VOIDBLOOM — AI से ब्रांड नाम, सेल्स कॉपी और सोशल पोस्ट","एक विचार लिखिए और AI उसे ब्रांड नाम, सेल्स कॉपी, ऑफ़र और सोशल मीडिया पोस्ट में बदल देता है, इस्तेमाल के लिए तैयार। मुफ़्त शुरू करें।"],"ar":["VOIDBLOOM — مولّد ذكاء اصطناعي لأسماء العلامات ونصوص البيع ومنشورات التواصل","اكتب فكرة وسيحوّلها الذكاء الاصطناعي إلى اسم علامة تجارية ونص بيع وعرض ومنشورات للتواصل الاجتماعي جاهزة للاستخدام. ابدأ مجاناً."],"bn":["VOIDBLOOM — AI দিয়ে ব্র্যান্ডের নাম, সেলস কপি ও সোশ্যাল পোস্ট","একটি ধারণা লিখুন, AI সেটিকে ব্র্যান্ডের নাম, সেলস কপি, অফার ও সোশ্যাল মিডিয়া পোস্টে বদলে দেয়, ব্যবহারের জন্য তৈরি। বিনামূল্যে শুরু করুন।"],"ru":["VOIDBLOOM — ИИ-генератор названий, продающих текстов и постов","Напишите идею, и искусственный интеллект превратит её в название бренда, продающий текст, предложение и посты для соцсетей. Начните бесплатно."],"ur":["VOIDBLOOM — AI سے برانڈ کے نام، سیلز کاپی اور سوشل پوسٹس","ایک خیال لکھیں اور AI اسے برانڈ کے نام، سیلز کاپی، آفر اور سوشل میڈیا پوسٹس میں بدل دیتا ہے، استعمال کے لیے تیار۔ مفت شروع کریں۔"],"de":["VOIDBLOOM – KI-Generator für Namen, Verkaufstexte und Social-Media-Beiträge","Sie schreiben eine Idee und die KI wandelt sie gebrauchsfertig in Ihren Markennamen, Ihre Verkaufstexte, Ihr Angebot und Ihre Social-Media-Beiträge um. Kostenlos, auf Italienisch und in 10 Sprachen."],"ja":["VOIDBLOOM — 名前、セールステキスト、ソーシャル投稿の AI ジェネレーター","あなたがアイデアを書くと、AI がそれをブランド名、セールスコピー、オファー、ソーシャル投稿に変換し、すぐに使用できるようにします。イタリア語と 10 か国語で無料。"],"ko":["VOIDBLOOM — 이름, 판매 텍스트 및 소셜 게시물의 AI 생성기","아이디어를 작성하면 AI가 이를 브랜드 이름, 판매 카피, 제안 및 소셜 게시물로 변환하여 바로 사용할 수 있습니다. 무료, 이탈리아어 및 10개 언어로 제공됩니다."],"tr":["VOIDBLOOM — İsimler, satış metinleri ve sosyal gönderilerden oluşan yapay zeka oluşturucu","Bir fikir yazarsınız ve yapay zeka bunu kullanıma hazır marka adınıza, satış metninize, teklifinize ve sosyal gönderilerinize dönüştürür. Ücretsiz, İtalyanca ve 10 dilde."],"vi":["VOIDBLOOM — Công cụ tạo tên, văn bản bán hàng và bài đăng trên mạng xã hội bằng AI","Bạn viết một ý tưởng và AI sẽ biến nó thành tên thương hiệu, bản sao bán hàng, ưu đãi và bài đăng trên mạng xã hội của bạn, sẵn sàng để sử dụng. Miễn phí, bằng tiếng Ý và 10 ngôn ngữ."],"pl":["VOIDBLOOM — generator AI imion, tekstów sprzedażowych i postów społecznościowych","Piszesz pomysł, a sztuczna inteligencja przekształca go w nazwę marki, tekst sprzedażowy, ofertę i posty w mediach społecznościowych, gotowe do użycia. Bezpłatnie, w języku włoskim i w 10 językach."],"nl":["VOIDBLOOM — AI-generator van namen, verkoopteksten en sociale berichten","U schrijft een idee en AI transformeert het in uw merknaam, verkooptekst, aanbieding en sociale berichten, klaar voor gebruik. Gratis, in het Italiaans en in 10 talen."],"ro":["VOIDBLOOM — generator AI de nume, texte de vânzare și postări sociale","Scrii o idee și AI o transformă în numele mărcii tale, copie de vânzare, ofertă și postări sociale, gata de utilizare. Gratuit, în italiană și în 10 limbi."],"id":["VOIDBLOOM — Generator AI untuk nama, teks penjualan, dan postingan sosial","Anda menulis ide dan AI mengubahnya menjadi nama merek, salinan penjualan, penawaran, dan postingan sosial Anda, siap digunakan. Gratis, dalam bahasa Italia dan dalam 10 bahasa."],"th":["VOIDBLOOM — เครื่องกำเนิด AI ของชื่อ ข้อความการขาย และโพสต์โซเชียล","คุณเขียนไอเดียและ AI จะเปลี่ยนให้เป็นชื่อแบรนด์ สำเนาการขาย ข้อเสนอ และโพสต์โซเชียลของคุณ ที่พร้อมใช้งาน ฟรีในภาษาอิตาลีและ 10 ภาษา"],"uk":["VOIDBLOOM — ШІ-генератор імен, рекламних текстів і постів у соціальних мережах","Ви пишете ідею, а штучний інтелект перетворює її на назву вашого бренду, комерційну копію, пропозицію та публікації в соціальних мережах, готові до використання. Безкоштовно, італійською та 10 мовами."],"el":["VOIDBLOOM — Δημιουργός τεχνητής νοημοσύνης ονομάτων, κειμένων πωλήσεων και αναρτήσεων κοινωνικής δικτύωσης","Γράφετε μια ιδέα και η τεχνητή νοημοσύνη τη μετατρέπει σε επωνυμία, αντίγραφο πωλήσεων, προσφορά και αναρτήσεις κοινωνικής δικτύωσης, έτοιμα προς χρήση. Δωρεάν, στα ιταλικά και σε 10 γλώσσες."],"sv":["VOIDBLOOM — AI-generator av namn, säljtexter och sociala inlägg","Du skriver en idé och AI omvandlar den till ditt varumärke, säljtext, erbjudande och sociala inlägg, redo att användas. Gratis, på italienska och på 10 språk."],"cs":["VOIDBLOOM — AI generátor jmen, prodejních textů a sociálních příspěvků","Napíšete nápad a umělá inteligence ho přemění na vaši značku, prodejní text, nabídku a příspěvky na sociálních sítích, připravené k použití. Zdarma, v italštině a v 10 jazycích."],"hu":["VOIDBLOOM – AI generátor nevek, értékesítési szövegek és közösségi bejegyzések","Ön ír egy ötletet, és a mesterséges intelligencia felhasználásra kész márkanévvé, értékesítési példányává, ajánlatává és közösségi bejegyzésévé alakítja. Ingyenes, olaszul és 10 nyelven."],"fi":["VOIDBLOOM — AI-generaattori nimistä, myyntiteksteistä ja sosiaalisessa mediassa","Kirjoitat idean, ja tekoäly muuttaa sen tuotenimeksi, myyntikopioksi, tarjoukseksi ja sosiaalisiksi julkaisuiksi, valmiiksi käyttöön. Ilmainen, italiaksi ja 10 kielellä."],"da":["VOIDBLOOM — AI-generator af navne, salgstekster og sociale indlæg","Du skriver en idé, og kunstig intelligens omdanner den til dit brandnavn, salgstekst, tilbud og sociale indlæg, klar til brug. Gratis, på italiensk og på 10 sprog."],"no":["VOIDBLOOM — AI-generator av navn, salgstekster og sosiale innlegg","Du skriver en idé og AI forvandler den til merkenavnet, salgseksemplaret, tilbudet og sosiale innleggene dine, klare til bruk. Free, in Italian and in 10 languages."],"he":["VOIDBLOOM - מחולל בינה מלאכותית של שמות, טקסטים למכירה ופוסטים חברתיים","אתה כותב רעיון ובינה מלאכותית הופכת אותו לשם המותג, עותק המכירות, ההצעה והפוסטים החברתיים שלך, מוכנים לשימוש. חינם, באיטלקית וב-10 שפות."]};
function seoMeta(c){const m=SEO_META[c]||SEO_META.it;try{document.title=m[0];const q=(sel,v)=>{const e=document.querySelector(sel);if(e)e.setAttribute('content',v)};
 q('meta[name=description]',m[1]);q('meta[property="og:title"]',m[0]);q('meta[property="og:description"]',m[1]);q('meta[name="twitter:title"]',m[0]);q('meta[name="twitter:description"]',m[1])}catch(e){}}
let t0=document.title;
const ovr=el=>el.scrollWidth>el.clientWidth+1||[...el.querySelectorAll('span,i')].some(x=>x.scrollWidth>x.clientWidth+1);
function fitHeads(){
  const els=[...document.querySelectorAll('h1,h2')];
  const sizes=els.map(el=>{if(!el.clientWidth)return 0;el.style.fontSize='';return parseFloat(getComputedStyle(el).fontSize)||0});
  els.forEach((el,i)=>{
    let fs=sizes[i];if(!fs)return;
    let n=0;while(ovr(el)&&n++<6){fs*=.9;el.style.fontSize=fs+'px'}
  });
}
let fht=0;const fhs=()=>{clearTimeout(fht);fht=setTimeout(fitHeads,220)};addEventListener('resize',fhs);
function rescan(){
  walk(document.body);
  seoMeta(I18.lang)
  if(I18.pend.size)flush();fhs()}
const todo=new Set();let sct=0;
function sched(){clearTimeout(sct);sct=setTimeout(()=>{const l=[...todo];todo.clear();l.forEach(r=>{if(r.isConnected)walk(r)});if(I18.pend.size)flush();fhs()},60)}
new MutationObserver(ms=>{if(I18.lang=='it')return;let g=0;for(const m of ms){const t=m.target.nodeType==3?m.target.parentElement:m.target;if(!t)continue;
  if(!skip(t)){todo.add(m.type=='characterData'?m.target:t);g=1}
  else if(m.type=='childList')m.addedNodes.forEach(x=>{if(x.nodeType==1&&(x.matches('.lockc,.err')||x.querySelector('.lockc,.err'))){todo.add(x);g=1}})}
  if(g)sched()}).observe(document.body,{subtree:true,childList:true,characterData:true});
async function getSample(){if(!sample)sample=window.vbAI&&window.vbAI.sample;return sample}
function toast(m){m=tt(m);let e=$('toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('data-nt','');document.body.appendChild(e)}e.textContent=m;e.className='on';clearTimeout(e._t);e._t=setTimeout(()=>e.className='',5000)}
function busy(d){I18.busy=Math.max(0,I18.busy+d);document.querySelectorAll('.lbtn').forEach(b=>b.classList.toggle('busy',I18.busy>0))}
const csave=()=>{try{localStorage.setItem('vbi_'+I18.lang,JSON.stringify(I18.dict))}catch(e){}};
const prompt2=(ch,lang)=>`Translate UI text from Italian to ${lang}. Input lines are "n|text". Reply with ONLY lines "n|translation". Keep tokens like {1} and these names unchanged: VOIDBLOOM, The Void, The Mirror, The Bloom, The Flight, The Signature, Stripe, Google, PDF, Studio. Lines can be fragments of a sentence or a heading: translate naturally, keep leading/trailing punctuation, stay short. "Il Seme" = the seed, "Fiore" = flower.\n\n`+ch.map((k,i)=>(i+1)+'|'+k).join('\n');
let ft=0;const flush=()=>{clearTimeout(ft);ft=setTimeout(enqueue,100)};
function enqueue(){
  const ps=[...I18.pend].filter(([k])=>I18.dict[k]==null&&!I18.fly.has(k)&&!I18.fail.has(k)).sort((a,b)=>a[1]-b[1]);I18.pend.clear();if(!ps.length)return;
  ps.forEach(([k])=>I18.fly.add(k));
  let i=0;const cut=(n)=>{const c=ps.slice(i,i+n);i+=n;I18.q.push({ch:c.map(x=>x[0]),p:c[0][1]})};
  if(!I18.q.length&&!I18.run&&ps.length>14)cut(14);
  while(i<ps.length)cut(30);
  I18.q.sort((a,b)=>a.p-b.p);pump()}
function pump(){while(I18.run<2&&I18.q.length){const j=I18.q.shift();I18.run++;busy(1);doChunk(j).finally(()=>{I18.run--;busy(-1);pump();if(!I18.run&&!I18.q.length)fhs()})}}
async function doChunk(j){
  const ep=I18.epoch,sm=await getSample();
  if(!sm){unav();j.ch.forEach(k=>{I18.fly.delete(k);I18.fail.add(k)});return}
  const ap=t=>t.split('\n').forEach(l=>{const m=l.match(/^\s*(\d+)\s*\|\s*(.+?)\s*$/);if(!m)return;const k=j.ch[m[1]-1];if(!k)return;
    const need=(k.match(/\{\d+\}/g)||[]).length;if((m[2].match(/\{\d+\}/g)||[]).length>=need)I18.dict[k]=m[2]});
  let th=0;const soft=()=>{if(th)return;th=setTimeout(()=>{th=0;if(ep===I18.epoch)rescan()},150)};
  try{const r=await sm(prompt2(j.ch,I18.name),{modelTier:'quick',onText:({text})=>{if(ep!==I18.epoch)return;const L=text.split('\n');L.pop();ap(L.join('\n'));soft()}});
    if(ep!==I18.epoch)return;ap(r.text);csave()}
  catch(e){const c=e&&e.code;if(c==='not_granted'||c==='no_translate')unav();else if(c==='rate_limited'&&(j.t=(j.t||0)+1)<4){setTimeout(()=>{I18.q.push(j);pump()},1500);return}}
  j.ch.forEach(k=>{I18.fly.delete(k);if(I18.dict[k]==null)I18.fail.add(k)});if(ep===I18.epoch)rescan()}
function prewarm(){
  const kp=A.plan,ka=askC;
  for(const[p,a]of[['flower',true],['flower',false],['studio',false],['seed',false]]){A.plan=p;askC=a;refresh();if(p=='flower'&&a)renderPay();rescan()}
  askC=ka;A.plan=kp;refresh();
  $('pre').innerHTML=lockCard('flower')+lockCard('studio')+[...MSG,'Il fiore sboccia…','Copiato ✓','Rigenero…','Trasmutazione fallita. Riprova.','Consenso negato: senza permesso il vuoto resta vuoto.','Il servizio AI non risponde in questo momento. Riprova tra qualche istante.','Download non disponibile in questa vista.','Impossibile creare il PDF.','— Trasmutato con VOIDBLOOM'].map(x=>'<i>'+x+'</i>').join('');
  rescan()}
function updLang(){if(typeof gRender==='function'&&window.gis==1)gRender();document.querySelectorAll('.lbtn .ln2').forEach(x=>x.textContent=I18.lang.slice(0,2).toUpperCase());document.querySelectorAll('.lmenu button[data-c]').forEach(x=>x.classList.toggle('on',x.dataset.c==I18.lang))}
function setLang(code,name){
  I18.epoch++;I18.lang=code;I18.name=name;I18.fly.clear();I18.fail.clear();I18.pend.clear();I18.q.length=0;I18.dict={};
  if(code!='it'){try{I18.dict=JSON.parse(localStorage.getItem('vbi_'+code)||'{}')}catch(e){}if(I18N_CACHE[code]){Object.assign(I18.dict,I18N_CACHE[code])}else{loadBuiltin(code).then(d=>{if(I18.lang===code&&d&&Object.keys(d).length){Object.assign(I18.dict,d);rescan();if(typeof STAT_N==='number')paintStat(STAT_N)}})}}
  document.documentElement.lang=code;document.documentElement.dir=(code=='ar'||code=='ur'||code=='he')?'rtl':'ltr';
  try{localStorage.setItem('vb_lang',JSON.stringify([code,name]))}catch(e){}
  A.lang=[code,name];seoMeta(code);track('lingua',{codice:code});if(dbDoc)persist();
  updLang();rescan();if(typeof STAT_N==='number')paintStat(STAT_N);if(code!='it')setTimeout(()=>{if(I18.lang===code)prewarm()},900)}
function mkLang(){
  const d=document.createElement('div');d.className='lang';
  d.innerHTML='<button class="lbtn" type="button" aria-haspopup="true" aria-label="Language"><span class="ln2"></span></button><div class="lmenu">'+LANGS.map(([c,n,e])=>`<button type="button" data-c="${c}" data-n="${e}" lang="${c}">${n}</button>`).join('')+'</div>';
  const b=d.querySelector('.lbtn'),m=d.querySelector('.lmenu');
  b.onclick=e=>{e.stopPropagation();document.querySelectorAll('.lmenu.on').forEach(x=>x!=m&&x.classList.remove('on'));m.classList.toggle('on')};
  m.onclick=e=>{e.stopPropagation();const x=e.target.closest('button[data-c]');if(x){m.classList.remove('on');setLang(x.dataset.c,x.dataset.n)}};
  return d}
document.querySelectorAll('.lslot').forEach(x=>x.appendChild(mkLang()));
document.addEventListener('click',()=>document.querySelectorAll('.lmenu.on').forEach(x=>x.classList.remove('on')));
document.querySelectorAll('.pl').forEach(c=>c.setAttribute('data-cur','Il tuo piano'));
refresh();
try{const sv=JSON.parse(localStorage.getItem('vb_lang')||'null');if(sv&&sv[0]!='it'&&LANGS.some(l=>l[0]==sv[0]))setLang(sv[0],LANGS.find(l=>l[0]==sv[0])[2]);else updLang()}catch(e){updLang()}
loadStat();
/* ---- Accesso con Google (Google Identity Services) ---- */
var GOOGLE_CLIENT_ID=''; /* ID client pubblico (non è un segreto). Il segreto client non va mai messo qui. */
var gis=0; /* 0 = non provato, 1 = attivo, -1 = non disponibile in questa vista */
function loadGIS(){return new Promise(ok=>{if(window.google&&google.accounts&&google.accounts.id)return ok(true);
  const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=true;
  const t=setTimeout(()=>ok(false),4500);sc.onload=()=>{clearTimeout(t);ok(!!(window.google&&google.accounts&&google.accounts.id))};sc.onerror=()=>{clearTimeout(t);ok(false)};document.head.appendChild(sc)})}
function jwt(t){try{const b=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(atob(b).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')))}catch(e){return null}}
async function gcb(r){const c=r&&r.credential;if(!c)return;
  try{const x=await fetch('/api/google',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:c})});const d=await x.json().catch(()=>null);
    if(!x.ok||!d||!/^[A-Za-z0-9_-]{10,100}$/.test(d.uid||'')){const er=new Error('google');er.detail=(d&&(d.detail||d.error))||(x.status===404?'/api/google non trovata: manca la cartella api':'errore '+x.status);throw er}
    lss('vb_guid',d.uid);try{localStorage.setItem('vb_last_auth','google')}catch(e){};setId('google',d.uid);track('accesso',{metodo:'google'});enter(d.name||'')}
  catch(e){const dt=String(e&&(e.detail||(e.message==='google'?'':e.message))||'').slice(0,90);console.warn('Accesso Google:',e);toast(tt('Non riesco ad accedere con Google. Riprova o usa email e password.')+(dt?' ['+dt+']':''))}}
async function cfgId(){if(GOOGLE_CLIENT_ID)return GOOGLE_CLIENT_ID;try{const r=await fetch('/api/config',{cache:'no-store'});const j=await r.json();return String(j.googleClientId||'')}catch(e){return ''}}
function gRender(){try{$('gbox').innerHTML='';google.accounts.id.renderButton($('gbox'),{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',logo_alignment:'left',locale:(LOC()||'en'),width:Math.min(340,$('gbox').clientWidth||300)})}catch(e){}}
async function initGoogle(){
  if(gis)return;gis=-1;const id=await cfgId();if(!id){gis=0;return}
  GOOGLE_CLIENT_ID=id;
  if(!(await loadGIS())){gis=0;return}
  try{google.accounts.id.initialize({client_id:id,callback:gcb,ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true});
    /* custom button is primary; keep gbox hidden */
    if($('gbox'))$('gbox').style.display='none';
    if($('gnote'))$('gnote').style.display='none';
    const or=document.querySelector('.or');if(or)or.style.display='none';
    gis=1;window.gis=1}catch(e){gis=0}}
/* ---- motore AI (profilo) ---- */
function keyUI(){const row=$('kset').closest('.prow');if(!window.vbEngine){row.style.display='none';return}
  $('kmeta').innerHTML='<span data-nt>'+esc(window.vbEngine.name())+'</span>'}
$('kset').onclick=async()=>{if(!window.vbEngine)return;await window.vbEngine.ask();keyUI()};
/* ---- app installabile (PWA) ---- */
let dip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;const p=$('pwa');if(p)p.style.display='';const pl=$('pwaLanding');if(pl&&pl.dataset)pl.dataset.ready='1'});
$('pwa').onclick=async()=>{if(dip){dip.prompt();dip=null;$('pwa').style.display='none'}};
(function(){const pl=$('pwaLanding'),hint=$('pwaHint');if(!pl)return;pl.addEventListener('click',()=>{
  if(dip){const d=dip;dip=null;try{const pr=d.prompt();if(pr&&pr.catch)pr.catch(()=>{})}catch(e){}const p=$('pwa');if(p)p.style.display='none';if(hint)hint.textContent=tt('Segui la richiesta del browser per installare VOIDBLOOM.');return}
  const ios=/iP(hone|ad|od)/.test(navigator.platform||'')||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
  const stand=!!((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true);
  if(hint)hint.textContent=stand?tt('VOIDBLOOM è già aperto come app.'):ios?tt('Su iPhone e iPad: tocca Condividi e poi «Aggiungi alla schermata Home».'):tt('Dal menu del browser scegli «Installa app» o «Aggiungi alla schermata Home».');
})})();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* ---- guscio da vera app: barra di navigazione, profilo, cronologia ---- */
function appUI(){keyUI();const n=(A.name||'').trim();$('pav').textContent=(n.charAt(0)||'?').toUpperCase();$('pnm').textContent=n||'—';
  $('pmeta').textContent=PL[A.plan].n+(A.period?' '+PERIOD[A.period]:'')+' · '+A.used+'/'+PL[A.plan].cap+' oggi';
  $('hmeta').textContent=R()<1?'Disponibile dal piano Fiore':(A.hist||[]).length+' risultati salvati'}
document.querySelectorAll('#appnav button').forEach(b=>b.onclick=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}tab(b.dataset.t)});
$('pgo').onclick=()=>tab('plans');$('hgo').onclick=()=>tab('hist');$('pout').onclick=()=>$('lo').click();
/* ---- ritorno da GitHub OAuth ---- */
(function handleGitHubReturn(){
  try{
    const u=new URL(location.href);
    if(u.searchParams.get('auth')!=='github')return;
    const err=u.searchParams.get('error');
    const uid=u.searchParams.get('uid')||'';
    const name=u.searchParams.get('name')||'';
    const state=u.searchParams.get('state')||'';
    history.replaceState({},'',location.pathname+(location.hash||''));
    if(err){toast(tt('Accesso GitHub non riuscito')+': '+String(err).slice(0,90));openAuth();return}
    let expected='';try{expected=sessionStorage.getItem('vb_gh_state')||''}catch(e){}
    try{sessionStorage.removeItem('vb_gh_state')}catch(e){}
    if(expected&&state&&expected!==state){toast(tt('Accesso GitHub non valido (state). Riprova.'));openAuth();return}
    if(!/^[A-Za-z0-9_-]{10,100}$/.test(uid)){toast(tt('Accesso GitHub non riuscito. Riprova o usa Google/email.'));openAuth();return}
    lss('vb_guid',uid);
    try{localStorage.setItem('vb_last_auth','github')}catch(e){}
    setId('github',uid);
    track('accesso',{metodo:'github'});
    enter(name||'');
  }catch(e){console.warn('github return',e)}
})();
/* ---- sessione: chi ha già fatto l'accesso riparte dal laboratorio, non dalla landing ---- */
(async()=>{
  const showApp=()=>{$('landing').style.display='none';$('auth').style.display='none';$('app').style.display='block';try{document.documentElement.classList.add('in-app')}catch(e){}tab('lab');refresh();setTimeout(()=>{$('splash').classList.add('out');setTimeout(()=>document.documentElement.classList.remove('ses'),520)},700)};
  let sess=null;try{sess=JSON.parse(localStorage.getItem('vb_session')||'null')}catch(e){}
  if(sess&&!sess.k)sess=null;else if(sess&&sess.k==='guest'&&!localStorage.getItem('vb_uid')&&!/^u_[A-Za-z0-9_-]{10,100}$/.test(String(sess.i||'')))sess=null;else if(sess&&(sess.k==='google'||sess.k==='github')&&!localStorage.getItem('vb_guid'))sess=null;
  if(sess){A.name=sess.n||'';restoreId(sess);showApp();await loadAcct();if(!A.name)A.name=sess.n||'';A.signedIn=true;refresh();await syncPlan();checkReturn();return}
  document.documentElement.classList.remove('ses');
  await loadAcct();   /* stesso account Claude su un altro dispositivo */
  if(A.signedIn&&$('landing').style.display!='none'&&$('auth').style.display!='block'){
    try{localStorage.setItem('vb_session',JSON.stringify({n:A.name||'',t:Date.now()}))}catch(e){}
    view('app');setTimeout(()=>{tab('lab');refresh()},700)}
})();
let sq=0;document.addEventListener('pointermove',e=>{if(sq)return;const t=e.target,x=e.clientX,y=e.clientY;sq=requestAnimationFrame(()=>{sq=0;const c=t.closest&&t.closest('.four>div,.pl,.cs,.cp');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',x-r.left+'px');c.style.setProperty('--my',y-r.top+'px')}})},{passive:true});

/* ---- fix: menu mobile, prova gratis senza login, rivelazione sicura ---- */
(function(){const bg=$('bg'),mn=$('mnav');
 const cl=()=>{mn.classList.remove('on');bg.setAttribute('aria-expanded','false')};
 bg.onclick=e=>{e.stopPropagation();const o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o)};
 mn.addEventListener('click',cl);document.addEventListener('click',cl);
 /* --- Provalo gratis senza registrazione: parte dal campo in cima alla landing --- */
 const IDEAS=[
  'Vendo candele fatte a mano su Etsy e Instagram: ho il sito, ma da tre mesi quasi zero ordini.',
  'Faccio il personal trainer per over 50 a Milano: Instagram ha 200 follower e nessun cliente da mesi.',
  'Ho un panificio di quartiere a Bologna: buon pane, ma il sabato pomeriggio il locale è vuoto.',
  'Sono un copywriter freelance: so scrivere, ma il mio profilo sembra quello di tutti gli altri.',
  'Vendo piante da appartamento che resistono anche a chi le dimentica: il sito non spiega perché sceglierle.',
  'Ho un parrucchiere a Napoli: i clienti tornano, ma vorrei che provassero anche i trattamenti.',
  'Organizzo un corso di fotografia per principianti a Torino: nessuno si iscrive dal sito.',
  'Produco olio extravergine in Puglia: il prodotto è ottimo, ma lo vendono solo gli amici.'
 ];
 let surpriseIx=-1,heroBusy=false;
 const growHero=()=>{const t=$('heroIn');if(!t)return;t.style.height='auto';t.style.height=Math.min(t.scrollHeight||52,170)+'px'};
 function startGuest(idea,da){
   if(heroBusy)return;heroBusy=true;
   const txt=String(idea||'').trim();track('cta_prova',{da:da||'hero'});
   if(!ID||ID.k!=='guest')asGuest();
   const go=()=>{const inp=$('in');if(txt){if(inp)inp.value=txt;setTimeout(()=>{heroBusy=false;run(txt)},700)}else{heroBusy=false;setTimeout(()=>{if(inp){try{inp.focus({preventScroll:true})}catch(e){}}},700)}};
   Promise.resolve(enter('Ospite')).then(go,go);
 }
 const hf=$('heroForm'),hi=$('heroIn'),hs=$('heroSurprise'),t2=$('try2');
 if(hi){hi.addEventListener('input',growHero);hi.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(hf&&hf.requestSubmit)hf.requestSubmit();else{const v=(hi.value||'').trim();if(v)try{sessionStorage.setItem('vb_pending_idea',v)}catch(ex){}track('cta_prova',{da:'hero'});openAuth('seed')}}})}
 if(hf)hf.addEventListener('submit',e=>{e.preventDefault();const v=(hi&&hi.value||'').trim();if(v)try{sessionStorage.setItem('vb_pending_idea',v)}catch(ex){}track('cta_prova',{da:'hero'});openAuth('seed')});
 if(hs)hs.addEventListener('click',()=>{
   if(!hi)return;let i=Math.floor(Math.random()*IDEAS.length);if(IDEAS.length>1&&i===surpriseIx)i=(i+1)%IDEAS.length;surpriseIx=i;
   hi.value=IDEAS[i];growHero();try{hi.focus();hi.setSelectionRange(hi.value.length,hi.value.length)}catch(e){}track('sorprendimi');
 });
 if(t2)t2.addEventListener('click',()=>startGuest('','piani'));
 /* --- link condivisibile: email o WhatsApp --- */
 (function(){
  const shareUrl=()=>{try{return location.origin+location.pathname.replace(/index\.html$/,'')}catch(e){return ''}};
  const mf=$('mailForm'),mt=$('mailTo'),ws=$('waShare');
  if(mf)mf.addEventListener('submit',e=>{
    e.preventDefault();const to=String((mt&&mt.value)||'').trim().replace(/[\r\n<>]/g,''),url=shareUrl();
    const sub=encodeURIComponent(tt('VOIDBLOOM — il tuo link'));
    const body=encodeURIComponent(tt("Ciao! Questo è il link a VOIDBLOOM. Scrivi un'idea e l'AI la trasforma in nome, testi di vendita, offerta e post social, pronti da usare. Funziona nel browser, anche senza installare nulla.")+'\n'+url);
    track('condividi',{via:'email'});
    location.href='mailto:'+(to?encodeURIComponent(to).replace(/%40/g,'@'):'')+'?subject='+sub+'&body='+body;
  });
  if(ws)ws.addEventListener('click',()=>{
    const url=shareUrl();
    const text=tt("Guarda VOIDBLOOM: scrivi un'idea e l'AI la trasforma in nome, testi di vendita, offerta e post social. Gratis per iniziare: ")+' '+url;
    track('condividi',{via:'whatsapp'});
    try{window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')}catch(e){location.href='https://wa.me/?text='+encodeURIComponent(text)}
  });
 })();
 /* --- contatore onesto: solo trasmutazioni realmente riuscite, solo se il backend è configurato (funzioni top-level più sotto) --- */
 
 const rvs=document.querySelectorAll('.rv');
 if('IntersectionObserver' in window){
   const io=new IntersectionObserver(es=>{es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'-5% 0px -5% 0px',threshold:0});
   rvs.forEach(el=>io.observe(el));
 }else{
   const show=()=>{const ih=innerHeight,ops=[...rvs].map(el=>{const r=el.getBoundingClientRect();return[el,r.top<ih*.95&&r.bottom>ih*.05]});ops.forEach(([el,vis])=>el.classList.toggle('on',vis))};
   addEventListener('scroll',show,{passive:true});setTimeout(show,1200);
 }
 addEventListener('scroll',cl,{passive:true})})();

/* occhio password */
(function(){const b=$('pwt'),i=$('pw');if(!b||!i)return;
 const set=v=>{i.type=v?'text':'password';b.setAttribute('aria-pressed',v?'true':'false');b.setAttribute('aria-label',tt(v?'Nascondi password':'Mostra password'))};
 b.addEventListener('mousedown',e=>e.preventDefault());
 b.addEventListener('click',()=>{const v=i.type==='password',a=i.selectionStart,z=i.selectionEnd;set(v);try{i.focus();i.setSelectionRange(a,z)}catch(e){}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)set(false)});
 window.pwReset=()=>set(false)})();

/* ---- Aesthetic: stelle, cursore, ripple, tag in sequenza ---- */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sc=$('stars');
  if(sc&&!reduce){
    const x=sc.getContext('2d');let W,H,dpr,stars=[],raf=0,t0=0;
    const isMob=innerWidth<760;
    const resize=()=>{dpr=Math.min(devicePixelRatio||1,isMob?1:1.5);W=innerWidth;H=innerHeight;sc.width=W*dpr;sc.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      const n=Math.min(isMob?45:120,Math.floor(W*H/(isMob?20000:14000)));stars=[];
      for(let i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:.4+Math.random()*1.4,a:.15+Math.random()*.55,s:.3+Math.random()*1.2,p:Math.random()*6.28})};
    const draw=(now)=>{raf=requestAnimationFrame(draw);if(isMob&&now-t0<45)return;const t=(now-t0)*.001;x.clearRect(0,0,W,H);
      for(const s of stars){const tw=.55+.45*Math.sin(t*s.s+s.p);x.globalAlpha=s.a*tw;x.fillStyle='#c8fff0';x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}
      x.globalAlpha=1};
    resize();t0=performance.now();raf=requestAnimationFrame(draw);
    let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(resize,120)});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){t0=performance.now();raf=requestAnimationFrame(draw)}});
  }
  const cur=$('cursor'),trail=$('cursor-trail');
  if(cur&&trail&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
    const dots=[];for(let i=0;i<8;i++){const d=document.createElement('i');trail.appendChild(d);dots.push({el:d,x:-99,y:-99})}
    let mx=-99,my=-99,on=false,tx=-99,ty=-99;
    addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;if(document.documentElement.classList.contains('in-app')||document.documentElement.classList.contains('ses')){on=false;cur.classList.remove('on');return}mx=e.clientX;my=e.clientY;if(!on){on=true;cur.classList.add('on')}},{passive:true});
    addEventListener('pointerdown',()=>cur.classList.add('clk'));
    addEventListener('pointerup',()=>cur.classList.remove('clk'));
    addEventListener('pointerleave',()=>{on=false;cur.classList.remove('on')});
    (function loop(){requestAnimationFrame(loop);tx+=(mx-tx)*.22;ty+=(my-ty)*.22;cur.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${cur.classList.contains('clk')?.55:1})`;
      let px=tx,py=ty;for(let i=0;i<dots.length;i++){const d=dots[i];d.x+=(px-d.x)*(0.18-i*.015);d.y+=(py-d.y)*(0.18-i*.015);d.el.style.transform=`translate3d(${d.x}px,${d.y}px,0) scale(${1-i*.08})`;d.el.style.opacity=on?String(.55-i*.06):'0';px=d.x;py=d.y}})();
  }
  document.addEventListener('pointerdown',e=>{
    const b=e.target.closest&&e.target.closest('.cta,.sbtn,.mini,.pbtn');if(!b||reduce)return;
    const r=b.getBoundingClientRect(),sz=Math.max(r.width,r.height)*1.2;
    const rip=document.createElement('span');rip.className='rip';
    rip.style.width=rip.style.height=sz+'px';
    rip.style.left=(e.clientX-r.left-sz/2)+'px';rip.style.top=(e.clientY-r.top-sz/2)+'px';
    b.appendChild(rip);setTimeout(()=>rip.remove(),700);
  },{passive:true});
  (function seqGlow(){
    const pills=document.querySelectorAll('.hero .pills span');
    if(!pills.length||reduce)return;
    let i=0;const run=()=>{pills.forEach((p,j)=>p.classList.toggle('glow',j===i));i=(i+1)%pills.length};
    run();setInterval(run,1100);
  })();
})();

/* ---- WhatsApp: compare solo se è impostato un numero (WA_NUMBER qui sotto oppure WHATSAPP_NUMBER su Vercel) ---- */
(function(){const WA_NUMBER='393519649540';const init=()=>{const a=$('wa');if(!a)return;
 const show=n=>{n=String(n||'').replace(/\D/g,'');if(n.length<8||n.length>15)return;a.dataset.n=n;a.href='https://wa.me/'+n;a.style.display='flex'};
 a.addEventListener('click',()=>{a.href='https://wa.me/'+a.dataset.n+'?text='+encodeURIComponent(tt('Ciao! Ho una domanda su VOIDBLOOM.'));track('whatsapp')});
 if(WA_NUMBER)show(WA_NUMBER);else fetch('/api/config',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.whatsapp)show(j.whatsapp)}).catch(()=>{})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
