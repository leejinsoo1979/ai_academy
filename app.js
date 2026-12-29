'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const picture = (id,alt='') => `<img src="assets/${id}.webp" alt="${alt}" loading="lazy">`;
const logo = `<a href="#/" class="logo" aria-label="NEXT:LABS 홈"><span>NEXT:LABS</span></a>`;
const dialog = $('dialog');
const mainEmail='admin@uable.co.kr';
const mainPhone='1599-6637';
const gangnamAddress='서울특별시 강남구 언주로97길 7, 3~5F';
const departments=[
 ['국비지원','내일배움카드로 교육비 부담을 줄이세요','KDT 국가기간 과정평가형',menu[0][1],0],
 ['AI 활용','업무와 콘텐츠 제작에 AI 활용하기','AI개발 AI영상 업무자동화',menu[2][1],2],
 ['코딩 마스터','첫 코드 작성부터 실전 프로젝트까지','파이썬 자바 C/C++','/2025/landing/codingescape.asp',1,0],
 ['정보보안','보안 위협 분석과 사고 대응 실습','디지털포렌식 네트워크보안','/2025/curriculum/security/security-landing.asp',1,2],
 ['빅데이터','데이터를 분석하고 AI 서비스 만들기','SQL 랭체인·RAG AI에이전트','/2025/prompt/bigdata.asp',1,1],
 ['네트워크','서버부터 클라우드까지 인프라 구축','리눅스 네트워크 클라우드','/2025/curriculum/network/network.asp',1,3],
 ['웹·앱 개발','프론트엔드와 백엔드를 잇는 앱 개발','프론트엔드 백엔드 앱개발','/2025/curriculum/web/webappdev.asp',1,4],
 ['자격증','필기 이론과 실기 문제로 시험 준비','정보처리 정보보안 SQLD',menu[3][1],3]
];
const interviews=[
 [3,'보안 관제','정보보안','처음에는 PC의 보안 경고가 왜 뜨는지 궁금했어요. 수업에서 로그를 분석하며 그 이유를 설명할 수 있게 됐습니다.'],
 [5,'네트워크 설계','네트워크','팀원들과 네트워크를 설계하고 통신 오류를 찾아낸 과정을 면접에서 소개했어요.'],
 [6,'백엔드 개발','웹·앱 개발','첫 팀 프로젝트에서 백엔드를 맡았습니다. 코드 리뷰를 통해 읽기 좋은 코드를 쓰는 습관을 들였어요.'],
 [5,'클라우드 운영','IT 인프라','전공과 다른 직무에 지원하면서 실습 과정과 결과를 기록한 포트폴리오가 큰 도움이 됐어요.']
];
const assignments=[
 [4,'지도에서 동네를 선택하면 업종별 점포 수와 월별 변화를 비교할 수 있는 화면을 만들어 보세요.'],
 [6,'감정을 선택하고 메모를 남기면 일주일의 기분 변화를 달력에서 볼 수 있도록 설계해 보세요.'],
 [6,'채광과 물 주는 주기를 조건으로 검색하고 마음에 드는 식물을 장바구니에 담아 보세요.'],
 [6,'담당자와 마감일을 지정하고 작업 상태를 드래그해 옮길 수 있는 보드를 만들어 보세요.'],
 [6,'지도에 수거함 위치를 표시하고 배출 가능한 품목에 따라 결과를 걸러 보세요.'],
 [4,'냉장고에 있는 재료로 만들 수 있는 요리를 찾고, 부족한 재료가 적은 순서로 정렬해 보세요.'],
 [1,'학생이 막힌 풀이 단계를 선택하면 다음 한 단계의 힌트를 제공하는 튜터를 설계해 보세요.'],
 [1,'예시 회의록에서 결정 사항과 담당자, 기한을 추출하고 원문과 비교해 보세요.']
];
const projects=[
 ['StartFit','예비 창업자를 위한 상권 분석 지도','React · 공공데이터 · 지도 API'],
 ['마인드 브릿지','매일의 감정을 기록하는 마음 일기','Flutter · Python · 데이터 시각화'],
 ['NESTEP','나에게 맞는 반려식물을 찾는 쇼핑몰','Java · Spring Boot · MySQL'],
 ['Orbit','팀 프로젝트를 위한 업무 관리 도구','React · Node.js · SQL'],
 ['JUBJUB','우리 동네 재활용 수거 지도','Kotlin · 공공데이터 · 지도 API'],
 ['JJAIYA','내 냉장고에 맞는 레시피 추천','Python · React · 데이터 분석'],
 ['딛고','문제 풀이를 도와주는 수학 튜터','Python · AI · 대화형 학습'],
 ['MeetFlow AI','화상 회의와 실시간 회의록','WebRTC · 음성 인식 · React']
];
const pages=new Map();
menu.forEach(([name,url,groups],cat)=>{
 groups.forEach(([group,links],section)=>links.forEach(([title,path])=>pages.set(path,{title,cat,section,group})));
 if(!pages.has(url))pages.set(url,{title:name,cat,group:name});
});
const coursePlans=[
 ['국비지원 제도 살펴보기','관심 직무와 훈련 과정 선택','프로젝트 실습과 취업 준비'],
 ['AI 도구와 프롬프트 설계','실습 데이터와 콘텐츠 제작','반복 업무 자동화 프로젝트'],
 ['변수와 자료형, 연산자','조건문과 반복문, 함수','객체 설계와 응용 프로그램 구현'],
 ['운영체제와 네트워크의 이해','접근 권한과 데이터 보호','로그 모니터링과 사고 대응'],
 ['데이터 수집과 정제','통계 분석과 시각화','모델 평가와 결과 보고서 작성'],
 ['서버 환경과 통신 기초','네트워크 구성과 운영','클라우드 기반 서비스 관리'],
 ['반응형 페이지 설계','API와 데이터베이스 연결','서비스 배포와 사용자 테스트'],
 ['시험 과목과 출제 범위','핵심 개념과 유형별 연습','모의고사와 오답 풀이']
];
function kidsCoding(){
 return `<section class="among" aria-labelledby="among-heading">
 <div class="among-inner">
 <div class="among-info">
 <img class="among-logo" src="assets/among.svg" alt="A:MONG" width="470" height="70">
 <h2 id="among-heading">초·중학생을 위한<br><strong>코딩 앱 에이몽</strong></h2>
 <p>초등학생은 블록을 연결해 로켓을 움직이고,<br>중학생은 같은 동작을 순서도와 파이썬 코드로<br class="kids-break"> 비교하며 반복문을 익혀요.</p>
 <div class="among-actions">
 <a href="https://a-mong.vercel.app/editor?lesson=0" target="_blank" rel="noopener noreferrer" aria-label="우주로 떠나는 로켓 첫 수업 시작하기 (새 창)">첫 수업 시작하기 <span aria-hidden="true">↗</span></a>
 <a href="https://a-mong.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="에이몽 홈페이지 둘러보기 (새 창)">에이몽 둘러보기 <span aria-hidden="true">↗</span></a>
 </div>
 <button class="movie-jump">▶　소개 영상 보기　00:55</button>
 </div>
 <div class="among-art" aria-hidden="true">
 <img src="assets/among.webp" alt="" width="620" height="930" loading="lazy">
 <div class="blocks"><div><span>⚑</span> 클릭했을 때</div><div><b>10</b> 번 반복하기</div><div><b>10</b> 만큼 움직이기</div></div>
 </div>
 </div></section>
 <section class="wrap among-film" aria-labelledby="film-title">
 <div>${label('A:MONG　/　00:55')}<h2 id="film-title">상상이 코드가 되는 <br>55초</h2>
 <p>아이의 아이디어가 어떻게 움직이는 작품이 되는지 영상으로 만나 보세요.</p>
 <a href="#/agents/path">초등 첫 프로젝트 ${arrow}</a> <a href="#/agents/m1">중학생 프로젝트 ${arrow}</a></div>
 <video controls playsinline muted preload="none" poster="assets/lab/among-poster.webp" src="assets/lab/among.mp4" aria-label="에이몽 코딩 프로그램 소개 영상"><a href="assets/lab/among.mp4">영상 열기</a></video>
 </section>`;
}
function mountMovie(){
 const video=$('.among-film video');
 const button=$('.movie-jump');
 const auto=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
 let started=false;
 button.onclick=()=>{
  focusSection($('.among-film'));
  video.muted=false;
  video.play().catch(()=>{});
 };
 video.onplay=()=>{started=true};
 if(!('IntersectionObserver' in window))return ()=>video.pause();
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)video.pause();
  else if(auto&&!started&&entry.intersectionRatio>=0.6){
   started=true;
   video.play().catch(()=>{});
  }
 },{threshold:[0,0.6]});
 observer.observe(video);
 return ()=>{observer.disconnect();video.pause()};
}

// Shared navigation and components
const header=$('header'),main=$('main');
const navItems=[['','홈'],['agents','AI 에이전트'],['curriculum','교육과정'],['boot','국비지원'],['portfolio','프로젝트'],['stories','인터뷰']];
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const lens='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';
const label=text=>`<small class="label">${text}</small>`;
const btn=(text,attr,kind='')=>`<a class="action ${kind}" ${attr}>${text}<span>${arrow}</span></a>`;
const phone=()=>btn(mainPhone,`href="tel:${mainPhone}" aria-label="대표번호 ${mainPhone} 전화 걸기"`,'phone call-main');
const navLinks=navItems.map(([path,text])=>`<a href="#/${path}">${text}</a>`).join('');
const academyKey=document.body.dataset.academy;
const academyLinks=academyDirectory.map(([key,title])=>{
 const current=servicePages.some(([id])=>id===academyKey)?'services':academyKey;
 return `<a href="${academyLink(key)}" ${key===current?'aria-current="page"':''}>${title}</a>`;
}).join('');
const academyDrop=`<div class="ac-menu">
 <button class="ac-toggle" aria-expanded="false" aria-controls="ac-panel">아카데미<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button>
 <div id="ac-panel" hidden>${academyLinks}</div></div>`;
const links=arr=>`<div class="linkList">${arr.map(([name,url])=>`<a href="#${url}">${name} ${arrow}</a>`).join('')}</div>`;
const intro=(en,title,extra='')=>`<div class="section-top"><div>${label(en)}<h2>${title}</h2></div>${extra}</div>`;
const group=(title,body,open=false)=>`<details ${open?'open':''}><summary>${title}</summary>${body}</details>`;
const callBtn='<button class="action" data-action="call">수강 상담<span>'+arrow+'</span></button>';
header.innerHTML=`<div class="runbar">${logo}<nav class="runlinks" aria-label="주 메뉴">${navLinks}${academyDrop}</nav>
 <div class="runutils">
 <button data-action="call">수강 상담</button>
 <button data-action="menu" aria-label="전체 메뉴" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 8h18M8 15h13"/></svg></button></div></div>`;
$('footer').innerHTML=`<div class="wrap foot"><div class="contact-row"><div>${label('CONTACT')}<h2>어떤 과정이 나에게 맞을까요?</h2><p>수강료와 개강일, 국비지원 여부를 전화나 이메일로 문의하세요.</p></div>${phone()}</div>
 <div class="foot-nav">${logo}<a href="academy/index.html">아카데미</a><a href="#/agents">AI 에이전트</a><a href="#/curriculum">교육과정</a><a href="#${menu[7][1]}">기업교육</a><a href="academy/campus.html">오시는 길</a><button data-action="privacy">개인정보 안내</button><a href="#/">맨 위로 ↑</a></div>
 <address>NEXT:LABS AI · IT 아카데미　 대표 이진수　 <a href="tel:${mainPhone}">${mainPhone}</a>　<a href="mailto:${mainEmail}">${mainEmail}</a><br>${gangnamAddress}</address>
 <p>© NEXT:LABS　 ·　 수업 이미지와 인물은 AI로 제작했습니다. 교육과정과 프로젝트, 인터뷰는 예시이며 실제 개설 여부는 상담으로 확인해 주세요.</p></div>`;
function popup(title,body,kind=''){
 dialog.className=kind;
 dialog.innerHTML=`<button data-action="close" class="close" aria-label="닫기">×</button><h2 id="dialog-title" tabindex="-1">${title}</h2>${body}`;
 if(!dialog.open)dialog.showModal();
 $('#dialog-title').focus({preventScroll:true});
 dialog.scrollTop=0;
}
const acMenu=$('.ac-menu'),acToggle=$('.ac-toggle'),acPanel=$('#ac-panel');
function toggleAcademy(open){
 acToggle.setAttribute('aria-expanded',String(open));
 acPanel.hidden=!open;
}
acToggle.onclick=()=>toggleAcademy(acPanel.hidden);
acToggle.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){
  e.preventDefault();
  toggleAcademy(true);
  $('a',acPanel).focus();
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!acPanel.hidden){
  toggleAcademy(false);
  acToggle.focus();
 }
});
for(const name of ['click','focusin'])document.addEventListener(name,e=>{
 if(!acMenu.contains(e.target))toggleAcademy(false);
});
window.addEventListener('pageshow',()=>toggleAcademy(false));
function drawer(){
 const tree=menu.slice(0,-1).map(([name,url,groups],i)=>i===4
  ?group('추가 안내 및 취업 지원',groups.map(([section,list])=>`<h4>${section}</h4>${links(list)}`).join(''))
  :groups.length?group(name,
 `<a class="overview" href="#${url}">${name} 전체 보기 ${arrow}</a>`+
 groups.map(([section,list])=>list.length?`<h4>${section}</h4>${links(list)}`:'').join('')):links([[name,url]])).join('');
 popup('전체 메뉴',`<nav class="drawerQuick">${navLinks}</nav>${group('아카데미',`<nav class="ac-drawer">${academyLinks}</nav>`,!!academyKey)}${tree}${phone()}`,'drawer');
}

const tracks=['FUNDING','CREATIVE AI','PROGRAMMING','SECURITY','DATA SCIENCE','CLOUD','WEB & APP','CERTIFICATE'];
const programGroups=[['전체',[0,1,2,3,4,5,6,7]],['개발',[2,6]],['AI · 데이터',[1,4]],['보안 · 인프라',[3,5]],['취업 준비',[0,7]]];
const filters=(list,type)=>`<div class="filters" role="group" aria-label="분야 선택">${list.map(([name],i)=>`<button data-${type}="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>`;
const catalog=menu.slice(0,4).flatMap(([type,,groups],cat)=>groups.flatMap(([group,items],idx)=>
 cat===0&&idx===4?[]:items.map(([name,url])=>[cat===3&&idx<2?group+' '+name:name,url,type,group])));
const uniqueCourses=[['에이몽 · 초중학생 코딩 앱','/among','에이몽','초등 중등 블록 코딩 A:MONG'],['GlowUS · 나만의 AI 팀 설계',menu[4][1]+'?section=glowus','GlowUS','글로우어스 글로우유에스 AI 직원 만들기'],...labCatalog,...new Map(catalog.map(c=>[c[1],c])).values()];
function finder(hint='과정명이나 기술 검색'){
 return `<div class="finder"><label>${lens}<input type="search" aria-label="교육과정 검색" placeholder="${hint}" autocomplete="off"></label>
 <div class="matches" aria-live="polite"></div></div>`;
}
const normalized=str=>str.toLowerCase().replaceAll('python','파이썬').replaceAll('javascript','자바스크립트').replaceAll('java','자바').replaceAll(' ','');
function search(input){
 const query=normalized(input.value);
 const rank=([title])=>{
  const name=normalized(title);
  return name===query?0:name.startsWith(query)?1:name.includes(query)?2:3;
 };
 const terms=input.value.trim().split(/\s+/).map(normalized);
 const matches=uniqueCourses.filter(([n,,type,field])=>{
  const full=normalized(n+' '+field+' '+type);
  return full.includes(query)||terms.every(word=>full.includes(word));
 })
  .sort((a,b)=>rank(a)-rank(b));
 input.closest('.finder').querySelector('.matches').innerHTML=!query?'':matches.length?
 `<p>검색 결과 ${matches.length}개</p>${links(matches)}`:'<p>일치하는 과정이 없습니다. 다른 단어로 검색해 보세요.</p>';
}
function curriculum(){
 return `<section class="wrap curriculum">
 ${intro('CURRICULUM','어떤 기술을 배우고 싶나요?',finder())}
 ${filters(programGroups,'track')}
 <div class="grid">${departments.map(([name,description,chips,url],i)=>`<a class="department" href="#${url}">
 <div class="thumb">${picture('dept'+i)}<span>${tracks[i]}</span></div>
 <div class="desc"><h3>${name} ${arrow}</h3><p>${description}</p>
 <div class="chips">${chips.split(' ').map(c=>`<span>${c}</span>`).join('')}</div></div></a>`).join('')}</div>
 <div class="center">${btn('전체 과정 찾기',`href="#${menu[1][1]}"`,'outline')}</div></section>`;
}
const fundingGroups=menu[0][2].slice(0,4);
const schedule='/2025/ncs/schedule.asp';
function bootcamp(){
 return `<section class="wrap boot"><div class="fund">
 ${label('K-DIGITAL TRAINING')}<h2>국비지원으로 시작하는<br>첫 개발 프로젝트</h2>
 <p>풀스택 개발부터 AI, 정보보안까지.<br>관심 분야를 고르고 교육비 지원 조건을 확인하세요.</p>
 <div class="actions">${btn('국비 과정 보기',`href="#${schedule}"`,'white')}<a href="#${menu[0][1]}">지원 제도 안내 →</a></div></div>
 <div class="fund-links">${fundingGroups.map(([title,list],i)=>`<a href="#${schedule}&track=${i}"><small>0${i+1}</small>${title} ${arrow}</a>`).join('')}</div></section>`;
}
function showcase(project=false){
 const title=project?'직접 만들어 보는 서비스':'취업 준비 이야기';
 const items=project?projects.map(([name,detail,stack],i)=>`<button class="project" data-story="${i+4}">${picture('story'+(i+4))}<b>${name} ${arrow}</b><span>${detail}</span><small>${stack}</small></button>`):
 interviews.map(([,name,field,desc],i)=>`<button class="interview" data-story="${i}"><div>${picture('story'+i)}<span>${field}<b>${name}</b></span>${arrow}</div><p>${desc}</p></button>`);
 const arrows=`<div class="arrows"><button data-shift="-1" aria-label="이전 항목">←</button><button data-shift="1" aria-label="다음 항목">→</button></div>`;
 return `<section class="wrap showcase ${project?'portfolio':'stories'}">
 ${intro(project?'PROJECTS':'INTERVIEW',title,arrows)}
 <p class="note">${project?'프로젝트 예시를 선택하면 사용 기술과 실습 주제를 볼 수 있어요.':'직무별 취업 준비 과정을 소개하는 가상 인터뷰입니다.'}</p>
 <div class="rail">${items.join('')}</div></section>`;
}
function home(){
 return runningIntro()+agentExplorer()+academyServices()+curriculum()+bootcamp()+showcase(true)+showcase()+faqSection();
}

const faq=[
 ['AI 에이전트 수업은 무엇을 만드나요?',`중학생은 일정과 취미 기록을 다루는 비서를, 창업가는 주문을 나눠 처리하는 AI 직원을 설계합니다. 과정마다 완성할 작품과 평가 방법이 다릅니다.`],
 ['처음이라면 어떤 수업이 좋을까요?','기초 문법부터 시작하려면 파이썬을, 화면을 직접 만들고 싶다면 HTML과 CSS를 먼저 살펴보세요.'],
 ['수강료와 개강일은 어디에서 확인하나요?',`수강 상담에서 과정과 희망 시간대를 선택하고 ${mainPhone} 또는 ${mainEmail}로 문의해 주세요. 수강료와 일정은 과정별로 안내합니다.`],
 ['국비지원이 가능한지 궁금해요.','관심 과정의 국비지원 대상 여부와 본인 부담액을 전화로 문의해 주세요.'],
 ['학원은 어디에 있나요?',gangnamAddress+'입니다. 방문 전 대표번호로 상담 가능 시간을 확인해 주세요.']
];
function faqSection(){
 return `<section class="wrap faq">${intro('FAQ','자주 묻는 질문')}<div>${faq.map(([q,a])=>group(q,`<p>${a}</p>`)).join('')}</div></section>`;
}
const questions=['수강료','개강일','수업 시간','국비지원','선수 지식','방문 상담'];
function draftLink(memo){
 const subject=encodeURIComponent('[NEXT:LABS] '+memo);
 const body=encodeURIComponent(`안녕하세요. 다음 내용으로 수강 상담을 받고 싶습니다.\r\n\r\n${memo}\r\n\r\n가능한 수업 일정과 상담 방법을 회신해 주세요.\r\n`);
 return `mailto:${mainEmail}?subject=${subject}&body=${body}`;
}
function consultation(title='',topic=0){
 const memo=(title||'교육과정')+' — '+questions[topic]+' 문의';
 return `<div class="consult">
 ${label('NEXT:LABS · 강남')}
 ${title?`<h3>${title}</h3>`:''}
 <p>궁금한 항목을 골라 이메일이나 전화로 문의하세요.</p>
 <div class="call-options">
 ${title?'':`<label>관심 과정<select class="call-course"><option value="">과정 추천받기</option>${agentCourses.map(c=>`<option>${courseTitle(c)}</option>`).join('')}<option>IT · 개발 과정</option></select></label>`}
 <label>희망 수업 시간<select class="call-time"><option value="">시간 협의</option><option>평일 오전</option><option>평일 오후</option><option>평일 저녁</option><option>주말</option></select></label></div>
 <div class="topics">${questions.map((q,i)=>`<label><input type="checkbox" ${i===topic?'checked':''}><span>${q}</span></label>`).join('')}</div>
 <div class="memo"><p aria-live="polite">${memo}</p><button data-action="copy">복사</button></div>
 <div class="inquire">${btn('이메일 작성',`href="${draftLink(memo)}"`,'mail-draft')}${phone()}</div>
 <small>메일 앱에서 보내기를 눌러야 문의가 전달됩니다.</small>
 <div class="email-copy"><span>${mainEmail}</span><button data-action="copy" aria-label="이메일 주소 복사">주소 복사</button></div></div>`;
}
function banner(tag,title,body,asset,actions=''){
 return `<section class="banner" style="--art:url(assets/${asset}.webp)"><div class="wrap">${label(tag)}<h1>${title}</h1>
 <p>${body}</p><div class="actions">${actions||btn('교육과정 보기','href="#/curriculum"','white')+callBtn}</div></div></section>`;
}
const outlines={
 '풀스택개발':['화면 설계와 접근성','사용자 입력과 상태 관리','서버와 데이터베이스 연결','팀 일정 공유 서비스'],
 '코틀린':['기본 문법과 널 안전성','컬렉션과 데이터 클래스','코루틴 기초','할 일 목록 앱'],
 '스프링':['의존성 주입과 애플리케이션 구조','컨트롤러와 요청 처리','데이터 접근과 테스트','예약 관리 API'],
 '코딩테스트':['시간 복잡도와 입출력','탐색과 정렬','그래프와 동적 계획법','제한 시간 모의 테스트'],
 '정보보안':['보안 원칙과 자산 분류','접근 권한 검토','이벤트 로그 읽기','정보보호 점검표 작성'],
 '클라우드 전문가':['컴퓨팅과 스토리지','권한과 네트워크 구성','서비스 상태와 비용 관리','클라우드 운영 계획서'],
 'Claude와 시작하는 바이브 코딩':['서비스 아이디어와 화면 기획','요구 사항을 설명하는 프롬프트','생성한 코드의 동작 검토','개인 포트폴리오 웹사이트'],
 '챗GPT와 친해지는 첫걸음':['질문에 배경 설명 더하기','표와 글로 답변 정리하기','근거가 있는지 검토하기','여행 일정 도우미'],
 'n8n AI 업무 비서 만들기':['워크플로와 트리거','데이터 형식 변환','예외 처리와 결과 검토','주간 업무 요약 자동화'],
 'AI 영상,쇼츠 크리에이터':['주제와 대상 설정','장면별 스토리보드','컷 편집과 자막','세로형 짧은 영상'],
 '안드로이드 앱개발':['안드로이드 개발 환경','화면과 사용자 입력','데이터 저장과 불러오기','습관 기록 앱'],
 'IOS 앱개발':['Swift 기초','SwiftUI 화면 구성','상태와 화면 전환','나만의 독서 기록 앱'],
 '파이썬':['파이썬 설치와 첫 프로그램','변수와 문자열','리스트와 딕셔너리','조건문과 반복문','함수와 모듈','클래스와 예외 처리','파일 입출력','CSV 데이터 분석과 시각화'],
 '자바':['개발 환경과 자료형','클래스와 인터페이스','컬렉션과 예외 처리','콘솔 도서 관리 프로그램'],
 '자바스크립트':['함수와 배열','DOM과 이벤트','비동기 요청과 오류 처리','브라우저에서 동작하는 일정표'],
 'HTML / CSS':['문서 구조와 시맨틱 태그','박스 모델과 선택자','Flexbox와 Grid','반응형 포트폴리오 페이지'],
 'SQL':['테이블과 데이터 형식','조건 검색과 정렬','조인과 집계','월별 매출 보고서'],
 '랭체인·RAG':['문서 수집과 정리','텍스트 분할과 검색','근거 문서가 표시되는 답변','검색 품질 평가'],
 '프론트엔드':['시맨틱 HTML과 접근성','컴포넌트와 상태 관리','비동기 데이터 연동','반응형 대시보드 배포'],
 '백엔드':['요청과 응답 구조','데이터 모델링','API 설계와 예외 처리','자동화 테스트와 배포']
};
const examples=['훈련 과정 비교표','반복 작업을 줄이는 AI 비서','일정을 관리하는 프로그램','보안 점검 보고서','데이터 분석 대시보드','서비스 운영 구성도','사용자와 소통하는 웹 서비스','유형별 오답 노트'];
function detail(page,dept){
 const {title,group,cat}=page;
 const name=cat===3&&page.section<2?group+' '+title:title;
 const lessons=outlines[name]||coursePlans[dept];
 const example=outlines[name]?.at(-1)||examples[dept];
 const siblings=menu[cat][2][page.section][1].filter(([,url])=>url!==location.hash.slice(1));
 return banner(tracks[dept]+'　/　'+group,name,departments[dept][1],`dept${dept}`,
  `<button class="action white" data-action="call">이 과정 상담하기<span>${arrow}</span></button>${btn('관련 과정',`href="#${departments[dept][3]}"`,'glass')}`)+
 `<section class="wrap syllabus">
 <div>${intro('COURSE PLAN','무엇을 배우나요?')}
 <p class="note">학습 순서 예시입니다. 실제 수업 구성과 일정은 상담 시 확인해 주세요.</p>
 <ol>${lessons.map((lesson,i)=>`<li><small>0${i+1}</small>${lesson}</li>`).join('')}</ol>
 <div class="example">${label('PRACTICE')}<h3>${example}</h3><p>배운 내용을 적용해 결과물을 만들고, 선택한 방법과 개선할 부분을 정리해 보세요.</p></div></div>
 <div class="side">${consultation(name)}</div></section>`+
 (siblings.length?`<section class="wrap related">${intro('EXPLORE','함께 살펴볼 과정')}${links(siblings)}</section>`:'')+faqSection();
}
const sections=groups=>groups.map(([title,items],i)=>group(title,links(items),!i)).join('');
function bootList(index=0){
 return banner('BOOT CAMP','국비지원 과정 찾기','분야별 과정 예시입니다. 모집 여부와 개강일은 대표번호로 문의하세요.','earth',callBtn)+
 `<section class="wrap programs">${intro('PROGRAMS','분야별 교육과정')}${filters(fundingGroups,'funding')}<div class="program-list">${links(fundingGroups[index][1])}</div></section>`+faqSection();
}
const guides=[
 ['국비지원 과정','훈련 분야를 고르고 지원 대상과 비용을 상담하세요.','earth'],
 ['전체 교육과정','처음 배우는 언어부터 실무에 필요한 도구까지 검색해 보세요.','run/world-3'],
 ['AI로 완성하다','영상 제작, 데이터 분석, 반복 업무 자동화에 AI를 활용해 보세요.','feature0'],
 ['IT 자격증','학습할 분야를 고르고 시험 준비 과정을 살펴보세요.','feature1']
];
function directory(cat,idx){
 const [title,text,art]=guides[cat];
 const dept=departments[idx];
 const sub=dept?.[5]!==undefined;
 const groups=sub?[menu[cat][2][dept[5]]]:menu[cat][2];
 return banner(tracks[idx]||'CURRICULUM',sub?dept[0]:title,sub?dept[1]:text,sub?'dept'+idx:art,
 btn(cat===0?'국비 과정 보기':'분야별 과정 보기',cat===0?`href="#${schedule}"`:'data-action="programs" href="#programs"','white')+callBtn)+
 `<section class="wrap programs" tabindex="-1">${intro('PROGRAMS',cat===0?'국비지원 제도':'분야별 과정',finder())}
 ${sections(cat===0?groups.slice(-1):groups)}</section>`+(cat===0?bootcamp():showcase(true))+faqSection();
}

function internal(path){
 if(path.startsWith('/agents/')){
  const course=courseById.get(path.slice(8));
  if(course)return labCourse(course);
 }

 const [base,filter]=path.split('&track=');
 const page=pages.get(base);
 const idx=departments.findIndex(d=>d[3]===base);
 const cat=departments[idx]?.[4]??page?.cat;
 const title=page?.title;
 const section=page?.section;
 if(base===schedule)return bootList(fundingGroups[+filter]?+filter:0);
 if(base===menu[8][1])return banner('CLOUD & SECURITY','AI 인프라 보안','클라우드 운영과 보안 모니터링에 필요한 기초를 익혀 보세요.','feature3')+faqSection();
 if(idx>=0||base===menu[1][1])return directory(cat,idx);
 if(cat===0&&section===4)return banner('FUNDING',title,'수강하려는 과정과 지원 조건, 본인 부담액을 전화로 확인해 주세요.','earth')+bootcamp()+faqSection();
 if(cat<4&&section!==undefined){
  const dept=cat===0?(section===0&&/빅데이터/.test(title)?4:[6,3,4,7][section]):departments.findIndex(d=>d[4]===cat&&(d[5]===undefined||d[5]===section));
  return detail(page,dept);
 }
 if(cat===6){
  const topic=base.includes('reser')?5:base.includes('ncs.')?3:base.includes('timetable')?2:0;
  return `<section class="wrap support"><div>${label('CONTACT')}<h1>${title}</h1><p>강남 캠퍼스<br>${gangnamAddress}</p>${phone()}</div>${consultation('',topic)}</section>`+faqSection();
 }
 if(cat===7)return banner('FOR BUSINESS','우리 팀에 맞는 AI 교육','업무에 필요한 기술을 고르고 팀 프로젝트와 실습 내용을 함께 설계하세요.','feature2',callBtn)+curriculum();
 if(cat===4&&section===2)return banner('PROJECTS',title,'아이디어를 구현한 서비스와 기술을 살펴보세요.','dept6')+showcase(true);
 if(cat===4)return academyPage(base);
 if(cat===5)return banner('COMMUNITY',title,'분야별 학습 사례와 결과물을 살펴보세요. 행사와 운영 소식은 대표번호로 문의해 주세요.','dept8')+showcase()+showcase(true)+faqSection();
 if(base.includes('winter_vacation'))return banner('SEASONAL','방학 특강','방학 기간에 집중해서 공부할 과정을 찾아보세요.','winter')+curriculum();
 if(base.endsWith('ai-job.asp'))return banner('CAREER','AI 취업 준비','기술과 프로젝트를 연결해 포트폴리오를 만들어 보세요.','feature0')+showcase(true);
 return banner('NEXT:LABS','페이지를 찾을 수 없어요','찾고 있는 과정을 다시 검색해 보세요.','run/world-0')+curriculum();
}

const areas=navItems.slice(1).map(([name])=>name);
const navigateSection=name=>{if(location.hash==='#/'+name)render();else location.hash='/'+name};
let stopIntro,activePath,landmarks=[];
function updateHeader(){
 const current=landmarks.find(node=>node.getBoundingClientRect().top<=Math.max(128,innerHeight*.36));
 if(stopIntro)document.body.classList.toggle('past-intro',$('.journey').getBoundingClientRect().bottom<innerHeight*.9);
 const selected=current?'/'+areas.find(name=>current.classList.contains(name)):activePath;
 header.classList.toggle('solid',document.body.classList.contains('past-intro')||!!$('.support,.location-head,.lab-page,.ac-crumbs')||(!stopIntro&&scrollY>40));
 acToggle.classList.toggle('is-active',!!academyKey||selected===menu[4][1]);
 for(const link of header.querySelectorAll('.runlinks>a')){
  const on=!academyKey&&link.hash==='#'+selected;
  if(on!==link.hasAttribute('aria-current')){
   if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  }
 }
}
function focusSection(node){
 node.tabIndex=-1;
 node.scrollIntoView({behavior:'instant'});
 node.focus({preventScroll:true});
}
function render(){
 dialog.close();
 const path=location.hash.slice(1)||'/';
 if(academyKey){
  if(!main.children.length||!main.querySelector('section')){
   main.innerHTML=academyContent(academyKey);
   if(academyKey==='among')mountMovie();
  }
  if(location.hash==='#designer'&&$('#designer'))focusSection($('#designer'));
  updateHeader();
  return;
 }
 const legacy=legacyAcademyUrl(path);
 if(legacy){location.replace(legacy);return}
 const target=areas.includes(path.slice(1))?path.slice(1):'';
 const landing=!!target||path==='/';
 const category=pages.get(path.split('&track=')[0].split('?section=')[0])?.cat;
 activePath=landing?'/':path.startsWith('/agents/')?'/agents':path.includes('/portfolio/')?'/portfolio':
  ({0:'/boot',4:menu[4][1],5:'/stories',6:'',7:menu[4][1]})[category]??'/curriculum';
 const keepPage=landing&&!!stopIntro;
 if(!keepPage){
  stopIntro?.();
  stopIntro=null;
  document.body.classList.toggle('landing',landing);
  main.innerHTML=landing?home():internal(path);
  if(landing)stopIntro=mountIntro();
  landmarks=landing?areas.map(name=>$('.'+name)).reverse():[];
  const index=Number(path.split('&track=')[1]);
  if(fundingGroups[index]&&$('.program-list'))markFilter($$('[data-funding]')[index]);
 }
 document.title=landing?'NEXT:LABS | AI · IT 아카데미':$('main h1').textContent+' | NEXT:LABS';
 if(target)focusSection($('.'+target));
 else{scrollTo(0,0);main.focus({preventScroll:true})}
 updateHeader();
}
function markFilter(button){
 for(const el of button.parentElement.children)el.setAttribute('aria-pressed',String(el===button));
}
function shiftRail(button){
 const rail=$('.rail',button.closest('section'));
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 const max=rail.scrollWidth-rail.clientWidth;
 const next=button.dataset.shift==='1';
 const x=next?(rail.scrollLeft>=max-2?0:rail.scrollLeft+step):(rail.scrollLeft<2?max:rail.scrollLeft-step);
 rail.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.addEventListener('focusin',({target})=>{
 if(target.type==='search'&&target.value)search(target);
 for(const results of $$('.matches'))if(!results.parentElement.contains(target))results.replaceChildren();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&e.target.closest('.finder')){
  const finder=e.target.closest('.finder');
  $('input',finder).focus();
  $('.matches',finder).replaceChildren();
 }
});
document.addEventListener('input',({target})=>{
 if(target.closest('.lab-window')){
  const selected=$$('.lab-window input:checked').map(el=>el.value);
  $('.lab-results').innerHTML=dishResults(selected);
  $('.lab-body p').textContent=selected.includes('참치')?'재료가 같은 수만큼 부족하면 처음 목록의 순서를 유지해요.':'참치를 선택해 보세요. 어떤 요리가 맨 위로 올라올까요?';
  return;
 }
 if(target.type==='search')search(target);
 if(target.closest('.consult')){
  const panel=target.closest('.consult');
  const chosen=$$('input:checked',panel).map(x=>x.nextElementSibling.textContent);
  const name=$('h3',panel)?.textContent||$('.call-course',panel)?.value||'교육과정';
  const time=$('.call-time',panel).value;
  $('.memo p',panel).textContent=name+' — '+(chosen.join(', ')||'과정 안내')+' 문의'+(time?' · '+time+' 수업 희망':'');
  $('.memo button',panel).textContent='복사';
  $('.mail-draft',panel).href=draftLink($('.memo p',panel).textContent);
 }
});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
});
document.addEventListener('click',async e=>{
 if(!e.target.closest('.finder'))for(const results of $$('.matches'))results.replaceChildren();
 const el=e.target.closest('a,button');
 if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const data=el.dataset;
 if(el.matches('.skip')){e.preventDefault();main.focus();return}
 if(el.hash?.startsWith('#/')){
  dialog.close();
  if(location.hash===el.hash){e.preventDefault();render()}
 }
 if('track' in data){
  markFilter(el);
  $$('.department').forEach((card,i)=>card.hidden=!programGroups[data.track][1].includes(i));
 }
 if('funding' in data){
  markFilter(el);
  $('.program-list').innerHTML=links(fundingGroups[data.funding][1]);
  history.replaceState(null,'','#'+schedule+'&track='+data.funding);
 }
 if('shift' in data)shiftRail(el);
 if('story' in data){
  const i=Number(data.story);
  const [name,field,desc]=i<4?interviews[i].slice(1):projects[i-4];
  const [track,task]=i<4?interviews[i]:assignments[i-4];
  const [course,,,url]=departments[track];
  popup(name,`${picture('story'+i)}<h3>${field}</h3><p>${desc}</p>${i<4?'':'<p class="task">'+task+'</p>'}<small>${i<4?'취업 준비 과정을 설명하기 위한 가상 인터뷰입니다.':'학습 결과물의 예시입니다.'}</small>${btn(course+' 과정 보기','href="#'+url+'"')}`,'story');
 }
 switch(data.action){
  case 'menu':drawer();break;
  case 'call':popup('수강 상담',consultation($('.lab-page')?courseTitle(courseById.get($('.lab-page').dataset.course)):$('.syllabus')?$('main h1').textContent:''),'call-box');break;
  case 'privacy':popup('개인정보 안내','<p>과정 검색과 상담 메모는 이 브라우저에서 처리되며 학원으로 전송되지 않습니다. 이메일 작성은 메일 앱을 열고 선택한 내용을 초안에 넣습니다. 직접 보내면 학원에서 이메일을 받습니다. 대표번호를 누르면 전화 앱이 열립니다.</p>');break;
  case 'close':dialog.close();break;
  case 'programs':e.preventDefault();focusSection($('.programs'));break;
  case 'copy':{
   const node=el.previousElementSibling;
   const content=node.matches('.role-text')
    ?$$('div',node).map(row=>$('b',row).textContent+' — '+$('span',row).textContent).join('\n')
    :node.textContent;
   try{await navigator.clipboard.writeText(content);el.textContent='복사 완료'}
   catch{getSelection().selectAllChildren(node);el.textContent='직접 복사'}
   break;
  }
 }
});
addEventListener('resize',updateHeader);
addEventListener('scroll',updateHeader,{passive:true});
addEventListener('hashchange',render);

document.addEventListener('DOMContentLoaded',render,{once:true});
