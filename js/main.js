    const boton = document.getElementById('botonMenu');
    const menu = document.getElementById('menuInmersion');
    const textoGota = document.getElementById('gotaTexto');
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let abierto = false;
    let animando = false;

    function centroGota() {
    const r = boton.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }

    function radioMaximo(c) {
    return Math.hypot(
        Math.max(c.x, window.innerWidth - c.x),
        Math.max(c.y, window.innerHeight - c.y)
    );
    }

function crearOndas(c, R) {
    const capa = document.getElementById('menuOndas');
    capa.innerHTML = '';
    const diametros = [R * 0.5, R * 0.95, R * 1.4, R * 1.85];
    diametros.forEach(function (d) {
    const onda = document.createElement('div');
    onda.className = 'onda';
    onda.style.width = d + 'px';
    onda.style.height = d + 'px';
    onda.style.left = (c.x - d / 2) + 'px';
    onda.style.top = (c.y - d / 2) + 'px';
    capa.appendChild(onda);
    });
}

    function abrirMenu() {
    if (animando) return;
    animando = true;
    abierto = true;

    const c = centroGota();
    const R = radioMaximo(c);
    const duracion = reducido ? 300 : 900;
    
    menu.style.clipPath = 'circle(0px at ' + c.x + 'px ' + c.y + 'px)';
    menu.classList.add('abierto');
    menu.setAttribute('aria-hidden', 'false');
    boton.setAttribute('aria-expanded', 'true');
    boton.setAttribute('aria-label', 'Cerrar menú');
    textoGota.textContent = 'Cerrar';
    document.body.classList.add('menu-abierto');

    crearOndas(c, R);
    anime.set('.menu-enlace', { opacity: 0, translateY: 40 });
    anime.set('.menu-pie', { opacity: 0 });

    anime({
        targets: menu,
        clipPath: [
        'circle(0px at ' + c.x + 'px ' + c.y + 'px)',
        'circle(' + R + 'px at ' + c.x + 'px ' + c.y + 'px)'
        ],
        duration: duracion,
        easing: 'easeInOutQuart',
        complete: function () { animando = false; }
    });

    if (reducido) {
        anime.set('.menu-enlace', { translateY: 0 });
        anime({
        targets: '.menu-enlace, .menu-pie',
        opacity: [0, 1],
        duration: 300,
        easing: 'linear'
        });
        return;
    }

    anime({
        targets: '.onda',
        scale: [0.2, 1],
        opacity: [0, 1],
        delay: anime.stagger(140, { start: 200 }),
        duration: 1300,
        easing: 'easeOutQuad'
    });

    anime({
        targets: '.menu-enlace',
        opacity: [0, 1],
        translateY: [40, 0],
        delay: anime.stagger(110, { start: 400 }),
        duration: 700,
        easing: 'easeOutCubic'
    });

    anime({
        targets: '.menu-pie',
        opacity: [0, 1],
        delay: 950,
        duration: 500,
        easing: 'linear'
    });
    }

    function cerrarMenu() {
    if (animando) return;
    animando = true;
    abierto = false;

    const c = centroGota();
    const R = radioMaximo(c);

    anime({
        targets: '.menu-enlace, .menu-pie',
        opacity: 0,
        duration: reducido ? 0 : 250,
        easing: 'linear'
    });

    anime({
        targets: menu,
        clipPath: [
        'circle(' + R + 'px at ' + c.x + 'px ' + c.y + 'px)',
        'circle(0px at ' + c.x + 'px ' + c.y + 'px)'
        ],
        duration: reducido ? 300 : 700,
        easing: 'easeInOutQuart',
        complete: function () {
        menu.classList.remove('abierto');
        menu.setAttribute('aria-hidden', 'true');
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
        textoGota.textContent = 'Menú';
        document.body.classList.remove('menu-abierto');
        animando = false;
        }
    });
    }

    boton.addEventListener('click', function () {
    if (abierto) { cerrarMenu(); } else { abrirMenu(); }
    });

    document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && abierto) { cerrarMenu(); }
    });

function animarEntrada() {
    const entrada = document.getElementById('inicio');
    if (!entrada) return;

    const capa = document.getElementById('entradaOndas');
    const gotaEl = document.getElementById('gotaCae');
    const revelar = entrada.querySelectorAll('[data-reveal]');

    [260, 460, 700, 960, 1260].forEach(function (d) {
    const anillo = document.createElement('div');
    anillo.className = 'anillo-entrada';
    anillo.style.width = d + 'px';
    anillo.style.height = d + 'px';
    anillo.style.marginLeft = (-d / 2) + 'px';
    anillo.style.marginTop = (-d / 2) + 'px';
    capa.appendChild(anillo);
    });

    if (reducido) return;

    anime.set(revelar, { opacity: 0, translateY: 30 });
    anime.set('.anillo-entrada', { opacity: 0, scale: 0.3 });

    const destino = entrada.offsetHeight / 2 - 10;

    anime.timeline({ easing: 'easeOutQuad' })
    .add({
        targets: gotaEl,
        opacity: [0, 1],
        translateY: [-20, destino],
        duration: 800,
        easing: 'easeInQuad'
    })
    .add({
        targets: gotaEl,
        scale: [1, 0],
        opacity: 0,
        duration: 200
    })
    .add({
        targets: '.anillo-entrada',
        opacity: [0, 1],
        scale: [0.3, 1],
        delay: anime.stagger(120),
        duration: 1400,
        easing: 'easeOutQuart'
    }, '-=100')
    .add({
        targets: revelar,
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(150),
        duration: 800,
        easing: 'easeOutCubic'
    }, '-=1000');
}

animarEntrada();

function activarRevelado() {
    if (reducido || !('IntersectionObserver' in window)) return;

    const DISTANCIA = 70;    
    const DURACION = 1500;   
    const ESPERA = 220;      

    document.querySelectorAll('main section').forEach(function (seccion) {
        const items = seccion.querySelectorAll('.revelar');
        if (!items.length) return;

        anime.set(items, { opacity: 0, translateY: DISTANCIA });

        const observador = new IntersectionObserver(function (entradas) {
        if (entradas[0].isIntersecting) {
            anime({
            targets: items,
            opacity: [0, 1],
            translateY: [DISTANCIA, 0],
            delay: anime.stagger(ESPERA),
            duration: DURACION,
            easing: 'easeOutQuart'
            });
            observador.disconnect();
        }
        }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

        observador.observe(seccion);
    });
}

activarRevelado();

function animarOndaAudio() {
    const contenedor = document.getElementById('barrasAudio');
    if (!contenedor) return;

    const alturas = [0.25, 0.5, 0.35, 0.8, 0.55, 0.95, 0.4, 0.7, 0.3, 0.85, 0.5, 0.65, 0.3, 0.9, 0.45, 0.6, 0.35, 0.75, 0.4, 0.55, 0.3, 0.45];

    alturas.forEach(function (a) {
        const barra = document.createElement('span');
        barra.className = 'barra';
        barra.style.transform = 'scaleY(' + a + ')';
        contenedor.appendChild(barra);
    });

    if (reducido) return;

    anime({
        targets: '.barra',
        scaleY: function (el, i) { return [alturas[i], Math.min(1, alturas[i] + 0.35)]; },
        direction: 'alternate',
        loop: true,
        delay: anime.stagger(90),
        duration: 600,
        easing: 'easeInOutSine'
    });
}

animarOndaAudio();

function activarReproductores() {
    document.querySelectorAll('.reproductor').forEach(function (rep) {
        const btn = rep.querySelector('.rep-boton');
        const contenedor = rep.querySelector('.rep-barras');
        const audio = rep.querySelector('audio');
        const fuente = rep.getAttribute('data-audio');
        if (fuente) { audio.src = fuente; }

        const alturas = [0.3, 0.55, 0.4, 0.8, 0.5, 0.95, 0.35, 0.7, 0.45, 0.85, 0.3, 0.6, 0.9, 0.4, 0.75, 0.5, 0.3, 0.65, 0.85, 0.45, 0.55, 0.35, 0.7, 0.4, 0.6, 0.3, 0.8, 0.5, 0.45, 0.65];
        alturas.forEach(function (a) {
        const b = document.createElement('span');
        b.className = 'barra';
        b.style.transform = 'scaleY(' + a + ')';
        contenedor.appendChild(b);
        });

        let animacion = null;

        function iniciar() {
        rep.classList.add('sonando');
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('aria-label', 'Pausar episodio');
        if (fuente) { audio.play(); }
        if (reducido) return;
        animacion = anime({
            targets: contenedor.querySelectorAll('.barra'),
            scaleY: function (el, i) { return [alturas[i], Math.min(1, alturas[i] + 0.4)]; },
            direction: 'alternate',
            loop: true,
            delay: anime.stagger(60),
            duration: 700,
            easing: 'easeInOutSine'
        });
        }

        function detener() {
        rep.classList.remove('sonando');
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', 'Reproducir episodio');
        if (fuente) { audio.pause(); }
        if (animacion) { animacion.pause(); }
        }

        btn.addEventListener('click', function () {
        if (rep.classList.contains('sonando')) { detener(); } else { iniciar(); }
        });

        audio.addEventListener('ended', detener);
    });
}

activarReproductores();

const enlaceContacto = document.getElementById('enlaceContacto');
if (enlaceContacto) {
    enlaceContacto.addEventListener('click', function () {
        if (abierto) { cerrarMenu(); }
    });
}

function activarFormulario() {
    const form = document.getElementById('formContacto');
    if (!form) return;

    const reglas = [
        { id: 'nombre', valido: function (v) { return v.trim().length >= 3; }, texto: 'Escribe tu nombre (mínimo 3 letras).' },
        { id: 'correo', valido: function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }, texto: 'Ingresa un correo electrónico válido para poder responderte.' },
        { id: 'mensaje', valido: function (v) { return v.trim().length >= 10; }, texto: 'Cuéntame un poco más (mínimo 10 caracteres).' }
    ];

    const exito = document.getElementById('exito');
    const fallo = document.getElementById('fallo');
    const boton = form.querySelector('button[type="submit"]');

    function enviar() {
        const datos = new URLSearchParams(new FormData(form)).toString();
        const textoOriginal = boton ? boton.textContent : 'Enviar mensaje';

        if (boton) {
            boton.disabled = true;
            boton.textContent = 'Enviando...';
        }

        fetch(form.getAttribute('action') || window.location.pathname || '/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: datos
        })
        .then(function (respuesta) {
            if (!respuesta.ok) {
                throw new Error('Error ' + respuesta.status);
            }
            form.reset();
            if (fallo) { fallo.hidden = true; }
            if (exito) {
                exito.hidden = false;
                if (!reducido) {
                    anime({ targets: exito, opacity: [0, 1], translateY: [20, 0], duration: 700, easing: 'easeOutCubic' });
                }
            }
        })
        .catch(function () {
            if (exito) { exito.hidden = true; }
            if (fallo) { fallo.hidden = false; }
        })
        .finally(function () {
            if (boton) {
                boton.disabled = false;
                boton.textContent = textoOriginal;
            }
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let todoValido = true;
        let primerError = null;

        reglas.forEach(function (regla) {
            const campo = document.getElementById(regla.id);
            const contenedor = campo.parentElement;
            const error = document.getElementById('error-' + regla.id);

            if (regla.valido(campo.value)) {
                contenedor.classList.remove('con-error');
                error.textContent = '';
            } else {
                contenedor.classList.add('con-error');
                error.textContent = regla.texto;
                todoValido = false;
                if (!primerError) { primerError = campo; }
            }
        });

        if (todoValido) {
            enviar();
        } else {
            if (exito) { exito.hidden = true; }
            if (fallo) { fallo.hidden = true; }
            primerError.focus();
        }
    });

    reglas.forEach(function (regla) {
        document.getElementById(regla.id).addEventListener('input', function () {
            if (regla.valido(this.value)) {
                this.parentElement.classList.remove('con-error');
                document.getElementById('error-' + regla.id).textContent = '';
            }
        });
    });
}

activarFormulario();

// Ondas del retrato: palpitan lento, expandiéndose y encogiéndose
function palpitarRetrato() {
    if (reducido) return;

    document.querySelectorAll('.retrato').forEach(function (retrato) {
        const interna = retrato.querySelector('.retrato-onda-1');
        const externa = retrato.querySelector('.retrato-onda-2');

        anime({
        targets: interna,
        scale: [1, 1.12],
        opacity: [1, 0.5],
        direction: 'alternate',
        loop: true,
        duration: 3200,
        easing: 'easeInOutSine'
        });

        anime({
        targets: externa,
        scale: [1, 1.2],
        opacity: [0.8, 0.25],
        direction: 'alternate',
        loop: true,
        delay: 600,
        duration: 3200,
        easing: 'easeInOutSine'
        });
    });
    }

palpitarRetrato();

function animarPie() {
    const pie = document.querySelector('.pie');
    const gota = document.getElementById('pieGota');
    const anillos = document.querySelectorAll('.pie-ondas span');
    if (!pie || !gota || reducido || !('IntersectionObserver' in window)) return;

    anime.set(anillos, { opacity: 0, scale: 0.2 });

    const observador = new IntersectionObserver(function (entradas) {
        if (!entradas[0].isIntersecting) return;
        observador.disconnect();

        const destino = pie.offsetHeight / 2 - 10;

        anime.timeline({ loop: true })
        .add({
            targets: gota,
            opacity: [0, 1],
            translateY: [-20, destino],
            scale: [1, 1],
            duration: 900,
            easing: 'easeInQuad'
        })
        .add({
            targets: gota,
            scale: [1, 0],
            opacity: 0,
            duration: 180,
            easing: 'linear'
        })
        .add({
            targets: anillos,
            scale: [0.2, 1],
            opacity: [
            { value: 0, duration: 0 },
            { value: 0.9, duration: 200, easing: 'linear' },
            { value: 0, duration: 2400, easing: 'easeOutQuad' }
            ],
            delay: anime.stagger(260),
            duration: 2600,
            easing: 'easeOutQuart'
        }, '-=100')
        .add({ targets: gota, opacity: 0, duration: 1200 });
    }, { threshold: 0.3 });

    observador.observe(pie);
    }

animarPie();

function activarOndasClic() {
    if (reducido) return;

    const MAX_ONDAS = 6;   // límite de ondas a la vez
    let activas = 0;

    document.addEventListener('pointerdown', function (e) {
        if (activas >= MAX_ONDAS) return;
        activas++;

        const oscuro = document.body.classList.contains('menu-abierto');
        const color = oscuro ? 'rgba(253, 250, 231, 0.7)' : 'rgba(89, 88, 128, 0.6)';

        [0, 160, 320].forEach(function (retraso) {
        const onda = document.createElement('span');
        onda.className = 'onda-clic';
        onda.style.left = e.clientX + 'px';
        onda.style.top = e.clientY + 'px';
        onda.style.borderColor = color;
        document.body.appendChild(onda);

        anime({
            targets: onda,
            scale: [0.1, 1],
            opacity: [1.0, 0],
            delay: retraso,
            duration: 2500,
            easing: 'easeOutQuart',
            complete: function () {
            onda.remove();
            if (retraso === 160) { activas--; }
            }
        });
        });
    });
    }

activarOndasClic();

// Ondas decorativas: anillos que se expanden sin parar, solo mientras se ven
function activarOndasDeco() {
    document.querySelectorAll('.ondas-deco').forEach(function (grupo) {
        const cantidad = parseInt(grupo.dataset.ondas || '4', 10);
        const duracion = parseInt(grupo.dataset.duracion || '8000', 10);

        for (let i = 0; i < cantidad; i++) {
        const anillo = document.createElement('span');
        anillo.className = 'anillo-deco';
        grupo.appendChild(anillo);
        }
        const anillos = grupo.querySelectorAll('.anillo-deco');

        // Movimiento reducido: anillos quietos y discretos
        if (reducido) {
        anime.set(anillos, {
            scale: function (el, i) { return (i + 1) / cantidad; },
            opacity: 0.18
        });
        return;
        }

        const animacion = anime({
        targets: anillos,
        scale: [0.1, 1],
        opacity: [
            { value: 0.55, duration: duracion * 0.15, easing: 'linear' },
            { value: 0, duration: duracion * 0.85, easing: 'easeOutSine' }
        ],
        delay: anime.stagger(duracion / cantidad),
        duration: duracion,
        easing: 'easeOutSine',
        loop: true,
        autoplay: false
        });

        // Solo se anima cuando la sección está en pantalla (cuida el rendimiento)
        if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entradas) {
            if (entradas[0].isIntersecting) { animacion.play(); } else { animacion.pause(); }
        }, { threshold: 0.05 }).observe(grupo.parentElement);
        } else {
        animacion.play();
        }
    });
    }

activarOndasDeco();