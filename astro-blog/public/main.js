// Main client-side script bundle
// All interactive features for the blog

// ===== Custom Cursor =====
function initCursor() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.__dansCursorBound) return;

    window.__dansCursorBound = true;
    document.documentElement.classList.add('has-custom-cursor');

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let hasPointerPosition = false;

    const TEXT_SELECTOR = 'p, span, strong, em, blockquote, li, h1, h2, h3, h4, h5, h6';
    const CLICKABLE_SELECTOR = 'a, button, [role="button"]';

    document.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        currentX = e.clientX;
        currentY = e.clientY;
        hasPointerPosition = true;

        const cursor = document.querySelector('.app-cursor');
        if (!cursor) return;

        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
        cursor.classList.add('is-visible');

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
        const cursor = document.querySelector('.app-cursor');
        if (!cursor) return;
        cursor.classList.add('is-pressed');
    });

    document.addEventListener('pointerup', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const cursor = document.querySelector('.app-cursor');
        if (!cursor) return;
        cursor.classList.remove('is-pressed');
    });

    document.addEventListener('pointerleave', () => {
        const cursor = document.querySelector('.app-cursor');
        if (!cursor) return;
        cursor.classList.remove('is-visible');
    });

    window.addEventListener('blur', () => {
        const cursor = document.querySelector('.app-cursor');
        if (!cursor) return;
        cursor.classList.remove('is-visible');
    });
}

// ===== Meteor Animation =====
function initMeteors() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.getElementById('meteor-canvas');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    if (canvas.dataset.bound === 'true') return;
    canvas.dataset.bound = 'true';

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

        if (document.documentElement.dataset.navDir) {
            requestAnimationFrame(animate);
            return;
        }

        spawnTimer += dt * 1000;
        if (spawnTimer >= nextSpawn && meteors.length < maxMeteors) {
            spawnTimer = 0;
            nextSpawn = 380 + Math.random() * 1100;
            spawnMeteor();
        }

        const isDark = !document.documentElement.classList.contains('light');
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
    if (quoteText.dataset.bound === 'true') return;
    quoteText.dataset.bound = 'true';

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
    if (window.__dansCardSpotlightBound) return;
    window.__dansCardSpotlightBound = true;

    document.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;

        const card = e.target.closest('.post-card, .link-card');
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

    document.querySelectorAll('.post-card').forEach((el, index) => {
        if (el.dataset.revealBound === 'true') return;
        el.dataset.revealBound = 'true';
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// ===== Route View Transitions =====
function initRouteViewTransitions() {
    if (window.__dansRouteViewTransitionsBound) return;
    window.__dansRouteViewTransitionsBound = true;

    const NAV_ORDER = {
        '': 0,
        blog: 1,
        tags: 2,
        links: 3,
        about: 4
    };
    const CLEAR_DELAY = 760;
    let clearTimer = 0;

    const root = () => document.documentElement;
    const clearNavDirection = (delay = 0) => {
        window.clearTimeout(clearTimer);
        clearTimer = window.setTimeout(() => {
            delete root().dataset.navDir;
        }, delay);
    };

    const segmentFor = (urlLike) => {
        const url = urlLike instanceof URL ? urlLike : new URL(urlLike, window.location.href);
        const parts = url.pathname
            .split('/')
            .filter(Boolean)
            .filter(part => part !== 'SaikaBlog');
        return parts[0] || '';
    };

    document.addEventListener('astro:before-preparation', (event) => {
        window.clearTimeout(clearTimer);
        delete root().dataset.navDir;

        try {
            const from = event.from;
            const to = event.to;
            if (!from || !to) return;
            if (from.origin !== to.origin) return;
            if (from.pathname === to.pathname && from.search === to.search) return;

            const fromIdx = NAV_ORDER[segmentFor(from)];
            const toIdx = NAV_ORDER[segmentFor(to)];
            if (fromIdx === undefined || toIdx === undefined || fromIdx === toIdx) return;

            root().dataset.navDir = toIdx > fromIdx ? 'forward' : 'back';
            event.signal?.addEventListener('abort', () => clearNavDirection(), { once: true });
        } catch {
            clearNavDirection();
        }
    });

    document.addEventListener('astro:before-swap', (event) => {
        const direction = root().dataset.navDir;
        if (direction && event.newDocument?.documentElement) {
            event.newDocument.documentElement.dataset.navDir = direction;
        }
        clearNavDirection(CLEAR_DELAY);
    });

    document.addEventListener('astro:page-load', () => {
        clearNavDirection(CLEAR_DELAY);
    });
}

// ===== Primary Nav Active State =====
function syncPrimaryNav() {
    const group = document.querySelector('.nav-links');
    if (!group) return;

    const items = Array.from(group.querySelectorAll('.nav-item'));
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

    const isActiveHref = (href) => {
        const path = new URL(href, window.location.origin).pathname.replace(/\/$/, '') || '/';
        if (path === '/') return currentPath === '/';
        return currentPath === path || currentPath.startsWith(`${path}/`);
    };

    items.forEach((item) => {
        item.classList.toggle('nav-item-active', isActiveHref(item.href));
    });
}

// ===== Sliding Tab Indicators =====
function initSlidingTabs() {
    const tabGroups = document.querySelectorAll('[data-sliding-tabs]');
    if (!tabGroups.length) return;

    tabGroups.forEach((group) => {
        const indicator = group.querySelector('[data-tab-indicator]');
        if (!indicator) return;

        const itemSelector = group.dataset.itemSelector || 'a, button';
        const activeClass = group.dataset.activeClass || 'is-active';
        const items = Array.from(group.querySelectorAll(itemSelector));
        if (!items.length) return;

        const moveTo = (item) => {
            if (!item) return;
            const groupRect = group.getBoundingClientRect();
            const itemRect = item.getBoundingClientRect();
            const x = itemRect.left - groupRect.left + group.scrollLeft;

            group.style.setProperty('--tab-x', `${x}px`);
            group.style.setProperty('--tab-w', `${itemRect.width}px`);
            group.classList.add('is-ready');
        };

        const activeItem = () => group.querySelector(`.${activeClass}`) || items[0];
        const settle = () => requestAnimationFrame(() => moveTo(activeItem()));

        if (group.dataset.slidingTabsBound !== 'true') {
            group.dataset.slidingTabsBound = 'true';

            items.forEach((item) => {
                item.addEventListener('pointerenter', () => moveTo(item));
                item.addEventListener('focus', () => moveTo(item));
                item.addEventListener('click', (event) => {
                    const isPrimaryNav = group.classList.contains('nav-links');
                    const isLink = item instanceof HTMLAnchorElement;
                    const url = isLink ? new URL(item.href, window.location.href) : null;
                    const shouldDelayNavigate = isPrimaryNav
                        && isLink
                        && url.origin === window.location.origin
                        && url.pathname !== window.location.pathname
                        && !event.metaKey
                        && !event.ctrlKey
                        && !event.shiftKey
                        && !event.altKey
                        && event.button === 0;

                    if (!shouldDelayNavigate) {
                        moveTo(item);
                        return;
                    }

                    event.preventDefault();
                    items.forEach((candidate) => candidate.classList.toggle(activeClass, candidate === item));
                    group.classList.add('is-committing');
                    moveTo(item);

                    window.clearTimeout(group.__navCommitTimer);
                    window.clearTimeout(group.__navCommitCleanupTimer);
                    group.__navCommitCleanupTimer = window.setTimeout(() => {
                        group.classList.remove('is-committing');
                    }, 680);

                    group.__navCommitTimer = window.setTimeout(() => {
                        if (typeof window.__dansNavigate === 'function') {
                            window.__dansNavigate(url.href, { sourceElement: item });
                        } else {
                            window.location.href = url.href;
                        }
                    }, 230);
                });
            });

            group.addEventListener('pointerleave', settle);
            group.addEventListener('focusout', () => window.setTimeout(settle, 0));
            window.addEventListener('resize', settle);
        }

        if (document.fonts?.ready) {
            document.fonts.ready.then(settle);
        } else {
            settle();
        }
    });
}

// ===== Blog View Tabs =====
function initBlogTabs() {
    const tabs = document.querySelector('[data-blog-tabs]');
    const list = document.querySelector('[data-posts-list]');
    if (!tabs || !list) return;

    const buttons = Array.from(tabs.querySelectorAll('[data-blog-tab]'));
    const cards = Array.from(list.querySelectorAll('[data-post-card]'));
    if (!buttons.length || !cards.length) return;

    const applyMode = (mode) => {
        cards.forEach((card) => {
            const shouldHide = mode === 'important' && card.dataset.important !== 'true';
            card.hidden = shouldHide;
        });

        list.dataset.mode = mode;
    };

    const activate = (button) => {
        const mode = button.dataset.blogTab || 'latest';

        buttons.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle('blog-tab-active', isActive);
            item.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            applyMode(mode);
            initSlidingTabs();
            return;
        }

        list.classList.add('is-switching');
        window.setTimeout(() => {
            applyMode(mode);
            requestAnimationFrame(() => {
                list.classList.remove('is-switching');
                initSlidingTabs();
            });
        }, 140);
    };

    if (tabs.dataset.blogTabsBound === 'true') {
        applyMode(tabs.querySelector('.blog-tab-active')?.dataset.blogTab || 'latest');
        return;
    }

    tabs.dataset.blogTabsBound = 'true';
    buttons.forEach((button) => {
        button.addEventListener('click', () => activate(button));
    });
    applyMode(tabs.querySelector('.blog-tab-active')?.dataset.blogTab || 'latest');
}

// ===== Article Table of Contents =====
function initArticleToc() {
    const links = Array.from(document.querySelectorAll('[data-toc-link]'));
    if (!links.length) return;
    const tocRoot = document.querySelector('.article-toc');
    if (tocRoot?.dataset.bound === 'true') return;
    if (tocRoot) tocRoot.dataset.bound = 'true';

    const getLinkTargetId = (link) => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) return href.slice(1);
        return decodeURIComponent(link.hash.slice(1));
    };

    const headings = links
        .map((link) => document.getElementById(getLinkTargetId(link)))
        .filter(Boolean);
    if (!headings.length) return;

    const setActive = (id) => {
        links.forEach((link) => {
            link.classList.toggle('is-active', getLinkTargetId(link) === id);
        });
    };

    setActive(headings[0].id);

    let ticking = false;
    const update = () => {
        ticking = false;
        const anchorLine = Math.min(window.innerHeight * 0.28, 220);
        let active = headings[0];

        for (const heading of headings) {
            if (heading.getBoundingClientRect().top <= anchorLine) {
                active = heading;
            } else {
                break;
            }
        }

        setActive(active.id);
    };

    const requestUpdate = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
}

// ===== Theme Toggle =====
function initThemeToggle() {
    const toggles = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
    if (!toggles.length) return;

    const setTheme = (event) => {
        const root = document.documentElement;
        const x = event?.clientX ?? window.innerWidth - 64;
        const y = event?.clientY ?? 32;
        const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const toggle = () => {
            const isLight = root.classList.toggle('light');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        };

        if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            toggle();
            return;
        }

        root.classList.add('theme-vt');
        const transition = document.startViewTransition(toggle);
        transition.ready.then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${endRadius}px at ${x}px ${y}px)`
                    ],
                },
                {
                    duration: 520,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    pseudoElement: '::view-transition-new(root)',
                }
            );
        }).finally(() => {
            window.setTimeout(() => root.classList.remove('theme-vt'), 560);
        });
    };

    toggles.forEach((themeToggle) => {
        if (themeToggle.dataset.bound === 'true') return;
        themeToggle.dataset.bound = 'true';
        themeToggle.addEventListener('click', setTheme);
    });
}

// ===== Back To Top =====
function initBackToTop() {
    const button = document.querySelector('.back-to-top');
    const progress = document.querySelector('.back-to-top-progress');
    if (!button || !progress) return;
    if (button.dataset.bound === 'true') {
        button.classList.toggle('is-visible', window.scrollY > 420);
        return;
    }
    button.dataset.bound = 'true';

    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    progress.style.strokeDasharray = `${circumference}`;

    const update = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, scrollTop / max));
        progress.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
        button.classList.toggle('is-visible', scrollTop > 420);
    };

    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}

// ===== Dots Band Animation =====
function initDotsBand() {
    const canvas = document.getElementById('dots-canvas');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    if (canvas.dataset.bound === 'true') return;
    canvas.dataset.bound = 'true';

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
        if (!document.documentElement.dataset.navDir) {
            t += 0.016;
            draw();
        }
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

// ===== Initialize Everything =====
function initPageInteractions() {
    initThemeToggle();
    syncPrimaryNav();
    initSlidingTabs();
    initBlogTabs();
    initArticleToc();
    initTerminalQuote();
    initScrollReveal();
    initDotsBand();
    initBackToTop();
}

function initAllInteractions() {
    initRouteViewTransitions();
    initCursor();
    initMeteors();
    initCardSpotlight();
    initPageInteractions();
}

if (!window.__dansBootBound) {
    window.__dansBootBound = true;
    initRouteViewTransitions();
    document.addEventListener('DOMContentLoaded', initAllInteractions);
    document.addEventListener('astro:page-load', initPageInteractions);
} else {
    initRouteViewTransitions();
    initPageInteractions();
}
