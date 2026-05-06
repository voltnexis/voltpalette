/**
 * VoltPalette Apply JS
 * Auto-handles theme switching based on system preferences.
 */

(function() {
    const applyTheme = () => {
        const theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        document.body.classList.remove('dark', 'light');
        document.body.classList.add(theme);
        
        console.log(`[VoltPalette] System theme detected: ${theme}`);
    };

    // Initial apply
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTheme);
    } else {
        applyTheme();
    }

    // Listen for changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
})();
