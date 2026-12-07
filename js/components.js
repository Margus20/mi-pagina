// ===== Carga del header y footer desde la carpeta components =====
async function loadComponents() {
    try {
        const [headerRes, footerRes] = await Promise.all([
            fetch('components/header.html'),
            fetch('components/footer.html')
        ]);
        document.getElementById('header-placeholder').innerHTML = await headerRes.text();
        document.getElementById('footer-placeholder').innerHTML = await footerRes.text();
    } catch (err) {
        console.error('Error al cargar componentes:', err);
    }
}
