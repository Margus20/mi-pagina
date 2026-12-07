// ===== Contadores animados de estadísticas =====
function initCounters() {
    const contadores = document.querySelectorAll('.stat-number');
    const obsContador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                const el = entrada.target;
                const meta = +el.getAttribute('data-target');
                let valor = 0;
                const paso = Math.max(1, Math.ceil(meta / 50));
                const timer = setInterval(() => {
                    valor += paso;
                    if (valor >= meta) { el.textContent = meta; clearInterval(timer); }
                    else { el.textContent = valor; }
                }, 30);
                obsContador.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    contadores.forEach(c => obsContador.observe(c));
}
