// Theme Toggle
export function initTheme() {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const storageKey = 'theme';

    const applyStoredTheme = () => {
        const stored = localStorage.getItem(storageKey);
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = stored || (systemPrefersDark ? 'dark' : 'dark');

        if (theme === 'light') {
            root.classList.add('light');
        } else {
            root.classList.remove('light');
        }
        return theme;
    };

    const toggleTheme = () => {
        const isLight = root.classList.toggle('light');
        localStorage.setItem(storageKey, isLight ? 'light' : 'dark');
    };

    themeToggle?.addEventListener('click', toggleTheme);
    applyStoredTheme();
}

if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initTheme);
}
