# NEXT:LABS | AI · IT 아카데미

압축을 푼 뒤 index.html을 브라우저로 열면 됩니다. 설치나 서버 실행은 필요하지 않습니다. 사이트를 옮길 때는 assets와 academy 폴더 및 HTML, CSS, JS 파일을 함께 복사하세요.

## 구성

- index.html에 화면 뼈대와 아이콘을 넣었습니다.
- menu.js에 전체 메뉴와 교육과정 이름, 이동 경로를 정리했습니다.
- app.js가 메뉴와 페이지, 상담 메모의 동작을 제어합니다. 주소에서 # 다음 부분이 내부 페이지 경로입니다.
- intro.js와 intro.css는 첫 화면의 달리기 애니메이션을 담당합니다. 가로로 드래그하거나 A·D 키를 누르면 시점이 바뀌고 손을 떼면 그대로 유지됩니다. 정면으로 버튼이나 Esc 키로 초기 시점으로 돌아갑니다. 세로 스크롤, 좌우 방향키 또는 하단 버튼으로 장소를 선택합니다. 자동 전환을 켜면 6.4초마다 장소가 바뀝니다. 기기의 동작 줄이기 설정을 사용하면 정지 상태로 시작합니다.
- assets/run에 네 장소의 배경과 길가 소품, Blender로 렌더링한 여우의 후면과 좌우 24도·48도·74도 동작 시트, 장면 썸네일, Archivo Black 글꼴과 라이선스를 담았습니다.
- style.css에 PC·태블릿·모바일별 레이아웃이 있습니다.
- assets에 생성한 WebP 이미지 36개와 Pretendard 가변 글꼴 및 라이선스를 담았습니다.
- desktop.jpg와 mobile.jpg는 첫 화면, fox-preview.jpg는 여우의 옆모습, career-preview.jpg와 career-mobile.jpg는 마지막 장면, interview-preview.jpg는 인터뷰 미리보기입니다.
- image-prompts.md에는 인물 사진을 제작할 때 사용한 프롬프트와 각 이미지의 위치가 있습니다.

## 데모 범위

첫 화면은 [Scrolltide Earshot](https://www.scrolltide.co/templates/earshot)의 공개 데모를 참고해 새 그래픽과 코드로 구현했습니다. 교육과정과 하위 메뉴는 [코리아AI아카데미](https://www.koreaisacademy.com/)를 참고했습니다. 교육과정, 학습 계획, 프로젝트, 인터뷰와 인물은 예시입니다. 개강 여부와 비용은 대표번호 1599-6637로 문의하도록 안내합니다. 홈페이지의 검색 엔진 수집을 허용하며, 대표 URL과 공유용 이미지 및 학원 정보를 index.html에서 지정합니다. 호스팅 주소가 바뀌면 URL을 함께 수정하세요.

## 이용 방법

- `#/curriculum`에서 분야를 고르거나 한글·영문 과정명을 검색합니다. 일부 영어 검색어에는 한국어 과정명을 연결했습니다.
- `#/boot`에서 국비지원 과정을 분야별로 찾고 `#/portfolio`에서 예시 프로젝트의 실습 과제와 관련 과정을 확인합니다.
- 과정 상세 또는 상단 수강 상담에서 문의 항목과 희망 시간을 선택하면 전화 상담 메모와 admin@uable.co.kr로 보낼 메일 초안이 만들어집니다. 방문자가 메일 앱에서 직접 발송합니다. 사이트는 입력값을 서버에 전송하지 않습니다.
- 온라인 접수, 방문 예약 및 결제 시스템은 연결되어 있지 않습니다.

## 아카데미와 제공 서비스

아카데미 드롭다운의 9개 항목은 각각 독립된 HTML 문서입니다. `academy/services.html`에서 GlowUS와 에이몽의 상세 페이지를 엽니다. 이전 해시 주소도 해당 문서로 이동합니다.

문서 공통 템플릿은 index.html이며 메뉴·요약 정보는 menu.js의 academyDirectory 및 servicePages에서 관리합니다. 변경 후 `node build-academy.cjs`로 academy 폴더의 HTML 11개를 갱신합니다. 페이지별 화면과 상호작용은 academy.js와 app.js에서 관리합니다.

`academy.js`에서 아카데미와 강남 캠퍼스 안내를 관리합니다. `academy/lesson.html`의 수업 체험은 선택한 재료에 따라 추가로 필요한 재료가 적은 순서로 메뉴를 정렬합니다. 재료 선택은 서버로 전송하지 않습니다. 상단 연출 이미지는 생성한 가상 인물이며 실제 강사진이나 교실 사진이 아닙니다.

- `academy/classroom.html`에서 여섯 가지 수업을 비교할 수 있습니다. 이미지 파일은 assets/classroom에 있고 제작 문구는 image-prompts.md에 있습니다.
- `academy/glowus.html`의 주문 처리는 교육용 시뮬레이션입니다. 직원 설계서는 브라우저에서 작성해 복사합니다. 계정 생성, 외부 전송, 납품이나 결제는 실행하지 않습니다. 실제 제품은 [GlowUS](https://glowus.app/)와 [공식 가이드](https://glowus.app/docs/getting-started)에서 확인할 수 있습니다.
- 과정 찾기는 11개 과정의 사진, 대상, 결과물과 수업 시간을 카드로 보여 줍니다. 대상별로 좁혀 보거나 카드에서 실습과 수준별 과제로 이동할 수 있습니다. 기업교육 시나리오와 수업 갤러리 설명은 academy.js에서 수정합니다.

## 에이몽 어린이 블록 코딩

아카데미 메뉴에서 제공 서비스를 선택하고 초·중학생용 코딩 앱 에이몽을 열거나 `academy/among.html` 주소를 열면 [에이몽](https://a-mong.vercel.app/)과 [우주로 떠나는 로켓](https://a-mong.vercel.app/editor?lesson=0) 수업을 새 창에서 열 수 있습니다. 로고와 캐릭터는 에이몽 홈페이지의 `art/among-compact-cream.svg`와 `art/monkey.png`를 사용했습니다.


## NEXT:LAB 에이전트 과정

- 홈페이지의 AI 에이전트 메뉴 또는 `#/agents`에서 11개 과정을 찾습니다. `#/agents/m2`와 `#/agents/founder`처럼 각 과정을 직접 열 수 있습니다.
- courses.js에 11개 과정의 주차별 실습 120회와 상황별 응답 예시가 있습니다. 학습자는 과정 하나를 골라 8~16주 동안 주 1회 참여하는 구성입니다. 응답은 모의 실습용으로 미리 작성했습니다.
- lab.js와 lab.css에서 탐색 및 상세 페이지를 구성합니다. assets/lab에는 생성 이미지 11장의 화면 크기별 WebP 파일과 에이몽 홍보 영상이 들어 있습니다. 사진별 생성 문구는 image-prompts.md에 있습니다.
- 에이몽 소개 바로 아래에 있는 영상은 화면에 60% 이상 나타나면 한 번 무음 재생하고 벗어나면 멈춥니다. 동작 줄이기나 데이터 절약을 감지하면 자동 재생을 생략합니다. 소개 영상 보기 버튼을 누르면 소리와 함께 재생됩니다.
