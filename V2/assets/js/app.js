document.addEventListener('DOMContentLoaded', () => {
    const date = document.getElementById('todayDate');
    if (date) date.textContent = new Intl.DateTimeFormat('en', {
        weekday: 'long', day: 'numeric', month: 'long'
    }).format(new Date());

    const root = document.documentElement;
    const themeButtons = document.querySelectorAll('[data-theme]');
    const applyTheme = (theme) => {
        const actual = theme === 'auto'
            ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
            : theme;
        root.dataset.theme = actual;
        themeButtons.forEach(btn => btn.classList.toggle('selected', btn.dataset.theme === theme));
    };
    themeButtons.forEach(btn => btn.addEventListener('click', () => applyTheme(btn.dataset.theme)));
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('mobileMenu')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('open');
    });
});
