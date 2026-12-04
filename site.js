// STRIKE1/// site script
document.addEventListener('DOMContentLoaded', function () {
    const root = document.documentElement;
    const themeToggle = document.querySelector('[data-theme-toggle]');
    const KEY = 'strike1-theme';

    // storage can throw (blocked cookies, some private modes), so never let it kill the script
    const store = {
        get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
        set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* theme just won't persist */ }
        }
    };

    function applyTheme(theme) {
        root.dataset.theme = theme;
        if (themeToggle) {
            const isDark = theme === 'dark';
            themeToggle.textContent = isDark ? 'Switch to light mode' : 'Switch to dark mode';
            themeToggle.setAttribute('aria-pressed', String(isDark));
        }
    }

    applyTheme(store.get() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            store.set(next);
            applyTheme(next);
        });
    }

    const timeElement = document.getElementById('local-time');
    if (timeElement) {
        const formatter = new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const updateTime = () => { timeElement.textContent = formatter.format(new Date()); };
        updateTime();
        setInterval(updateTime, 1000);
    }

    const systemNote = document.getElementById('system-note');
    if (systemNote) {
        const lines = [
            'Neocities shell online.',
            'Cryptography notes in rotation.',
            'Secure-by-default experiments loading.',
            'Static pages, real project links.',
            'Working through systems one repo at a time.'
        ];
        let i = Math.floor(Math.random() * lines.length);
        systemNote.textContent = lines[i];
        setInterval(() => {
            i = (i + 1) % lines.length;
            systemNote.textContent = lines[i];
        }, 7000);
    }

    const yearElement = document.getElementById('year');
    if (yearElement) yearElement.textContent = String(new Date().getFullYear());

    // card entrance; the reduced-motion CSS collapses the transition
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
});
