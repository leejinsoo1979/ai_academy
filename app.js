
'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const picture = (id,alt='') => `<img src="assets/${id}.webp" alt="${alt}" loading="lazy">`;
const logo = `<a href="#/" class="logo" aria-label="NEXT:LABS 홈"><span>NEXT:LABS</span></a>`;
const dialog = $('dialog');
const mainPhone='1599-6637';
const gangnamAddress='서울특별시 강남구 언주로97길 7, 3~5F';
const branches=[
 ['강남','02-538-0021',gangnamAddress],
 ['신촌/홍대','02-313-7300','서울 마포구 서강로 136 아이비타워 2·3층'],
 ['대구','053-710-5890','대구 중구 중앙대로 366 반월센트럴타워 9·10층'],
 ['부산','051-914-5890','부산 부산진구 중앙대로 668 에이원프라자 4층'],
 ['인천','032-262-5890','인천 부평구 시장로 7 M.H빌딩 5층'],
 ['대전','042-369-5890','대전 서구 둔산로 52 미라클빌딩 3층'],
 ['노원','02-933-5890','서울 노원구 상계로1길 34 5층']
];
const departments=[
 ['국비지원','내일배움카드로 교육비 부담을 줄이세요','KDT 국기첨단 과정평가형',menu[0][1],0],
 ['AI활용','업무와 콘텐츠 제작에 AI 활용하기','AI개발 AI영상 업무자동화',menu[2][1],2],
 ['코딩 마스터','첫 코드 작성부터 실전 프로젝트까지','파이썬 자바 C/C++','/2025/landing/codingescape.asp',1,0],
 ['정보보안','보안 위협 분석과 사고 대응 실습','디지털포렌식 네트워크보안','/2025/curriculum/security/security-landing.asp',1,2],
 ['빅데이터','데이터를 분석하고 AI 서비스 만들기','SQL 랭체인·RAG AI에이전트','/2025/prompt/bigdata.asp',1,1],
 ['네트워크','서버부터 클라우드까지 인프라 구축','리눅스 네트워크 클라우드','/2025/curriculum/network/network.asp',1,3],
 ['웹앱개발','프론트엔드와 백엔드를 잇는 앱 개발','프론트엔드 백엔드 앱개발','/2025/curriculum/web/webappdev.asp',1,4],
 ['자격증','필기 이론과 실기 문제로 시험 준비','정보처리 정보보안 SQLD',menu[3][1],3]
];
const slides=[
 ['NEXT:LABS에서 준비한','겨울방학','Event','수강료 <b>최대 40%</b> 할인','/2025/landing/winter_vacation26.asp'],
 ['SKT ALEPH','SKT K-뉴딜','AI 인프라 보안','클라우드와 AI 시대의 보안 전문가 과정',menu[8][1]],
 ['AI CAREER','AI와 함께','취업까지','실무 프로젝트로 준비하는 개발자 취업','/2025/landing/ai-job.asp'],
 ['K-DIGITAL TRAINING','국비지원','취업과정','국민내일배움카드로 시작하는 직무 교육',departments[0][3]],
 ['INFORMATION SECURITY','정보보안','전문가 과정','네트워크부터 디지털 포렌식까지',departments[3][3]],
 ['CODE MASTER','코딩 마스터','첫걸음','파이썬과 자바로 시작하는 프로그래밍',departments[2][3]],
 ['AI & BIG DATA','데이터 분석','AI 서비스 개발','데이터로 풀어보는 실전 과제',departments[4][3]],
 ['WEB & APP','웹 · 앱 개발','풀스택 과정','나만의 서비스를 설계하고 배포해 보세요',departments[6][3]],
 ['SYSTEM & NETWORK','클라우드','네트워크','서버와 시스템 관리자를 위한 실습 과정',departments[5][3]]
];
const quickNames=['방학특강 조회','수강료 조회','국비지원 조회','AI과정 조회','카카오톡 상담'];
const kakao='https://open.kakao.com/o/sZPSV8Fi';
const quickLink=(index,content)=> index===4?`<a href="${kakao}" target="_blank" rel="noopener noreferrer">${content}</a>`:`<button data-fee="${index}">${content}</button>`;
function shortcuts(side=false){
 return quickNames.map((title,i)=>quickLink(i,`${icon(['snow','receipt','credit','bot','chat'][i])}<span>${side?title.replace(' ',i===2?'<br>':''):title}</span>${!side && (i===0 || i===3)?`<em>${i===0?'HOT':'할인 이벤트'}</em>`:''}`)).join('');
}
const call=`<a class="customer" href="tel:${mainPhone}"><small>Customer Center</small><b>${mainPhone}</b>주말·공휴일 상담 및 접수가 가능합니다.</a>`;
const topLink=(title,url)=>url===kakao?quickLink(4,title):`<a href="#${url}">${title}</a>`;
function groupLinks(i){
 return menu[i][2].map(([name,links],j)=>{
 const dept=departments.find(d=>d[4]===i && d[5]===j);
 const label=dept?topLink(name,dept[3]):!links.length?(j?`<button data-action="payment">${name}</button>`:quickLink(1,name)):name;
 return `<div><b>${label}</b>${links.map(a=>topLink(...a)).join('')}</div>`;
 }).join('');
}
const header=$('header');
header.innerHTML=`<div class="bar">${logo}
 <nav>${menu.map(([title,url],i)=>`<a href="#${url}" data-menu="${i}">${title}${!i?'<em>New!</em>':''}</a>`).join('')}</nav>
 <div class="utils">
 <button data-action="language">Kor ${icon('globe')}</button>
 <button data-action="call">${icon('phone')}<span>지점별 대표전화 안내</span><b>지점별 전화</b></button>
 <button data-action="branch">지점선택 <i>＋</i></button>
 ${quickLink(4,icon('chat'))}
 <button aria-label="전체 메뉴" data-action="menu"><i></i></button></div></div>
 <div class="mega"></div>`;
$('aside').innerHTML=`<b>QUICK<br>MENU</b>${shortcuts(true)}`;
$('.bottom').innerHTML=`<button data-fee="1">빠른 수강료 조회</button><button data-action="call">${icon('phone')} 간편 전화상담</button>`;
$('footer').innerHTML=`${call}<div class="footBody"><div>${logo}
 <a href="#${menu[4][1]}">학원소개</a><a href="#${menu[7][1]}">사업제휴</a><a href="#/2025/academy/cooperation.asp">산학협력 현황</a>
 <button data-action="privacy"><b>개인정보처리방침</b></button><a href="#/2025/customer/suggest.asp">고객상담센터</a><button data-action="payment">온라인결제</button><button data-fee="1">수강료안내</button></div>
 <p>NEXT:LABS &nbsp; AI · IT 아카데미<br>교육 분야 &nbsp; 프로그래밍 · AI · 빅데이터 · 정보보안 · 클라우드<br>
 대표자 &nbsp; 이진수 &nbsp; │ &nbsp; 대표번호 &nbsp; <a class="main-phone" href="tel:${mainPhone}">${mainPhone}</a><br>
 주소 &nbsp; ${gangnamAddress}<br>
 캠퍼스 &nbsp; 강남 · 신촌/홍대 · 대구 · 부산 · 인천 · 대전 · 노원<br>
 주말 및 공휴일 상담 가능<br>이 데모의 지점별 직통전화 및 카카오톡 링크는 참고 사이트의 실제 상담처로 연결됩니다.</p>
 <button data-action="branch">전국지점안내 <i>＋</i></button>
 <p>© NEXT:LABS. ALL RIGHTS RESERVED.<br>화면 재현용 데모입니다. 이미지와 사례는 예시이며 상담 신청 및 결제는 처리되지 않습니다.</p></div>`;

function showMenu(i){
 const open=i!==undefined && menu[i][2].length>0;
 header.classList.toggle('expanded',open);
 $('.mega').innerHTML=open?`<div>${groupLinks(+i)}</div>`:'';
 $$('nav a').forEach(a=>a.classList.toggle('selected',open && +a.dataset.menu===+i));
}
$$('nav a').forEach(a=>['mouseenter','focus'].forEach(e=>a.addEventListener(e,()=>showMenu(a.dataset.menu))));
header.onmouseleave=()=>showMenu();
$('.utils').onmouseenter=()=>showMenu();
header.onfocusout=e=>{if(!header.contains(e.relatedTarget))showMenu()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu()});
function onScroll(){
 header.classList.toggle('solid',scrollY>5);
}
addEventListener('scroll',onScroll,{passive:true});


const heading=(en,ko)=>`<div class="heading"><h2>${en}</h2><p>${ko}</p></div>`;
const chipRow=text=>`<div class="chips">${text.split(' ').map(word=>`<span>${word}</span>`).join('')}</div>`;
function curriculum(){
 return `<section class="wrap curriculum">${heading('Curriculum','목표에 맞게 골라보는 <b>학과별 교육과정</b>')}
 <div class="grid">${departments.map(([name,description,chips,url,cat],i)=>`<a class="department" href="#${url}">
 <div class="thumb">${picture('dept'+i)}<span class="badge c${cat}">${menu[cat][0]}</span><b>${name}</b></div>
 <div class="desc">${description}${chipRow(chips)}<strong>과정 보기 &nbsp;›</strong></div></a>`).join('')}</div>
 <button data-action="expand" class="pill" aria-expanded="false">학과 더보기 ﹀</button></section>`;
}
const allCourses=menu[0][2].slice(0,4).flatMap(g=>g[1]);
const camps=[[106,'강남','AI 개발자'],[120,'대구','AI 개발자'],[124,'신촌','AI 개발자'],[127,'신촌','풀스택 개발자'],[86,'부산','풀스택 개발자'],[51,'노원','정보보안'],[83,'대전','빅데이터'],[122,'인천','자격증']];
function campCards(list){
 return list.map(([seq,city,type])=>{
 const [title,url]=allCourses.find(a=>a[1].endsWith('='+seq));
 const category=['AI 개발자','풀스택 개발자','정보보안','빅데이터','자격증'].indexOf(type);
 return `<a class="camp" href="#${url}"><div class="art art${category}">
 <span>KDT</span><span>${city}점</span><small>${['AI DEVELOPMENT','FULL STACK','SECURITY','BIG DATA','CERTIFICATE'][category]}</small>${type}</div>
 <small>${type} 〉</small><b>${title.replace(/^\S+ /,'')}</b><small>${city}지점 &nbsp; | &nbsp; 개강일 문의</small><strong>내일배움카드 최대 100% 국비지원</strong>${chipRow('취업부트캠프 국비지원 모집중')}</a>`;
 }).join('');
}
let calendarDate=new Date();
function calendar(){
 if(!$('.calendar'))return;
 $('.calendar').innerHTML=`<small>${calendarDate.getFullYear()} · ${calendarDate.toLocaleString('en',{month:'short'}).toUpperCase()}</small><button data-day="1" aria-label="다음 날짜">⌃</button>`+
 [2,1,0,-1,-2].map(n=>{
 const d=new Date(calendarDate); d.setDate(d.getDate()+n);
 return `<button data-day="${n}">${d.getDate()}</button>`;
 }).join('')+`<button data-day="-1" aria-label="이전 날짜">⌄</button>`;
}
function bootcamp(){
 return `<section class="wrap boot">${heading('Boot Camp','비용 걱정 없는 <b>국비지원 과정</b>을 찾고 계신가요?')}
 <div class="goals"><div><a href="#/2025/ncs/schedule.asp"><small>FIND YOUR COURSE</small>국비개강일정<br>모집중인 국비과정을 한눈에</a><div class="calendar"></div></div>
 <div><a href="#/2025/ncs/card.asp"><small>TRAINING SUPPORT</small>국민내일배움카드<br>국비교육의 첫걸음</a><i>취업과정</i></div></div>
 <h3>지금 모집 중인 <b>국비지원 추천 과정</b></h3>
 <div class="rail">${campCards(camps.slice(0,5))}</div>
 <a class="pill" href="#/2025/ncs/schedule.asp">국비지원 과정 전체 보기 &nbsp; ›</a></section>`;
}
const partners=['boomeco','infowise','아이알이엠씨','WAVLE','sam1e','Korea Job','IGLOO','SORTECH','ETRON','INtube','SLCP','UAI'];
const employment=`<section class="employment">${heading('Employment','<b>100개사 이상의 업무협약</b>을 통한 교육과정 공동연구개발과 <b>우수 인력의 취업 연계</b>')}
 ${[0,6].map(n=>`<div class="ticker"><div>${Array(4).fill(partners.slice(n,n+6)).flat().map((p,i)=>`<span class="brand${i%6}">${p}</span>`).join('')}</div></div>`).join('')}
 <button class="inquiry" data-fee="1"><b>무엇이든 물어보세요</b><span>전문 멘토에게 교육과정과 진로에 대해 물어보세요.</span><strong>문의하기 &nbsp; →</strong></button></section>`;
const interviews=[
 ['AhnLab','안랩','정보보안','처음에는 PC의 보안 경고가 왜 뜨는지 궁금했어요. 수업에서 로그를 분석하며 그 이유를 설명할 수 있게 됐습니다.'],
 ['CISCO','시스코시스템즈코리아','네트워크','팀원들과 네트워크를 설계하고 통신 오류를 찾아낸 과정을 면접에서 소개했어요.'],
 ['kt ds','케이티디에스','웹앱개발','첫 팀 프로젝트에서 백엔드를 맡았습니다. 코드 리뷰를 통해 읽기 좋은 코드를 쓰는 습관을 들였어요.'],
 ['신세계아이앤씨','신세계아이앤씨','IT 인프라','전공과 다른 직무에 지원하면서 실습 과정과 결과를 기록한 포트폴리오가 큰 도움이 됐어요.']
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
function showcase(project=false){
 const title=project?heading('Student Portfolio','배운 기술을 결과로 증명하는 <b>실무형 프로젝트</b>'):heading('Interview','NEXT:LABS 수강생들의 <b>리얼 취업 성공 스토리</b>');
 const items=project?projects.map(([name,detail],i)=>`<button class="project" data-story="${i+4}">${picture('story'+(i+4),name)}<small>PROJECT</small><b>${name} - ${detail}</b></button>`):interviews.map(([brand,name,field,desc],i)=>`<button class="interview" data-story="${i}"><div><strong class="brand${i}">${brand}</strong>${picture('story'+i,'인터뷰 예시 이미지')}</div><b>${name}</b><p>${desc}</p></button>`);
 return `<section class="wrap showcase ${project?'portfolio':'stories'}">${title}
 <div class="arrows"><button data-shift="-1" aria-label="이전 ${project?'프로젝트':'인터뷰'}">${project?'←':'‹'}</button><button data-shift="1" aria-label="다음 ${project?'프로젝트':'인터뷰'}">${project?'→':'›'}</button></div>
 <div class="rail">${items.join('')}</div></section>`;
}
function home(){
 return `<section class="hero" aria-label="이벤트 배너">
 ${slides.map(([kicker,title,sub,desc,url],i)=>`<a class="slide ${i?'':'active winter'}" href="#${url}" ${i?'inert':''}>
 <picture>${i?'':'<source media="(max-width:768px)" srcset="assets/mobile.webp">'}<img src="assets/${i?'banner'+i:'winter'}.webp" alt="" fetchpriority="${i?'low':'high'}"></picture>
 <div class="copy"><small>${kicker}</small><strong>${title}<span>${sub}</span></strong><p>${desc}</p><div>${i?'과정':'이벤트'} 자세히 보기 <i class="chevron"></i></div></div></a>`).join('')}
 <div class="controls"><button data-action="play" aria-label="일시정지">Ⅱ</button><button data-slide="-1" aria-label="이전 배너"><i class="chevron"></i></button><span><b>1</b> &nbsp;/&nbsp; 9</span><button data-slide="1" aria-label="다음 배너"><i class="chevron"></i></button></div></section>
 <div class="quick">${shortcuts()}${call}</div>${curriculum()}${bootcamp()}${employment}${showcase()}${showcase(true)}`;
}


const categories=['방학특강','AI활용','정규취업과정','기초코딩','웹/앱개발','AI 빅데이터','정보보안','서버/네트워크','스킬업','자격증'];
const regular=menu[1][2].map(g=>g[1].map(a=>a[0]));
const options=[
 ['겨울방학 파이썬','방학 AI 집중반','자바 기초 특강'],menu[2][2].map(g=>g[0]),['풀스택 개발자','AI 개발자','정보보안 전문가','데이터 분석가'],
 regular[0].slice(0,6),regular[4],regular[1],regular[2],regular[3],regular[0].slice(6),menu[3][2].map(g=>g[0])];
let branch=-1;
function popup(title,body,kind=''){
 showMenu();
 dialog.className=kind;
 dialog.innerHTML=`<button data-action="close" class="close" aria-label="닫기">×</button><h2 id="dialog-title">${title}</h2>${body}`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function locations(select=false){
 return `<div class="branches">${branches.map(([name,num,address],i)=>{
 const text=`<b>${name} 캠퍼스</b><span>${num}</span><small>${address}</small>`;
 return select?`<button data-branch="${i}">${text}</button>`:`<a href="tel:${num}">${text}</a>`;
 }).join('')}</div>`;
}
const step=(n,title)=>`<h3><small>STEP 0${n}</small> ${title}</h3>`;
function choices(data,key,type,selected=-1){
 return `<div class="choices">${data.map((item,i)=>`<label><input ${i===selected?'checked':''} type="${type}" name="${key}" value="${i}"><span>${item}</span></label>`).join('')}</div>`;
}
function feeForm(index=1){
 const selected=[0,-1,2,1][index];
 return `<form class="fee"><div class="features"><b>✓ 과정별 수강료 안내</b><b>✓ 국비지원 가능 여부 확인</b><b>✓ 지점별 개강일 안내</b></div>
 ${step(1,'카테고리를 선택해 주세요.')} ${choices(categories,'category','checkbox',selected)}
 ${step(2,'세부 교육과정을 선택해 주세요.')}<div class="subjects"></div>
 <div class="summary">선택한 교육과정 <b>0개 선택</b></div>
 ${step(3,'가까운 지점을 선택해 주세요.')} ${choices(branches.map(b=>b[0]),'campus','radio',branch)}
 ${step(4,'수강료 유형을 선택해 주세요.')} ${choices(['일반 과정','국비지원 과정','모두 알아보기'],'funding','radio',index===2?1:2)}
 ${step(5,'이름과 연락처를 입력해 주세요.')}
 <div class="fields"><input placeholder="이름" aria-label="이름" required autocomplete="off" maxlength="40"><input type="tel" placeholder="휴대폰 번호" aria-label="휴대폰 번호" required pattern="[0-9\\-]{9,13}" autocomplete="off"></div>
 <p>미리보기용 양식입니다. 실제 연락처 대신 예시 정보를 사용해 주세요. 입력값은 저장되거나 전송되지 않습니다.</p>
 <label><input type="checkbox" required> 개인정보 수집 및 이용 동의 (필수)</label>
 <button class="primary">수강료 조회하기</button></form>`;
}
function refreshSubjects(form){
 const checked=$$('[name=category]:checked',form);
 const keep=$$('[name=subject]:checked',form).map(input=>input.value);
 $('.subjects',form).innerHTML=checked.map(input=>`<h4>${categories[input.value]}</h4><div class="choices">${options[input.value].map((title,i)=>{
 const key=input.value+'_'+i;
 return `<label><input name="subject" type="checkbox" value="${key}" ${keep.includes(key)?'checked':''}><span>${title}</span></label>`;
 }).join('')}</div>`).join('')||'<p>위에서 카테고리를 먼저 선택해 주세요.</p>';
 refreshCount(form);
}
function refreshCount(form){
 const items=$$('[name=subject]:checked',form);
 $('.summary',form).firstChild.textContent=items.length?items.map(x=>x.parentElement.textContent).join(', '):'선택한 교육과정 ';
 $('.summary b',form).textContent=items.length+'개 선택';
}
const feeTitle='<small class="eyebrow">TUITION CHECK</small>간편하게 관심있는<br><b>일반/국비지원 과정 수강료 알아보세요!</b>';
function openFee(i=1){
 popup(i===1?feeTitle:quickNames[i],feeForm(i),'feeBox');
 refreshSubjects($('form',dialog));
}
document.addEventListener('change',({target})=>{
 if(target.name==='category')refreshSubjects(target.form);
 if(target.name==='subject')refreshCount(target.form);
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 const form=e.target;
 if(form.matches('[role=search]')){searchRegular();return}
 if(form.matches('.contact')){
 form.reset();
 popup('미리보기 완료','<p>실제 문의나 예약이 접수되지 않았습니다. 입력한 내용은 저장되지 않습니다.</p><button class="primary" data-action="call">지점별 전화 안내</button>');
 return;
 }
 const subjects=$$('[name=subject]:checked',form);
 if(!subjects.length || !$('[name=campus]:checked',form)){
 const box=!subjects.length?$('.subjects',form):$('[name=campus]',form).parentElement.parentElement;
 box.scrollIntoView({block:'center'});
 box.animate([{outline:'2px solid red'},{outline:'2px solid transparent'}],1800);
 $('.summary',form).firstChild.textContent=!subjects.length?'세부 과정을 선택해 주세요.':'지점을 선택해 주세요.';
 return;
 }
 const [city,num]=branches[$('[name=campus]:checked',form).value];
 const list=subjects.map(s=>s.parentElement.textContent).join(', ');
 form.reset();refreshSubjects(form);
 popup('수강료 조회 미리보기',`<p>${city} 캠퍼스 · ${list}</p><p>실제 상담은 접수되지 않았습니다. 수강료와 지원 금액은 해당 캠퍼스에서 확인할 수 있습니다.</p><a class="primary" href="tel:${num}">${city} ${num}</a>`);
});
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
const faq=[['처음 배우는 사람도 수강할 수 있나요?','기초부터 시작하는 과정과 실무 경험자를 위한 심화 과정이 있습니다. 과정별 선수 지식을 상담에서 확인하세요.'],['수업 시간은 어떻게 되나요?','평일과 주말 운영 시간은 과정과 지점에 따라 다릅니다. 지점별 전화 안내에서 원하는 캠퍼스를 선택하세요.'],['국비지원으로 수강하고 싶어요.','국비지원 메뉴에서 개강 예정 과정을 찾고 해당 지점에 지원 대상과 본인 부담금을 문의하세요.'],['수강료를 확인하려면 어떻게 하나요?','관심 과목과 지점을 정한 후 해당 캠퍼스에 문의하시면 됩니다.']];
const accordions=list=>list.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
function detail(title,dept,group){
 const plan=coursePlans[dept];
 const py=title==='파이썬';
 const stats=py?['2개월','3시간','입문~고급','20명 내외']:['과정별 상이','지점별 상이','상담 후 안내','지점별 문의'];
 const lessons=py?['파이썬 설치와 첫 프로그램','자료형과 문자열 연산','리스트와 딕셔너리','조건문과 반복문','함수와 모듈','클래스와 예외 처리','파일 입출력','데이터 분석 프로젝트']:plan;
 return `<section class="detail" style="--art:url(assets/dept${dept}.webp)"><small>${py?'PYTHON':group}</small><h1>${title}</h1>
 <p>${title} 기초부터 실무까지<br><b>프로젝트로 완성하는 ${departments[dept][0]} 과정</b></p>
 <div>${plan.join(' · ')}<br>단계별 연습과 개인 과제를 통해 배운 내용을 직접 적용해 보세요.</div></section>
 <div class="inner"><div class="stats">${stats.map((s,i)=>`<div>${['교육기간','강의시간','난이도','인원'][i]}<b>${s}</b></div>`).join('')}<a href="tel:${mainPhone}">전화상담<b>${mainPhone}</b></a></div>
 <h2>이런 분들께 추천해요!</h2><p>${title} 학습을 시작하는 입문자 &nbsp; · &nbsp; 실무 프로젝트를 준비하는 취업 준비생 &nbsp; · &nbsp; ${group} 분야로 전환을 원하는 재직자</p>
 <h2>${title} 과정의 핵심 포인트</h2><div class="points">${plan.map((p,i)=>`<div><small>POINT.0${i+1}</small><b>${p}</b></div>`).join('')}</div>
 <button class="primary" data-fee="1">수강료와 개강일 문의하기 &nbsp; →</button>
 <h2>과정 커리큘럼</h2>${lessons.map((l,i)=>`<div class="lesson"><small>Chapter ${i+1}</small> ${l}</div>`).join('')}</div>
 ${showcase(true)}${showcase()}<section class="inner"><h2>취업 지원 프로그램</h2><div class="points">${['진로 상담','포트폴리오 피드백','모의 면접'].map(s=>`<div><b>${s}</b></div>`).join('')}</div><h2>자주 묻는 질문</h2>${accordions(faq)}<h2>${title} 수강료 알아보기</h2>${feeForm()}</section>`;
}
function internal(path){
 const landing=majorLanding(path);
 if(landing)return landing;
 const dept=departments.findIndex(d=>d[3]===path);
 const page=pages.get(path);
 const cat=dept>=0?departments[dept][4]:page?.cat;
 const name=departments[dept]?.[0]||page?.title||slides.find(s=>s[4]===path)?.[1]||'교육과정';
 const section=page?.section;
 const courseDept=departments.findIndex(d=>d[4]===cat && (d[5]===undefined || d[5]===section));
 if(dept<0 && section!==undefined && ((cat===0&&section<4)||[1,2,3].includes(cat)) && path!==menu[8][1]){
 return detail(cat===3&&section<2?page.group+' '+name:name,cat===0?[6,3,4,7][section]:Math.max(0,courseDept),page.group);
 }
 const top=(image,title=name)=>`<section class="subhead" style="--art:url(assets/${image}.webp)"><small>NEXT:LABS</small><h1>${title}</h1></section>`;
 const panel=(title,content)=>`<div class="inner"><h2>${title}</h2>${content}</div>`;
 const links=items=>`<div class="linkList">${items.map(a=>topLink(...a)).join('')}</div>`;
 if(path.includes('location.asp'))return top('dept8')+panel('전국 지점 안내',locations());
 if(path.endsWith('schedule.asp'))return top('banner3')+panel('모집 중인 국비지원 과정',`<div class="filters">${['전체',...branches.map(b=>b[0].split('/')[0])].map((s,i)=>`<button data-filter="${i}" class="${!i?'on':''}">${s}</button>`).join('')}</div><div class="grid results">${campCards(camps)}</div>`);
 if(cat===0)return top('banner3')+panel(name+' 안내',`<p>${name}에 관심이 있다면 지점별 훈련 과정과 개강 일정을 확인하고 지원 가능 여부를 상담해 보세요.</p>${links(menu[0][2][4][1].filter(a=>a[1]!==path))}`)+bootcamp();
 if(dept>=0||cat===1){
 const groups=menu[cat][2].filter((g,j)=>dept<0||departments[dept][5]===undefined||departments[dept][5]===j);
 return top('dept'+(dept<0?2:dept))+panel(name+' 교육과정',groups.map(([n,items])=>`<h3>${n}</h3>${links(items)}`).join('')+`<button class="primary" data-fee="${cat===2?3:1}">수강료 조회하기</button>`)+showcase(true);
 }
 if(cat===6){
 if(path.includes('timetable'))return top('dept8')+panel(name,'<p>과정별 시간표는 수강 지점에서 확인할 수 있습니다.</p>'+locations());
 if(/reser|online|suggest/.test(path))return top('dept8')+panel(name,contactForm(path));
 return top('dept8')+panel(name,feeForm(path.endsWith('ncs.asp')?2:1));
 }
 if(cat===4 || cat===5){
 const tabs=links(menu[cat][2][section??0][1].filter(a=>a[1]!==path));
 let content=cat===4?panel('NEXT:LABS',`<p>프로그래밍과 AI, 데이터 분석, 정보보안까지. 분야별 교육과정과 실습 프로젝트를 통해 취업을 준비합니다.</p>${tabs}`):panel('커뮤니티',tabs);
 if(cat===4&&section===2)return top('dept6')+showcase(true);
 if(cat===4&&section===1||path.includes('cooperation'))return top('dept8')+content+employment;

 if(cat===5)return top('dept8')+content+panel(name,accordions([['교육과정 개강 안내','국비지원 개강일정에서 지점별 과정을 확인해 주세요.'],['프로젝트 발표와 포트폴리오','포트폴리오에서 분야별 작업 예시를 살펴보세요.'],['행사 참여 문의','캠퍼스별 일정과 참가 방법은 해당 지점에 문의하세요.']]))+showcase(true);
 return top('dept8')+content+panel('전국 캠퍼스',locations())+employment;
 }
 return top('banner2','AI 취업과정')+bootcamp()+employment;
}


let index=0,timer,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function restart(){
 clearInterval(timer);
 if(playing&&$('.hero'))timer=setInterval(()=>{
 if(!document.hidden && !dialog.open && !header.classList.contains('expanded'))advance(1);
 },8000);
}
function advance(amount){
 const slidesOnPage=$$('.slide');
 index=(index+amount+slidesOnPage.length)%slidesOnPage.length;
 slidesOnPage.forEach((slide,i)=>{
 slide.inert=i!==index;
 slide.classList.toggle('active',index===i);
 });
 $('.controls b').textContent=index+1;
 restart();
}
function playback(){
 const control=$('[data-action=play]');
 control.textContent=playing?'Ⅱ':'▶';
 control.setAttribute('aria-label',playing?'일시정지':'재생');
 restart();
}
function render(){
 const path=location.hash.slice(1)||'/';
 clearInterval(interviewTimer);
 dialog.close();
 showMenu();
 clearInterval(timer);
 index=0;
 $('main').innerHTML=path==='/'?home():internal(path);
 const pageTitle=$('main h1')?.innerText.replaceAll('\n',' ');
 document.title=pageTitle?(pageTitle.includes('NEXT:LABS')?pageTitle:pageTitle+' | NEXT:LABS'):'NEXT:LABS | AI · IT 아카데미';
 calendar();
 header.classList.toggle('light',!!$('.directory,.finder'));
 $$('main .fee').forEach(refreshSubjects);
 const hero=$('.hero');
 if(hero){
 playback();
 interviewTimer=setInterval(()=>{
 const stories=$('.stories');
 if(stories&&!document.hidden&&!dialog.open&&!stories.matches(':hover, :focus-within')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const {top,bottom}=stories.getBoundingClientRect();
 if(bottom>0&&top<innerHeight)$('[data-shift="1"]',stories).click();
 }
 },3600);
 let x=0,y=0;
 hero.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 hero.ontouchend=e=>{
 const delta=e.changedTouches[0].clientX-x;
 if(Math.abs(delta)>45 && Math.abs(delta)>Math.abs(e.changedTouches[0].clientY-y))advance(delta<0?1:-1);
 };
 }
 scrollTo(0,0);onScroll();
}
function mobileMenu(){
 popup(logo,'<div class="drawerQuick">'+shortcuts()+'</div>'+menu.map(([name,url,groups],i)=>groups.length?`<details><summary>${name}</summary><a href="#${url}">${name} 전체보기 &nbsp; ›</a>${groupLinks(i)}</details>`:topLink(name,url)).join('')+`<h4>가까운 지점 홈페이지 바로가기</h4><div class="branchList">${branches.map(([n],i)=>`<button data-branch="${i}">${n}</button>`).join('')}</div><a class="primary" href="tel:${mainPhone}">${mainPhone}　전화 상담</a>`,'drawer');
}
document.addEventListener('click',e=>{
 if(e.target===dialog && !e.target.closest('form') && (e.offsetX<0 || e.offsetY<0 || e.offsetX>dialog.offsetWidth || e.offsetY>dialog.offsetHeight)){dialog.close();return}
 const el=e.target.closest('button,a');
 if(!el)return;
 const data=el.dataset;
 if(el.hash?.startsWith('#/')){
 showMenu();dialog.close();
 if(el.hash===location.hash)scrollTo(0,0);
 }
 if('slide' in data)advance(+data.slide);
 if('fee' in data)openFee(+data.fee);
 if('day' in data){calendarDate.setDate(calendarDate.getDate()+Number(data.day));calendar()}
 if('branch' in data){
 branch=+data.branch;
 $('[data-action=branch]',header).innerHTML=branches[branch][0]+'지점 <i>＋</i>';
 popup(branches[branch][0]+' 캠퍼스',`<p>${branches[branch][2]}</p><a class="primary" href="tel:${branches[branch][1]}">전화상담 ${branches[branch][1]}</a><button class="pill" data-fee="1">수강료 조회</button>`);
 }
 if('filter' in data){
 $$('.filters button').forEach(btn=>btn.classList.toggle('on',el===btn));
 $('.results').innerHTML=campCards(camps.filter(c=>!+data.filter||c[1]===el.textContent));
 }
 if('shift' in data){
 const rail=$('.rail',el.closest('section'));
 const forward=data.shift==='1';
 if(rail.scrollWidth>rail.clientWidth+2){
 const target=rail.scrollLeft+Number(data.shift)*(rail.children[1].offsetLeft-rail.children[0].offsetLeft);
 rail.scrollTo({left:!forward&&rail.scrollLeft<1?rail.scrollWidth:forward&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1?0:target,behavior:'smooth'});
 }else{
 if(forward)rail.append(rail.firstElementChild);else rail.prepend(rail.lastElementChild);
 rail.animate([{opacity:.45,transform:`translateX(${data.shift*20}px)`},{opacity:1,transform:'none'}],280);
 }
 }
 if('story' in data){
 const i=+data.story;
 const [title,field,desc]=i<4?interviews[i].slice(1):projects[i-4];
 popup(title,`${picture('story'+i)}<h3>${field}</h3><p>${desc}</p><small>이 사진과 ${i<4?'인터뷰':'프로젝트'} 내용은 화면 구성 예시입니다.</small>`,'story');
 }
 switch(data.action){
 case 'dismiss':$('.promotion').remove();break;
 case 'play':playing=!playing;playback();break;
 case 'list':$('.finder input').value='';searchRegular();break;
 case 'menu':mobileMenu();break;
 case 'branch':popup('전국지점 안내',locations(true));break;
 case 'call':popup('전화 상담 안내',`<a class="primary call-main" href="tel:${mainPhone}">대표번호　${mainPhone}</a><h3>지점별 직통전화</h3>`+locations());break;
 case 'expand':{
 const more=$('.curriculum').classList.toggle('more');
 el.setAttribute('aria-expanded',more);
 el.textContent=more?'학과 접기 ︿':'학과 더보기 ﹀';break;
 }
 case 'payment':popup('온라인결제','<p>미리보기에서는 결제가 진행되지 않습니다. 수강 등록과 결제 방법은 해당 지점으로 문의해 주세요.</p><button class="primary" data-action="call">지점별 전화 안내</button>');break;
 case 'privacy':popup('개인정보처리방침','<p>이 데모는 상담 양식에 입력한 개인정보를 저장하거나 외부로 전송하지 않습니다. 전화 및 카카오톡 상담 링크는 실제 외부 서비스로 연결됩니다.</p>');break;
 case 'language':popup('Language','<p>한국어 · Korean</p><p>다른 언어로 보려면 브라우저의 페이지 번역 기능을 사용하세요.</p>');break;
 case 'close':dialog.close();break;
 }
});



function majorLanding(path){
 const title=(en,name,category)=>`<div class="pageHeading"><small>${en}</small><h1>${name}</h1><span><a href="#/">홈</a> &nbsp; 〉 ${category} &nbsp; 〉 ${name}</span></div>`;
 const topics=(cat)=>menu[cat][2].map(([name,links],i)=>`<details><summary><small>CURR · 0${i+1}</small> ${name}</summary><div class="linkList">${links.map(a=>topLink(...a)).join('')}</div></details>`).join('');
 const reviewList=()=>showcase().replace('class="wrap showcase stories"','class="allReviews"');
 if(path===menu[0][1]){
 return `<section class="spaceHero"><small>NEXT:LABS &nbsp; × &nbsp; K-DIGITAL TRAINING</small>
 <p>성공적인 취업을 위한 국비지원 과정</p><h1>국비지원 받고<br>IT 취업까지 한번에</h1>
 <div>${['국비지원 과정','국민내일배움카드','취업지원 서비스'].map((item,i)=>`<a href="#${['/2025/ncs/schedule.asp','/2025/ncs/card.asp','/2025/job/system.asp'][i]}">혜택 0${i+1}<br>${['최대 100% 지원','교육비 부담을 낮추는','수료 후에도 이어지는'][i]}<b>${item}</b></a>`).join('')}</div></section>
 ${bootcamp()}<div class="inner"><h2>국비지원 과정 안내</h2>${topics(0)}<button class="primary" data-fee="2">국비지원 조회</button></div>`;
 }
 if(path===menu[1][1]){
 return `<section class="finder"><small>C U R R I C U L U M</small><h1>무엇을 도와드릴까요?</h1><form role="search">
 <button type="button" data-action="list" aria-label="전 과정 보기">＋</button><input type="search" aria-label="정규과정 검색" placeholder="NEXT:LABS 정규과정 검색하기"><button aria-label="검색">⌕</button></form><div class="matches" aria-live="polite"></div></section>
 <div class="inner" id="regular"><h2>Regular Curriculum</h2><h3>비전공자도 시작할 수 있는 실무 중심 교육과정</h3><p>코딩 입문부터 AI, 보안, 풀스택 개발과 서버 관리까지 분야별로 과정을 확인해 보세요.</p>${topics(1)}</div>${showcase(true)}`;
 }
 if(path===menu[2][1]||path===menu[3][1]){
 const ai=path===menu[2][1];
 return `<section class="feature ${ai?'aiPage':'certPage'}">${ai?'<p>콘텐츠부터 데이터까지</p><h1>AI로 완성하다</h1><b>영상 · 디자인 · 데이터 · 자동화까지 실무에 쓰는 AI 활용법</b><div>ChatGPT　 Gemini　 Claude　 Midjourney　 Python　 n8n</div>':'<h1>Certificate</h1><b>취업과 승진을 위한 IT 자격증을 한눈에</b><p>기초 이론부터 실전 문제까지 단계별로 준비하세요.</p>'}</section><div class="inner"><h2>${ai?'실무에 바로 쓰는 AI 활용 과정':'IT 국가기술자격증 대비 과정'}</h2>${topics(ai?2:3)}<button class="primary" data-fee="${ai?3:1}">수강료 조회</button></div>${showcase(true)}`;
 }
 if(path===menu[4][1]){
 return `<section class="feature academyPage"><p>처음 배우는 사람도 IT 전문가로 성장하는<br>실무 중심의 교육</p><h1>IT 취업은 NEXT:LABS</h1><p>개발과 AI, 네트워크, 정보보안까지 분야별 전문 교육을 제공합니다.</p></section><div class="inner"><h2>NEXT:LABS에서는<br>누구든지 IT 전문가가 될 수 있습니다.</h2><div class="linkList">${menu[4][2][0][1].slice(1).map(a=>topLink(...a)).join('')}</div><h2>전국 교육시설 안내</h2>${locations()}</div>${employment}`;
 }
 const p=pages.get(path);
 if(p?.cat===5 && p.section===0)return `<div class="directory">${title('INTERVIEW',p.title,'커뮤니티')}${reviewList()}</div>`;
 if(path===menu[6][1]){
 return `<div class="directory tuition">${title('TUITION INQUIRY','수강료조회','고객상담센터')}<a class="coupon" href="#${slides[0][4]}"><small>EVENT 01</small>수강료 최대 <b>40%</b> 즉시할인</a><h2>${feeTitle}</h2>${feeForm()}</div>`;
 }
 if(path===menu[7][1])return `<section class="feature companyPage"><small>NEXT:LABS</small><h1><b>AI 활용</b> 교육은<br>NEXT:LABS에서 시작하세요.</h1><p>우리 조직의 업무에 맞춘 프로젝트 중심 교육을 설계합니다.</p><button class="pill" data-action="call">맞춤형 교육 도입문의</button></section>
 <div class="inner"><h2>기업 맞춤 교육 진행 과정</h2><div class="points"><div>교육 목표 상담</div><div>직무별 커리큘럼 설계</div><div>프로젝트 실습 및 피드백</div></div></div>${employment}`;
 if(path===menu[8][1])return `<section class="feature skPage"><small>SKT × NEXT:LABS</small><h1>SKT ALEPH</h1><p>The AGI Re-Skilling Program</p><b>2027년 1월 말 개강 예정</b>강남 · 신촌(홍대) · 대전 · 대구 · 부산<button class="pill" data-fee="2">27년 1기 사전 접수하기</button></section>
 <div class="inner"><h2>SKT ALEPH 교육과정</h2><div class="points"><div>AI 인프라의 이해</div><div>클라우드 운영과 관리</div><div>보안 모니터링 실습</div></div><h2>모집 안내</h2>${locations()}</div>`;
 if(path===slides[0][4])return `<section class="feature holiday"><p>NEXT:LABS에서 준비한</p><h1>겨울방학 Event</h1><b>수강료 최대 40% 할인</b></section><div class="inner"><h2>산타의 4가지 선물</h2><div class="linkList">${['수강료 최대 40% 할인','방문 상담 이벤트','겨울방학 집중 특강','학습 계획 멘토링'].map((s,i)=>`<button data-fee="0">GIFT 0${i+1}　${s}</button>`).join('')}</div><h2>방학특강 수강료 조회</h2>${feeForm(0)}</div>${curriculum()}`;
 return '';
}
function searchRegular(){
 const query=$('.finder input').value.trim().toLowerCase().replaceAll(' ','');
 const matches=menu[1][2].flatMap(([group,links])=>links.filter(([name])=>(group+name).toLowerCase().replaceAll(' ','').includes(query)));
 $('.matches').innerHTML=matches.length?matches.map(a=>topLink(...a)).join(''):'관련 과정을 찾지 못했습니다. 다른 단어로 검색해 주세요.';
}
document.addEventListener('input',e=>{if(e.target.matches('.finder input')){if(e.target.value.trim())searchRegular();else $('.matches').replaceChildren()}});



function contactForm(path){
 const visit=path.includes('reser');
 return `<form class="contact"><label>상담 지점<select required><option value="">지점 선택</option>${branches.map(b=>`<option>${b[0]}</option>`).join('')}</select></label>
 ${visit?'<label>방문 희망 일시<input type="datetime-local" required></label>':''}
 <div class="fields"><label>이름<input required placeholder="이름" autocomplete="off"></label><label>연락처<input type="tel" required placeholder="휴대폰 번호" autocomplete="off"></label></div>
 <label>문의 내용<textarea rows="5" required></textarea></label>
 <p>미리보기 전용입니다. 실제 개인정보는 입력하지 마세요. 작성한 내용은 저장하거나 전송하지 않습니다.</p>
 <label><input type="checkbox" required> 개인정보 수집 및 이용 동의 (필수)</label>
 <button class="primary">${visit?'방문 예약':'문의 신청'} 미리보기</button></form>`;
}
let interviewTimer;
addEventListener('hashchange',render);
render();
