CHO SEONG JIN — PORTFOLIO WEBSITE
Video Editor & Motion Graphic Designer

==================================================
1. 폴더 구성
==================================================
index.html        페이지 구조 (헤더 / HERO / MY PROJECT / ABOUT / WORKS / CONTACT / 푸터 / 프로젝트 팝업)
index.js          진입 스크립트. JSON 데이터를 불러와 프로젝트 카드를 만든 뒤 js/app.js를 로드
mainData.json     메인 화면 "MY PROJECT" 카드 데이터
workData.json     WORKS 섹션 카드 데이터
css/style.css     디자인, 레이아웃, 반응형 규칙, 폰트 선언
js/app.js         모바일 메뉴, 프로젝트 팝업(상세 정보/이전·다음), 스크롤 효과
assets/           이미지, 아이콘
assets/fonts/     사용 폰트 (Montserrat, Pretendard, Freestyle Script)

==================================================
2. 실행 방법
==================================================
이 사이트는 JSON 파일을 fetch로 불러오기 때문에
index.html을 더블클릭(file://)으로 열면 프로젝트 카드가 보이지 않습니다.
반드시 로컬 서버나 배포된 주소에서 확인하세요.

[VS Code에서 확인]
1. VS Code에서 폴더를 엽니다.
2. 확장 프로그램 "Live Server"를 설치합니다.
3. index.html을 열고 우측 하단 "Go Live"를 클릭합니다.

==================================================
3. 동작 순서
==================================================
1) index.html이 index.js를 불러옵니다.
2) index.js가 mainData.json, workData.json을 읽어 카드를 화면에 만듭니다.
3) 카드가 만들어진 뒤 js/app.js를 불러옵니다.
4) app.js가 카드 클릭 시 팝업을 열고, YouTube 영상과 상세 정보를 채웁니다.

※ app.js는 index.html에서 직접 불러오지 않습니다. (index.js가 불러옴)

==================================================
4. 수정 안내
==================================================
[프로젝트 추가 / 수정]
프로젝트 정보는 두 곳에 나뉘어 있으며, 두 곳의 id가 반드시 같아야 합니다.

  (1) 카드 정보 : mainData.json / workData.json
      id, image, category, title, description
      - mainData.json : 메인 화면 카드
      - workData.json : WORKS 섹션 카드

  (2) 팝업 상세 정보 : js/app.js 안의 projects 객체
      title, type, description, video(YouTube embed 주소),
      tags, info, contribution, concept

  예) 새 작품 "sample"을 추가하려면
      - mainData.json / workData.json 에 id가 "sample"인 항목 추가
      - app.js의 projects에 sample: { ... } 추가
      - assets/ 폴더에 카드 이미지 추가

  ※ 팝업의 이전/다음 순서는 app.js의 projects에 적힌 순서를 따릅니다.
  ※ WORKS 섹션 우측의 "05 SELECTED PROJECTS" 숫자는 index.html에 직접 적혀 있으므로
    작품 수를 바꾸면 함께 수정하세요.

[YouTube 영상]
app.js의 video 값에 embed 주소(https://www.youtube.com/embed/영상ID)를 넣습니다.

[텍스트 / 경력 / 연락처]
index.html에서 수정합니다. (ABOUT, EXPERIENCE, SKILL, LICENSE, CONTACT)

[디자인]
css/style.css 상단 :root 의 색상 변수(--bg, --blue 등)와 미디어쿼리(800px / 560px)에서 수정합니다.

[이미지 교체]
assets/ 폴더의 파일을 같은 파일명으로 교체합니다.

==================================================
5. 폰트
==================================================
외부 폰트(Google Fonts)를 사용하지 않고 assets/fonts 의 파일을 css/style.css에서 직접 불러옵니다.
  - Montserrat (영문)    : Montserrat-VariableFont_wght.ttf
  - Pretendard (한글)    : PretendardVariable.ttf
  - Freestyle Script     : FREESCPT.TTF  (About 영역의 "Learn. Develop. Create.")

==================================================
6. 배포 시 참고
==================================================
- 모든 경로는 index.html 기준 상대경로입니다. 폴더 구조를 바꾸면 이미지/폰트가 보이지 않을 수 있습니다.
- index.html은 폴더 최상단(루트)에 있어야 합니다.
- 파일명의 대소문자를 정확히 맞추세요. (로컬에서는 되더라도 배포 서버에서는 구분하는 경우가 많습니다.)
