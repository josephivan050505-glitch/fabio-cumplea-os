// =============================================
// FABIO BIRTHDAY - NIVEL 12 DESBLOQUEADO
// Epic interactive birthday experience
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    // ========== LOADING SCREEN ==========
    const loader = document.getElementById('loader');
    const body = document.body;

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            body.style.overflow = '';
            // Trigger initial animations
            spawnParticles();
        }, 2000);
    });

    // Block scroll during loading
    body.style.overflow = 'hidden';

    // ========== PARTICLES SYSTEM ==========
    const particlesContainer = document.getElementById('particles');
    const pixelItems = ['💎', '⛏️', '🗡️', '🧱', '⭐', '🎮', '⚽', '🏆', '🌟', '🍀', '🔥', '🎯'];

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = pixelItems[Math.floor(Math.random() * pixelItems.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (12 + Math.random() * 20) + 'px';
        particle.style.animationDuration = (4 + Math.random() * 8) + 's';
        particle.style.animationName = Math.random() > 0.5 ? 'float-up' : 'float-up-2';
        particlesContainer.appendChild(particle);

        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    }

    function spawnParticles() {
        // Initial burst
        for (let i = 0; i < 15; i++) {
            setTimeout(() => createParticle(), i * 150);
        }
        // Continuous spawning
        setInterval(() => {
            if (document.hidden) return;
            createParticle();
            if (Math.random() > 0.6) createParticle();
        }, 800);
    }

    // ========== PARALLAX EFFECT ==========
    const hero = document.getElementById('hero');
    const layer1 = hero.querySelector('.layer-1');
    const layer2 = hero.querySelector('.layer-2');
    const layer3 = hero.querySelector('.layer-3');

    function updateParallax() {
        if (!hero) return;
        const heroRect = hero.getBoundingClientRect();
        if (heroRect.bottom < 0 || heroRect.top > window.innerHeight) return;

        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        const progress = scrollY / heroHeight;

        if (layer1) layer1.style.transform = `translateY(${progress * 30}px)`;
        if (layer2) layer2.style.transform = `translateY(${progress * 50}px)`;
        if (layer3) layer3.style.transform = `translateY(${progress * 15}px)`;
    }

    // ========== SCROLL REVEAL (Intersection Observer) ==========
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Trigger skill bar animations when skills section enters view
                if (entry.target.closest('.skill-node')) {
                    const fill = entry.target.querySelector('.skill-fill');
                    if (fill) {
                        const targetWidth = fill.style.width;
                        fill.style.width = '0%';
                        setTimeout(() => { fill.style.width = targetWidth; }, 200);
                    }
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ========== COUNTER ANIMATION ==========
    const counters = document.querySelectorAll('.counter');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const start = performance.now();

                function updateCounter(timestamp) {
                    const elapsed = timestamp - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.floor(eased * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ========== TYPING EFFECT ==========
    const typingText = document.getElementById('typing-text');
    const message = `Fabio, hoy cumples 12 años y estás creciendo súper rápido. Eres un campeón, un chico increíble lleno de energía y creatividad. Espero que este nuevo año esté lleno de victorias, de nuevas construcciones en Minecraft y de partidos inolvidables. ¡Te quiero mucho, disfruta tu día al máximo! Feliz cumpleaños, campeón.`;

    let typingStarted = false;

    const typingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !typingStarted) {
                typingStarted = true;
                typeMessage(message, typingText, 0);
                typingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (typingText) {
        typingObserver.observe(typingText.parentElement);
    }

    function typeMessage(text, element, index) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            setTimeout(() => typeMessage(text, element, index + 1), 25 + Math.random() * 15);
        } else {
            // Hide cursor after typing
            const cursor = document.querySelector('.typing-cursor');
            if (cursor) {
                setTimeout(() => { cursor.style.display = 'none'; }, 2000);
            }
        }
    }

    // ========== CONFETTI SYSTEM ==========
    function fireMegaConfetti() {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const colors = ['#4CAF50', '#2E7D32', '#5D4037', '#74B9FF', '#43A1D5',
                        '#FFFFFF', '#FFD700', '#FF6B35', '#F1C40F', '#64FFDA',
                        '#E74C3C', '#9B59B6'];

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        // Burst 1: Big confetti
        const interval1 = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) { clearInterval(interval1); return; }
            const particleCount = 35 * (timeLeft / duration);

            confetti(Object.assign({}, {
                particleCount: Math.floor(particleCount),
                spread: 70,
                colors: colors,
                origin: { x: 0.2, y: 0.4 },
                startVelocity: 60,
                ticks: 200,
                decay: 0.92,
                scalar: 1.2
            }));

            confetti(Object.assign({}, {
                particleCount: Math.floor(particleCount),
                spread: 70,
                colors: colors,
                origin: { x: 0.8, y: 0.4 },
                startVelocity: 60,
                ticks: 200,
                decay: 0.92,
                scalar: 1.2
            }));
        }, 200);

        // Burst 2: Small fast particles
        const interval2 = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) { clearInterval(interval2); return; }
            confetti({
                particleCount: 25,
                spread: 120,
                colors: colors,
                origin: { x: 0.5, y: 0.3 },
                startVelocity: 80,
                ticks: 120,
                decay: 0.9,
                scalar: 0.8
            });
        }, 300);

        // Burst 3: Minecraft themed
        const mcColors = ['#4CAF50', '#2E7D32', '#5D4037', '#8B6914', '#7EC850'];
        const interval3 = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) { clearInterval(interval3); return; }
            confetti({
                particleCount: 15,
                spread: 360,
                colors: mcColors,
                origin: { x: Math.random(), y: Math.random() * 0.5 },
                startVelocity: 45,
                ticks: 100,
                shapes: ['square'],
                scalar: 1.5
            });
        }, 400);
    }

    function fireQuickPoof() {
        const colors = ['#4CAF50', '#FFD700', '#74B9FF', '#FFFFFF', '#FF6B35'];
        confetti({
            particleCount: 150,
            spread: 180,
            colors: colors,
            origin: { x: 0.5, y: 0.5 },
            startVelocity: 50,
            ticks: 80,
            decay: 0.9,
            scalar: 1
        });
    }

    // ========== START BUTTON ==========
    const startBtn = document.getElementById('start-btn');
    const bgMusic = document.getElementById('bg-music');

    startBtn.addEventListener('click', () => {
        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Navegador bloqueó el autoplay", e));
        }
        fireQuickPoof();
        setTimeout(() => fireMegaConfetti(), 400);

        startBtn.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        startBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            startBtn.style.transform = 'scale(1)';
            startBtn.style.opacity = '0.6';
            startBtn.style.pointerEvents = 'none';
        }, 500);

        // Scroll to stats
        const stats = document.getElementById('stats');
        if (stats) {
            setTimeout(() => {
                stats.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        }

        // Spawn extra particles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createParticle(), i * 50);
        }
    });

    // ========== FINAL CONFETTI BUTTON ==========
    const finalBtn = document.getElementById('final-confetti');
    if (finalBtn) {
        finalBtn.addEventListener('click', () => {
            fireMegaConfetti();
            // Burst extra
            for (let i = 0; i < 5; i++) {
                setTimeout(() => fireQuickPoof(), i * 200);
            }
            // Spawn tons of particles
            for (let i = 0; i < 40; i++) {
                setTimeout(() => createParticle(), i * 30);
            }
        });
    }

    // ========== SCROLL HINT ==========
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
        scrollHint.addEventListener('click', () => {
            document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ========== SCROLL EVENT LISTENER ==========
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Initial parallax
    updateParallax();

    // ========== MOUSE GLOW FOLLOW ==========
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        document.addEventListener('mousemove', (e) => {
            if (!hero || !heroContent) return;
            const heroRect = hero.getBoundingClientRect();
            if (heroRect.bottom < 0 || heroRect.top > window.innerHeight) return;

            const x = (e.clientX - heroRect.left) / heroRect.width - 0.5;
            const y = (e.clientY - heroRect.top) / heroRect.height - 0.5;

            heroContent.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
            heroContent.style.transition = 'transform 0.1s ease-out';
        });

        document.addEventListener('mouseleave', () => {
            if (heroContent) {
                heroContent.style.transform = 'translate(0, 0)';
                heroContent.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
    }

    // ========== BACKGROUND CONFETTI ON CLICK ==========
    document.addEventListener('click', (e) => {
        // Small poof on any click in the page
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        confetti({
            particleCount: 8,
            spread: 30,
            colors: ['#FFD700', '#64FFDA', '#FF6B35'],
            origin: { x, y },
            startVelocity: 20,
            ticks: 40,
            decay: 0.9,
            scalar: 0.6
        });
    });

    console.log('%c🎮 %cFELIZ CUMPLEAÑOS FABIO SEBASTIAN! %cNIVEL 12 DESBLOQUEADO %c🎮',
        'font-size: 20px;',
        'font-size: 24px; font-weight: bold; color: #FFD700;',
        'font-size: 16px; color: #64FFDA;',
        'font-size: 20px;');
    console.log('%c¡Que tengas un día legendario, campeón! ⚽⛏️🏆',
        'font-size: 14px; color: #74B9FF;');
});
