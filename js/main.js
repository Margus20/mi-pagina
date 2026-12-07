// ===== Orquestador principal =====
// Se ejecuta cuando el DOM está listo
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Cargar header y footer
    await loadComponents();

    // 2. Inicializar scripts que dependen del header cargado
    initTheme();
    initNavbar();
    initMenu();

    // 3. Inicializar scripts que dependen del contenido de la página
    initTyping();
    initCounters();
    initReveal();
});
