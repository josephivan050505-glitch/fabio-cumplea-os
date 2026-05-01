// =============================================
// FABIO SEBASTIAN · NIVEL 12 · MINECRAFT EDITION
// =============================================
(function() {
  'use strict';

  // ===== LOADER =====
  var loader = document.getElementById('loader');
  document.body.style.overflow = 'hidden';
  var loaderTimer = setTimeout(function() { hideLoader(); }, 2800);
  window.addEventListener('load', function() {
    clearTimeout(loaderTimer);
    setTimeout(hideLoader, 1600);
  });
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    spawnOrbs();
  }

  // ===== XP ORBS =====
  var orbsContainer = document.getElementById('xp-orbs');
  var orbColors = ['#80FF20', '#FFE020', '#5EEAD4', '#7EC850', '#74B9FF', '#FFB800'];
  function spawnOrbs() {
    if (!orbsContainer) return;
    for (var i = 0; i < 16; i++) {
      (function(idx) {
        setTimeout(function() { createOrb(); }, idx * 200);
      })(i);
    }
    setInterval(function() {
      if (document.hidden) return;
      createOrb();
      if (Math.random() > 0.55) createOrb();
    }, 900);
  }
  function createOrb() {
    if (!orbsContainer) return;
    var orb = document.createElement('div');
    orb.className = 'xp-orb';
    orb.style.left = Math.random() * 95 + '%';
    orb.style.width = orb.style.height = (6 + Math.random() * 14) + 'px';
    orb.style.animationDuration = (5 + Math.random() * 10) + 's';
    orb.style.color = orbColors[Math.floor(Math.random() * orbColors.length)];
    orb.style.borderRadius = Math.random() > 0.5 ? '2px' : '50%';
    orbsContainer.appendChild(orb);
    orb.addEventListener('animationend', function() { orb.remove(); });
  }

  // ===== PROGRESS BAR =====
  var xpFill = document.getElementById('xp-fill');
  window.addEventListener('scroll', function() {
    if (!xpFill) return;
    var pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    xpFill.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });

  // ===== SCROLL REVEAL =====
  var revealEls = document.querySelectorAll('.reveal');
  var revealObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var i = parseInt(getComputedStyle(entry.target).getPropertyValue('--i') || '0');
        setTimeout(function() { entry.target.classList.add('visible'); }, i * 90);
        // Trigger stat fills
        var fills = entry.target.querySelectorAll('.stat-fill');
        fills.forEach(function(f) {
          var w = f.getAttribute('data-w');
          if (w) f.style.width = w + '%';
        });
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(function(el) { revealObs.observe(el); });

  // ===== START BUTTON =====
  var startBtn = document.getElementById('start-btn');
  var bgMusic = document.getElementById('bg-music');
  if (startBtn) {
    startBtn.addEventListener('click', function() {
      if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(function(e) { console.log('Audio autoplay prevented'); });
      }
      megaConfetti();
      var scrollCue = document.getElementById('hero-scroll');
      if (scrollCue) scrollCue.style.opacity = '0';
      var chest = document.getElementById('chest');
      setTimeout(function() { if (chest) chest.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 200);
    });
  }

  // ===== HERO SCROLL HINT =====
  var scrollCue = document.getElementById('hero-scroll');
  var scrollCueHidden = false;
  if (scrollCue) {
    scrollCue.addEventListener('click', function() {
      var chest = document.getElementById('chest');
      if (chest) chest.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  window.addEventListener('scroll', function() {
    if (scrollCue && !scrollCueHidden && window.scrollY > 60) {
      scrollCueHidden = true; scrollCue.style.opacity = '0'; scrollCue.style.transition = 'opacity .4s';
    }
  }, { passive: true });

  // ===== CHEST OPEN =====
  var chestWrapper = document.getElementById('chest-wrapper');
  var chestObj = document.getElementById('chest-obj');
  var chestOpened = false;
  if (chestWrapper && chestObj) {
    chestWrapper.addEventListener('click', function() {
      if (chestOpened) return;
      chestOpened = true;
      chestObj.classList.add('opened');
      // Golden confetti
      setTimeout(function() {
        if (typeof confetti !== 'undefined') {
          confetti({ particleCount: 80, spread: 100, colors: ['#FFD700','#FFE020','#5EEAD4','#fff'], origin: { x: 0.5, y: 0.4 }, startVelocity: 55, ticks: 100, decay: 0.92, scalar: 1.1 });
        }
      }, 500);
      // Extra sparkly burst
      setTimeout(function() {
        if (typeof confetti !== 'undefined') {
          confetti({ particleCount: 40, spread: 50, colors: ['#FFD700','#80FF20'], origin: { x: 0.5, y: 0.45 }, startVelocity: 35, ticks: 60, decay: 0.9, scalar: 0.7 });
        }
      }, 900);
    });
  }

  // ===== BOOK OPEN + TYPING =====
  var mcBook = document.getElementById('mc-book');
  var bookOpened = false;
  var typedBook = document.getElementById('typed-book');
  var bookMsg = 'Fabio, hoy cumples 12 años. Eres un campeón lleno de energía y creatividad. Que este nuevo año esté lleno de victorias, nuevas construcciones en Minecraft y partidos inolvidables. ¡Te quiero mucho, disfruta tu día al máximo!';

  function openBook() {
    if (bookOpened || !mcBook) return;
    bookOpened = true;
    mcBook.classList.add('opened');
    // Hide cover after animation
    var cover = document.getElementById('book-cover');
    if (cover) {
      cover.style.transition = 'opacity .4s';
      cover.style.opacity = '0';
    }
    // Typing
    setTimeout(function() {
      typeBook(bookMsg, typedBook, 0);
    }, 500);
    // Small confetti
    setTimeout(function() {
      if (typeof confetti !== 'undefined') {
        confetti({ particleCount: 30, spread: 50, colors: ['#FFD700','#5EEAD4'], origin: { x: 0.5, y: 0.6 }, startVelocity: 30, ticks: 50, scalar: 0.6 });
      }
    }, 600);
  }
  function typeBook(text, el, i) {
    if (!el) return;
    if (i < text.length) {
      el.textContent += text.charAt(i);
      setTimeout(function() { typeBook(text, el, i + 1); }, 22 + Math.random() * 10);
    }
  }
  if (mcBook) {
    mcBook.addEventListener('click', openBook);
  }

  // ===== CREEPER EXPLOSION =====
  var creeperBtn = document.getElementById('creeper-btn');
  var creeperBoom = document.getElementById('creeper-boom');
  if (creeperBtn) {
    creeperBtn.addEventListener('click', function() {
      // Flash overlay
      if (creeperBoom) {
        creeperBoom.classList.add('active');
        setTimeout(function() { creeperBoom.classList.remove('active'); }, 600);
      }
      // Body shake
      document.body.classList.add('shake');
      setTimeout(function() { document.body.classList.remove('shake'); }, 500);
      // Mega confetti (green/black)
      if (typeof confetti !== 'undefined') {
        confetti({ particleCount: 120, spread: 140, colors: ['#7EC850','#4C9F32','#3A7D24','#1A1A2E','#FFB800','#fff'], origin: { x: 0.5, y: 0.5 }, startVelocity: 65, ticks: 100, decay: 0.9, scalar: 1.3 });
        setTimeout(function() {
          confetti({ particleCount: 60, spread: 100, colors: ['#7EC850','#1A1A2E'], origin: { x: 0.5, y: 0.4 }, startVelocity: 50, ticks: 60, shapes: ['square'], scalar: 1.8 });
        }, 250);
        setTimeout(function() {
          confetti({ particleCount: 40, spread: 80, colors: ['#FF5E3A','#FFB800','#fff'], origin: { x: 0.5, y: 0.3 }, startVelocity: 40, ticks: 50, scalar: 0.8 });
        }, 500);
      }
    });
  }

  // ===== CAROUSEL DOTS =====
  var carousel = document.getElementById('mem-carousel');
  var dotsContainer = document.getElementById('carousel-dots');
  if (carousel && dotsContainer) {
    var cards = carousel.querySelectorAll('.mem-card');
    cards.forEach(function(_, i) {
      var dot = document.createElement('button');
      dot.className = i === 0 ? 'active' : '';
      dot.setAttribute('data-idx', i);
      dot.setAttribute('aria-label', 'Foto ' + (i + 1));
      dot.addEventListener('click', function() {
        var target = carousel.children[i];
        if (target) target.scrollIntoView({ behavior: 'smooth', inline: 'center' });
      });
      dotsContainer.appendChild(dot);
    });
    // Update active dot on scroll
    carousel.addEventListener('scroll', function() {
      var dots = dotsContainer.querySelectorAll('button');
      var scrollLeft = carousel.scrollLeft;
      var w = carousel.offsetWidth;
      var idx = Math.round(scrollLeft / w);
      dots.forEach(function(d, i) { d.classList.toggle('active', i === idx); });
    }, { passive: true });
  }

  // ===== UTILITY: MEGA CONFETTI =====
  function megaConfetti() {
    if (typeof confetti === 'undefined') return;
    var cols = ['#7EC850','#FFB800','#5EEAD4','#74B9FF','#FF5E3A','#FFD700','#fff'];
    confetti({ particleCount: 70, spread: 80, colors: cols, origin: { x: 0.2, y: 0.55 }, startVelocity: 50, ticks: 100, decay: 0.92 });
    confetti({ particleCount: 70, spread: 80, colors: cols, origin: { x: 0.8, y: 0.55 }, startVelocity: 50, ticks: 100, decay: 0.92 });
    setTimeout(function() { confetti({ particleCount: 60, spread: 120, colors: cols, origin: { x: 0.5, y: 0.45 }, startVelocity: 60, ticks: 90, scalar: 1.1 }); }, 250);
  }

  // ===== DEVICE ORIENTATION PARALLAX =====
  var heroContent = document.querySelector('.hero-content');
  if (heroContent && window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', function(e) {
      var x = Math.max(-1, Math.min(1, (e.gamma || 0) / 45));
      var y = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 45));
      heroContent.style.transform = 'translate(' + (x * 6) + 'px, ' + (y * 3) + 'px)';
    }, { passive: true });
  }

  // ===== CONSOLE EASTER EGG =====
  console.log('%c⛏️ %cFABIO SEBASTIAN — ¡NIVEL 12 DESBLOQUEADO! %c⛏️',
    'font-size:18px;','font-size:18px;font-weight:bold;color:#FFD700;','font-size:18px;');
  console.log('%c🎮 Feliz cumpleaños, campeón. A seguir construyendo mundos épicos. ⚽🏆',
    'font-size:11px;color:#5EEAD4;');

})();