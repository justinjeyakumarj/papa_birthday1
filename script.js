/* ======================================================
   BIRTHDAY SURPRISE WEBSITE — script.js
   Vanilla JavaScript — All Features
====================================================== */

'use strict';

/* =====================================================
   CUSTOM CURSOR
===================================================== */
(function initCursor() {
  const cursor = document.getElementById('cursorGlow');
  let mx = -100, my = -100, cx = -100, cy = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.addEventListener('mousedown', () => { cursor.style.width = '18px'; cursor.style.height = '18px'; });
  document.addEventListener('mouseup', () => { cursor.style.width = '28px'; cursor.style.height = '28px'; });
})();

/* =====================================================
   LOADING SCREEN
===================================================== */
(function initLoader() {
  const screen = document.getElementById('loadingScreen');
  const fill   = document.getElementById('loadingFill');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 4 + 1;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(() => {
        screen.classList.add('hidden');
        document.body.style.overflow = 'auto';
        startAllAnimations();
      }, 600);
    }
    fill.style.width = progress + '%';
  }, 60);
  document.body.style.overflow = 'hidden';
})();

function startAllAnimations() {
  initParticles();
  initScrollReveal();
  spawnHeroHearts();
  spawnFinalHearts();
  initTypingText();
}

/* =====================================================
   SMOOTH SCROLL
===================================================== */
function smoothScrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* =====================================================
   PARTICLE BACKGROUND
===================================================== */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(255,45,111,', 'rgba(255,111,163,', 'rgba(180,20,80,'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.8 + 0.4;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.alpha = Math.random() * 0.5 + 0.1;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.life > this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function animParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animParticles);
  }
  animParticles();
}

/* =====================================================
   SCROLL REVEAL
===================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .timeline-item, .love-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 80);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
}

/* =====================================================
   HERO FLOATING HEARTS
===================================================== */
function spawnHeroHearts() {
  const container = document.getElementById('floatingHeartsBg');
  const icons = ['❤️','💕','💗','💖','💝','🌹'];
  for (let i = 0; i < 28; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = icons[Math.floor(Math.random() * icons.length)];
    const size = (Math.random() * 1.4 + 0.5).toFixed(2);
    const dur  = (Math.random() * 8 + 6).toFixed(1);
    const del  = (Math.random() * 12).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    h.style.cssText = `--size:${size}rem;--duration:${dur}s;--delay:${del}s;--left:${left}%`;
    container.appendChild(h);
  }
}

/* =====================================================
   CARD HEARTS
===================================================== */
function spawnCardHearts() {
  const container = document.getElementById('cardHearts');
  const icons = ['💗','💕','❤️'];
  for (let i = 0; i < 10; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = icons[i % icons.length];
    const size = (Math.random() * 0.8 + 0.4).toFixed(2);
    const dur  = (Math.random() * 5 + 4).toFixed(1);
    const del  = (Math.random() * 6).toFixed(1);
    const left = (Math.random() * 90 + 5).toFixed(1);
    h.style.cssText = `--size:${size}rem;--duration:${dur}s;--delay:${del}s;--left:${left}%`;
    h.style.bottom = '0';
    container.appendChild(h);
  }
}
spawnCardHearts();

/* =====================================================
   TYPING TEXT ANIMATION
===================================================== */
function initTypingText() {
  const el = document.getElementById('typingText');
  const text = `என் அன்பே, இன்று உன் பிறந்த நாள் — என் வாழ்வின் மிக அழகான நாட்களில் ஒன்று. You are the kind of love that poets write about, the kind that makes ordinary moments feel extraordinary. Every time you laugh, the whole world feels lighter. Every time you hold my hand, I feel like I'm exactly where I'm supposed to be.\n\nநீ என் மூச்சு, என் வாழ்வு, என் எல்லாமே. The way your eyes light up when you talk about something you love — that moment is my favorite place in the world. I don't have enough words in any language to tell you how deeply, completely, and endlessly you are loved.\n\nHappy Birthday, my love. May this year bring you everything your beautiful heart deserves — because you deserve absolutely everything.`;

  let idx = 0;
  let timer;

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';

  function type() {
    if (idx < text.length) {
      const char = text[idx];
      if (char === '\n') {
        el.appendChild(document.createElement('br'));
        el.appendChild(document.createElement('br'));
      } else {
        const span = document.createTextNode(char);
        el.appendChild(span);
      }
      el.appendChild(cursor);
      idx++;
      timer = setTimeout(type, idx < 50 ? 40 : 22);
    }
  }

  // Start when section enters viewport
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && idx === 0) { type(); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(document.getElementById('letter'));
}

/* =====================================================
   PHOTO GALLERY
===================================================== */
(function initGallery() {
  const photos = [
    { icon: '🌸', gradient: 'linear-gradient(135deg, #2d0820 0%, #5c1040 100%)', caption: 'The day everything began…' },
    { icon: '🌙', gradient: 'linear-gradient(135deg, #0d0a2e 0%, #2a1060 100%)', caption: 'Our late-night adventures' },
    { icon: '🌹', gradient: 'linear-gradient(135deg, #3d0015 0%, #8b0038 100%)', caption: 'You, in full bloom' },
    { icon: '✨', gradient: 'linear-gradient(135deg, #1a0a30 0%, #3d1a60 100%)', caption: 'Stars couldn\'t outshine you' },
    { icon: '💫', gradient: 'linear-gradient(135deg, #1c0830 0%, #4a0d5c 100%)', caption: 'A moment frozen in time' },
    { icon: '🌊', gradient: 'linear-gradient(135deg, #001a3d 0%, #003366 100%)', caption: 'Endless like the ocean' },
    { icon: '🦋', gradient: 'linear-gradient(135deg, #1a2a0d 0%, #2d4d1a 100%)', caption: 'Free and beautiful, like you' },
    { icon: '🌺', gradient: 'linear-gradient(135deg, #3d1500 0%, #7a2c00 100%)', caption: 'Every colour is you' },
    { icon: '💎', gradient: 'linear-gradient(135deg, #0d1f3d 0%, #1a3a6e 100%)', caption: 'My most precious treasure' },
  ];

  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lbPlaceholder = document.getElementById('lightboxPlaceholder');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');

  photos.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal';
    item.innerHTML = `
      <div class="gallery-placeholder" style="background:${p.gradient}">
        <span class="gallery-icon">${p.icon}</span>
      </div>
      <div class="gallery-caption">${p.caption}</div>
    `;
    item.addEventListener('click', () => openLightbox(p));
    grid.appendChild(item);
  });

  function openLightbox(p) {
    lbPlaceholder.style.background = p.gradient;
    lbPlaceholder.innerHTML = `<span style="font-size:4rem">${p.icon}</span>`;
    lbCaption.textContent = p.caption;
    lightbox.classList.add('open');
  }

  function closeLightbox() { lightbox.classList.remove('open'); }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
})();

/* =====================================================
   TIMELINE
===================================================== */
(function initTimeline() {
  const events = [
    { icon: '👋', title: 'June 3 — The First Hello ❤️', desc: 'A single moment that changed absolutely everything. That first glance, that first smile — it was fate saying "here they are."' },
    { icon: '📞', title: 'Late Night Calls', desc: 'Midnight conversations that stretched into sunrise. We talked about everything and nothing, and somehow it was perfect.' },
    { icon: '😊', title: 'Endless Smiles', desc: 'The kind of happiness that comes from the inside — because you existed in my world.' },
    { icon: '⚡', title: 'Our Crazy Fights', desc: 'Even our storms were beautiful. We argued, we cried, and then we chose each other again — every single time.' },
    { icon: '💪', title: 'Stronger Than Ever', desc: 'What didn\'t break us made us unbreakable. We grew into something neither of us could have imagined alone.' },
    { icon: '∞', title: 'Forever Together', desc: 'This isn\'t just a chapter. This is the whole story — and it has no ending.' },
  ];

  const container = document.getElementById('timelineItems');

  events.forEach((ev, i) => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.style.transitionDelay = (i * 0.15) + 's';
    item.innerHTML = `
      <div class="timeline-content">
        <span class="timeline-icon">${ev.icon}</span>
        <h3 class="timeline-title">${ev.title}</h3>
        <p class="timeline-desc">${ev.desc}</p>
      </div>
      <div class="timeline-dot"></div>
    `;
    container.appendChild(item);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach(el => io.observe(el));
})();

/* =====================================================
   WHY I LOVE YOU
===================================================== */
(function initLoveCards() {
  const reasons = [
    { icon: '😊', title: 'Your Smile', desc: 'It lights up every dark corner of my world.' },
    { icon: '🎵', title: 'Your Voice', desc: 'The most beautiful sound I\'ve ever known.' },
    { icon: '🤗', title: 'Your Care', desc: 'The way you love quietly and completely.' },
    { icon: '🌪️', title: 'Your Madness', desc: 'Your beautiful, wonderful, perfect chaos.' },
    { icon: '👁️', title: 'Your Eyes', desc: 'Two entire universes I could get lost in.' },
    { icon: '🛡️', title: 'Your Support', desc: 'You believe in me even when I don\'t.' },
    { icon: '💭', title: 'Your Mind', desc: 'How you think, dream, and see the world.' },
    { icon: '🌙', title: 'Your Patience', desc: 'You wait for me even when I\'m slow to arrive.' },
    { icon: '🔥', title: 'Your Passion', desc: 'The fire in you that inspires me every day.' },
    { icon: '💞', title: 'Just You', desc: 'Everything about you — every single part.' },
  ];

  const grid = document.getElementById('loveGrid');

  reasons.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'love-card';
    card.style.transitionDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <span class="love-icon">${r.icon}</span>
      <h3 class="love-title">${r.title}</h3>
      <p class="love-desc">${r.desc}</p>
    `;
    grid.appendChild(card);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.love-card');
        cards.forEach((c, i) => {
          setTimeout(() => c.classList.add('visible'), i * 80);
        });
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  io.observe(grid);
})();

/* =====================================================
   COUNTDOWN TIMER
===================================================== */
(function initCountdown() {
  const target = new Date('2027-01-01T00:00:00').getTime();

  const daysEl    = document.getElementById('daysNum');
  const hoursEl   = document.getElementById('hoursNum');
  const minutesEl = document.getElementById('minutesNum');
  const secondsEl = document.getElementById('secondsNum');

  let prevSeconds = -1;

  function pad(n, len = 2) { return String(n).padStart(len, '0'); }

  function flashFlip(el) {
    el.classList.remove('flip');
    void el.offsetWidth;
    el.classList.add('flip');
    setTimeout(() => el.classList.remove('flip'), 300);
  }

  function tick() {
    const now  = Date.now();
    const diff = target - now;
    if (diff <= 0) {
      daysEl.textContent = minutesEl.textContent = hoursEl.textContent = secondsEl.textContent = '00';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    daysEl.textContent    = pad(d, 3);
    hoursEl.textContent   = pad(h);
    minutesEl.textContent = pad(m);

    if (s !== prevSeconds) {
      prevSeconds = s;
      secondsEl.textContent = pad(s);
      flashFlip(secondsEl);
      if (s === 0) {
        flashFlip(minutesEl);
        if (m === 0) {
          flashFlip(hoursEl);
          if (h === 0) flashFlip(daysEl);
        }
      }
    }
  }
  tick();
  setInterval(tick, 250);
})();

/* =====================================================
   MUSIC PLAYER (UI Demo)
===================================================== */
(function initPlayer() {
  const playBtn  = document.getElementById('playBtn');
  const vinyl    = document.getElementById('playerVinyl');
  const eq       = document.getElementById('equalizer');
  const fill     = document.getElementById('progressFill');
  const thumb    = document.getElementById('progressThumb');
  const timeEl   = document.getElementById('currentTime');

  let playing  = false;
  let progress = 0;       // 0–100
  let timer;
  const TOTAL  = 225;     // 3:45 in seconds
  let elapsed  = 0;

  function fmt(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2,'0')}`;
  }

  function setProgress(pct) {
    fill.style.width  = pct + '%';
    thumb.style.left  = pct + '%';
    elapsed = (pct / 100) * TOTAL;
    timeEl.textContent = fmt(elapsed);
  }

  function startPlay() {
    playing = true;
    playBtn.textContent = '⏸';
    vinyl.classList.add('spinning');
    eq.classList.add('active');
    timer = setInterval(() => {
      elapsed += 0.25;
      if (elapsed >= TOTAL) { elapsed = 0; }
      setProgress((elapsed / TOTAL) * 100);
    }, 250);
  }

  function pausePlay() {
    playing = false;
    playBtn.textContent = '▶';
    vinyl.classList.remove('spinning');
    eq.classList.remove('active');
    clearInterval(timer);
  }

  playBtn.addEventListener('click', () => { playing ? pausePlay() : startPlay(); });

  document.getElementById('prevBtn').addEventListener('click', () => {
    elapsed = 0; setProgress(0); if (playing) { pausePlay(); startPlay(); }
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    elapsed = 0; setProgress(0); if (playing) { pausePlay(); startPlay(); }
  });

  // Click on progress bar
  document.getElementById('progressBar').addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const pct  = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, pct)));
  });
})();

/* =====================================================
   SURPRISE + CONFETTI + MODAL
===================================================== */
(function initSurprise() {
  const surpriseBtn  = document.getElementById('surpriseBtn');
  const overlay      = document.getElementById('modalOverlay');
  const modalClose   = document.getElementById('modalClose');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctx          = confettiCanvas.getContext('2d');
  const modalHearts  = document.getElementById('modalHearts');

  surpriseBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    launchConfetti();
    spawnModalHearts();
  });

  function closeModal() {
    overlay.classList.remove('open');
    confettiCanvas.classList.remove('active');
    confettiPieces = [];
  }

  modalClose.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ---- Confetti ----
  let confettiPieces = [];
  let confettiRunning = false;

  function launchConfetti() {
    confettiCanvas.width  = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    confettiCanvas.classList.add('active');

    confettiPieces = [];
    const COLORS = ['#ff2d6f','#ff6fa3','#ff1744','#e91e63','#ad1457','#ffffff','#ffd700','#f48fb1'];
    for (let i = 0; i < 180; i++) {
      confettiPieces.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height - confettiCanvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 5 + 3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 5 + 2,
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 8,
        life: 0,
        maxLife: Math.random() * 200 + 150,
        shape: Math.random() > 0.5 ? 'rect' : 'heart',
      });
    }

    if (!confettiRunning) { confettiRunning = true; animConfetti(); }
  }

  function animConfetti() {
    if (confettiPieces.length === 0) { confettiRunning = false; return; }
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach((p, i) => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.rotV;
      p.life++;
      const alpha = p.life < 20 ? p.life / 20 : p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else {
        drawMiniHeart(ctx, p.w);
      }
      ctx.restore();
    });
    confettiPieces = confettiPieces.filter(p => p.life < p.maxLife && p.y < confettiCanvas.height + 20);
    requestAnimationFrame(animConfetti);
  }

  function drawMiniHeart(ctx, size) {
    const s = size / 10;
    ctx.beginPath();
    ctx.moveTo(0, -s * 2);
    ctx.bezierCurveTo(s * 5, -s * 7, s * 10, s * 2, 0, s * 8);
    ctx.bezierCurveTo(-s * 10, s * 2, -s * 5, -s * 7, 0, -s * 2);
    ctx.closePath();
    ctx.fill();
  }

  function spawnModalHearts() {
    modalHearts.innerHTML = '';
    const icons = ['💗','💕','❤️','💖'];
    for (let i = 0; i < 14; i++) {
      const h = document.createElement('span');
      h.className = 'float-heart';
      h.textContent = icons[i % icons.length];
      const size = (Math.random() * 0.8 + 0.4).toFixed(2);
      const dur  = (Math.random() * 3 + 2.5).toFixed(1);
      const del  = (Math.random() * 2).toFixed(1);
      const left = (Math.random() * 90 + 5).toFixed(1);
      h.style.cssText = `--size:${size}rem;--duration:${dur}s;--delay:${del}s;--left:${left}%`;
      h.style.bottom = '0';
      modalHearts.appendChild(h);
    }
  }
})();

/* =====================================================
   STARS CANVAS (Final Section)
===================================================== */
(function initStars() {
  const canvas = document.getElementById('starsCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    const section = document.getElementById('final');
    W = canvas.width  = section.offsetWidth;
    H = canvas.height = section.offsetHeight;
  }
  window.addEventListener('resize', resize);

  class Star {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * (W || window.innerWidth);
      this.y     = Math.random() * (H || window.innerHeight);
      this.r     = Math.random() * 1.5 + 0.3;
      this.alpha = Math.random() * 0.8 + 0.2;
      this.speed = Math.random() * 0.005 + 0.002;
      this.phase = Math.random() * Math.PI * 2;
    }
    draw(t) {
      const a = this.alpha * (0.5 + 0.5 * Math.sin(t * this.speed * 100 + this.phase));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,220,240,${a})`;
      ctx.fill();
    }
  }

  // Init when section enters viewport
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      resize();
      for (let i = 0; i < 200; i++) stars.push(new Star());
      let t = 0;
      function animStars() {
        t += 0.016;
        ctx.clearRect(0, 0, W, H);
        stars.forEach(s => s.draw(t));
        requestAnimationFrame(animStars);
      }
      animStars();
      io.disconnect();
    }
  }, { threshold: 0.1 });
  io.observe(document.getElementById('final'));
})();

/* =====================================================
   FINAL SECTION FLOATING HEARTS
===================================================== */
function spawnFinalHearts() {
  const container = document.getElementById('finalHearts');
  const icons = ['❤️','💕','💗','💖'];
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = icons[i % icons.length];
    const size = (Math.random() * 1.2 + 0.5).toFixed(2);
    const dur  = (Math.random() * 10 + 8).toFixed(1);
    const del  = (Math.random() * 15).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    h.style.cssText = `--size:${size}rem;--duration:${dur}s;--delay:${del}s;--left:${left}%`;
    container.appendChild(h);
  }
}

/* =====================================================
   GALLERY GRADIENT HELPERS
===================================================== */
// Apply gradients dynamically
(function applyGalleryGradients() {
  const items = document.querySelectorAll('.gallery-placeholder');
  const gradients = [
    'linear-gradient(135deg,#2d0820,#5c1040)',
    'linear-gradient(135deg,#0d0a2e,#2a1060)',
    'linear-gradient(135deg,#3d0015,#8b0038)',
    'linear-gradient(135deg,#1a0a30,#3d1a60)',
    'linear-gradient(135deg,#1c0830,#4a0d5c)',
    'linear-gradient(135deg,#001a3d,#003366)',
    'linear-gradient(135deg,#1a2a0d,#2d4d1a)',
    'linear-gradient(135deg,#3d1500,#7a2c00)',
    'linear-gradient(135deg,#0d1f3d,#1a3a6e)',
  ];
  items.forEach((el, i) => {
    if (!el.style.background) el.style.background = gradients[i % gradients.length];
  });
})();

/* =====================================================
   RESIZE HANDLERS
===================================================== */
window.addEventListener('resize', () => {
  const confettiCanvas = document.getElementById('confettiCanvas');
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});
