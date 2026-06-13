// ===== Theme Toggle =====
function initTheme() {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const storageKey = 'theme';

    // Apply stored theme or default to dark
    const applyStoredTheme = () => {
        const stored = localStorage.getItem(storageKey);
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = stored || (systemPrefersDark ? 'dark' : 'dark'); // Default to dark

        if (theme === 'light') {
            root.classList.add('light');
        } else {
            root.classList.remove('light');
        }
        return theme;
    };

    // Toggle theme
    const toggleTheme = () => {
        const isLight = root.classList.toggle('light');
        localStorage.setItem(storageKey, isLight ? 'light' : 'dark');
    };

    themeToggle?.addEventListener('click', toggleTheme);
    applyStoredTheme();
}

// ===== Custom Cursor =====
function initCursor() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cursor = document.querySelector('.app-cursor');
    if (!cursor) return;

    document.documentElement.classList.add('has-custom-cursor');

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let hasPointerPosition = false;

    const TEXT_SELECTOR = 'p, span, strong, em, blockquote, li, h1, h2, h3, h4, h5, h6';
    const CLICKABLE_SELECTOR = 'a, button, [role="button"]';

    // Update cursor position
    document.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        currentX = e.clientX;
        currentY = e.clientY;
        hasPointerPosition = true;

        // Set position directly without transform in the style
        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
        cursor.classList.add('is-visible');

        // Update cursor state based on target
        const target = e.target;
        cursor.classList.remove('is-clickable', 'is-text');

        if (target.closest(CLICKABLE_SELECTOR)) {
            cursor.classList.add('is-clickable');
        } else if (target.closest(TEXT_SELECTOR)) {
            cursor.classList.add('is-text');
        }
    });

    document.addEventListener('pointerdown', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        cursor.classList.add('is-pressed');
    });

    document.addEventListener('pointerup', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        cursor.classList.remove('is-pressed');
    });

    document.addEventListener('pointerleave', () => {
        cursor.classList.remove('is-visible');
    });

    window.addEventListener('blur', () => {
        cursor.classList.remove('is-visible');
    });
}

// ===== Meteor Animation =====
function initMeteors() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.getElementById('meteor-canvas');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const meteors = [];
    const maxMeteors = 8;

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.parentElement.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.scale(dpr, dpr);
    };

    const spawnMeteor = () => {
        const angle = Math.PI / 2 + (Math.random() * 0.5 - 0.1);
        meteors.push({
            x: width * (0.1 + Math.random() * 0.8),
            y: -24,
            dx: Math.cos(angle),
            dy: Math.sin(angle),
            speed: 150 + Math.random() * 210,
            trail: 5 + Math.floor(Math.random() * 4),
            spacing: 9 + Math.random() * 5,
            size: 1.7 + Math.random() * 1.2,
            blue: Math.random() < 0.12,
            fadeAt: height * (0.45 + Math.random() * 0.45),
            alpha: 1
        });
    };

    let lastTime = performance.now();
    let spawnTimer = 0;
    let nextSpawn = 400;

    const animate = (now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        spawnTimer += dt * 1000;
        if (spawnTimer >= nextSpawn && meteors.length < maxMeteors) {
            spawnTimer = 0;
            nextSpawn = 380 + Math.random() * 1100;
            spawnMeteor();
        }

        const isDark = document.documentElement.classList.contains('dark');
        const goldRgb = isDark ? '226, 190, 110' : '170, 118, 32';
        const blueRgb = isDark ? '147, 197, 253' : '59, 130, 246';

        ctx.clearRect(0, 0, width, height);

        for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            m.x += m.dx * m.speed * dt;
            m.y += m.dy * m.speed * dt;

            if (m.y > m.fadeAt) m.alpha -= dt * 2.4;
            if (m.alpha <= 0 || m.y > height + 30) {
                meteors.splice(i, 1);
                continue;
            }

            const rgb = m.blue ? blueRgb : goldRgb;
            for (let j = 0; j < m.trail; j++) {
                const px = m.x - m.dx * m.spacing * j;
                const py = m.y - m.dy * m.spacing * j;
                const falloff = Math.pow(0.74, j);
                const alpha = m.alpha * 0.62 * falloff;
                const radius = m.size * (j === 0 ? 1.18 : Math.pow(0.88, j));

                if (alpha < 0.015 || py < -10) continue;

                ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
                ctx.beginPath();
                ctx.arc(px, py, radius, 0, Math.PI * 2);
                ctx.fill();

                if (j === 0) {
                    ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.22})`;
                    ctx.beginPath();
                    ctx.arc(px, py, radius * 2.6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(animate);
}

// ===== Terminal Quote =====
function initTerminalQuote() {
    const quoteText = document.getElementById('quote-text');
    if (!quoteText) return;

    const quotes = [
        "Never can we suspend the time.",
        "为世界上所有的美好而战。",
        "If saving you is a sin, then I'll gladly become a sinner.",
        "The world is imperfect. If it were perfect, it wouldn't be the world we love.",
        "To trace the bright moonlight.",
        "Keep walking. Even if the road leads nowhere, you'll have seen the stars.",
        "When the sky falls down, I will still stand my ground.",
        "The night is long, but the dawn will come.",
        "He who has a why to live can bear almost any how.",
        "I write to understand, not to explain."
    ];

    let currentIndex = 0;

    const typeText = async (text) => {
        quoteText.textContent = '';
        for (let i = 0; i < text.length; i++) {
            quoteText.textContent += text[i];
            await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 20));
        }
    };

    const showQuote = async () => {
        const quote = quotes[currentIndex];
        await typeText(quote);
        currentIndex = (currentIndex + 1) % quotes.length;
    };

    const loop = async () => {
        await showQuote();
        await new Promise(resolve => setTimeout(resolve, 5000));
        quoteText.textContent = '';
        await new Promise(resolve => setTimeout(resolve, 120));
        loop();
    };

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        loop();
    } else {
        quoteText.textContent = quotes[0];
    }
}

// ===== Card Spotlight Effect =====
function initCardSpotlight() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    document.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;

        const card = e.target.closest('.post-card');
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--spot-x', `${x}px`);
        card.style.setProperty('--spot-y', `${y}px`);
    });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            rootMargin: '0px 0px -7% 0px',
            threshold: 0.06
        }
    );

    // Observe elements that should reveal on scroll
    document.querySelectorAll('.post-card').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// ===== Dots Band Animation =====
function initDotsBand() {
    const canvas = document.getElementById('dots-canvas');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const wrap = canvas.parentElement;
    let width = 0;
    let height = 0;
    let dots = [];
    let t = Math.random() * 100;

    const SPACING = 17;
    const ROWS = 3;

    const build = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = wrap.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.scale(dpr, dpr);

        dots = [];
        const cols = Math.ceil(width / SPACING) + 1;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < ROWS; r++) {
                dots.push({
                    x: c * SPACING,
                    row: r,
                    phase: Math.random() * Math.PI * 2,
                    twinkle: 0.6 + Math.random() * 0.9,
                    accent: Math.random() < 0.055,
                    ring: Math.random() < 0.075,
                });
            }
        }
    };

    const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const isDark = !document.documentElement.classList.contains('light');
        const base = isDark ? '226, 190, 110' : '170, 118, 32';
        const accent = isDark ? '96, 165, 250' : '37, 99, 235';
        const rowGap = height / (ROWS + 1);

        for (const d of dots) {
            const wave = Math.sin(d.x * 0.018 - t * 1.55 + d.row * 0.85);
            const drift = Math.sin(d.x * 0.0065 + t * 0.6 + d.phase);
            const y = rowGap * (d.row + 1) + wave * 7 + drift * 3;
            const crest = (wave + 1) / 2;
            const pulse = (Math.sin(t * d.twinkle * 2 + d.phase) + 1) / 2;
            const alpha = 0.07 + crest * 0.3 + pulse * 0.22 * crest;
            const radius = 1.05 + crest * 1.25 + pulse * 0.65;
            const rgb = d.accent ? accent : base;

            if (d.ring) {
                ctx.strokeStyle = `rgba(${rgb}, ${Math.min(alpha * 1.15, 0.6)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(d.x, y, radius + 1.4, 0, Math.PI * 2);
                ctx.stroke();
            } else {
                ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
                ctx.beginPath();
                ctx.arc(d.x, y, radius, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    };

    const animate = () => {
        t += 0.016;
        draw();
        requestAnimationFrame(animate);
    };

    build();
    window.addEventListener('resize', () => {
        build();
        draw();
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animate();
    } else {
        draw();
    }
}

// ===== Smooth Scroll Navigation =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update active nav item
                updateActiveNavItem(targetId);
            }
        });
    });

    // Update active nav on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        updateActiveNavItem(`#${current}`);
    });
}

function updateActiveNavItem(targetId) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('nav-item-active');
        if (item.getAttribute('href') === targetId) {
            item.classList.add('nav-item-active');
        }
    });
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCursor();
    initMeteors();
    initTerminalQuote();
    initCardSpotlight();
    initScrollReveal();
    initSmoothScroll();
    initDotsBand();
});

// Handle visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is hidden
    } else {
        // Resume animations when tab becomes visible
    }
});
