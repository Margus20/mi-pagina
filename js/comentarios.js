// ===== Sistema de comentarios con Supabase (reutilizable) =====
// Lee configuración de window.SUPABASE_URL, window.SUPABASE_ANON_KEY, window.ARTICULO_SLUG
// Requiere que el SDK de Supabase esté cargado antes (script CDN en el HTML).

(function () {
    const url = window.SUPABASE_URL;
    const anonKey = window.SUPABASE_ANON_KEY;
    const articuloSlug = window.ARTICULO_SLUG;

    if (!url || !anonKey || !articuloSlug) {
        console.error('Falta configuración de Supabase en esta página.');
        return;
    }

    const db = window.supabase.createClient(url, anonKey);

    const form = document.getElementById('commentForm');
    const list = document.getElementById('commentsList');
    const countEl = document.getElementById('commentsCount');
    const statusEl = document.getElementById('commentsStatus');
    const nameInput = document.getElementById('commentName');
    const msgInput = document.getElementById('commentMsg');
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

    function fechaLegible(iso) {
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('es-VE', { day: 'numeric', month: 'long', year: 'numeric' }) +
                ' · ' + d.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' });
        } catch (e) {
            return '';
        }
    }

    function render(items) {
        if (!list) return;
        if (!items.length) {
            list.innerHTML = '<p class="comments-empty">Aún no hay comentarios. Sé el primero en escribir uno.</p>';
            if (countEl) countEl.textContent = '0 comentarios';
            return;
        }
        list.innerHTML = items.map(function (c) {
            const autor = escapeHtml(c.nombre || 'Anónimo');
            const texto = escapeHtml(c.mensaje || '');
            const fecha = fechaLegible(c.fecha);
            return (
                '<div class="comment-item">' +
                    '<div class="comment-head">' +
                        '<span class="comment-author">' + autor + '</span>' +
                        '<span class="comment-date">' + fecha + '</span>' +
                    '</div>' +
                    '<p class="comment-text">' + texto + '</p>' +
                '</div>'
            );
        }).join('');
        if (countEl) countEl.textContent = items.length + (items.length === 1 ? ' comentario' : ' comentarios');
    }

    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    async function cargar() {
        const { data, error } = await db
            .from('comentarios')
            .select('*')
            .eq('articulo', articuloSlug)
            .order('fecha', { ascending: false });
        if (error) {
            console.error('Error al cargar comentarios:', error);
            if (statusEl) { statusEl.textContent = 'No se pudieron cargar los comentarios.'; statusEl.className = 'comments-status error'; }
            return;
        }
        render(data || []);
    }

    if (form) {
        form.addEventListener('submit', async function (ev) {
            ev.preventDefault();
            const nombre = (nameInput.value || '').trim();
            const mensaje = (msgInput.value || '').trim();
            if (!nombre || !mensaje) {
                if (statusEl) { statusEl.textContent = 'Escribe tu nombre y tu mensaje.'; statusEl.className = 'comments-status error'; }
                return;
            }
            if (submitBtn) submitBtn.disabled = true;
            if (statusEl) { statusEl.textContent = 'Enviando...'; statusEl.className = 'comments-status'; }
            const { error } = await db
                .from('comentarios')
                .insert([{ articulo: articuloSlug, nombre: nombre, mensaje: mensaje }]);
            if (submitBtn) submitBtn.disabled = false;
            if (error) {
                console.error('Error al enviar comentario:', error);
                if (statusEl) { statusEl.textContent = 'No se pudo enviar. Intenta de nuevo.'; statusEl.className = 'comments-status error'; }
                return;
            }
            nameInput.value = '';
            msgInput.value = '';
            if (statusEl) { statusEl.textContent = '¡Gracias por tu comentario!'; statusEl.className = 'comments-status ok'; }
            await cargar();
        });
    }

    cargar();
})();
