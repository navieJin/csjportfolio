// index.js
// getElementById > Id로 이름을 지었을 때
// querySelector('.xxx') > class로 이름을 지었을 때

/* ───────── 메인 슬라이드 설정 (여기 숫자만 바꾸면 됩니다) ───────── */
const HOLD_MS = 2000;   // 카드가 멈춰 있는 시간 (2초)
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

/* ───────── 메인 슬라이드: 자동 이동 + 드래그/스와이프 ─────────
   - 자동: 카드가 HOLD_MS 동안 멈춰 있다가 한 장씩 오른쪽 → 왼쪽으로 이동
   - 수동: 마우스로 끌거나 손가락으로 밀면 이전/다음 카드로 이동
*/
function startFeaturedCarousel() {
    const viewport = document.querySelector('.featured-grid');
    const track = viewport && viewport.querySelector('.featured-track');
    if (!track || track.children.length < 2) return;

    // "움직임 줄이기" 설정을 켠 사용자는 자동 이동만 끕니다. (드래그는 가능)
    const autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let timer = null;
    let animating = false;   // 이동 애니메이션 중
    let pressed = false;     // 마우스/손가락을 누르고 있는 중
    let dragging = false;    // 실제로 끌기 시작함
    let hovering = false;    // 마우스가 슬라이드 위에 있음
    let didDrag = false;     // 방금 끌었는지 (끈 뒤 클릭으로 팝업이 열리는 것 방지)
    let startX = 0, dx = 0, pointerId = null;

    // 한 번에 이동할 거리 = 카드 너비 + 카드 사이 간격
    const stepSize = () => {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return track.children[0].getBoundingClientRect().width + gap;
    };

    // ── 자동 이동 예약 / 중지 ──
    const canRun = () => autoplay && !hovering && !pressed && !document.hidden;
    function stop() { clearTimeout(timer); timer = null; }
    function schedule() {
        stop();
        if (animating || !canRun()) return;
        timer = setTimeout(() => settle(1, SLIDE_MS), HOLD_MS);
    }

    // ── k칸만큼 이동한 위치에 안착 ──
    // k=1 : 다음 카드로 / k=0 : 이전 카드로(드래그 중) / k=1(드래그 중) : 제자리로 복귀 / k=2 : 다음 카드로(드래그 중)
    // 이동이 끝나면 "앞에서 k장"을 뒤로 보내 순서를 정리하고 위치를 0으로 되돌립니다.
    function settle(k, ms) {
        animating = true;
        track.style.transition = `transform ${ms}ms ease`;
        track.style.transform = `translateX(${-k * stepSize()}px)`;
        setTimeout(() => {
            track.style.transition = 'none';
            for (let i = 0; i < k; i++) track.appendChild(track.firstElementChild);
            track.style.transform = 'translateX(0)';
            animating = false;
            schedule();
        }, ms);
    }

    // ── 드래그 / 스와이프 ──
    viewport.addEventListener('pointerdown', (e) => {
        if (animating) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pressed = true;
        dragging = false;
        didDrag = false;
        dx = 0;
        startX = e.clientX;
        pointerId = e.pointerId;
        stop();
    });

    viewport.addEventListener('pointermove', (e) => {
        if (!pressed || e.pointerId !== pointerId) return;
        const step = stepSize();
        dx = Math.max(-step, Math.min(step, e.clientX - startX));

        if (!dragging) {
            if (Math.abs(dx) < 6) return;          // 살짝 흔들린 건 클릭으로 취급
            dragging = true;
            didDrag = true;
            viewport.setPointerCapture(pointerId);
            viewport.classList.add('dragging');
            // 이전 카드가 보이도록 마지막 카드를 앞에 붙이고, 한 칸만큼 왼쪽으로 밀어 둡니다.
            track.style.transition = 'none';
            track.insertBefore(track.lastElementChild, track.firstElementChild);
        }
        track.style.transform = `translateX(${-step + dx}px)`;
    });

    function endPress(e) {
        if (!pressed || (e && e.pointerId !== pointerId)) return;
        pressed = false;
        if (!dragging) { schedule(); return; }     // 그냥 클릭: 카드 클릭 동작은 app.js가 처리
        dragging = false;
        viewport.classList.remove('dragging');
        try { viewport.releasePointerCapture(pointerId); } catch (_) {}

        const threshold = Math.min(60, stepSize() * 0.2);
        let k = 1;                                  // 기본: 제자리로 복귀
        if (dx <= -threshold) k = 2;                // 왼쪽으로 끌면 다음 카드
        else if (dx >= threshold) k = 0;            // 오른쪽으로 끌면 이전 카드
        settle(k, 450);
    }
    viewport.addEventListener('pointerup', endPress);
    viewport.addEventListener('pointercancel', endPress);

    // 끌고 나서 손을 뗄 때 카드 클릭(팝업 열기)이 같이 실행되지 않게 막습니다.
    viewport.addEventListener('click', (e) => {
        if (didDrag) { e.stopPropagation(); e.preventDefault(); didDrag = false; }
    }, true);
    // 이미지를 끌 때 브라우저의 기본 "이미지 끌기" 동작 방지
    viewport.addEventListener('dragstart', (e) => e.preventDefault());

    // ── 마우스를 올려두는 동안 / 다른 탭을 보는 동안은 자동 이동 중지 ──
    viewport.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; stop(); } });
    viewport.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : schedule()));

    schedule();
}

loadJsonData().then(() => {
    startFeaturedCarousel();
    const s = document.createElement('script');
    s.src = 'js/app.js';
    document.body.appendChild(s);
});