// ===== Efecto de escritura en el hero =====
function initTyping() {
    const typingText = document.getElementById('typingText');
    if (!typingText) return;

    const frases = [
        'Creador de bots para Telegram',
        'Automatización 24/7 desde la nube',
        'Diseñador de invitaciones digitales',
        'Emprendedor digital venezolano'
    ];
    let indiceFrase = 0, indiceLetra = 0, borrando = false;

    function escribir() {
        const frase = frases[indiceFrase];
        typingText.textContent = frase.substring(0, indiceLetra);
        if (!borrando) {
            indiceLetra++;
            if (indiceLetra > frase.length) { borrando = true; setTimeout(escribir, 2000); return; }
        } else {
            indiceLetra--;
            if (indiceLetra < 0) {
                borrando = false;
                indiceLetra = 0;
                indiceFrase = (indiceFrase + 1) % frases.length;
            }
        }
        setTimeout(escribir, borrando ? 40 : 90);
    }
    escribir();
}
