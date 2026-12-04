// index.js
// getElementById > Id로 이름을 지었을 때
// querySelector('.xxx') > class로 이름을 지었을 때

/* ───────── 메인 슬라이드 설정 (여기 숫자만 바꾸면 됩니다) ───────── */
const HOLD_MS = 5000;   // 카드가 멈춰 있는 시간 (10초)
const SLIDE_MS = 900;    // 카드가 오른쪽 → 왼쪽으로 이동하는 시간 (0.9초)
const MIN_CARDS = 6;     // 슬라이드가 끊기지 않게 필요한 최소 카드 수
const DRAG_SNAP = true;  // 끌다 놓았을 때 가장 가까운 카드 위치로 맞출지 (false면 놓은 자리에서 멈춤)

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

/* ───────── 메인 슬라이드: 자동 이동 + 자유 드래그 ─────────
   - 자동: 카드가 HOLD_MS 동안 멈춰 있다가 한 장씩 오른쪽 → 왼쪽으로 이동
   - 수동: 마우스로 끌거나 손가락으로 밀면 끈 만큼 그대로 따라 움직이고,
           빠르게 튕기듯 놓으면 관성으로 더 미끄러집니다.
*/
function startFeaturedCarousel() {
    const viewport = document.querySelector('.featured-grid');
    const track = viewport && viewport.querySelector('.featured-track');
    if (!track || track.children.length < 2) return;

    // "움직임 줄이기" 설정을 켠 사용자는 자동 이동과 관성을 끕니다. (끌기는 가능)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoplay = !reduceMotion;

    const FRICTION_MS = 325;   // 관성이 멈추는 속도 (클수록 오래 미끄러짐)
    const MAX_SPEED = 4;       // 관성 최대 속도 (px/ms)

    let pos = 0;               // 슬라이드가 왼쪽으로 밀린 거리(px). 항상 0 ≤ pos < 카드 한 칸
    let raf = null;            // 진행 중인 애니메이션 (자동 이동 / 관성 / 위치 맞춤)
    let timer = null;          // 자동 이동 예약
    let pressed = false;       // 누르고 있는 중
    let dragging = false;      // 실제로 끌기 시작함
    let hovering = false;      // 마우스가 슬라이드 위에 있음
    let didDrag = false;       // 방금 끌었는지 (끈 뒤 클릭으로 팝업이 열리는 것 방지)
    let wasMoving = false;     // 움직이던 슬라이드를 눌러서 멈춘 경우 (그 클릭도 무시)
    let pointerId = null, startX = 0, lastX = 0, samples = [];

    // 카드 한 칸 = 카드 너비 + 카드 사이 간격
    const stepSize = () => {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return track.children[0].getBoundingClientRect().width + gap;
    };
    const render = () => { track.style.transform = `translateX(${-pos}px)`; };

    // 끝없이 이어지게: 앞 카드가 밖으로 나가면 뒤로, 뒤 카드가 필요하면 앞으로 옮깁니다.
    function wrap() {
        const step = stepSize();
        while (pos >= step) { track.appendChild(track.firstElementChild); pos -= step; }
        while (pos < 0) { track.insertBefore(track.lastElementChild, track.firstElementChild); pos += step; }
    }
    function shiftBy(delta) { pos += delta; wrap(); render(); }

    const easeInOut = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    function cancelAnim() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    // total(px)만큼 ms 동안 부드럽게 이동
    function animateBy(total, ms, ease, done) {
        cancelAnim();
        const t0 = performance.now();
        let moved = 0;
        const frame = (now) => {
            const t = Math.min(1, Math.max(0, (now - t0) / ms));
            const target = total * ease(t);
            shiftBy(target - moved);
            moved = target;
            if (t < 1) raf = requestAnimationFrame(frame);
            else { raf = null; if (done) done(); }
        };
        raf = requestAnimationFrame(frame);
    }

    // 가장 가까운 카드 위치로 부드럽게 맞춤 (DRAG_SNAP = false 이면 그 자리에서 멈춤)
    function settle() {
        if (!DRAG_SNAP) { schedule(); return; }
        const step = stepSize();
        const total = pos < step / 2 ? -pos : step - pos;
        if (Math.abs(total) < 0.5) { schedule(); return; }
        if (reduceMotion) { shiftBy(total); schedule(); return; }
        animateBy(total, 350, easeOut, schedule);
    }

    // 관성: 놓은 순간의 속도(v, px/ms)로 점점 느려지며 미끄러짐
    function glide(v) {
        cancelAnim();
        let last = performance.now();
        const frame = (now) => {
            const dt = Math.min(32, Math.max(0, now - last));
            last = now;
            shiftBy(v * dt);
            v *= Math.exp(-dt / FRICTION_MS);
            if (Math.abs(v) > 0.03) raf = requestAnimationFrame(frame);
            else { raf = null; settle(); }
        };
        raf = requestAnimationFrame(frame);
    }

    // ── 자동 이동 ──
    const canRun = () => autoplay && !hovering && !pressed && !raf && !document.hidden;
    function stop() { clearTimeout(timer); timer = null; }
    function schedule() {
        stop();
        if (!canRun()) return;
        timer = setTimeout(slideNext, HOLD_MS);
    }
    function slideNext() {
        const step = stepSize();
        let total = step - pos;                    // 다음 카드 위치까지
        if (total < step * 0.5) total += step;
        animateBy(total, SLIDE_MS, easeInOut, schedule);
    }

    // ── 드래그 / 스와이프 ──
    viewport.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        wasMoving = !!raf;
        cancelAnim();
        stop();
        pressed = true;
        dragging = false;
        didDrag = false;
        pointerId = e.pointerId;
        startX = lastX = e.clientX;
        samples = [{ t: e.timeStamp, x: e.clientX }];
    });

    viewport.addEventListener('pointermove', (e) => {
        if (!pressed || e.pointerId !== pointerId) return;
        if (!dragging) {
            if (Math.abs(e.clientX - startX) < 6) return;   // 살짝 흔들린 건 클릭으로 취급
            dragging = true;
            didDrag = true;
            viewport.setPointerCapture(pointerId);
            viewport.classList.add('dragging');
            lastX = e.clientX;                              // 처음 6px는 무시해서 튀지 않게
        }
        shiftBy(-(e.clientX - lastX));                      // 끈 만큼 그대로 따라 움직임
        lastX = e.clientX;
        samples.push({ t: e.timeStamp, x: e.clientX });
        while (samples.length > 2 && e.timeStamp - samples[0].t > 100) samples.shift();
    });

    function endPress(e) {
        if (!pressed || (e && e.pointerId !== pointerId)) return;
        pressed = false;
        if (!dragging) { if (wasMoving) settle(); else schedule(); return; }   // 그냥 클릭
        dragging = false;
        viewport.classList.remove('dragging');
        try { viewport.releasePointerCapture(pointerId); } catch (_) { }

        // 놓기 직전 0.1초 동안의 속도로 관성 계산 (멈췄다가 놓으면 관성 없음)
        const first = samples[0], last = samples[samples.length - 1];
        const now = e ? e.timeStamp : performance.now();
        let v = 0;
        if (!reduceMotion && last && now - last.t < 80 && last.t - first.t > 10) {
            v = -(last.x - first.x) / (last.t - first.t);
        }
        v = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, v));
        if (Math.abs(v) > 0.05) glide(v); else settle();
    }
    viewport.addEventListener('pointerup', endPress);
    viewport.addEventListener('pointercancel', endPress);

    // 끌고 나서 손을 뗄 때 카드 클릭(팝업 열기)이 같이 실행되지 않게 막습니다.
    viewport.addEventListener('click', (e) => {
        if (didDrag || wasMoving) { e.stopPropagation(); e.preventDefault(); }
        didDrag = false;
        wasMoving = false;
    }, true);
    // 이미지를 끌 때 브라우저의 기본 "이미지 끌기" 동작 방지
    viewport.addEventListener('dragstart', (e) => e.preventDefault());

    // ── 마우스를 올려두는 동안 / 다른 탭을 보는 동안은 자동 이동 중지 ──
    viewport.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; stop(); } });
    viewport.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : schedule()));
    window.addEventListener('resize', () => { wrap(); render(); });

    schedule();
}

loadJsonData().then(() => {
    startFeaturedCarousel();
    const s = document.createElement('script');
    s.src = 'js/app.js';
    document.body.appendChild(s);
});