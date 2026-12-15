/* Uma Mawrie · Portfolio
   Constellation network based on a CodePen by andrew_lee87
   (https://codepen.io/andrew_lee87/pen/jrvLav), rewritten for GSAP 3 and remixed. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TIME_ZONE = 'America/New_York';   // your time zone, for the header clock

if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
if (window.Draggable) gsap.registerPlugin(Draggable);

// colors from vars.css
const css = getComputedStyle(document.documentElement);
const C = {
  sky: css.getPropertyValue('--c-sky').trim() || '#7E9CC0',
  gold: css.getPropertyValue('--c-accent').trim() || '#C6A66A',
  text: css.getPropertyValue('--c-text').trim() || '#F1EEF7',
  labels: css.getPropertyValue('--c-labels').trim() || '#B9B7B4',
  stars: css.getPropertyValue('--c-stars').trim() || '#939597'
};

// '#7E9CC0', 0.5 -> 'rgba(126,156,192,0.5)'
function rgba(hex, a) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// 'Athletics: Tear It Up'
const fullTitle = (p) => (p.client ? `${p.client}: ${p.title}` : p.title);

// image paths are written from the site root; pages in folders add '../'
const ROOT = document.body.dataset.root || '';
const src = (path) => (path ? ROOT + path : '');


/* ---------- clock ---------- */
function initClock() {
  const clock = document.getElementById('clock');
  if (!clock) return;
  const update = () => {
    clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });
  };
  update();
  setInterval(update, 1000);
}


/* ---------- galaxy warp every refresh---------- */
function initIntro(onDone) {
  const intro = document.getElementById('intro');
  if (!intro) { onDone(); return; }
const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
if (reduceMotion || (sessionStorage.getItem('introSeen') && !isReload)) {
    intro.remove();
    onDone();
    return;
  }

  document.body.classList.add('locked');
  const canvas = document.getElementById('warp');
  const ctx = canvas.getContext('2d');
  let W, H;

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size);

  // GSAP tweens these; the draw loop reads them
  const warp = { speed: 0.06, progress: 0 };

  // stars: x, y and depth z (smaller z = closer)
  const starColors = [C.text, C.text, C.sky, C.gold, C.labels];
  const newStar = (z) => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z: z,
    c: starColors[Math.floor(Math.random() * starColors.length)]
  });
  const stars = Array.from({ length: 240 }, () => newStar(0.05 + Math.random() * 0.95));

  // Flying cards: every project image, in project order.
  const PLACEHOLDER_NAME = 'Stars Milenium.jpeg';
  const placeholder = new Image();
  placeholder.src = src(encodeURI(`images/${PLACEHOLDER_NAME}`));
  const shape = { browser: 1.6, feed: 0.8, video: 1.78, mosaic: 1, polaroid: 1 };
  const shots = PROJECTS.flatMap((p) => p.sections.map((sid) => ({
    path: (p.images || {})[sid],
    ar: shape[(SECTIONS.find((s) => s.id === sid) || {}).layout] || 1.3
  }))).filter((s) => s.path);
  const items = shots.length
    ? shots.slice(0, 24).map((s) => { const img = new Image(); img.src = src(s.path); return { img, ar: s.ar, placeholder: false }; })
    : Array.from({ length: 12 }, (_, i) => ({ img: placeholder, ar: [1.6, 0.8, 1.78, 1][i % 4], placeholder: true }));
  const gap = 3.6 / items.length;   // spread the cards over the whole flight
  const cards = items.map((item, i) => {
    let x, y;
    do { x = Math.random() * 2 - 1; y = Math.random() * 1.6 - 0.8; }
    while (Math.abs(x) < 0.3 && Math.abs(y) < 0.3);   // keep the center clear
    return {
      x, y,
      z: 0.9 + i * gap + Math.random() * gap * 0.6,
      ar: item.ar,
      r: (Math.random() - 0.5) * 0.18,
      img: item.img,
      placeholder: item.placeholder
    };
  });

  // mouse steers the vanishing point
  const mouse = { x: 0, y: 0 };
  intro.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX / W - 0.5;
    mouse.y = e.clientY / H - 0.5;
  });

  let last = performance.now();
  let raf;

  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const sp = warp.speed;

    ctx.fillStyle = '#07060B';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2 + mouse.x * W * 0.12;
    const cy = H / 2 + mouse.y * H * 0.12;
    const k = Math.max(W, H) * 0.28;

    // nebula grows as you fly through it
    const r = Math.min(W, H) * 0.6 * (1 + warp.progress * 2);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(91,63,134,${0.45 * (1 - warp.progress) + 0.1})`);
    g.addColorStop(1, 'rgba(91,63,134,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // move stars toward you, draw at x/z, y/z
    for (const s of stars) {
      s.z -= sp * dt;
      if (s.z <= 0.03) Object.assign(s, newStar(1));
      const x = cx + (s.x / s.z) * k;
      const y = cy + (s.y / s.z) * k * 0.8;
      if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
      const a = Math.min(1, (1 - s.z) * 1.6);
      if (sp > 0.3) {   // streaks
        const tz = Math.min(1, s.z + sp * 0.09);
        ctx.strokeStyle = s.c;
        ctx.globalAlpha = a * 0.8;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx + (s.x / tz) * k, cy + (s.y / tz) * k * 0.8);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      const size = 1 + (1 - s.z) * 5;
      ctx.globalAlpha = a;
      ctx.fillStyle = s.c;
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }

    // project cards, farthest first
    for (const c of cards) c.z -= sp * dt;
    cards
      .filter((c) => c.z > 0.07 && c.z < 3.4)
      .sort((a, b) => b.z - a.z)
      .forEach((c) => {
        const w = (Math.max(W, H) / 11) / c.z;
        const h = w / c.ar;
        const x = cx + (c.x / c.z) * k;
        const y = cy + (c.y / c.z) * k * 0.8;
        ctx.save();
        ctx.globalAlpha = Math.min(1, (3.4 - c.z) / 1.2) * Math.min(1, (c.z - 0.07) / 0.2);
        ctx.translate(x, y);
        ctx.rotate(c.r);
        if (sp > 0.6) { ctx.shadowColor = 'rgba(198,166,106,.35)'; ctx.shadowBlur = 24; }
        const ready = c.img && c.img.complete && c.img.naturalWidth;
        if (ready && c.placeholder) {
          ctx.fillStyle = '#000';
          ctx.fillRect(-w / 2, -h / 2, w, h);
          const ir = c.img.naturalWidth / c.img.naturalHeight;
          const cr = w / h;
          const dw = ir > cr ? w : h * ir;
          const dh = ir > cr ? w / ir : h;
          ctx.drawImage(c.img, -dw / 2, -dh / 2, dw, dh);
        } else if (ready) {
          ctx.drawImage(c.img, -w / 2, -h / 2, w, h);
        } else {
          ctx.fillStyle = '#151B3A';
          ctx.fillRect(-w / 2, -h / 2, w, h);
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#263056';
          ctx.strokeRect(-w / 2, -h / 2, w, h);
        }
        ctx.restore();
      });

    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);

  // drift → speed up → hold → slow down
  const tl = gsap.timeline({ onComplete: finish });
  tl.to(warp, { speed: 1.25, duration: 1.6, ease: 'power2.in' }, 1.3)
    .to(warp, { speed: 1.25, duration: 1.8 })
    .to(warp, { speed: 0.04, duration: 1.7, ease: 'power2.out' });
  tl.to(warp, { progress: 1, duration: tl.duration(), ease: 'none' }, 0);

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    tl.kill();
    sessionStorage.setItem('introSeen', '1');
    gsap.to(intro, {
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
      onComplete() {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', size);
        intro.remove();
        document.body.classList.remove('locked');
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    });
    onDone();
  }

  intro.querySelector('.skip').addEventListener('click', finish);
}


/* ---------- HERO: Capricornus, one project per star ---------- */

// star offsets from the center (drawn from memory, close to the real shape)
const CAPRICORNUS = {
  cx: 0.5, cy: 0.6,
  // every 3 stars sit together, one area per section (in SECTIONS order)
  stars: [
    [230, -95], [210, -55], [255, -15],   // right tip    → projects 1–3  (Web)
    [160, 40], [115, 100], [-20, 75],     // bottom edge  → projects 4–6  (Social)
    [-110, 45], [-205, 5], [-150, -10],   // left tip     → projects 7–9  (Modeling / Animation)
    [-45, -20], [60, -40], [5, -65]       // top edge     → projects 10–12 (Visual Media)
  ],
  links: [[0,1],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,1]]
};

function initSky() {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('sky');
  if (!hero || !canvas) return;
  const ctx = canvas.getContext('2d');
  const card = document.getElementById('star-card');
  const linksBox = document.getElementById('star-links');
  const capLabel = hero.querySelector('.cap-label');

  // each section gets its own group of 3 stars, so sections stay together
  // even when projects are added or commented out; spare stars stay plain
  const starProjects = CAPRICORNUS.stars.map(() => null);
  const extras = [];
  SECTIONS.forEach((section, si) => {
    PROJECTS.filter((p) => p.sections[0] === section.id).forEach((p, k) => {
      if (k < 3 && si * 3 + k < starProjects.length) starProjects[si * 3 + k] = p;
      else extras.push(p);
    });
  });
  extras.forEach((p) => {   
    const free = starProjects.indexOf(null);
    if (free !== -1) starProjects[free] = p;
  });

  let W, H, scale, points = [];
  const target = { x: -9999, y: -9999 };
  let sparks = [];
  let lastSpark = 0;
  let visible = true;
  let hovered = -1;     // star under the mouse
  let focused = -1;     // star focused by keyboard
  let shown = -1;       // star whose card is showing
  let lastPointer = 'mouse';

  // one link per project star 
  const links = starProjects.map((p, i) => {
    if (!p) return null;
    const a = document.createElement('a');
    a.className = 'star-link';
    a.href = `${ROOT}project/index.html?id=${p.id}`;
    a.setAttribute('aria-label', `${fullTitle(p)} (${p.type === 'client' ? 'professional' : 'personal'})`);
    a.addEventListener('focus', () => { focused = i; });
    a.addEventListener('blur', () => { focused = -1; });
    a.addEventListener('click', (e) => {
      if (lastPointer === 'touch' && shown !== i) {   // phones: first tap previews, second opens
        e.preventDefault();
        hovered = i;
      }
    });
    linksBox.appendChild(a);
    return a;
  });

  hero.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; });

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = hero.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.max(0.55, Math.min(1, W / 1440)) * 1.35;

    // from the pen: jittered grid of points
    points.forEach((p) => gsap.killTweensOf(p));
    points = [];
    const cols = 20, rows = 10;
    for (let x = 0; x < W; x += W / cols) {
      for (let y = 0; y < H; y += H / rows) {
        const px = x + Math.random() * W / cols;
        const py = y + Math.random() * H / rows;
        points.push({ x: px, y: py, originX: px, originY: py, size: Math.random() < 0.2 ? 4 : 2 });
      }
    }

    // from the pen: each point's 5 nearest neighbours
    points.forEach((p1) => {
      p1.closest = points
        .filter((p2) => p2 !== p1)
        .sort((a, b) => dist2(p1, a) - dist2(p1, b))
        .slice(0, 5);
    });

    points.forEach(shiftPoint);

    const cx = CAPRICORNUS.cx * W, cy = CAPRICORNUS.cy * H;
    capLabel.style.left = `${cx - 60}px`;
    capLabel.style.top = `${cy + 150 * scale}px`;
  }

  // from the pen drift around the origin forever
  function shiftPoint(p) {
    if (reduceMotion) return;
    gsap.to(p, {
      x: p.originX - 50 + Math.random() * 100,
      y: p.originY - 50 + Math.random() * 100,
      duration: 1 + Math.random(),
      ease: 'circ.inOut',
      onComplete: () => shiftPoint(p)
    });
  }

  // squared distance (no square root, like the pen)
  function dist2(a, b) {
    return (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  }

  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    target.x = e.clientX - r.left;
    target.y = e.clientY - r.top;
    const now = performance.now();
    if (now - lastSpark > 30 && !reduceMotion) {   // sparkle trail
      lastSpark = now;
      sparks.push({
        x: target.x + (Math.random() - 0.5) * 18,
        y: target.y + (Math.random() - 0.5) * 18,
        size: [2, 3, 4, 6][Math.floor(Math.random() * 4)],
        born: now,
        gold: Math.random() < 0.6
      });
    }
  });
  hero.addEventListener('mouseleave', () => { target.x = -9999; target.y = -9999; hovered = -1; });

  // fill + place the preview card
  function showCard(i, star) {
    if (i < 0) {
      if (shown !== -1) gsap.to(card, { autoAlpha: 0, duration: 0.15 });
      shown = -1;
      return;
    }
    const p = starProjects[i];
    if (shown !== i) {
      const firstImage = Object.values(p.images || {}).find(Boolean);
      const img = card.querySelector('.star-card-img');
      img.style.backgroundImage = firstImage ? `url("${src(firstImage)}")` : '';
      img.classList.toggle('has-img', Boolean(firstImage));
      card.querySelector('.star-card-title').textContent = fullTitle(p);
      card.querySelector('.star-card-meta').textContent = `${p.type === 'client' ? 'Professional' : 'Personal'} · ${p.sections.join(' · ')}`;
      card.classList.toggle('personal', p.type !== 'client');
      gsap.fromTo(card, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.2 });
      shown = i;
    }
    const left = star.x > W - 300 ? star.x - 264 : star.x + 24;
    card.style.left = `${left}px`;
    card.style.top = `${Math.max(16, Math.min(H - 250, star.y - 110))}px`;
  }

  function draw(now) {
    requestAnimationFrame(draw);
    if (!visible) return;
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);

    // background network
    for (const p of points) {
      const d = dist2(target, p);
      let lineA = 0, starA = 0.14;
      if (d < 4000) { lineA = 0.75; starA = 1; }
      else if (d < 20000) { lineA = 0.35; starA = 0.6; }
      else if (d < 40000) { lineA = 0.1; starA = 0.3; }

      if (lineA) {
        ctx.strokeStyle = rgba(C.sky, lineA);
        ctx.lineWidth = 1;
        for (const q of p.closest) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      const s = p.size + (starA >= 0.6 ? 2 : 0);
      ctx.fillStyle = starA > 0.14 ? rgba(C.sky, starA) : rgba(C.stars, starA);
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }

    // Capricornus star positions 
    const cx = CAPRICORNUS.cx * W, cy = CAPRICORNUS.cy * H;
    const pts = CAPRICORNUS.stars.map(([ox, oy], i) => ({
      x: cx + ox * scale,
      y: cy + oy * scale + Math.sin(t * 0.6 + i) * 1.5
    }));

    // nearest project star to the mouse
    let best = 26, mouseStar = -1;
    pts.forEach((p, i) => {
      if (!starProjects[i]) return;
      const d = Math.hypot(target.x - p.x, target.y - p.y);
      if (d < best) { best = d; mouseStar = i; }
    });
    if (lastPointer !== 'touch') hovered = mouseStar;   // touch sets it on tap
    const active = focused !== -1 ? focused : hovered;
    const near = Math.hypot(target.x - cx, target.y - cy) < 360 * scale;

    // links between stars
    ctx.lineWidth = 1;
    for (const [a, b] of CAPRICORNUS.links) {
      const lit = a === active || b === active;
      ctx.strokeStyle = rgba(C.gold, lit ? 0.95 : near ? 0.5 : 0.3);
      ctx.beginPath();
      ctx.moveTo(pts[a].x, pts[a].y);
      ctx.lineTo(pts[b].x, pts[b].y);
      ctx.stroke();
    }

    pts.forEach((p, i) => {
      const project = starProjects[i];
      const client = project && project.type === 'client';
      const on = i === active;
      const twinkle = 0.78 + 0.22 * Math.sin(t * (2 + i * 0.37) + i * 1.9);
      const size = (client ? 10 : 6) + (on ? 4 : 0);
      const color = client ? C.gold : C.labels;

      // pulsing ring = "click me"
      if (project) {
        const phase = on ? 0.35 : (t * 0.45 + i * 0.137) % 1;
        const ring = (client ? 18 : 14) + phase * 26;
        ctx.strokeStyle = rgba(color, on ? 0.9 : (1 - phase) * (client ? 0.55 : 0.4));
        ctx.strokeRect(p.x - ring / 2, p.y - ring / 2, ring, ring);
      }

      // the star
      ctx.save();
      ctx.globalAlpha = on ? 1 : twinkle;
      if (client || on) { ctx.shadowColor = color; ctx.shadowBlur = size * 1.8; }
      ctx.fillStyle = on ? '#FFFFFF' : client ? '#F6F0DE' : C.labels;
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      if (client) {   // 4-point sparkle
        const L = size * (on ? 3.4 : 2.4) * twinkle;
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 0.55 * twinkle;
        ctx.fillRect(p.x - L, p.y - 0.5, L * 2, 1);
        ctx.fillRect(p.x - 0.5, p.y - L, 1, L * 2);
      }
      ctx.restore();

      // keep the link on its star
      if (links[i]) {
        links[i].style.left = `${p.x}px`;
        links[i].style.top = `${p.y}px`;
      }
    });

    showCard(active, active >= 0 ? pts[active] : null);

    // sparkle trail
    sparks = sparks.filter((s) => now - s.born < 700);
    for (const s of sparks) {
      const a = 1 - (now - s.born) / 700;
      ctx.fillStyle = s.gold ? rgba(C.gold, a) : rgba(C.text, a);
      ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
    }
  }

  build();
  requestAnimationFrame(draw);

  // pause when off screen
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 200);
  });
}

function heroIn() {
  if (reduceMotion || !document.querySelector('.hero-text')) return;
  gsap.from('.hero-text > *', { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out' });
}


/* ---------- MARQUEE ---------- */
function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (!track || reduceMotion) return;
  track.appendChild(track.firstElementChild.cloneNode(true));   // two copies = seamless loop
  gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
}


/* ---------- contact scroll transition ---------- */
function initContact() {
  const footer = document.getElementById('contact');
  if (!footer || !footer.classList.contains('contact-sky')) return;
  if (reduceMotion || !window.ScrollTrigger) {
    footer.querySelector('.line1 .fill').style.clipPath = 'none';
    return;
  }

  const star = footer.querySelector('.shooting-star');
  const arrow = footer.querySelector('.arrow');

  // park the shooting star's head on the arrow
  function placeStar() {
    let x = arrow.offsetWidth / 2, y = arrow.offsetHeight / 2, el = arrow;
    while (el && el !== footer) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    star.style.left = `${x - 300}px`;
    star.style.top = `${y}px`;
  }
  placeStar();

  // outline fills in → "something" rises → shooting star lands as the arrow → links fade in
  gsap.timeline({
    scrollTrigger: { trigger: footer, start: 'top 80%', end: 'bottom bottom', scrub: 1, onRefresh: placeStar }
  })
    .from(footer.querySelector('.line1'), { yPercent: 60, opacity: 0 })
    .fromTo(footer.querySelector('.line1 .fill'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none' })
    .from(footer.querySelector('.line2'), { yPercent: 60, opacity: 0 }, '<')
    .fromTo(star, { x: -570, y: -185, opacity: 0 }, { x: 0, y: 0, opacity: 1, ease: 'power2.in' })
    .from(arrow, { scale: 0, rotation: -90, opacity: 0 }, '>-0.1')
    .to(star, { opacity: 0 })
    .from(footer.querySelector('.footer-bottom'), { y: 20, opacity: 0 }, '<');
}


/* ---------- WORK: built from projects.js ---------- */
function buildWork() {
  const wrap = document.getElementById('work-sections');
  if (!wrap) return;
  const chips = document.getElementById('chips');
  const used = new Set();   // a project in 2 sections gets its plain id only once

  SECTIONS.forEach((section) => {
    const items = PROJECTS.filter((p) => p.sections.includes(section.id));
    if (!items.length) return;   // empty sections hide themselves

    const el = document.createElement('section');
    el.className = 'block work-section';
    el.id = section.id;
    el.innerHTML = `
      <div class="work-head">
        <span class="dot"></span><span class="label">${section.num}</span>
        <h2 class="section-title">${section.title}</h2>
        <span class="label push">${items.length} project${items.length === 1 ? '' : 's'}</span>
      </div>
      <div class="grid-${section.layout}">
        ${items.map((p, i) => cardHTML(p, section, i, used)).join('')}
      </div>`;
    wrap.appendChild(el);

    chips.insertAdjacentHTML('beforeend', `<a href="#${section.id}" class="chip">${section.num} ${section.title}</a>`);
  });

  chips.insertAdjacentHTML('beforeend', '<button type="button" class="chip chip-client" aria-pressed="false">Professional only</button>');
  chips.querySelector('.chip-client').addEventListener('click', toggleClientOnly);

  // arrived from a star: scroll to that project and flash it
  const hash = decodeURIComponent(location.hash.slice(1));
  const hit = hash && document.getElementById(hash);
  if (hit) {
    hit.scrollIntoView();
    if (!reduceMotion) gsap.fromTo(hit, { outline: `2px solid ${C.gold}`, outlineOffset: 6 }, { outlineColor: 'rgba(0,0,0,0)', duration: 2, delay: 0.4 });
  }
}

// one card; its look depends on the section's layout
function cardHTML(p, section, i, used) {
  const id = used.has(p.id) ? `${p.id}-${section.id}` : p.id;
  used.add(p.id);

  const image = src(p.images && p.images[section.id]);
  let media;
  if (section.layout === 'video' && p.video) {
    media = `<video src="${src(p.video)}"${image ? ` poster="${image}"` : ''} muted loop playsinline></video>`;
  } else if (image) {
    media = `<img src="${image}" alt="${p.title}" loading="lazy">`;
  } else {
    media = '<div class="ph"></div>';
  }
  const tag = p.type === 'client'
    ? '<span class="tag">Professional</span>'
    : '<span class="tag tag-personal">Personal</span>';
  const play = section.layout === 'video' && !p.video ? `<span class="play">${p.embed ? 'XD' : 'Play'}</span>` : '';

  let inner = `<div class="card-media">${tag}${media}${play}</div>`;
  if (section.layout === 'browser') {
    inner = `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i></div>${inner}</div>`;
  }
  const details = [p.client, p.year, p.role].filter(Boolean).join(' · ');
  const meta = `<div class="card-meta"><span class="card-title">${p.title}</span><span class="label">${details}</span></div>`;

  let cls = 'card reveal';
  let style = '';
  if (section.layout === 'mosaic') {
    cls += ' ' + ['tall', 'wide tall', 'tall', '', '', 'wide', '', ''][i % 8];
  }
  if (section.layout === 'polaroid') {   // scattered, tilted prints
    cls = 'card polaroid';
    style = ` style="left:${[6, 28, 50, 72][i % 4]}%;top:${[30, 90, 20, 70][i % 4]}px;--r:${[-6, 4, -3, 7][i % 4]}deg"`;
  }

  return `<a href="${ROOT}project/index.html?id=${p.id}" class="${cls.trim()}" id="${id}" data-type="${p.type}"${style}>${inner}${meta}</a>`;
}

// "Professional only": hide personal cards, then hide sections left empty
function toggleClientOnly(e) {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', String(on));
  document.querySelectorAll('.work-section .card').forEach((c) => {
    c.hidden = on && c.dataset.type !== 'client';
  });
  document.querySelectorAll('.work-section').forEach((s) => {
    s.hidden = !s.querySelector('.card:not([hidden])');
  });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

function initWork() {
  if (!document.body.classList.contains('work')) return;

  if (window.ScrollTrigger) {
    // highlight the section on screen
    const chips = document.querySelectorAll('#chips a.chip');
    document.querySelectorAll('.work-section').forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (!self.isActive) return;
          chips.forEach((chip) => chip.classList.toggle('active', chip.getAttribute('href') === '#' + section.id));
        }
      });
    });

    // videos play only while visible
    document.querySelectorAll('.work-section video').forEach((video) => {
      ScrollTrigger.create({
        trigger: video,
        onEnter: () => video.play(),
        onEnterBack: () => video.play(),
        onLeave: () => video.pause(),
        onLeaveBack: () => video.pause()
      });
    });
  }
} 
  // draggable polaroids for hobby stuff for later
  /* ------  if (window.Draggable) {
    let z = 1;
    document.querySelectorAll('.polaroid').forEach((card) => {
      gsap.set(card, { rotation: parseFloat(getComputedStyle(card).getPropertyValue('--r')) || 0 });
    });
    Draggable.create('.polaroid', {
      bounds: '.grid-polaroid',
      clickableTest: () => false,   // cards are links, but still draggable
      onPress() { gsap.set(this.target, { zIndex: ++z }); },
      onDragStart() { this.target.dataset.dragged = '1'; },
      onRelease() { setTimeout(() => delete this.target.dataset.dragged, 0); }
    });
    // a drag shouldn't open the project
    document.querySelectorAll('.polaroid').forEach((card) => {
      card.addEventListener('click', (e) => { if (card.dataset.dragged) e.preventDefault(); });
    });
  }
} ---------*/


/* ---------- View-Master: reels instead of a gallery ---------- */
function viewmasterHTML(p) {
  const first = p.reels[0];
  const reels = p.reels.map((r, ri) => `
    <button type="button" class="vm-reel" aria-pressed="${ri === 0}" data-reel="${ri}">
      <span class="vm-disc-box">
        <span class="vm-disc">
          ${r.images.map((img, ii) => `<span class="vm-slot" style="--a:${(ii * 360) / r.images.length}deg"><img src="${src(img)}" alt="" loading="lazy"></span>`).join('')}
        </span>
        <span class="vm-hub"><span>${r.name}</span></span>
      </span>
      <span class="label"><span class="vm-reel-num">Reel ${ri + 1} · </span>${r.name}</span>
    </button>`).join('');

  return `
    <section class="block vm" id="viewmaster" aria-label="View-Master reels">
      <div class="vm-stage">
        <div class="vm-viewer">
          <div class="vm-body">
            <div class="vm-eyes" aria-hidden="true"><span></span><span></span></div>
            <div class="vm-window">
              <img class="vm-img" src="${src(first.images[0])}" alt="${first.name}, image 1 of ${first.images.length}">
              <div class="vm-shutter" aria-hidden="true"></div>
            </div>
            <p class="vm-count label" aria-live="polite">${first.name} · 1 / ${first.images.length}</p>
          </div>
          <button type="button" class="vm-lever" aria-label="Next image"><span></span></button>
          <div class="vm-controls">
            <button type="button" class="vm-btn vm-prev">‹ Back</button>
            <button type="button" class="vm-btn vm-next">Next ›</button>
          </div>
        </div>
        <div class="vm-reels">
          <span class="label">Pick a reel</span>
          ${reels}
        </div>
      </div>
      <p class="label vm-hint">Pull the lever, press Next, or use the ← → keys to turn the reel</p>
    </section>`;
}

function initViewmaster(p) {
  const root = document.getElementById('viewmaster');
  if (!root) return;
  const img = root.querySelector('.vm-img');
  const shutter = root.querySelector('.vm-shutter');
  const count = root.querySelector('.vm-count');
  const lever = root.querySelector('.vm-lever');
  const reelBtns = [...root.querySelectorAll('.vm-reel')];
  const turns = p.reels.map(() => 0);   // clicks per reel, so each reel keeps its place
  let reel = 0;
  const animate = !reduceMotion && window.gsap;

  const indexOf = (ri) => {
    const n = p.reels[ri].images.length;
    return ((turns[ri] % n) + n) % n;
  };

  // load the photo in the window and turn the reel to it
  function show(withShutter) {
    const r = p.reels[reel];
    const n = r.images.length;
    const i = indexOf(reel);
    const swap = () => {
      img.src = src(r.images[i]);
      img.alt = `${r.name}, image ${i + 1} of ${n}`;
      count.textContent = `${r.name} · ${i + 1} / ${n}`;
    };
    if (withShutter && animate) {
      gsap.timeline()
        .to(shutter, { opacity: 1, duration: 0.08 })
        .add(swap)
        .to(shutter, { opacity: 0, duration: 0.2 });
    } else {
      swap();
    }
    const disc = reelBtns[reel].querySelector('.vm-disc');
    const angle = (-turns[reel] * 360) / n;   // current photo turns to the top
    if (animate) gsap.to(disc, { rotation: angle, duration: 0.5, ease: 'back.out(1.7)' });
    else disc.style.transform = `rotate(${angle}deg)`;
  }

  function step(dir) {
    turns[reel] += dir;
    if (animate) gsap.fromTo(lever, { y: 0 }, { y: 16, duration: 0.1, yoyo: true, repeat: 1, ease: 'power1.in' });
    show(true);
  }

  lever.addEventListener('click', () => step(1));
  root.querySelector('.vm-next').addEventListener('click', () => step(1));
  root.querySelector('.vm-prev').addEventListener('click', () => step(-1));

  reelBtns.forEach((btn, ri) => {
    btn.addEventListener('click', () => {
      if (ri === reel) return;
      reel = ri;
      reelBtns.forEach((b, bi) => b.setAttribute('aria-pressed', String(bi === ri)));
      show(true);
    });
  });

  // arrow keys work while anything in the View-Master has focus
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
}

/* ---------- project page w one template, filled by ?id= ---------- */
function galleryMedia(g, p) {
  if (!g.src) return '<div class="ph"></div>';
  if (/\.mp4$/i.test(g.src)) return `<video src="${src(g.src)}" controls muted loop playsinline></video>`;
  return `<img src="${src(g.src)}" alt="${g.caption || fullTitle(p)}" loading="lazy">`;
}

function buildProject() {
  const main = document.getElementById('project');
  if (!main) return;

  const id = new URLSearchParams(location.search).get('id');
  const i = PROJECTS.findIndex((p) => p.id === id);
  if (i === -1) {
    main.innerHTML = `<section class="block"><h1 class="section-title">Project not found</h1><p><a href="../work/index.html">← Back to all work</a></p></section>`;
    return;
  }

  const p = PROJECTS[i];
  const cs = p.caseStudy || {};
  const sectionName = (sid) => (SECTIONS.find((s) => s.id === sid) || { title: sid }).title;
  const cover = src(Object.values(p.images || {}).find(Boolean));
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  // no gallery = no gallery section (the cover already shows the main image)
  const gallery = p.gallery || [];
  const textExtras = (p.extra || []).filter((x) => !x.video);
  const mediaExtras = (p.extra || []).filter((x) => x.video);

  let coverHTML = '<div class="ph"></div>';
  if (p.embed) coverHTML = `<iframe src="${p.embed}" title="${p.title}" allowfullscreen loading="lazy"></iframe>`;
  else if (p.video) coverHTML = `<video src="${src(p.video)}"${cover ? ` poster="${cover}"` : ''} controls muted loop playsinline></video>`;
  else if (cover) coverHTML = `<img src="${cover}" alt="${p.title}"${p.coverFit === 'contain' ? ' class="fit-contain"' : ''}>`;
  const tools = p.tools && p.tools.length ? p.tools : ['[Tools]'];

  const block = (label, text) => `<div class="cs-block reveal"><span class="label">${label}</span><p>${text}</p></div>`;

  document.title = `${fullTitle(p)} · Uma Mawrie`;
  main.innerHTML = `
    <section class="project-hero">
      <a href="../work/index.html#${p.id}" class="label back">← All work</a>
      <div class="project-kicker">
        ${p.type === 'client' ? '<span class="tag">Professional</span>' : '<span class="tag tag-personal">Personal</span>'}
        ${p.client ? `<span class="label">${p.client}</span>` : ''}
        <span class="label">${p.year}</span>
      </div>
      <h1 class="project-title">${p.title}</h1>
      <p class="project-summary">${p.summary || '[One sentence: what you made and for who.]'}</p>
      <dl class="project-meta">
        ${p.client ? `<div><dt class="label">Client</dt><dd>${p.client}</dd></div>` : ''}
        <div><dt class="label">Role</dt><dd>${p.role}</dd></div>
        <div><dt class="label">Work</dt><dd>${p.sections.map(sectionName).join(', ')}</dd></div>
        <div><dt class="label">Tools</dt><dd>${tools.join(', ')}</dd></div>
        <div><dt class="label">Year</dt><dd>${p.year}</dd></div>
      </dl>
      ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn">Visit live →</a>` : ''}
    </section>

    <div class="project-cover">${coverHTML}</div>

    <section class="block case-study">
      ${block('Brief', cs.brief || '[What was needed and why.]')}
      ${block('Process', cs.process || '[How you approached it.]')}
      ${block('Outcome', cs.result || '[What came out of it.]')}
    </section>

    ${textExtras.length ? `
      <section class="block case-study extra-grid">
        ${textExtras.map((x) => block(x.label, x.text)).join('')}
      </section>` : ''}

    ${mediaExtras.map((x) => `
      <section class="block extra-block has-media reveal">
        <div class="extra-text"><h2 class="section-title">${x.label}</h2><p>${x.text}</p></div>
        <div class="${x.phone ? 'phone' : 'extra-media'}"><video src="${src(x.video)}"${x.poster ? ` poster="${src(x.poster)}"` : ''} controls muted loop playsinline></video></div>
      </section>`).join('')}

    ${p.reels ? viewmasterHTML(p) : !gallery.length ? '' : `
    <section class="block project-gallery">
      ${gallery.map((g) => `
        <figure class="reveal">
          ${galleryMedia(g, p)}
          ${g.caption ? `<figcaption class="label">${g.caption}</figcaption>` : ''}
        </figure>`).join('')}
    </section>`}

    <nav class="project-nav" aria-label="More projects">
      <a href="index.html?id=${prev.id}"><span class="label">← Previous</span><span class="pn-title">${fullTitle(prev)}</span></a>
      <a href="index.html?id=${next.id}" class="pn-next"><span class="label">Next →</span><span class="pn-title">${fullTitle(next)}</span></a>
    </nav>`;

  if (p.reels) initViewmaster(p);

  if (!reduceMotion) {
    gsap.from('.project-hero > *', { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
  }
}


/* ---------- ABOUT ---------- */
function initAbout() {
  if (!document.body.classList.contains('about')) return;
  if (window.Draggable) Draggable.create('.pill', { bounds: '.pills' });
}


/* ---------- SCROLL REVEALS ---------- */
function initReveals() {
  if (reduceMotion || !window.ScrollTrigger) return;
  gsap.utils.toArray('.reveal, .timeline li').forEach((el) => {
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });
}


/* ---------- START ---------- */
initClock();
buildWork();
buildProject();
initSky();
initIntro(heroIn);
initMarquee();
initContact();
initWork();
initAbout();
initReveals();
