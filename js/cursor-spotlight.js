/**
 * Performance-Optimized Cursor Spotlight & Particle Engine
 * Crafted for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // 0. 3-Second Startup Preloader Animation
    const preloader = document.getElementById('app-preloader');
    const preloaderBar = document.getElementById('preloader-bar');
    const preloaderStatus = document.getElementById('preloader-status');

    if (preloader) {
        let progress = 0;
        const statusMessages = [
            "Initializing kernel modules...",
            "Hydrating LeetCode & GitHub telemetry...",
            "Loading OpenCV & MediaPipe vision graphs...",
            "System Online (200 OK)"
        ];

        const interval = setInterval(() => {
            progress += 10;
            if (preloaderBar) preloaderBar.style.width = `${progress}%`;
            
            if (progress === 30 && preloaderStatus) preloaderStatus.textContent = statusMessages[1];
            if (progress === 60 && preloaderStatus) preloaderStatus.textContent = statusMessages[2];
            if (progress === 90 && preloaderStatus) preloaderStatus.textContent = statusMessages[3];

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    preloader.style.pointerEvents = 'none';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 700);
                }, 300);
            }
        }, 220);
    }

    // 1. Efficient Per-Card Hover Spotlight (Event Delegation)
    document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.dev-card, .spotlight-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    }, { passive: true });

    // 2. Magnetic Buttons Effect
    document.addEventListener('mousemove', (e) => {
        const btn = e.target.closest('.magnetic-btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${x * 0.15}px, ${y * 0.15}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseout', (e) => {
        const btn = e.target.closest('.magnetic-btn');
        if (btn) {
            btn.style.transform = 'translate3d(0px, 0px, 0)';
        }
    });

    // 3. Lightweight Hero Canvas Particles & Matrix Mode
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || !canvas.parentElement) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let width = canvas.width = canvas.parentElement.offsetWidth;
    let height = canvas.height = canvas.parentElement.offsetHeight;

    let isMatrixMode = false;
    const matrixChars = "01ADITYA_OS_SYSTEM_DESIGN_AI_CV_VISION_221_LEETCODE";
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = Array(columns).fill(1);

    window.addEventListener('toggle-matrix-rain', () => {
        isMatrixMode = !isMatrixMode;
        if (isMatrixMode) {
            columns = Math.floor(width / fontSize);
            drops = Array(columns).fill(1);
        }
    });

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (!canvas.parentElement) return;
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
            columns = Math.floor(width / fontSize);
            drops = Array(columns).fill(1);
        }, 150);
    }, { passive: true });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 35), 45);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 1.5 + 1,
            alpha: Math.random() * 0.4 + 0.2,
            color: Math.random() > 0.4 ? '#06b6d4' : '#8b5cf6'
        });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    canvas.parentElement.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    }, { passive: true });

    canvas.parentElement.addEventListener('mouseleave', () => {
        mouseX = -1000;
        mouseY = -1000;
    });

    function renderMatrixRain() {
        ctx.fillStyle = 'rgba(3, 7, 18, 0.15)';
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = '#06b6d4';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    function animateParticles() {
        if (isMatrixMode) {
            renderMatrixRain();
        } else {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    const angle = Math.atan2(dy, dx);
                    const force = (100 - dist) / 100;
                    p.x -= Math.cos(angle) * force * 1.2;
                    p.y -= Math.sin(angle) * force * 1.2;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const distance = Math.hypot(p.x - p2.x, p.y - p2.y);

                    if (distance < 90) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = '#06b6d4';
                        ctx.globalAlpha = (1 - distance / 90) * 0.12;
                        ctx.stroke();
                    }
                }
            }
        }

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
});
