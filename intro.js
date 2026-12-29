'use strict';

function runningIntro(){
 const chapters=[
  ['AI · IT ACADEMY','NEXT','LEVEL','첫 코드부터 나만의 AI 서비스까지.<br>NEXT:LABS에서 개발을 시작하세요.','교육과정 둘러보기','data-jump="curriculum"'],
  ['ARTIFICIAL INTELLIGENCE','BUILD','WITH AI','데이터를 읽고 생성형 AI를 연결해<br>내 질문에 답하는 챗봇을 만들어 보세요.','AI 과정 보기',`href="#${departments[1][3]}"`],
  ['WEB DEVELOPMENT','FULL','STACK','화면 설계부터 서버 구축과 배포까지.<br>직접 만든 웹 서비스를 세상에 공개하세요.','웹·앱 개발 과정 보기',`href="#${departments[6][3]}"`],
  ['CAREER TRACK','YOUR','FUTURE','수강생들이 만든 서비스가 궁금하다면<br>프로젝트와 사용 기술을 함께 살펴보세요.','포트폴리오 보기','data-jump="portfolio"']
 ];
 return `<section class="journey" aria-label="NEXT:LABS 아카데미 소개">
 <div class="stage">
 <div class="landscapes" aria-hidden="true">${chapters.map((_,i)=>`<img src="assets/run/world-${i}.webp" alt="" fetchpriority="${i?'low':'high'}" class="${i?'':'here'}">`).join('')}</div>
 <canvas class="trail" aria-hidden="true"></canvas>
 <div class="chaser" aria-hidden="true">
  <span></span><canvas class="fox" width="960" height="996"></canvas>
  <canvas class="wake" width="200" height="208"></canvas>
  <canvas class="spray" width="800" height="290"></canvas>
 </div>
 <div class="runbar">
 ${logo}
 <div role="navigation" aria-label="홈 메뉴" class="runlinks">
 <button data-scene="0">홈</button><button data-jump="among">에이몽</button><button data-jump="curriculum">교육과정</button><button data-jump="boot">국비지원</button><button data-jump="stories">취업후기</button><button data-jump="portfolio">프로젝트</button><a href="#${menu[4][1]}">학원소개</a>
 </div>
 <div class="runutils"><button data-jump="among">에이몽</button><button data-action="call">전화 상담</button><button data-action="menu" aria-label="전체 메뉴"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M8 13h13M13 18h8" stroke="currentColor" stroke-linecap="round" stroke-width="1.7"/></svg></button></div>
 </div>
 <div class="headlines" aria-live="polite">
 ${chapters.map(([label,one,two,desc,cta,attr],i)=>{
  const tag=attr.startsWith('href')?'a':'button';
  return `<div class="chapter" ${i?'inert':''}>
   <small>0${i+1} &nbsp; ${label}</small>
   <h1>${one}<br>${two}</h1>
   <p>${desc}</p>
   <${tag} class="explore" ${attr}>${cta}<span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span></${tag}>
  </div>`;
 }).join('')}
 </div>
 <div class="run-options">
 <button class="motion" aria-label="애니메이션 일시정지"><svg viewBox="0 0 20 20"><path d="M5 4h3v12H5zm7 0h3v12h-3z" fill="currentColor"/></svg></button>
 <button class="auto-scenes" aria-label="장면 자동 전환" aria-pressed="false" title="장면 자동 전환"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 0 1 14-4l2 2m0-5v5h-5m5 4a8 8 0 0 1-14 4l-2-2m0 5v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>자동 전환</span></button>
 </div>
 <button class="recenter" hidden>정면으로</button>
 <div class="waypoints" role="group" aria-label="장면 선택">${chapters.map(([label],i)=>`<button aria-label="${i+1}번째 장면 ${label}" aria-pressed="${!i}" data-scene="${i}"><img src="assets/run/dial-${i}.webp" alt=""></button>`).join('')}</div>
 <button class="odometer" aria-label="다음 장면"><b>01 / 04</b><span>SCROLL ↓</span></button>
 </div></section>`;
}

function mountIntro(){
 const track=$('.journey'), stage=$('.stage'), dial=$('.odometer'), kids=$('.among');
 const buttons=$$('.waypoints button'), chapters=$$('.chapter'), images=$$('.landscapes img');
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const controller=new AbortController();
 const options={signal:controller.signal};
 const runner=$('.fox'), ctx=runner.getContext('2d');
 const wake=$('.wake').getContext('2d'), spray=$('.spray').getContext('2d');
 const sky=$('.landscapes'),chaser=$('.chaser');
 const trail=$('.trail'), fx=trail.getContext('2d');
 const particles=Array.from({length:480},()=>({
  start:Math.random(),side:Math.random()*2-1,glint:Math.random(),size:.3+Math.random()
 }));
 const drawRoad=sprintRoad(fx,particles);
 const play=$('.motion'),autoButton=$('.auto-scenes'),center=$('.recenter');
 const views=new Map();
 const angles=[0,24,48,74];
 const strideRate=3.25; // full gait cycles per second
 const chapterSeconds=6.4;
 let scene=0,previous=0,paused=media.matches,visible=true,raf,last=0,width,height;
 let time=0,distance=0,forward=0,across=0,changedAt=-1,autoAt=chapterSeconds,scrollChapter=-1;
 let steer=0,lane=0,aim=0,orbit=0,automatic=false;
 let drag,insideCTA=false,revealing=false;

 function loadView(angle){
  const img=new Image();
  img.addEventListener('load',()=>{
   views.set(angle,img);
   if(!angle){
    for(const a of angles.slice(1)){loadView(a);loadView(-a)}
   }
   if(!raf)playback();
  },options);
  img.src=angle?`assets/run/view${angle}.webp?v=3`:'assets/run/stride.webp?v=3';
 }
 function drawPose(angle,phase){
  const image=views.get(angle);
  if(!image)return;
  const frame=Math.round(phase*16)%16;
  const w=image.naturalWidth/4,h=image.naturalHeight/4;
  ctx.drawImage(image,frame%4*w,Math.floor(frame/4)*h,w,h,10,12,940,1034);
 }
 function drawFox(){
  if(!views.has(0))return;
  const amount=Math.abs(steer);
  // Use a small dead zone at each camera angle so a resting pointer won't flicker.
  while(orbit<3 && amount>[.19,.49,.81][orbit])orbit++;
  while(orbit>0 && amount<[.12,.41,.72][orbit-1])orbit--;
  const requested=angles[orbit]*Math.sign(steer);
  const view=views.has(requested)?requested:0;
  const phase=(time*strideRate+15/16)%1;
  ctx.clearRect(0,0,960,996);
  drawPose(view,phase);
  if(runner.dataset.angle!==String(view))runner.dataset.angle=view;
  runner.classList.add('ready');
  wake.clearRect(0,0,200,208);
  wake.drawImage(runner,0,0,200,208);
  footfalls();
 }
 function footfalls(){
  spray.clearRect(0,0,800,290);
  const phase=time*strideRate*2;
  const dry=scene===1||scene===2;
  for(let step=Math.floor(phase)-1;step<=phase;step++){
   const age=phase-step;
   const heel=400+(step%2?-59:59)*(1-Math.abs(steer)*.73);
   spray.fillStyle=dry?'#ffe1af':'#fff';
   for(let j=0;j<55;j++){
    const p=particles[j];
    const u=age-p.start*.28;
    if(u<0 || u>1.5)continue;
    const x=heel+p.side*(24+121*u)-steer*u*238;
    const y=168+u*(160*u-190*p.glint);
    spray.globalAlpha=(1-u/1.5)*.84;
    spray.beginPath();
    spray.ellipse(x,y,4.7*p.size,2.3*p.size,p.side,0,Math.PI*2);
    spray.fill();
   }
  }
 }
 function drawFrame(now){
  raf=0;
  const dt=last&&!paused?Math.min(.08,(now-last)/1000):0;
  last=now;
  time+=dt;
  if(automatic && time>=autoAt && !insideCTA && !$('.chapter:not([inert]) .explore:focus-visible')){
   change((scene+1)%chapters.length);
   autoAt=time+chapterSeconds;
  }
  const since=time-changedAt;
  // A soft edge moves outwards from the horizon as the road changes.
  if(revealing){
   if(since>=.76||paused){
    images[scene].style.removeProperty('mask-image');
    images[previous].classList.remove('previous');
    revealing=false;
   }else{
    const radius=150*since/.76;
    images[scene].style.maskImage=`radial-gradient(ellipse farthest-corner at ${50+steer*12}% 57%,black ${radius-48}%,transparent ${radius}%)`;
   }
  }
  const rush=Math.max(0,1-since/.88);
  // Only explicit input steers the camera. Neither the clock nor a chapter
  // transition changes the selected view or moves the runner to a new lane.
  const approach=(value,rate)=>Math.abs(aim-value)<.001||paused
   ?aim:aim+(value-aim)*Math.exp(-dt*rate);
  steer=approach(steer,13);
  lane=approach(lane,10);
  // Integrate the two components separately to keep the ground continuous
  // while rotating the camera, even after a long straight run.
  const travel=dt*(5.4+3.7*rush);
  const yaw=steer*angles[3]*Math.PI/180;
  distance+=travel;
  forward+=travel*Math.cos(yaw);
  across+=travel*Math.sin(yaw);
  const portrait=height>=width;
  const swing=portrait?Math.min(.18,width/height*.36):(lane<0 ? .354 : .18);
  const shift=lane*swing;
  const scale=1-.045*Math.abs(steer);
  const right=stage.classList.contains('flip');
  if(lane<-.29&&!right)stage.classList.add('flip');
  if(lane>-.20&&right)stage.classList.remove('flip');
  chaser.style.setProperty('--travel',shift*width+'px');
  chaser.style.setProperty('--depth',scale);
  chaser.style.setProperty('--lean',(-steer*3.5)+'deg');
  const roll=-1.7*steer;
  const pan=steer*.084-lane*.039;
  sky.style.transform=`translate3d(${pan*100}%,${.8*Math.sin(time*1.97)}%,0) rotate(${roll}deg) scale(${1.08+Math.abs(pan)*2.1+.07*rush+.024*Math.sin(time*1.57)})`;
  drawRoad(width,height,time,distance,forward,across,steer,scene,previous,paused?1:Math.min(1,since/.62));
  drawFox();
  if(!paused&&visible&&!document.hidden&&!dialog.open)raf=requestAnimationFrame(drawFrame);
 }
 function playback(){
  cancelAnimationFrame(raf);
  last=0;
  play.setAttribute('aria-label',paused?'애니메이션 재생':'애니메이션 일시정지');
  $('path',play).setAttribute('d',paused?'M5 3 17 10 5 17Z':'M5 4h3v12H5zm7 0h3v12h-3z');
  if(visible && !document.hidden && !dialog.open)raf=requestAnimationFrame(drawFrame);
 }
 function change(i){
  if(scene===i)return;
  previous=scene;
  changedAt=time;
  scene=i;
  images.forEach(img=>img.style.removeProperty('mask-image'));
  revealing=!paused&&!media.matches;
  stage.classList.toggle('dry',i===1||i===2);
  stage.classList.toggle('frost',i===3);
  if(paused)playback();
  chapters.forEach((chapter,n)=>{
   chapter.inert=n!==i;
   images[n].classList.toggle('previous',revealing&&previous===n);
   images[n].classList.toggle('here',i===n);
   buttons[n].setAttribute('aria-pressed',i===n);
  });
  $('b',dial).textContent=`0${i+1} / 04`;
  dial.setAttribute('aria-label',i===3?'교육과정으로 이동':'다음 장면');
  dial.style.setProperty('--angle',(i+1)*90+'deg');
 }
 function sync(){
  const scrollRange=track.offsetHeight-stage.offsetHeight;
  const relative=-track.getBoundingClientRect().top;
  const chapter=Math.max(0,Math.min(3,Math.round(relative/scrollRange*3)));
  if(chapter!==scrollChapter){
   scrollChapter=chapter;
   change(chapter);
   autoAt=time+chapterSeconds;
  }
  const onScreen=relative<track.offsetHeight-1;
  const showHeader=kids.getBoundingClientRect().bottom<=1;
  if(!showHeader && header.classList.contains('expanded'))showMenu();
  document.body.classList.toggle('past-intro',showHeader);
  if(visible!==onScreen){
   visible=onScreen;
   playback();
  }
 }
 function resize(){
  width=trail.width=stage.clientWidth;
  height=trail.height=stage.clientHeight;
  sync();
  playback();
 }
 function jump(target){
  const block=$('.'+target);
  block.scrollIntoView({block:'start',behavior:'instant'});
  block.setAttribute('tabindex','-1');
  block.focus({preventScroll:true});
 }
 function go(i){
  if(i>=4)return jump('curriculum');
  if(i<0)return;
  const y=track.getBoundingClientRect().top+scrollY+(track.offsetHeight-stage.offsetHeight)*i/3;
  window.scrollTo({top:y,behavior:'instant'});
  change(i);
  autoAt=time+chapterSeconds;
 }
 stage.addEventListener('click',e=>{
  const el=e.target.closest('button,a');
  if(!el)return;
  if(el===play){paused=!paused;playback()}
  if(el===autoButton){
   automatic=!automatic;
   autoButton.setAttribute('aria-pressed',String(automatic));
   autoAt=time+chapterSeconds;
   if(automatic&&paused){paused=false;playback()}
  }
  if(el===center)drive(0);
  if(el===dial)go(scene+1);
  if(el.dataset.jump)jump(el.dataset.jump);
  if(el.dataset.scene)go(+el.dataset.scene);
 },options);
 const clamp=value=>Math.max(-1,Math.min(1,value));
 function drive(x){
  aim=clamp(x);
  center.hidden=Math.abs(aim)<.02;
  if(paused)playback();
 }
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('a,button'))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:aim,horizontal:false};
 },options);
 stage.addEventListener('pointermove',e=>{
  if(!e.isPrimary)return;
  if(drag&&drag.id===e.pointerId){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.horizontal&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){
    drag.horizontal=true;
    stage.classList.add('dragging');
    stage.setPointerCapture(e.pointerId);
   }
   if(drag.horizontal){
    const value=drag.start+dx/(width*.32);
    drive(Math.abs(value)<.105?0:value);
    if(Math.abs(value)>1){drag.x=e.clientX;drag.start=aim}
   }
  }
 },options);
 function release(){
  if(drag?.horizontal)stage.classList.remove('dragging');
  drag=null;
 }
 stage.addEventListener('pointerup',release,options);
 stage.addEventListener('pointercancel',release,options);
 stage.addEventListener('lostpointercapture',release,options);
 stage.addEventListener('pointerleave',()=>{if(!drag?.horizontal)release()},options);
 stage.addEventListener('pointerover',e=>{insideCTA=!!e.target.closest('.explore')},options);
 stage.addEventListener('pointerout',e=>{if(e.target.closest('.explore'))insideCTA=false},options);
 window.addEventListener('keydown',e=>{
  if(dialog.open||stage.getBoundingClientRect().top<0||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='KeyA'||e.code==='KeyD'){
   const step=e.code==='KeyD'?1:-1;
   drive((Math.round(aim*3)+step)/3);
   return;
  }
  if(e.key==='Escape')drive(0);
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   go(scene+(e.key==='ArrowRight'?1:-1));
   if(e.target.closest('.waypoints'))buttons[scene].focus({preventScroll:true});
  }
 },options);
 window.addEventListener('blur',release,options);
 window.addEventListener('scroll',sync,{passive:true,...options});
 window.addEventListener('resize',resize,options);
 document.addEventListener('visibilitychange',playback,options);
 dialog.addEventListener('close',playback,options);
 media.addEventListener('change',()=>{
  paused=media.matches;
  if(paused){automatic=false;autoButton.setAttribute('aria-pressed','false')}
  playback();
 },options);
 loadView(0);
 resize();
 return ()=>{
  controller.abort();
  cancelAnimationFrame(raf);
  document.body.classList.remove('past-intro');
 };
}

// Project a repeating stretch of track. Distance is measured along the road,
// so props, ground markings, spray and the runner all share one time base.
function sprintRoad(fx,particles){
 const props=[0,1,2,3].map(i=>{
  const image=new Image();
  image.src='assets/run/side-'+i+'.webp';
  return image;
 });
 const tiles=[];
 function texture(dry){
  if(tiles[+dry])return tiles[+dry];
  const tile=document.createElement('canvas');
  tile.width=tile.height=1024;
  const pen=tile.getContext('2d');
  const rnd=Math.random;
  for(let i=0;i<5300;i++){
   const x=rnd()*1024,y=rnd()*1024,size=rnd()**3;
   pen.fillStyle=dry?(rnd()>.5?'#fff0b9':'#763619'):(rnd()>.45?'#fff':'#46488d');
   pen.globalAlpha=.08+.36*rnd();
   const rx=dry?1+6*size:1+38*size;
   pen.beginPath();
   pen.ellipse(x,y,rx,dry?rx*.72:1+2*size,rnd()*.16-.08,0,Math.PI*2);
   pen.fill();
  }
  for(let i=0;i<125;i++){
   const x=rnd()*1024,y=rnd()*1024,r=16+rnd()*76;
   const g=pen.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,i%2?'#fff':'#221441');
   g.addColorStop(1,i%2?'#fff0':'#22144100');
   pen.globalAlpha=.24;
   pen.fillStyle=g;
   pen.fillRect(x-r,y-r,2*r,2*r);
  }
  tiles[+dry]=tile;
  return tile;
 }
 function landscape(index,w,h,distance,turn,opacity){
  const image=props[index];
  if(!image.naturalWidth||opacity<=0)return;
  const ratio=image.naturalWidth/image.naturalHeight;
  const spacing=[4.4,2.75,5.4,3.25][index];
  const scale=[.58,.31,1.28,1.03][index];
  const run=distance/spacing;
  // Far to near, staggered on either side of the moving camera.
  for(let n=5;n>=0;n--){
   for(const side of [-1,1]){
    const mark=Math.floor(run)+n;
    const z=(mark-run+(side>0 ? .44 : .98))*spacing+.42;
    if(z<.75||z>13)continue;
    const v=1/z;
    const x=w*(.5+turn*.44+(side*(.81+.092*Math.cos(mark*4+side))-turn*1.28)*v);
    const y=h*(.565+.43*v);
    const ph=Math.min(h,1.4*w)*scale*(1+.21*Math.sin(mark*17+side))*v;
    const pw=ph*ratio;
    if(x+pw*.6<0||x-pw*.6>w)continue;
    fx.save();
    fx.translate(x,y);
    fx.scale(-side,1);
    // In profile the near roadside passes behind the runner's silhouette.
    const clearance=1-Math.max(0,side*turn)*Math.min(1,Math.max(0,(v-.24)*2.6));
    fx.globalAlpha=opacity*clearance*Math.min(1,(13-z)*.21,Math.max(0,(z-.75)*3),v*4.2);
    fx.fillStyle='rgba(35,20,65,.21)';
    fx.beginPath();
    fx.ellipse(0,-ph*.022,pw*.53,ph*.045,0,0,Math.PI*2);
    fx.fill();
    fx.drawImage(image,-pw/2,-ph,pw,ph);
    if(index===0||index===3){
     fx.globalAlpha*=.21;
     fx.scale(1,-.48);
     fx.drawImage(image,-pw/2,-ph,pw,ph);
    }
    fx.restore();
   }
  }
 }
 return (w,h,t,distance,forward,across,turn,scene,previous,blend)=>{
  fx.clearRect(0,0,w,h);
  const dry=scene===1||scene===2;
  const tile=texture(dry);
  const horizon=h*.57;
  const step=Math.max(2,Math.ceil(h/420));
  const vanishing=w*(.5+turn*.32);
  // Inverse perspective. Rows near the horizon travel much more slowly.
  for(let row=Math.floor(h*.62);row<h;row+=step){
   const v=(row-horizon)/(h-horizon);
   const span=Math.min(800,266/v);
   const z=(1/v+forward)*241;
   const y=z%1024;
   const dy=step*241/((h-horizon)*v*v);
   const u=(((1024-span)*.5+across*132)%1024+1024)%1024;
   fx.globalAlpha=Math.min(1,v*v*2.4)*(dry ? .76 : .86);
   const slice=Math.min(span,1024-u),split=w*slice/span;
   const thickness=Math.min(1024-y,Math.max(1,dy));
   fx.drawImage(tile,u,y,slice,thickness,0,row,split,step);
   if(slice<span)fx.drawImage(tile,0,y,span-slice,thickness,split,row,w-split,step);
  }
  fx.lineCap='round';
  for(const p of particles){
   const z=(p.start+distance/7)%1;
   const v=1/(1+7*(1-z));
   const x=vanishing+w*(1.72*p.side-.82*turn)*v;
   const y=horizon+h*.49*v;
   const streak=v*p.size*.36;
   fx.globalAlpha=Math.min(.53,v*.8)*Math.min(1,w/610)*(1-z**32);
   fx.strokeStyle=dry&&p.glint<.65?'#a55922':'#fff';
   fx.lineWidth=.5+v*v*4;
   fx.beginPath();
   fx.moveTo(x,y);
   fx.lineTo(x+(x-vanishing)*streak,y+(y-horizon)*streak);
   fx.stroke();
  }
  if(blend<1)landscape(previous,w,h,distance,turn,1-blend);
  landscape(scene,w,h,distance,turn,blend);
  for(let i=0;i<82;i++){
   const p=particles[i];
   const z=(p.start+distance/24)%1;
   const d=.19/(1.19-z);
   const x=w*(.5+turn*.12+d*(p.side*1.85-turn*.82))+Math.sin(i+t)*d*24;
   const y=h*(.55+d*(p.glint-.78)*1.58)+d*26*Math.cos(i+t*1.3);
   const r=p.size*d*Math.min(7,w/145);
   fx.globalAlpha=Math.min(1,z*4)*(1-z**12)*(.54+.33*Math.cos(t*2+i));
   fx.fillStyle=scene===1?'#ffcadf':scene===0&&i%2?'#fff4a2':'#fff';
   fx.beginPath();
   if(scene===1)fx.ellipse(x,y,r*1.6,r*.8,t+i,0,Math.PI*2);
   else fx.arc(x,y,r*.72,0,Math.PI*2);
   fx.fill();
  }
  fx.globalAlpha=1;
 };
}
