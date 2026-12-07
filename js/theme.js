// ===== Botón de cambio de tema (claro / oscuro) =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    function actualizarIcono() {
        const esOscuro = document.documentElement.classList.contains('dark');
        themeToggle.textContent = esOscuro ? '☀️' : '🌙';
    }
    actualizarIcono();

    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        const esOscuro = document.documentElement.classList.contains('dark');
        localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro');
        actualizarIcono();
    });
}
