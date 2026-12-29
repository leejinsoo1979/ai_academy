# NEXT:LABS | AI · IT 아카데미

압축을 푼 뒤 index.html을 브라우저로 열면 됩니다. 설치나 서버 실행은 필요하지 않습니다. 사이트를 옮길 때는 assets 폴더와 HTML, CSS, JS 파일을 함께 복사하세요.

## 구성

- index.html에 화면 뼈대와 아이콘을 넣었습니다.
- menu.js에 상단 메뉴와 교육과정 이름, 이동 경로를 정리했습니다.
- app.js가 메뉴와 페이지, 상담 양식의 동작을 제어합니다. 주소에서 # 다음 부분이 내부 페이지 경로입니다.
- intro.js와 intro.css는 첫 화면의 스크롤 전환과 달리기 애니메이션을 담당합니다. 네 장면을 스크롤, 좌우 방향키, 가로 스와이프 또는 하단 버튼으로 선택할 수 있습니다. 동작 줄이기 설정을 사용하면 정지 상태로 시작합니다.
- assets/run에 네 장의 생성 배경과 Blender로 렌더링한 여우의 24프레임 WebP 시트, 장면 썸네일, Archivo Black 글꼴과 라이선스를 담았습니다.
- style.css에 PC·태블릿·모바일별 레이아웃이 있습니다.
- assets에 생성한 WebP 이미지 36개와 Pretendard 가변 글꼴 및 라이선스를 담았습니다.
- desktop.jpg와 mobile.jpg는 첫 화면, career-preview.jpg와 career-mobile.jpg는 마지막 장면, interview-preview.jpg는 인터뷰 미리보기입니다.
- image-prompts.md에는 인물 사진을 제작할 때 사용한 프롬프트와 각 이미지의 위치가 있습니다.

## 데모 범위

첫 화면은 [Scrolltide Earshot](https://www.scrolltide.co/templates/earshot)의 공개 데모를 참고해 새 그래픽과 코드로 구현했습니다. 교육과정과 하위 메뉴는 [코리아AI아카데미](https://www.koreaisacademy.com/)를 참고했습니다. 하위 상세 화면은 공통 템플릿을 사용하며 과정 설명, 지원 혜택, 모집 정보, 제휴사 표기, 인물과 후기, 프로젝트 등은 시연용입니다. 실제 등록 정보나 실시간 일정으로 사용할 수 없습니다.

정규과정 검색은 브라우저에서 교육과정 목록을 검색합니다. 자동 번역과 AI 상담은 연결하지 않았습니다. 상담과 방문 예약은 화면에서만 동작하며 입력한 정보는 수집하지 않습니다. 결제 기능은 연결하지 않았습니다. 대표번호는 1599-6637입니다. 지점별 직통전화와 카카오톡 링크는 원본 기관으로 연결됩니다.

운영용으로 전환할 때는 기관명과 연락처, 홍보 문구, 운영 정보 및 실사례를 확인하고 상담 접수 및 결제 서비스를 연결하세요.

## 에이몽 어린이 블록 코딩

메인 메뉴에서 에이몽을 선택하거나 `#/among` 주소를 열면 [에이몽](https://a-mong.vercel.app/)과 [우주로 떠나는 로켓](https://a-mong.vercel.app/editor?lesson=0) 수업을 새 창에서 열 수 있습니다. 로고와 캐릭터는 에이몽 홈페이지의 `art/among-compact-cream.svg`와 `art/monkey.png`를 사용했습니다.
