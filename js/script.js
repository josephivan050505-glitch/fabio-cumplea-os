// =============================================
// FABIO SEBASTIAN — NIVEL 12 — Mobile-first JS
// =============================================

(function() {
    'use strict';

    // ===== UTILS =====
    var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ===== LOADER =====
    var loader = document.getElementById('loader');
    document.body.style.overflow = 'hidden';

    function hideLoader() {
        if (!loader) return;
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        // Launch hero confetti after loader
        setTimeout(launchHeroConfetti, 400);
    }

    // Fallback: hide after 3s even if images haven't loaded
    var loaderTimeout = setTimeout(hideLoader, 3000);
    window.addEventListener('load', function() {
        clearTimeout(loaderTimeout);
        setTimeout(hideLoader, 1800);
    });

    // ===== HERO CONFETTI (small burst when page appears) =====
    function launchHeroConfetti() {
        if (typeof confetti === 'undefined') return;
        try {
            confetti({
                particleCount: 40,
                spread: 70,
                colors: ['#FFB800', '#5EEAD4', '#74B9FF', '#FF5E3A'],
                origin: { x: 0.5, y: 0.65 },
                startVelocity: 45,
                ticks: 80,
                decay: 0.92,
                scalar: 0.8
            });
        } catch(e) {}
    }

    // ===== MEGA CONFETTI =====
    function launchMegaConfetti() {
        if (typeof confetti === 'undefined') return;
        var colors = ['#FFB800', '#5EEAD4', '#74B9FF', '#FF5E3A', '#4CAF50', '#FFD700', '#fff'];

        // Left burst
        confetti({ particleCount: 60, spread: 80, colors: colors, origin: { x: 0.15, y: 0.5 }, startVelocity: 55, ticks: 120, decay: 0.92 });
        // Right burst
        confetti({ particleCount: 60, spread: 80, colors: colors, origin: { x: 0.85, y: 0.5 }, startVelocity: 55, ticks: 120, decay: 0.92 });
        // Center burst
        setTimeout(function() {
            confetti({ particleCount: 80, spread: 140, colors: colors, origin: { x: 0.5, y: 0.4 }, startVelocity: 70, ticks: 100, decay: 0.9, scalar: 1.2 });
        }, 200);
        // Minecraft squares
        setTimeout(function() {
            confetti({ particleCount: 30, spread: 360, colors: ['#4CAF50', '#2E7D32', '#5D4037', '#7EC850'], origin: { x: 0.5, y: 0.3 }, startVelocity: 40, ticks: 80, shapes: ['square'], scalar: 1.5 });
        }, 500);
    }

    // ===== SCROLL PROGRESS BAR =====
    var progressFill = document.getElementById('progress-fill');
    function updateProgress() {
        if (!progressFill) return;
        var scrollTop = window.scrollY || window.pageYOffset;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressFill.style.width = pct + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });

    // ===== SCROLL REVEAL (Intersection Observer) =====
    var revealEls = document.querySelectorAll('.reveal');
    var revealObs = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var delay = parseInt(getComputedStyle(entry.target).getPropertyValue('--i') || '0') * 100;
                setTimeout(function() {
                    entry.target.classList.add('visible');
                }, delay);

                // Trigger skill bar fill animations
                var skillFills = entry.target.querySelectorAll('.skill-fill');
                skillFills.forEach(function(fill) {
                    var w = fill.getAttribute('data-w');
                    if (w) {
                        fill.style.width = w + '%';
                    }
                });

                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(function(el) { revealObs.observe(el); });

    // ===== START BUTTON =====
    var startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            var bgMusic = document.getElementById('bg-music');
            var flashOverlay = document.getElementById('flash-overlay');

            // Play music (Beat Drop)
            if (bgMusic) {
                bgMusic.volume = 0.6;
                bgMusic.play().catch(function(e){ console.log("Auto-play blocked", e); });
            }

            // Edit Style Effects: Flash & Shake
            if (flashOverlay) {
                flashOverlay.classList.add('flash-active');
                setTimeout(function(){ flashOverlay.classList.remove('flash-active'); }, 1000);
            }
            document.body.classList.add('shake-active');
            setTimeout(function(){ document.body.classList.remove('shake-active'); }, 600);

            launchMegaConfetti();
            startBtn.style.transform = 'scale(1.1)';
            startBtn.style.transition = 'transform 0.15s';
            setTimeout(function() {
                startBtn.style.transform = '';
                startBtn.style.opacity = '0.5';
                startBtn.style.pointerEvents = 'none';
            }, 200);

            // Hide scroll cue
            var cue = document.getElementById('scroll-cue');
            if (cue) cue.style.opacity = '0';

            // Scroll down
            var timeline = document.getElementById('timeline');
            if (timeline) {
                setTimeout(function() {
                    timeline.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        });
    }

    // ===== SCROLL CUE =====
    var scrollCue = document.getElementById('scroll-cue');
    if (scrollCue) {
        scrollCue.addEventListener('click', function() {
            var timeline = document.getElementById('timeline');
            if (timeline) timeline.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // ===== FLIP CARDS (tap to flip on mobile, hover on desktop) =====
    var flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(function(card) {
        card.addEventListener('click', function(e) {
            // Only toggle if not already handling hover
            e.preventDefault();
            card.classList.toggle('flipped');
        });
    });

    // ===== CAROUSEL DOTS =====
    var carousel = document.getElementById('carousel');
    var dots = document.querySelectorAll('#carousel-dots .dot');

    if (carousel && dots.length) {
        // Update active dot on scroll
        var carouselObs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var idx = Array.prototype.indexOf.call(carousel.children, entry.target);
                    dots.forEach(function(d, i) {
                        d.classList.toggle('active', i === idx);
                    });
                }
            });
        }, { root: carousel, threshold: 0.6 });

        Array.prototype.forEach.call(carousel.children, function(child) {
            carouselObs.observe(child);
        });

        // Click dot to scroll
        dots.forEach(function(dot) {
            dot.addEventListener('click', function() {
                var idx = parseInt(dot.getAttribute('data-idx'));
                var target = carousel.children[idx];
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }
            });
        });
    }

    // ===== SEALED LETTER =====
    var envelope = document.getElementById('envelope');
    var letterReveal = document.getElementById('letter-reveal');
    var envelopeCard = document.getElementById('envelope-card');
    var letterOpened = false;
    var typingText = document.getElementById('typed-letter');
    var fullMessage = 'Fabio, hoy cumples 12 años y estás creciendo súper rápido. Eres un campeón, un chico increíble lleno de energía y creatividad. Espero que este nuevo año esté lleno de victorias, de nuevas construcciones en Minecraft y de partidos inolvidables. ¡Te quiero mucho, disfruta tu día al máximo!';

    function openEnvelope() {
        if (letterOpened) return;
        letterOpened = true;

        if (envelopeCard) {
            envelopeCard.classList.add('opened');
            envelopeCard.style.transition = 'transform 0.5s, opacity 0.5s';
            envelopeCard.style.transform = 'translateY(-20px) scale(0.95)';
            envelopeCard.style.opacity = '0.5';
        }

        setTimeout(function() {
            if (envelopeCard) envelopeCard.style.display = 'none';
            if (letterReveal) letterReveal.classList.add('open');
            // Start typing after letter opens
            setTimeout(function() {
                typeText(fullMessage, typingText, 0);
            }, 400);

            // Small confetti burst
            if (typeof confetti !== 'undefined') {
                try {
                    confetti({ particleCount: 30, spread: 60, colors: ['#FFB800','#5EEAD4','#fff'], origin: { x: 0.5, y: 0.5 }, startVelocity: 30, ticks: 60 });
                } catch(e) {}
            }
        }, 500);
    }

    function typeText(text, el, i) {
        if (!el) return;
        if (i < text.length) {
            el.textContent += text.charAt(i);
            var speed = isMobile ? 22 : 28;
            setTimeout(function() { typeText(text, el, i + 1); }, speed + Math.random() * 12);
        } else {
            // Remove cursor
            var cursor = el.parentElement && el.parentElement.querySelector('.typing-cursor');
            if (cursor) {
                setTimeout(function() { cursor.style.opacity = '0'; }, 1500);
            }
        }
    }

    if (envelopeCard) {
        envelopeCard.addEventListener('click', openEnvelope);
    }

    // ===== FINAL CONFETTI BUTTON =====
    var confettiBtn = document.getElementById('confetti-btn');
    if (confettiBtn) {
        confettiBtn.addEventListener('click', function() {
            launchMegaConfetti();
            // Extra bursts
            setTimeout(function() {
                if (typeof confetti !== 'undefined') {
                    try {
                        confetti({ particleCount: 100, spread: 160, colors: ['#FFB800','#5EEAD4','#74B9FF','#FF5E3A','#4CAF50'], origin: { x: 0.5, y: 0.4 }, startVelocity: 70, ticks: 100, scalar: 1.3 });
                    } catch(e) {}
                }
            }, 300);
        });
    }

    // ===== PARALLAX (gyroscope on mobile, mouse on desktop) =====
    var hero = document.getElementById('hero');
    var heroContent = hero ? hero.querySelector('.hero-content') : null;

    if (heroContent && !prefersReduced) {
        if (isMobile && window.DeviceOrientationEvent) {
            // Gyroscope parallax on mobile
            window.addEventListener('deviceorientation', function(e) {
                var x = (e.gamma || 0) / 45; // -1 to 1
                var y = (e.beta || 0 - 45) / 45; // -1 to 1
                x = Math.max(-1, Math.min(1, x));
                y = Math.max(-1, Math.min(1, y));
                heroContent.style.transform = 'translate(' + (x * 8) + 'px, ' + (y * 4) + 'px)';
            }, { passive: true });
        } else {
            // Mouse parallax on desktop
            document.addEventListener('mousemove', function(e) {
                if (!hero) return;
                var rect = hero.getBoundingClientRect();
                if (rect.bottom < 0 || rect.top > window.innerHeight) return;
                var x = (e.clientX - rect.left) / rect.width - 0.5;
                var y = (e.clientY - rect.top) / rect.height - 0.5;
                heroContent.style.transform = 'translate(' + (x * 10) + 'px, ' + (y * 8) + 'px)';
                heroContent.style.transition = 'transform 0.15s ease-out';
            });
        }
    }

    // ===== HIDE SCROLL CUE ON SCROLL =====
    var scrollCueEl = document.getElementById('scroll-cue');
    var scrollCueHidden = false;
    window.addEventListener('scroll', function() {
        if (scrollCueEl && !scrollCueHidden && window.scrollY > 100) {
            scrollCueHidden = true;
            scrollCueEl.style.opacity = '0';
            scrollCueEl.style.transition = 'opacity 0.5s';
        }
    }, { passive: true });

    // ===== INITIAL PROGRESS =====
    updateProgress();

    // ===== DEBUG =====
    console.log('%c🎮 NIVEL 12 DESBLOQUEADO — FABIO SEBASTIAN', 'font-size:16px;font-weight:bold;color:#FFB800;');
    console.log('%c¡Feliz cumpleaños, campeón! ⚽⛏️🏆', 'font-size:12px;color:#5EEAD4;');

})();