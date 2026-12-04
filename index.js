// index.js
// getElementById > Id로 이름을 지었을 때
// querySelector('.xxx') > class로 이름을 지었을 때

/* ───────── 메인 슬라이드 설정 (여기 숫자만 바꾸면 됩니다) ───────── */
const HOLD_MS = 2000;   // 카드가 멈춰 있는 시간 (5초)
const SLIDE_MS = 900;    // 카드가 오른쪽 → 왼쪽으로 이동하는 시간 (0.9초)
const MIN_CARDS = 6;     // 슬라이드가 끊기지 않게 필요한 최소 카드 수

// 카드 1장의 HTML
const cardHTML = (item) => `
  <button class="work-card" data-project="${item.id}">
    <div class="work-image"><img src="${item.image}" alt="${item.alt || ''}"><span class="view-icon">↗</span></div>
    <div class="work-meta"><span>${item.category}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  </button>
`;

async function loadJsonData() {
    // main 페이지 (슬라이드)
    const container01 = document.querySelector('.featured-grid');

    try {
        const response = await fetch('./mainData.json');
        const mains = await response.json();

        // 카드가 적어도 끊김 없이 돌도록 MIN_CARDS장이 될 때까지 반복해서 채웁니다.
        let list = [...mains];
        while (list.length < MIN_CARDS) list = list.concat(mains);

        container01.innerHTML = `<div class="featured-track">${list.map(cardHTML).join('')}</div>`;
        container01.classList.add('reveal');
    } catch (error) {
        console.error('데이터를 불러오는 중 오류 발생:', error);
        container01.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }

    // works 페이지
    const container02 = document.querySelector('.works-grid');
    try {
        const response = await fetch('./workData.json');
        const works = await response.json();
        // 작품 수를 세서 "07 SELECTED PROJECTS" 자동 갱신
        const countEl = document.getElementById('work-count');
        if (countEl) {
            countEl.textContent = `${String(works.length).padStart(2, '0')} SELECTED PROJECTS`;
        }
        container02.innerHTML = works.map(work => `
      <button class="work-card reveal" data-project="${work.id}">
        <div class="work-image"><img src="${work.image}" alt="${work.alt || ''}"><span class="view-icon">↗</span></div>
        <div class="work-meta"><span>${work.category}</span>
          <h3>${work.title}</h3>
          <p>${work.description}</p>
        </div>
      </button>
    `).join('');
    } catch (error) {
        console.error('데이터를 불러오는 중 오류 발생:', error);
        container02.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}

/* ───────── 메인 슬라이드: 오른쪽 → 왼쪽, 5초 멈춤 → 한 장씩 이동 ───────── */
function startFeaturedCarousel() {
    const viewport = document.querySelector('.featured-grid');
    const track = viewport && viewport.querySelector('.featured-track');
    if (!track || track.children.length < 2) return;

    // 움직임 줄이기 설정을 켠 사용자는 자동 이동을 하지 않습니다.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = null;
    let sliding = false;

    // 한 번에 이동할 거리 = 카드 너비 + 카드 사이 간격
    const stepSize = () => {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return track.children[0].getBoundingClientRect().width + gap;
    };

    function slide() {
        if (sliding) return;
        sliding = true;
        track.style.transition = `transform ${SLIDE_MS}ms ease`;
        track.style.transform = `translateX(-${stepSize()}px)`;

        // 이동이 끝나면: 맨 앞 카드를 맨 뒤로 보내고, 위치를 0으로 되돌립니다.
        setTimeout(() => {
            track.style.transition = 'none';
            track.appendChild(track.firstElementChild);
            track.style.transform = 'translateX(0)';
            sliding = false;
        }, SLIDE_MS);
    }

    function start() {
        stop();
        timer = setInterval(slide, HOLD_MS + SLIDE_MS);
    }
    function stop() {
        clearInterval(timer);
        timer = null;
    }

    start();
    // 마우스를 올려두는 동안은 멈춰서, 카드가 움직이는 중에 클릭이 어긋나지 않게 합니다.
    viewport.addEventListener('mouseenter', stop);
    viewport.addEventListener('mouseleave', start);
    // 다른 탭을 보고 있을 때는 멈춥니다.
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
}

loadJsonData().then(() => {
    startFeaturedCarousel();
    const s = document.createElement('script');
    s.src = 'js/app.js';
    document.body.appendChild(s);
});