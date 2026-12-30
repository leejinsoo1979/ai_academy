'use strict';

const courseById=new Map(agentCourses.map(c=>[c.id,c]));
const audienceGroups=[
 ['초등학생',['path','city']],
 ['중학생',['m1','m2','m3']],
 ['고등학생 · 대학생',['newsroom','research']],
 ['직장인 · 창업가',['office','founder']],
 ['중장년 · 실버',['mentor','senior']],
];
const labGroups=[
 ['추천',['path','m2','founder']],
 ...audienceGroups,
 ['전체 '+agentCourses.length+'개',agentCourses.map(c=>c.id)]
];
let labGroup=0;
const labCatalog=agentCourses.map(c=>[c.name+' · '+c.agent,'/agents/'+c.id,'AI 에이전트',c.keywords+' '+c.mission+' '+c.tools]);
const courseTitle=c=>c.name+' · '+c.agent;
const photoId=c=>c.id==='m2'?'middle':c.id;
function coursePhoto(c,large=false,priority=false){
 const asset='assets/lab/'+photoId(c);
 return `<img src="${asset}-sm.webp" srcset="${asset}-sm.webp 600w, ${asset}.webp 1280w"
 sizes="(max-width: 700px) 92vw, ${large?'(max-width: 1440px) 54vw, 740px':'(max-width: 1080px) 46vw, 440px'}"
 width="1280" height="853" alt="${c.alt}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
}
function labTiles(){
 const ids=labGroups[labGroup][1];
 return ids.map((id,i)=>{
  const c=courseById.get(id);
  return `<a class="lab-tile" href="#/agents/${c.id}">
   ${coursePhoto(c,ids.length===2||(!i&&ids.length===3))}
   <span class="lab-tag">${c.name}</span>
   <div><small>주 1회 · ${c.rows.length}주</small><h3>${c.agent}</h3></div><i>${arrow}</i></a>`;
 }).join('');
}
function agentExplorer(){
 return `<section class="wrap agents" aria-labelledby="agents-title">
 <div class="section-top"><div>${label('NEXT:LAB　/　AI AGENTS')}<h2 id="agents-title">내가 만드는 첫 AI 에이전트</h2></div>${finder('중학생, 1인 창업, 에이전트')}</div>
 <p class="note">관심 있는 과정을 골라 보세요. 상황을 바꾸며 에이전트의 판단을 시험하고, 주차별 실습을 살펴볼 수 있어요.</p>
 <div class="filters lab-filters" role="group" aria-label="대상별 과정 선택">${labGroups.map(([name],i)=>`<button data-lab-group="${i}" aria-pressed="${i===labGroup}">${name}</button>`).join('')}</div>
 <div class="lab-tiles" aria-live="polite">${labTiles()}</div>
 <div class="lab-credit">수업을 설명하기 위해 AI로 만든 이미지입니다.</div>
 </section>`;
}
function labAnswer(c,index=0){
 const [title,text]=c.demo[3][index];
 return `<small>예상 응답</small><h3>${title}</h3><p>${text}</p>`;
}
function labDemo(c){
 const [title,scenario,options]=c.demo;
 return `<section class="wrap lab-sim">
 <div>${label('TRY IT')}<h2>${c.q}</h2><p>조건을 하나씩 바꿔 보세요. 같은 문제를 두고 어떤 선택을 하는지 비교할 수 있어요.</p>
 <small>수업용 예시로 미리 구성한 모의 실습입니다.</small></div>
 <div class="sim-box"><h3>${title}</h3><p>${scenario}</p>
 <div class="filters" role="group" aria-label="상황 바꾸기">${options.map((text,i)=>`<button data-condition="${i}" aria-pressed="${!i}">${text}</button>`).join('')}</div>
 <div class="sim-answer" aria-live="polite" aria-atomic="true">${labAnswer(c)}</div></div>
 </section>`;
}
function labCourse(c){
 const count=c.rows.length;
 return `<article class="lab-page" data-course="${c.id}">
 <div class="wrap lab-cover">
 <div><a class="lab-back" href="academy/paths.html">←　전체 과정 보기</a>
 ${label(c.name+'　/　'+count+'주 · 주 1회 '+c.dur+'분')}
 <h1>${c.agent}</h1><p>${c.mission}</p>
 <div class="lab-buttons"><button class="action" data-lesson=".lab-sim">실습해 보기<span>↓</span></button>
 <button class="action outline" data-lesson=".lab-plan">주차별 수업<span>↓</span></button></div></div>
 <figure>${coursePhoto(c,true,true)}<figcaption>AI로 만든 수업 예시</figcaption></figure></div>
 ${labDemo(c)}
 <section class="wrap lab-plan">
 <aside>${label('CURRICULUM')}<h2>${count}주 동안 만들 작품</h2><p>${c.outcome}</p>
 <dl>${[['시작 과제',c.level[0]],['기초 실습',c.level[1]],['심화 실습',c.level[2]],['준비물',c.tools]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <button class="action" data-action="call">수강료 · 개강일 문의<span>${arrow}</span></button></aside>
 <div class="week-list"><button data-expand>모두 펼치기　＋</button>
 ${c.rows.map(([goal,action,work,check],i)=>group(`<span><small>${i+1}주차</small>${goal}</span>`,
 `<p>${action}</p><dl><div><dt>결과물</dt><dd>${work}</dd></div><div><dt>확인 기준</dt><dd>${check}</dd></div></dl>`,!i)).join('')}</div>
 </section>
 <section class="wrap lab-proof"><div>${label('FINAL TEST')}<h2>마지막 실습</h2><p>${c.test}</p></div>
 <div>${label('GROUND RULES')}<h2>수업에서 지킬 약속</h2><p>${c.control}</p></div></section>
 <div class="wrap lab-end">${btn('다른 과정 보기','href="academy/paths.html"','outline')}${['path','city','m1','m2','m3'].includes(c.id)?btn('에이몽 코딩 앱','href="academy/among.html"'):''}${['office','founder','mentor','research'].includes(c.id)?btn('GlowUS 체험',`href="${academyLink('glowus')}"`,'outline'):''}${callBtn}</div>
 </article>`;
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button');
 if(!el)return;
 const data=el.dataset;
 if('labGroup' in data){
  labGroup=Number(data.labGroup);
  markFilter(el);
  $('.lab-tiles').innerHTML=labTiles();
 }
 if(data.lesson)focusSection($(data.lesson));
 if('condition' in data){
  markFilter(el);
  $('.sim-answer').innerHTML=labAnswer(courseById.get($('.lab-page').dataset.course),Number(data.condition));
 }
 if('expand' in data){
  const weeks=$$('.week-list details');
  const expand=weeks.some(week=>!week.open);
  weeks.forEach(week=>week.open=expand);
 }
});
document.addEventListener('toggle',e=>{
 if(e.target.matches('.week-list details'))$('[data-expand]').textContent=$('.week-list details:not([open])')?'모두 펼치기　＋':'모두 접기　−';
},true);
