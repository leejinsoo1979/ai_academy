// Academy overview and sample lesson
const academyUrl=menu[4][1];
const ingredients=['밥','달걀','김치','참치','김'];
const dishes=[
 ['달걀볶음밥',['밥','달걀']],
 ['참치김치덮밥',['참치','김치','밥']],
 ['참치 주먹밥',['김','밥','참치']]
];
function dishResults(selected){
 return dishes.map(([name,needs])=>({name,missing:needs.filter(item=>!selected.includes(item))}))
  .sort((a,b)=>a.missing.length-b.missing.length)
  .map(({name,missing})=>`<div><b>${name}</b>${missing.length?`<span>${missing.join(' · ')} 필요</span>`:'<strong>✓ 재료 준비 완료</strong>'}</div>`).join('');
}
function sampleLesson(){
 const start=['밥','김치'];
 return `<section class="wrap lab-demo" id="lesson">
 <div>${label('SAMPLE CLASS')}<h2>냉장고 속 재료로<br>무엇을 만들 수 있을까?</h2>
 <p>레시피 추천 프로젝트 <b>JJAIYA</b>를 작은 실습으로 만나 보세요. 냉장고에 있는 재료를 선택하면 메뉴 순서가 달라집니다.</p>
 <ol>
 <li><small>01</small>요리마다 필요한 재료를 목록으로 만듭니다.</li>
 <li><small>02</small>선택한 재료를 목록에서 빼고 남은 개수를 셉니다.</li>
 <li><small>03</small>추가로 살 재료가 적은 메뉴부터 보여줍니다.</li></ol>
 <a class="lesson-link" href="#/2025/curriculum/coding/python.asp">파이썬으로 배우는 목록과 조건문 ${arrow}</a></div>
 <div class="lab-window">
 <div class="lab-title"><span aria-hidden="true"></span>JJAIYA <small>실습 예시</small></div>
 <div class="lab-body"><fieldset><legend>냉장고에 있는 재료</legend>
 <div class="topics">${ingredients.map(item=>`<label><input type="checkbox" value="${item}" ${start.includes(item)?'checked':''}><span>${item}</span></label>`).join('')}</div>
 </fieldset>
 <div class="lab-results" aria-live="polite" aria-atomic="true">${dishResults(start)}</div>
 <p>참치를 선택해 보세요. 어떤 요리가 맨 위로 올라올까요?</p></div></div></section>`;
}
function campus(){
 const map='https://map.naver.com/p/search/'+encodeURIComponent(gangnamAddress.split(',')[0]);
 return `<section class="wrap campus" id="campus">
 <div>${label('GANGNAM CAMPUS')}<h2>강남 캠퍼스</h2>
 <p>방문 전 대표번호로 상담 가능한 시간과 <br>방문하실 층을 확인해 주세요.</p>
 <div class="actions">${btn('네이버 지도에서 보기',`href="${map}" target="_blank" rel="noopener noreferrer" aria-label="네이버 지도에서 주소 검색 (새 창)"`,'white')}</div></div>
 <dl><div><dt>주소</dt><dd><address>${gangnamAddress}</address><button data-action="copy" aria-live="polite">주소 복사</button></dd></div>
 <div><dt>전화 상담</dt><dd><a href="tel:${mainPhone}">${mainPhone} ${arrow}</a></dd></div>
 <div><dt>이메일</dt><dd><a href="mailto:${mainEmail}">${mainEmail} ${arrow}</a></dd></div>
 <div><dt>대표</dt><dd>이진수</dd></div><div><dt>모회사</dt><dd>NEXT : KOREA</dd></div></dl></section>`;
}
// Classroom examples pair a teaching question with a specific piece of student work.
const lessonsInFocus=[
 {image:'board',alt:'화이트보드에 갈림길을 그려 설명하는 강사',kind:'개념 강의',title:'비서가 먼저 물어봐야 할 때',
  question:'남은 시간은 40분인데 숙제와 연습에 50분이 필요하다면?',
  method:'강사가 칠판에 두 갈래를 그립니다. 시간이 충분하면 일정을 제안하고, 부족하면 어떤 일을 미룰지 먼저 묻습니다. 학생은 두 경우를 직접 실행해 봅니다.',
  work:'시간이 부족할 때 사용자에게 선택을 요청하는 주간 계획표',course:'m1'},
 {image:'junior',alt:'격자 지도에서 종이 로봇을 움직이는 어린이와 지도하는 강사',kind:'초등 실습',title:'친구가 멈춘 칸에서 찾은 오류',
  question:'친구에게 말로 알려 주지 않아도 로봇이 목적지에 도착할까요?',
  method:'아이가 만든 방향 카드만 보고 짝이 로봇을 옮깁니다. 강사는 처음 길을 잘못 든 칸을 함께 찾고, 아이는 명령 하나를 바꿔 다시 시험합니다.',
  work:'장애물이 생겼을 때 우회하는 명령 카드와 안내 지도',course:'path'},
 {image:'coaching',alt:'중학생과 강사가 노트북으로 기타 연습 기록을 함께 살펴보는 모습',kind:'개별 피드백',title:'성공 횟수와 성공률의 차이',
  question:'10번 중 6번, 5번 중 4번 성공했다면 어느 동작을 더 연습할까요?',
  method:'학생이 연습 코치의 추천을 먼저 설명합니다. 강사는 시도 횟수가 다른 두 기록을 비교할 때 무엇을 기준으로 삼았는지 묻습니다. 시도하지 않은 날도 넣어 봅니다.',
  work:'성공률을 비교하고 기록이 없으면 판단을 미루는 연습 코치',course:'m2'},
 {image:'review',alt:'종이 그래프와 노트북의 수치를 대조하는 수업',kind:'자료 검증',title:'그래프를 원문과 대조하기',
  question:'참여율이 20%에서 30%가 됐을 때, 10% 늘었다고 써도 될까요?',
  method:'원래 수치와 바뀐 수치를 표시하고 차이와 증가율을 따로 계산합니다. 학생은 10%포인트 상승과 50% 증가가 각각 무엇을 뜻하는지 설명하고 기사 문장을 고칩니다.',
  work:'수정 전후 문장에 원문과 계산 근거를 붙인 검증표',course:'newsroom'},
 {image:'studio',alt:'도자기 상품과 사진을 놓고 소개 페이지를 기획하는 소규모 수업',kind:'창업 워크숍',title:'AI 직원에게 맡길 일 정하기',
  question:'상품 사진이 빠진 주문을 받으면 어느 단계에서 멈춰야 할까요?',
  method:'도자기 상품 페이지를 예로 들어 영업·제작·검수·운영의 역할을 나눕니다. 사진이 빠진 주문을 넣고, 영업 담당이 만든 자료 요청문을 대표가 확인하는지 시험합니다.',
  work:'네 AI 직원의 업무 지침과 주문 한 건의 처리 기록',course:'founder'},
 {image:'present',alt:'동료 앞에서 일정 관리 화면을 시연하는 발표자',kind:'프로젝트 발표',title:'완성한 비서에게 새 일 맡기기',
  question:'회의록에 담당자가 없을 때도 작업을 등록해 버리면 어떻게 될까요?',
  method:'발표자가 회의 실행 비서를 시연하면 동료가 새 회의록을 건넵니다. 담당자가 비어 있거나 이미 등록된 요청을 발견했을 때 어떤 규칙으로 멈췄는지 설명합니다.',
  work:'승인한 작업만 담은 일정표와 오류를 고친 기록',course:'office'}
];
function classGallery(){
 return `<section class="wrap class-gallery" id="classroom">
 <div class="section-top"><div>${label('INSIDE THE CLASSROOM')}<h2>수업에서 나누는 여섯 가지 질문</h2></div>
 <p>장면을 선택하면 수업 방식과 결과물을 볼 수 있습니다. <br>모든 장면은 수업을 설명하기 위해 AI로 만든 이미지입니다.</p></div>
 <div class="class-grid">${lessonsInFocus.map((s,i)=>`<button data-classroom="${i}" aria-haspopup="dialog">
 <span class="class-frame"><img loading="lazy" width="720" height="480" src="assets/classroom/${s.image}-sm.webp" alt="${s.alt}">
 <span aria-hidden="true">＋</span></span>
 <small>0${i+1}　/　${s.kind}</small><strong>${s.title}</strong></button>`).join('')}</div></section>`;
}
function classSlide(index){
 const s=lessonsInFocus[index], c=courseById.get(s.course);
 return `<figure><img src="assets/classroom/${s.image}.webp" alt="${s.alt}"><figcaption>AI로 만든 수업 예시</figcaption></figure>
 <div class="class-caption">${label(s.kind+'　·　'+c.name)}<h3>${s.question}</h3><p>${s.method}</p>
 <div><b>수업 결과물</b>${s.work}</div><a href="#/agents/${s.course}">${c.agent} 과정 보기 ${arrow}</a></div>`;
}
function showClass(index){
 if(!dialog.open){
  popup('수업 들여다보기',`<div class="class-controls"><button aria-label="이전 수업" data-turn="-1">←</button><span></span><button aria-label="다음 수업" data-turn="1">→</button></div>
  <div class="class-slide" aria-live="polite" aria-atomic="true"></div>`,'class-view');
 }
 const slide=$('.class-slide',dialog);
 slide.dataset.index=index;
 $('.class-controls span',dialog).textContent=`0${index+1} / 0${lessonsInFocus.length}`;
 slide.innerHTML=classSlide(index);
 dialog.scrollTop=0;
}
function changeClass(step){
 const count=lessonsInFocus.length;
 showClass((Number($('.class-slide',dialog).dataset.index)+step+count)%count);
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-classroom],[data-turn]');
 if(!button)return;
 if(button.hasAttribute('data-classroom'))showClass(Number(button.dataset.classroom));
 else changeClass(Number(button.dataset.turn));
});
dialog.addEventListener('keydown',event=>{
 if(!dialog.classList.contains('class-view')||event.altKey||event.metaKey||event.ctrlKey)return;
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault();
  changeClass(event.key==='ArrowLeft'?-1:1);
 }
});


const glowBase='https://glowus.app/';
const glowDocs=[
 ['agents','AI 직원 만들기','에이전트 메뉴에서 이름과 역할을 정하고 기억할 자료와 권한을 설정합니다.'],
 ['skills','일하는 방식 가르치기','스킬 탭에서 업무에 필요한 기능을 켜거나 직접 만든 스킬을 추가합니다.'],
 ['workflows','여러 역할 연결하기','앞 단계의 결과를 다음 직원에게 전달하고 외부 발송 전 승인을 요청합니다.'],
 ['getting-started','Works에서 실행하기','Works에서 직원을 선택해 일을 맡기고 실행 기록과 승인 내역을 확인합니다.']
];
const glowLink=(text,path='')=>`<a href="${glowBase}${path}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
function academyServices(){
 return `<section class="wrap ac-services">${intro('ACADEMY SERVICES','아카데미 제공 서비스')}
 <div class="service-pair">
 <a href="academy/glowus.html"><img loading="lazy" src="assets/classroom/team-sm.webp" alt=""><div><small>AI 에이전트 제작·운영 시스템</small><h3>GlowUS</h3>
 <p>AI 직원에게 역할과 권한을 주고, 주문 접수부터 검수까지 연결해 보세요.</p>
 <b>AI 직원 설계하기 ${arrow}</b></div></a>
 <a href="academy/among.html"><img loading="lazy" src="assets/among.webp" alt=""><div><small>초·중학생용 코딩 앱</small><h3>에이몽</h3>
 <p>블록으로 로켓을 움직이고 같은 동작을 순서도와 파이썬으로 비교해 보세요.</p>
 <b>앱과 소개 영상 보기 ${arrow}</b></div></a>
 </div></section>`;
}
function glowLab(){
 return `<section class="wrap glow-area" id="glowus">
 <div class="glow-main">
 <div class="glow-copy"><small>U:ABLE　/　AI WORKSPACE</small><h2>GlowUS</h2>
 <h3>나만의 AI 팀을 운영하는 작업 공간</h3>
 <p>GlowUS는 U:ABLE Labs가 개발한 AI 에이전트 제작·운영 시스템입니다. 직원마다 이름과 역할을 부여하고, 기억할 정보와 도구 권한을 정해 업무를 연결합니다. 대표는 업무 범위를 정하고 중요한 결정을 직접 내립니다.</p>
 <p>1인 창업 수업 예시로 도자기 공방에서 받은 주문을 처리해 보세요. 사진이 빠지거나 근거 없는 문구가 들어오면 누구에게 돌려보내야 할까요?</p>
 <div class="glow-out">${glowLink('GlowUS 열기')}<a href="academy/glowus.html#designer">직원 설계하기 ↓</a></div></div>
 <div class="order-sim">
 <div class="order-name"><b>도자기 공방 · 주문 #017</b><small>모의 실습</small></div>
 <p>“흰 머그잔의 소개 페이지를 만들어 주세요. 가격은 18,000원이고 주문 후 3일 이내에 발송합니다.”</p>
 <div class="filters" role="group" aria-label="주문 조건">${['사진 누락','배송 문구 오류','자료 정상'].map((x,i)=>`<button data-order="${i}" aria-pressed="${!i}">${x}</button>`).join('')}</div>
 <div class="order-status" aria-live="polite">${orderProgress(0)}</div>
 <button class="signoff" disabled>사진을 확인해야 승인할 수 있어요</button>
 <small>교육용 시뮬레이션입니다. GlowUS 계정에 연결하거나 고객에게 전송하지 않습니다.</small></div>
 </div>
 ${roleForm()}
 <div class="guide-label"><h3>GlowUS에서 직접 시작하려면</h3>${glowLink('권한과 보안 안내','docs/security')}</div>
 <div class="glow-guides">${glowDocs.map(([path,title,body],i)=>`<a href="${glowBase}docs/${path}" target="_blank" rel="noopener noreferrer"><small>0${i+1}　/　공식 문서 ↗</small><b>${title}</b><p>${body}</p></a>`).join('')}</div>
 <div class="center">${btn('1인 창업가 16주 과정','href="#/agents/founder"')} ${btn('직장인 8주 과정','href="#/agents/office"','outline')}</div>
 </section>`;
}
function orderProgress(mode){
 const steps=[
 ['영업',mode===0?'제품 사진 요청 초안 작성':'상품 사진과 판매 조건 확인'],
 ['제작',mode===1?'“내일 도착” 문구를 초안에 추가':'“3일 이내 발송”으로 초안 작성'],
 ['검수',mode===1?'도착일 근거가 없어 제작 담당에게 반려':'가격과 발송 조건이 원문과 일치'],
 ['운영',mode===3?'승인 기록 저장 · 모의 납품 완료':'대표가 확인할 납품본 준비']
 ];
 const until=[0,2,3,3][mode];
 return steps.map(([name,text],i)=>{
  const state=i>until?'대기':i===until&&mode<2?'보류':i===3&&mode===2?'승인 요청':'완료';
  return `<div><b>${name}</b><span>${i>until?'이전 단계 확인 중':text}</span><small data-state="${state}">${state}</small></div>`;
 }).join('');
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-order],.signoff');
 if(!button)return;
 const mode=Number(button.dataset.order??3);
 const panel=button.closest('.order-sim');
 if(mode<3)markFilter(button);
 $('.order-status',panel).innerHTML=orderProgress(mode);
 const sign=$('.signoff',panel);
 sign.disabled=mode!==2;
 sign.textContent=['사진을 확인해야 승인할 수 있어요','배송 문구를 고친 뒤 승인하세요','대표로서 납품 승인하기','승인 완료 · 다른 조건도 시험해 보세요'][mode];
});


const roleTemplates=[
 ['영업','신규 주문에서 품명·수량·가격·사진을 확인한다.','고객이 승인한 상품 정보와 요청 날짜','주문서와 첨부 자료 읽기','빠진 정보가 있으면 질문 초안만 작성하고 고객에게 보내기 전에 대표에게 확인받는다.','주문 요약과 추가 확인 목록'],
 ['제작','승인된 사진과 사양으로 상품 소개 페이지 초안을 만든다.','브랜드 문체, 상품 사양, 최종 수정 요청','승인된 이미지와 작업 문서만 편집','자료에 없는 품질·가격·배송 약속은 추가하지 않는다. 게시 전 검수 담당에게 넘긴다.','소개 페이지 초안과 사용한 자료 목록'],
 ['검수','제작 문구에 들어간 가격·수량·발송일을 원문과 대조한다.','검수 기준과 반복된 오류 유형','원문과 초안 읽기, 수정 요청 작성','발송일을 도착일로 바꾼 문구는 반려한다. 근거를 찾지 못하면 대표에게 확인을 요청한다.','수정 전후 문구와 원문 근거를 담은 검수표'],
 ['운영','검수를 통과한 주문에 한해 납품 자료를 준비한다.','주문 번호와 최종 승인 상태','완료 목록 조회, 납품 초안 작성','중복 주문은 중단한다. 외부 발송과 결제는 실행하지 않고 대표에게 승인을 요청한다.','납품 대기 목록과 승인 기록']
];
function roleForm(){
 return `<div class="role-design" id="designer">
 <div>${label('AGENT DESIGN')}<h3>나의 첫 AI 직원 설계하기</h3>
 <p>맡길 역할을 고르고 직원에게 이름을 붙여 보세요. 설계서를 복사해 GlowUS에서 에이전트를 만들 때 활용할 수 있습니다.</p>
 <label>직원 이름<input aria-label="직원 이름" maxlength="22" placeholder="예시 이름 · 하늘" autocomplete="off"></label>
 <div class="filters" role="group" aria-label="AI 직원 역할">${roleTemplates.map(([title],i)=>`<button data-role-choice="${i}" aria-pressed="${!i}">${title}</button>`).join('')}</div>
 </div><div class="role-sheet"><div class="role-text">${roleText(0)}</div><button data-action="copy">설계서 복사</button></div></div>`;
}
function roleText(i){
 return roleTemplates[i].map((v,j)=>`<div><b>${['담당','할 일','기억할 내용','도구 권한','멈출 조건','결과물'][j]}</b><span>${!j?'<strong class="role-name">하늘</strong> · ':''}${v}</span></div>`).join('');
}
function updateName(){
 $('.role-name').textContent=$('.role-design input').value.trim()||'하늘';
}
document.addEventListener('input',e=>{if(e.target.closest('.role-design')){updateName();$('.role-sheet button').textContent='설계서 복사'}});
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-role-choice]');
 if(!button)return;
 markFilter(button);
 $('.role-text').innerHTML=roleText(Number(button.dataset.roleChoice));
 $('.role-sheet button').textContent='설계서 복사';
 updateName();
});

function learningGuide(){
 const groups=[['전체',agentCourses.map(c=>c.id)],...audienceGroups];
 const clockIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
 return `<section class="wrap course-guide" id="paths" aria-labelledby="course-heading">
 ${label('NEXT:LAB　/　COURSES')}<h2 id="course-heading">AI 에이전트 교육과정</h2>
 <div class="course-tabs" role="group" aria-label="대상별 과정 보기">${groups.map(([title,ids],i)=>
  `<button aria-pressed="${!i}" data-audience="${ids.join(' ')}">${title}<small>${ids.length}</small></button>`).join('')}</div>
 <div class="course-shelf">${agentCourses.map((c,i)=>`<a class="course-card" href="#/agents/${c.id}" data-id="${c.id}">
 <div class="course-shot">${coursePhoto(c,false,i===0)}</div>
 <div class="course-copy">
 <small>${c.name}</small>
 <h3>${c.agent}</h3><p>${c.summary}</p>
 <div class="course-info"><span>${clockIcon}${c.rows.length}주 · 주 1회 ${c.dur}분</span><b>과정 보기 ${arrow}</b></div>
 </div></a>`).join('')}</div>
 <p class="lab-credit">수업을 설명하기 위해 AI로 만든 이미지입니다.</p></section>`;
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-audience]');
 if(!button)return;
 markFilter(button);
 const ids=button.dataset.audience.split(' ');
 for(const card of $$('.course-card'))card.hidden=!ids.includes(card.dataset.id);
});

function teachingExamples(){
 return `<section class="wrap study-stages" id="mission">
 <div class="section-top"><div>${label('OUR APPROACH')}<h2>내가 만든 AI를 어떻게 믿을 수 있을까요?</h2></div></div>
 <div class="study-method">
 <figure><img src="assets/classroom/seniorclass.webp" srcset="assets/classroom/seniorclass-sm.webp 720w, assets/classroom/seniorclass.webp 1320w" sizes="(max-width:940px) 92vw, 625px" loading="lazy" width="1320" height="880" alt="스마트폰으로 음성 입력을 배우는 시니어와 강사"><figcaption>AI로 만든 수업 예시</figcaption></figure>
 <div><small>실버세대 수업 예시　/　나들이 도우미</small>
 <h3>“수요일에 복지관에 가도 될까?”</h3>
 <p>운영 시간을 잘 읽어 주는 도우미라도 임시 휴관을 놓치면 헛걸음을 하게 됩니다. 수업에서는 조건을 바꿔 가며 답이 달라져야 하는 이유를 찾습니다.</p>
 <ol><li><b>01</b><div>필요한 정보 정하기<p>방문 날짜와 운영 시간, 예약 조건을 큰 글씨로 표시합니다.</p></div></li>
 <li><b>02</b><div>예외를 넣어 시험하기<p>안내문에 임시 휴관일을 넣고 기존 일정을 보류하는지 살핍니다.</p></div></li>
 <li><b>03</b><div>스스로 판단하고 설명하기<p>원문에서 근거를 찾고 가족에게 보낼 문장을 직접 고칩니다.</p></div></li></ol>
 <a class="lesson-link" href="#/agents/senior">나들이 도우미 체험하기 ${arrow}</a></div></div></section>`;
}
const teamCases=[
 ['고객 응대','고객이 보낸 요청을 읽고, 담당자가 무엇부터 확인해야 할까요?','개인정보를 지운 예시 문의를 배송·변경·기타로 분류합니다. 주문 번호가 없으면 답변을 확정하지 않고 확인 질문을 만듭니다.','문의 분류표와 담당자 검토용 답변 초안','유형을 잘못 분류한 건수와 누락된 질문 수'],
 ['회의 관리','회의에서 결정한 일이 다음 주에도 그대로 남아 있다면?','모의 회의록에서 할 일과 담당자, 기한을 추출합니다. 담당자가 없거나 취소된 업무는 등록 전 확인 목록으로 보냅니다.','담당자별 업무 목록과 예외 처리 기록','중복 등록 건수와 담당자가 빠진 업무 수'],
 ['사내 지식','신입 직원이 서로 다른 버전의 업무 지침을 발견했다면?','문서의 개정일과 적용 부서를 대조합니다. 내용이 충돌하면 두 근거를 함께 표시하고 담당자가 정리하도록 요청합니다.','출처와 확인 질문을 함께 보여 주는 업무 코치','출처가 빠진 답변 수와 구버전 인용 건수']
];
function teamDetails(i){
 const [,q,task,output,measure]=teamCases[i];
 return `<h3>${q}</h3><p>${task}</p><dl><dt>결과물</dt><dd>${output}</dd><dt>평가 기준</dt><dd>${measure}</dd></dl>`;
}
function companyClass(){
 return `<section class="wrap team-class" id="business">
 ${intro('FOR TEAMS','우리 팀의 업무로 설계하는 기업교육')}
 <div class="study-method"><figure><img loading="lazy" width="1320" height="880" src="assets/classroom/team.webp" srcset="assets/classroom/team-sm.webp 720w, assets/classroom/team.webp 1320w" sizes="(max-width:940px) 92vw, 625px" alt="업무 절차를 카드로 정리하는 팀 워크숍"><figcaption>AI로 만든 워크숍 예시</figcaption></figure>
 <div><div class="filters" aria-label="기업교육 예시 선택" role="group">${teamCases.map(([name],i)=>`<button data-team-case="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
 <div class="team-output" aria-live="polite">${teamDetails(0)}</div>
 <button class="action" data-team-contact>기업교육 문의<span>${arrow}</span></button></div></div>
 <div class="team-process">${[['교육 상담','참여 인원과 경험, 줄이고 싶은 반복 업무를 정합니다.'],['실습 설계','민감한 정보를 뺀 예시 자료와 사람의 승인 기준을 정합니다.'],['제작과 검증','팀별로 시제품을 만들고 잘못 처리한 사례를 기록합니다.'],['적용 계획','실무에 적용하기 전 담당자와 재검토 일정을 정합니다.']].map(([x,y],i)=>`<div><b>0${i+1}　${x}</b><p>${y}</p></div>`).join('')}</div>
 </section>`;
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-team-case],[data-team-contact]');
 if(!el)return;
 if(el.hasAttribute('data-team-contact')){
  const topic=$('[data-team-case][aria-pressed=true]').textContent;
  popup('기업교육 문의',consultation('기업교육 · '+topic),'call-box');
 }else{
  markFilter(el);
  $('.team-output').innerHTML=teamDetails(Number(el.dataset.teamCase));
 }
});
function academyFaq(){
 const items=[
 ['코딩 경험이 없어도 시작할 수 있나요?','처음에는 종이 카드나 표로 규칙을 만들어 봅니다. 어린이는 에이몽에서 블록으로 순서를 표현할 수 있고, 성인은 익숙한 업무를 단계별로 쪼개는 것부터 시작할 수 있습니다.'],
 ['학교 과제나 회사 자료를 가져가야 하나요?','첫 상담은 만들고 싶은 결과물 한 가지면 충분합니다. 수업 예시에는 가상 일정, 모의 주문, 공개 자료를 사용합니다. 실명이나 연락처, 고객 원본과 회사 내부 자료는 보내지 마세요.'],
 ['11개 과정을 모두 수강해야 하나요?','각 과정은 독립적입니다. 주 1회씩 8~16주로 구성되며, 120회는 11개 과정의 수업을 합한 횟수입니다. 관심 분야와 경험을 기준으로 선택하세요.'],
 ['아이의 성장은 어떻게 확인할 수 있나요?','처음 만든 규칙, 실패한 상황, 수정한 결과를 함께 비교합니다. 아이가 낯선 조건에서 다시 실행하고 바꾼 이유를 설명할 수 있는지가 중요한 기준입니다.'],
 ['GlowUS에서 바로 에이전트가 생성되나요?','이 페이지의 체험은 예시 자료로 동작하는 모의 실습입니다. 실제 에이전트는 GlowUS에서 직접 만듭니다. 계정과 이용 조건은 공식 사이트에서 확인해 주세요.'],
 ['대면 수업의 강사와 준비물은 어떻게 확인하나요?','희망 과정과 수강 시기를 알려 주시면 담당 강사와 수업 방식, 강의실, 개인 기기와 계정 준비 여부를 확인할 수 있습니다.'],
 ['수강료와 모집 일정은 어디서 확인하나요?',`수강 상담에서 과정을 고르고 희망 시간과 문의 항목을 선택하세요. ${mainPhone} 또는 ${mainEmail}로 과정 개설 여부와 비용을 문의할 수 있습니다.`]
 ];
 return `<section class="wrap faq academy-faq" id="questions"><div>${label('BEFORE YOU VISIT')}<h2>등록 전 궁금한 점</h2>
 <figure><img src="assets/classroom/advisor-sm.webp" srcset="assets/classroom/advisor-sm.webp 720w, assets/classroom/advisor.webp 1320w" sizes="(max-width:820px) 90vw, 460px" alt="학부모와 학생이 상담을 받는 장면" width="720" height="480" loading="lazy"><figcaption>AI로 만든 상담 예시</figcaption></figure>${callBtn}</div>
 <div>${items.map(([q,a],i)=>group(q,`<p>${a}</p>`,!i)).join('')}</div></section>`;
}
function aboutAcademy(){
 return `<section class="banner about-hero">
 <div class="wrap">${label('NEXT:LABS　/　ACADEMY')}<h1>내가 만드는 AI, <br>내가 정하는 일의 방식</h1>
 <p>초등학생의 첫 로봇부터 1인 기업의 AI 직원까지. <br>강남 NEXT:LABS에서 직접 설계하고 시험하며 <br>내 생활과 일에 쓰는 에이전트를 만듭니다.</p>
 <div class="actions">${btn('수업 들여다보기',`href="${academyLink('classroom')}"`,'white')}${btn('제공 서비스',`href="${academyLink('services')}"`,'glass')}</div></div>
 <small class="photo-caption">AI로 만든 강의 예시</small></section>
 <div class="wrap class-facts">
 ${[['독립 교육과정',agentCourses.length,'개'],['전체 수업 합계',agentCourses.reduce((n,c)=>n+c.rows.length,0),'회'],['과정별 기간','8–16','주'],['주 1회 수업 시간','60–120','분']].map(([x,n,u])=>`<div><b>${n}<small>${u}</small></b>${x}</div>`).join('')}</div>
 <section class="wrap ac-index">${intro('EXPLORE','아카데미 둘러보기')}<div>${academyDirectory.slice(1).map(([key,title,desc])=>`<a href="${academyLink(key)}"><b>${title} ${arrow}</b><p>${desc}</p></a>`).join('')}</div></section>`;
}


const academyNotes={
 'teacher.asp':['강사 안내','관심 과정과 희망 개강일을 기준으로 담당 강사와 수업 방식을 문의해 주세요.','담당 강사의 실무 분야','실습 질문과 피드백 방식','개인 과제와 팀 프로젝트의 비중'],
 'facility.asp':['교육 환경','방문 전 강남 캠퍼스의 강의실과 실습 준비물을 확인해 주세요.','수업이 열리는 층과 강의실','개인 노트북 지참 여부','필요한 프로그램과 계정'],
 'history.asp':['아카데미 연혁','현재 공개된 연혁 자료가 없습니다. 학원의 교육 방향과 수업 예시를 소개합니다.'],
 'press.asp':['언론 보도','현재 게시된 보도 자료가 없습니다. 아카데미와 교육 분야를 확인하실 수 있습니다.'],
 'cooperation.asp':['기업 제휴','기업과 함께할 프로젝트나 임직원 교육에 대해 상담해 보세요.','협력하려는 기술 분야','참여 인원과 일정','기대하는 결과물과 활용 계획'],
 'system.asp':['취업 준비','지원하려는 직무에 맞춰 나의 프로젝트를 설명하는 연습을 해 보세요.','해결하려던 문제를 한 문장으로 정리하기','직접 맡은 기능과 기술을 구분하기','작동 화면과 개선 과정을 기록하기'],
 'korea_recruit.asp':['채용 안내','현재 공개된 추천 채용 공고가 없습니다. 포트폴리오 준비를 위한 프로젝트 예시를 살펴보세요.'],
 'job_list.asp':['취업 현황','현재 공개된 취업 통계가 없습니다. 직무별 준비 과정을 다룬 가상 인터뷰를 살펴보세요.']
};
function academyPage(path){
 if(path===academyUrl)return aboutAcademy();
 if(path.endsWith('location.asp'))return `<div class="location-head wrap">${label('VISIT NEXT:LABS')}<h1>오시는 길</h1></div>${campus()}${faqSection()}`;
 const [title,desc,...items]=academyNotes[path.split('/').at(-1)]||[];
 if(!title)return aboutAcademy();
 const career=path.includes('/job/');
 const art={'teacher.asp':'board','facility.asp':'lecture','cooperation.asp':'team','system.asp':'present'}[path.split('/').at(-1)];
 const next=career?['프로젝트 예시','/portfolio']:path.endsWith('cooperation.asp')?['기업 맞춤 교육',menu[7][1]]:['아카데미',academyUrl];
 return banner(career?'CAREER':'ACADEMY',title,desc+(art?'<br><small>AI로 만든 수업 예시 이미지</small>':''),art?'classroom/'+art:'feature2',btn(next[0],`href="#${next[1]}"`,'white')+callBtn)+
 (items.length?`<section class="wrap related">${intro('CHECKLIST',career?'포트폴리오 체크리스트':'상담 전 확인할 내용')}<ol>${items.map((item,i)=>`<li><small>0${i+1}</small>${item}</li>`).join('')}</ol></section>`:'')+
 (career?showcase():campus());
}

function legacyAcademyUrl(path){
 if(path==='/among')return academyLink('among');
 if(path==='/2025/academy/location.asp')return academyLink('campus');
 if(path===academyUrl)return academyLink('index');
 if(!path.startsWith(academyUrl+'?section='))return '';
 const key=path.split('=')[1];
 if(key==='designer')return academyLink('glowus')+'#designer';
 return academyLink([...academyDirectory,...servicePages].some(([id])=>id===key)?key:'index');
}
function academyContent(key){
 if(key==='index')return aboutAcademy();
 const renderers={mission:teachingExamples,classroom:classGallery,services:academyServices,paths:learningGuide,
  lesson:sampleLesson,business:companyClass,questions:academyFaq,campus,glowus:glowLab,among:kidsCoding};
 const service=servicePages.find(([id])=>id===key);
 const title=(service||academyDirectory.find(([id])=>id===key))[1];
 const trail=service?'<a href="academy/services.html">제공 서비스</a> / ':'';
 return `<div class="wrap ac-crumbs"><a href="academy/index.html">아카데미</a> / ${trail}<h1>${title}</h1></div>
 ${renderers[key]()}
 <div class="wrap ac-return">${btn(service?'제공 서비스 모두 보기':'아카데미 홈',service?'href="academy/services.html"':'href="academy/index.html"','outline')}${callBtn}</div>`;
}
