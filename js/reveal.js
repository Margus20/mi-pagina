// ===== Animaciones de aparición al hacer scroll =====
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const obsReveal = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                obsReveal.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });
    reveals.forEach(r => obsReveal.observe(r));
}
