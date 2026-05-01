document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const mainContent = document.getElementById('main-content');
    
    // Función para disparar confeti
    function fireConfetti() {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // Colores de Minecraft (verde/tierra) y Argentina (celeste/blanco)
            confetti(Object.assign({}, defaults, { particleCount,
                colors: ['#4CAF50', '#5D4037', '#74B9FF', '#FFFFFF', '#F1C40F'],
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, { particleCount,
                colors: ['#4CAF50', '#5D4037', '#74B9FF', '#FFFFFF', '#F1C40F'],
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    }

    // Evento del botón de inicio
    startBtn.addEventListener('click', () => {
        // Ocultar botón y scrollear suave
        startBtn.style.display = 'none';
        mainContent.classList.remove('hidden');
        
        fireConfetti();

        // Scroll a la sección principal
        setTimeout(() => {
            mainContent.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });
});
