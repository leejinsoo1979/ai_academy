// Academy overview and sample lesson
const academyUrl=menu[4][1];
const academySections=[
 ['교육 방향','mission'],['수업 체험','lesson'],['학습 경로','paths'],['오시는 길','campus']
];
const academyLink=key=>'#'+academyUrl+'?section='+key;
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
const learningPaths=[
 ['among','어린이','블록으로 시작하는 코딩','에이몽에서 로켓이 움직일 순서를 정하고 블록을 연결해 보세요. 같은 동작을 파이썬으로도 볼 수 있어요.','에이몽 만나기','/among'],
 ['dept2','코딩 입문','처음 만드는 프로그램','파이썬으로 조건문과 반복문을 익히고, 자주 쓰는 목록을 정리하는 프로그램을 만들어 보세요.','코딩 기초 과정',departments[2][3]],
 ['dept1','직장인','반복 업무에 AI 활용하기','회의록에서 할 일을 추리고 주간 보고서를 만드는 과정을 자동화해 보세요.','AI 활용 과정',departments[1][3]],
 ['dept6','취업 준비','웹 서비스와 포트폴리오','화면을 만들고 서버와 연결한 뒤, 개발 중 어떤 문제를 어떻게 해결했는지 설명해 보세요.','웹·앱 개발 과정',departments[6][3]]
];
function campus(){
 const map='https://map.naver.com/p/search/'+encodeURIComponent(gangnamAddress.split(',')[0]);
 return `<section class="wrap campus" id="campus">
 <div>${label('GANGNAM CAMPUS')}<h2>강남 캠퍼스</h2>
 <p>방문 전 대표번호로 상담 가능한 시간과 <br>방문하실 층을 확인해 주세요.</p>
 <div class="actions">${btn('네이버 지도에서 보기',`href="${map}" target="_blank" rel="noopener noreferrer" aria-label="네이버 지도에서 주소 검색 (새 창)"`,'white')}</div></div>
 <dl><div><dt>주소</dt><dd><address>${gangnamAddress}</address><button data-action="copy" aria-live="polite">주소 복사</button></dd></div>
 <div><dt>전화 상담</dt><dd><a href="tel:${mainPhone}">${mainPhone} ${arrow}</a></dd></div>
 <div><dt>대표</dt><dd>이진수</dd></div><div><dt>모회사</dt><dd>NEXT : KOREA</dd></div></dl></section>`;
}
function aboutAcademy(){
 return `<section class="banner about-hero">
 <div class="wrap">${label('ABOUT NEXT:LABS')}<h1>처음 쓴 코드가<br>내가 쓰는 서비스로</h1>
 <p>NEXT:LABS는 서울 강남의 AI·IT 아카데미입니다. <br>어린이 블록 코딩부터 개발자를 위한 프로젝트까지, <br>직접 만들면서 기술을 익히는 교육을 지향합니다.</p>
 <div class="actions">${btn('수업 체험하기',`href="${academyLink('lesson')}"`,'white')}${btn('오시는 길',`href="${academyLink('campus')}"`,'glass')}</div></div>
 <small class="photo-caption">AI로 만든 수업 예시 이미지</small></section>
 <nav aria-label="학원 소개 목차" class="about-nav wrap">${academySections.map(([title,key],i)=>`<a href="${academyLink(key)}"><small>0${i+1}</small>${title}</a>`).join('')}</nav>
 <section class="wrap mission" id="mission">
 <div>${label('OUR APPROACH')}<h2>배움의 출발점은<br>생활 속 작은 불편입니다.</h2></div>
 <div><p>매주 반복하는 보고서 작성, 냉장고에 남은 재료로 저녁 메뉴 고르기. NEXT:LABS가 생각하는 좋은 첫 과제는 내가 자주 겪고, 잘 설명할 수 있는 문제입니다.</p>
 <p>먼저 필요한 기능 하나를 만듭니다. 친구나 동료가 직접 써 보면 예상하지 못한 질문이 생깁니다. 그 질문을 바탕으로 코드를 고치고, 왜 그렇게 바꿨는지 자기 말로 설명하는 것까지가 우리의 학습 목표입니다.</p></div></section>
 ${sampleLesson()}
 <section class="wrap paths" id="paths">${intro('LEARNING PATHS','어디서부터 시작할까요?')}
 <div class="path-grid">${learningPaths.map(([art,tag,name,desc,cta,url])=>`<a href="#${url}"><div>${picture(art)}</div><section><small>${tag}</small><h3>${name}</h3><p>${desc}</p><b>${cta} ${arrow}</b></section></a>`).join('')}</div></section>
 ${campus()}
 <section class="wrap faq">${intro('BEFORE YOU VISIT','등록 전 확인할 점')}
 <div>${group('처음 상담할 때 무엇을 준비하면 좋을까요?','<p>지금까지 코딩을 해 본 경험, 만들고 싶은 것 한 가지, 수업에 참여할 수 있는 시간을 정리해 주세요. 자녀의 첫 코딩 수업은 나이와 관심사를 함께 알려 주세요.</p>',true)}
 ${group('담당 강사와 실습 환경은 어떻게 확인하나요?',`<p>희망하는 과정과 수강 시기를 말씀해 주세요. 담당 강사, 수업 방식, 강의실 위치와 개인 노트북 지참 여부를 ${mainPhone}으로 문의할 수 있습니다.</p>`)}
 ${group('국비지원이나 기업교육도 상담할 수 있나요?',`<p>국비지원은 희망 과정과 지원 조건을, 기업교육은 참여 인원과 업무 목표를 기준으로 문의해 주세요.</p>${links([['국비지원 과정','/boot'],['기업 맞춤 교육',menu[7][1]]])}`)}</div></section>`;
}
const academyNotes={
 'teacher.asp':['강사 안내','관심 과정과 희망 개강일을 기준으로 담당 강사와 수업 방식을 문의해 주세요.','담당 강사의 실무 분야','실습 질문과 피드백 방식','개인 과제와 팀 프로젝트의 비중'],
 'facility.asp':['교육 환경','방문 전 강남 캠퍼스의 강의실과 실습 준비물을 확인해 주세요.','수업이 열리는 층과 강의실','개인 노트북 지참 여부','필요한 프로그램과 계정'],
 'history.asp':['아카데미 연혁','현재 공개된 연혁 자료가 없습니다. 학원의 교육 방향과 수업 예시를 소개합니다.'],
 'press.asp':['언론 보도','현재 게시된 보도 자료가 없습니다. 학원 소개와 교육 분야를 확인하실 수 있습니다.'],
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
 const next=career?['프로젝트 예시','/portfolio']:path.endsWith('cooperation.asp')?['기업 맞춤 교육',menu[7][1]]:['학원 소개',academyUrl];
 return banner(career?'CAREER':'ACADEMY',title,desc,'feature2',btn(next[0],`href="#${next[1]}"`,'white')+callBtn)+
 (items.length?`<section class="wrap related">${intro('CHECKLIST',career?'포트폴리오 체크리스트':'상담 전 확인할 내용')}<ol>${items.map((item,i)=>`<li><small>0${i+1}</small>${item}</li>`).join('')}</ol></section>`:'')+
 (career?showcase():campus());
}
