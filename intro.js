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
  <span></span><canvas class="fox" width="680" height="996"></canvas>
  <canvas class="wake" width="142" height="208"></canvas>
  <canvas class="spray" width="568" height="290"></canvas>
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
  return `<div class="chapter ${i%2?'east':''}" ${i?'inert':''}>
   <small>0${i+1} &nbsp; ${label}</small>
   <h1>${one}<br>${two}</h1>
   <p>${desc}</p>
   <${tag} class="explore" ${attr}>${cta}<span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span></${tag}>
  </div>`;
 }).join('')}
 </div>
 <button class="motion" aria-label="애니메이션 일시정지"><svg viewBox="0 0 20 20"><path d="M5 4h3v12H5zm7 0h3v12h-3z" fill="currentColor"/></svg></button>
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
 const surface=groundSurface();
 const sky=$('.landscapes');
 const sheet=new Image();
 const trail=$('.trail'), fx=trail.getContext('2d');
 let scene=0,paused=media.matches,visible=true,raf,elapsed=0,last=0,width,height;
 const play=$('.motion');
 const particles=Array.from({length:395},()=>({
  start:Math.random(),side:Math.random()*2-1,glint:Math.random(),size:.3+Math.random()
 }));

 // Project ground flecks from the vanishing point towards the camera.
 function drawGround(t){
  fx.clearRect(0,0,width,height);
  const horizon=height*.57;
  const warm=scene===1||scene===2;
  surface(fx,width,height,t,warm);
  fx.lineCap='round';
  for(const p of particles){
   const z=(p.start+t*.77)%1;
   const depth=.21/(1.21-z);
   const x=width*.5+p.side*width*depth;
   const y=horizon+height*.48*depth;
   const streak=depth*depth*p.size;
   fx.globalAlpha=Math.min(.28,depth*.53)*Math.min(1,width/680)*(1-z**18);
   fx.strokeStyle=warm&&p.glint<.6?'#ad7141':'#fff';
   fx.lineWidth=.5+streak*3;
   fx.beginPath();
   fx.moveTo(x,y);
   fx.lineTo(x+(x-width*.5)*.25*streak,y+(y-horizon)*.25*streak);
   fx.stroke();
  }
  // Airborne petals, sea mist and snow have their own speed and depth.
  for(let i=0;i<72;i++){
   const p=particles[i];
   const z=(p.start+t*.115)%1;
   const d=.19/(1.19-z);
   const x=width*(.5+d*p.side*1.9)+Math.sin(i+t)*d*24;
   const y=height*(.55+d*(p.glint-.78)*1.58)+d*26*Math.cos(i+t*1.3);
   const r=p.size*d*Math.min(7,width/145);
   fx.globalAlpha=Math.min(1,z*4)*(1-z**12)*(.5+.36*Math.cos(t*2+i));
   fx.fillStyle=scene===1?'#ffcadf':scene===0&&i%2?'#fff4a2':'#fff';
   fx.beginPath();
   if(scene===1)fx.ellipse(x,y,r*1.6,r*.8,t+i,0,Math.PI*2);
   else fx.arc(x,y,r*.72,0,Math.PI*2);
   fx.fill();
  }
  fx.globalAlpha=1;
 }
 // Each foot lands half a cycle apart. Dust or spray trails behind the heel.
 function footfalls(t){
  spray.clearRect(0,0,568,290);
  const phase=t*42/12;
  for(let step=Math.floor(phase)-1;step<=phase;step++){
   const age=phase-step;
   const heel=370+(step%2?-60:60);
   spray.fillStyle=scene===1||scene===2?'#ffe1af':'#fff';
   for(let j=0;j<52;j++){
    const p=particles[j];
    const u=age-p.start*.28;
    if(u<0 || u>1.5)continue;
    const x=heel+p.side*(26+130*u);
    const y=166+u*(172*u-197*p.glint);
    spray.globalAlpha=(1-u/1.5)*.8;
    spray.beginPath();
    spray.ellipse(x,y,3.9*p.size,2.3*p.size,p.side,0,Math.PI*2);
    spray.fill();
   }
  }
 }
 function drawFrame(now){
  raf=0;
  elapsed+=last?Math.min(50,now-last):0;
  last=now;
  const t=elapsed/1000;
  const frame=(22+Math.floor(t*42))%24;
  if(sheet.naturalWidth){
   ctx.clearRect(0,0,680,996);
   ctx.drawImage(sheet,frame%6*680,Math.floor(frame/6)*996,680,996,0,0,680,996);
   wake.clearRect(0,0,142,208);
   wake.drawImage(runner,0,0,142,208);
   footfalls(t);
   runner.classList.add('ready');
  }
  const roll=.52*Math.sin(t*1.33)+.24*Math.sin(t*.71);
  const sway=1.1*Math.cos(t*.83);
  sky.style.transform=`translate3d(${sway}%,${Math.sin(t*2.12)*.4}%,0) rotate(${roll}deg) scale(1.055)`;
  drawGround(t);
  if(!paused && visible && !document.hidden && !dialog.open)raf=requestAnimationFrame(drawFrame);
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
  scene=i;
  stage.classList.toggle('flip',i%2===1);
  stage.classList.toggle('dry',i===1||i===2);
  stage.classList.toggle('frost',i===3);
  if(!paused&&!media.matches){
   $('.chaser').animate([
    {scale:'1'}, {scale:'1.115',offset:.32}, {scale:'1'}
   ],{duration:920,easing:'ease-in-out'});
  }
  if(paused)playback();
  chapters.forEach((chapter,n)=>{
   chapter.inert=n!==i;
   images[n].classList.toggle('here',i===n);
   buttons[n].setAttribute('aria-pressed',i===n);
  });
  $('b',dial).textContent=`0${i+1} / 04`;
  dial.setAttribute('aria-label',i===3?'교육과정으로 이동':'다음 장면');
  dial.style.setProperty('--angle',(i+1)*90+'deg');
 }
 function sync(){
  const distance=track.offsetHeight-stage.offsetHeight;
  const relative=-track.getBoundingClientRect().top;
  change(Math.max(0,Math.min(3,Math.round(relative/distance*3))));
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
 }
 stage.addEventListener('click',e=>{
  const el=e.target.closest('button,a');
  if(!el)return;
  if(el===play){paused=!paused;playback()}
  if(el===dial)go(scene+1);
  if(el.dataset.jump)jump(el.dataset.jump);
  if(el.dataset.scene)go(+el.dataset.scene);
 },options);
 let x,y;
 stage.addEventListener('touchstart',e=>{
  x=e.touches[0].clientX;y=e.touches[0].clientY;
 },{passive:true,...options});
 stage.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)go(scene+Math.sign(-dx));
 },options);
 window.addEventListener('keydown',e=>{
  if(dialog.open||stage.getBoundingClientRect().top<0||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   go(scene+(e.key==='ArrowRight'?1:-1));
   if(e.target.closest('.waypoints'))buttons[scene].focus({preventScroll:true});
  }
 },options);
 window.addEventListener('scroll',sync,{passive:true,...options});
 window.addEventListener('resize',resize,options);
 document.addEventListener('visibilitychange',playback,options);
 dialog.addEventListener('close',playback,options);
 media.addEventListener('change',()=>{paused=media.matches;playback()},options);
 sheet.addEventListener('load',playback,options);
 sheet.src='assets/run/stride.webp';
 resize();
 return ()=>{
  controller.abort();
  cancelAnimationFrame(raf);
  document.body.classList.remove('past-intro');
 };
}

// The camera moves along a textured horizontal plane. Each row projects a
// progressively narrower strip of ground as it approaches the viewer.
function groundSurface(){
 const tile=document.createElement('canvas');
 tile.width=tile.height=1024;
 const pen=tile.getContext('2d');
 const rnd=Math.random;
 let material=-1;
 function texture(dry){
  pen.clearRect(0,0,1024,1024);
  for(let i=0;i<4600;i++){
   const x=rnd()*1024,y=rnd()*1024;
   const size=rnd()**3;
   const light=rnd()>.45;
   pen.fillStyle=dry?(light?'#fff0b9':'#763619'):(light?'#fff':'#40439b');
   pen.globalAlpha=.08+.34*rnd();
   const rx=dry?1+5*size:1+36*size;
   const ry=dry?rx*.56:.6+1.7*size;
   const angle=dry?rnd()*.5-.25:rnd()*.15-.075;
   pen.beginPath();
   pen.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
   pen.fill();
  }
  // Broad streaks of soft light make the camera's forward motion legible.
  for(let i=0;i<65;i++){
   const x=rnd()*1024,y=rnd()*1024;
   const g=pen.createRadialGradient(x,y,0,x,y,38);
   g.addColorStop(0,i%2?'#fff':'#221441');
   g.addColorStop(1,i%2?'#fff0':'#22144100');
   pen.globalAlpha=.18;
   pen.fillStyle=g;
   pen.fillRect(x-38,y-38,76,76);
  }
  pen.globalAlpha=1;
 }
 return (ctx,w,h,time,dry)=>{
  if(material!==dry){material=dry;texture(dry)}
  const horizon=h*.57;
  const step=Math.max(2,Math.ceil(h/450));
  for(let row=Math.floor(h*.62);row<h;row+=step){
   const v=(row-horizon)/(h-horizon);
   const span=Math.min(1024,314/v);
   const z=242/v-time*602;
   const y=((z%1024)+1024)%1024;
   const dy=step*242/((h-horizon)*v*v);
   ctx.globalAlpha=Math.min(1,v*v*1.8)*(dry?.47:.65);
   ctx.drawImage(tile,(1024-span)*.5,y,span,Math.max(1,dy),0,row,w,step);
  }
  ctx.globalAlpha=1;
 };
}
