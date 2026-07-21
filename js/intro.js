/**
 * VNR202 Cinematic Intro - "Linh hồn dân tộc thức tỉnh"
 * SPA-compatible Full-screen Overlay controller
 */
const HistoryIntro = (() => {
    const INTRO_CONFIG = {
        duration: 6000,
        autoEnter: true,
        playOncePerSession: true,
        allowSkip: true
    };

    let isRunning = false;
    let isCompleted = false;
    let particleCanvas = null;
    let particleCtx = null;
    let particleAnimId = null;
    let particles = [];
    const timers = [];

    // Preload intro assets with timeout fallback
    function preloadAssets() {
        const assets = [
            'assets/intro/bronze-drum.png',
            'assets/intro/lac-bird.png'
        ];

        const loadPromises = assets.map(src => {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(true);
                img.onerror = () => {
                    console.warn(`[Intro] Failed to load asset: ${src}`);
                    resolve(false); // Resolve anyway to avoid blocking
                };
                img.src = src;
            });
        });

        // Fail-safe: Wait maximum 1.8s for images
        const timeoutPromise = new Promise(resolve => setTimeout(() => resolve(false), 1800));
        return Promise.race([Promise.all(loadPromises), timeoutPromise]);
    }

    // Initialize particle system on Canvas
    function initParticles() {
        particleCanvas = document.querySelector('.history-intro__particles');
        if (!particleCanvas) return;

        particleCtx = particleCanvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const count = window.innerWidth < 640 ? 15 : 30;
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * particleCanvas.width,
                y: Math.random() * particleCanvas.height + 50,
                size: Math.random() * 2 + 1,
                speedY: -(Math.random() * 0.4 + 0.15),
                speedX: (Math.random() * 0.2 - 0.1),
                opacity: Math.random() * 0.5 + 0.2,
                pulseSpeed: Math.random() * 0.02 + 0.01,
                pulseDir: 1
            });
        }

        animateParticles();
    }

    function resizeCanvas() {
        if (!particleCanvas) return;
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }

    function animateParticles() {
        if (!particleCtx || !particleCanvas) return;

        particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        particleCtx.fillStyle = 'rgba(251, 191, 36, 0.4)'; // Gold/Bronze color

        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            
            // Pulse opacity
            p.opacity += p.pulseSpeed * p.pulseDir;
            if (p.opacity > 0.8 || p.opacity < 0.2) {
                p.pulseDir *= -1;
            }

            // Loop edges
            if (p.y < -10) {
                p.y = particleCanvas.height + 10;
                p.x = Math.random() * particleCanvas.width;
            }
            if (p.x < -10 || p.x > particleCanvas.width + 10) {
                p.speedX *= -1;
            }

            particleCtx.beginPath();
            particleCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            particleCtx.globalAlpha = p.opacity;
            particleCtx.fill();
        });

        particleCtx.globalAlpha = 1;
        particleAnimId = requestAnimationFrame(animateParticles);
    }

    // Set layout theme safety fallback
    function syncThemeContrast() {
        // Ensure theme toggle states or dark/light local storage are preserved
        const savedTheme = localStorage.getItem('VNR202_theme');
        const isLight = savedTheme === 'light';
        document.body.classList.toggle('light-theme', isLight);
        document.body.classList.toggle('dark-theme', !isLight);
    }

    // Main animation timeline
    function runTimeline() {
        const overlay = document.getElementById('history-intro-overlay');
        const bird = document.querySelector('.history-intro__bird');
        const drum = document.querySelector('.history-intro__drum');
        const copy = document.querySelector('.history-intro__copy');

        if (!overlay || !bird) {
            skipIntroImmediately();
            return;
        }

        isRunning = true;
        document.body.classList.add('intro-active');
        initParticles();

        // 1. Bird form stage (forming from center)
        timers.push(setTimeout(() => {
            if (isCompleted) return;
            bird.classList.add('form-active');
        }, 3200));

        // 2. Transition flight stage (bird flies toward camera)
        timers.push(setTimeout(() => {
            if (isCompleted) return;
            triggerFlightTransition();
        }, 4400));

        // 3. Complete and switch into App
        timers.push(setTimeout(() => {
            if (isCompleted) return;
            completeIntro();
        }, 5800));
    }

    // Transition of bird flying towards screen
    function triggerFlightTransition() {
        const bird = document.querySelector('.history-intro__bird');
        const drum = document.querySelector('.history-intro__drum');
        const copy = document.querySelector('.history-intro__copy');
        const flash = document.querySelector('.history-intro__transition-flash');

        if (bird) {
            bird.classList.remove('form-active');
            bird.classList.add('flight-active');
        }
        if (drum) {
            drum.style.transition = 'transform 1.4s ease-in, opacity 1s ease-in, filter 1s';
            drum.style.transform = 'scale(0.5) translateZ(-200px) rotate(60deg)';
            drum.style.opacity = '0';
            drum.style.filter = 'blur(6px)';
        }
        if (copy) {
            copy.classList.add('fade-out');
        }

        // Activate transition white/gold flash just before end
        timers.push(setTimeout(() => {
            if (isCompleted || !flash) return;
            flash.classList.add('flash-active');
        }, 1150));
    }

    // Close overlay muzzling DOM elements
    function completeIntro() {
        if (isCompleted) return;
        isCompleted = true;

        const overlay = document.getElementById('history-intro-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                cleanup();
            }, 600); // Wait for CSS opacity transition to complete
        } else {
            cleanup();
        }

        // Set played key
        sessionStorage.setItem('historyPartyIntroPlayed', 'true');
        
        // Dispatch completion event
        document.dispatchEvent(new CustomEvent('historyIntroCompleted'));
    }

    // Stop loops, remove listeners, and clean DOM
    function cleanup() {
        isCompleted = true;
        isRunning = false;
        
        // Clear all timers
        timers.forEach(t => clearTimeout(t));
        
        // Cancel particle animation loop
        if (particleAnimId) {
            cancelAnimationFrame(particleAnimId);
        }
        window.removeEventListener('resize', resizeCanvas);

        // Remove overlay DOM
        const overlay = document.getElementById('history-intro-overlay');
        if (overlay) {
            overlay.remove();
        }

        // Unlock scroll
        document.body.classList.remove('intro-active');

        // Focus main heading if available
        const mainHeading = document.getElementById('pageTitle') || document.querySelector('h1');
        if (mainHeading) {
            mainHeading.setAttribute('tabindex', '-1');
            mainHeading.focus({ preventScroll: true });
        }
    }

    // Skip intro immediately (bypass animation)
    function skipIntroImmediately() {
        cleanup();
        sessionStorage.setItem('historyPartyIntroPlayed', 'true');
        document.dispatchEvent(new CustomEvent('historyIntroCompleted'));
    }

    // Initialize Intro controller
    function init() {
        const overlay = document.getElementById('history-intro-overlay');
        if (!overlay) return;

        // Check reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            skipIntroImmediately();
            return;
        }

        // Check if intro has played in this session
        const hasPlayed = sessionStorage.getItem('historyPartyIntroPlayed') === 'true';
        if (INTRO_CONFIG.playOncePerSession && hasPlayed) {
            skipIntroImmediately();
            return;
        }

        syncThemeContrast();
        
        // Lock scroll early during assets preloading
        document.body.classList.add('intro-active');

        // Register Skip click event
        const skipBtn = document.getElementById('history-intro-skip');
        if (skipBtn) {
            skipBtn.addEventListener('click', (e) => {
                e.preventDefault();
                skipIntroImmediately();
            });
        }

        // Register Enter click event
        const enterBtn = document.getElementById('history-intro-enter');
        if (enterBtn) {
            enterBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // If button is clicked, start flight transition early
                timers.forEach(t => clearTimeout(t));
                triggerFlightTransition();
                timers.push(setTimeout(() => {
                    completeIntro();
                }, 1350));
            });
        }

        // Start preloading and run intro when ready
        preloadAssets().then(() => {
            // Check if user clicked skip during preload
            if (isCompleted || hasPlayed) return;
            overlay.style.opacity = '1';
            runTimeline();
        });
    }

    return {
        init,
        skip: skipIntroImmediately,
        cleanup
    };
})();

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    HistoryIntro.init();
});
