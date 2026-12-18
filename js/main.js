// ==========================================
// NAVEGACIÓN SUAVE Y MENÚ MÓVIL
// ==========================================

const navLinks = document.querySelectorAll('.nav-links a, .hero-botones a, .nav-logo');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function cerrarMenu() {
    navMenu.classList.remove('abierto');
    navToggle.classList.remove('activo');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
}

function abrirMenu() {
    navMenu.classList.add('abierto');
    navToggle.classList.add('activo');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Cerrar menú');
}

if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
        const estaAbierto = navMenu.classList.contains('abierto');
        if (estaAbierto) {
            cerrarMenu();
        } else {
            abrirMenu();
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 900) {
            cerrarMenu();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('abierto')) {
            cerrarMenu();
            navToggle.focus();
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const destino = this.getAttribute('href');

        if (!destino || !destino.startsWith('#')) {
            return;
        }

        const seccion = document.querySelector(destino);
        if (!seccion) {
            return;
        }

        e.preventDefault();
        seccion.scrollIntoView({ behavior: 'smooth' });
        if (navMenu && navMenu.classList.contains('abierto')) {
            cerrarMenu();
        }
    });
});

// ==========================================
// NAVBAR AL HACER SCROLL
// ==========================================

const navbar = document.querySelector('.navbar');
const secciones = document.querySelectorAll('section[id]');
const enlacesMenu = document.querySelectorAll('.nav-links a[href^="#"]');

function actualizarNavbar() {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.28)';
        navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.94)';
        navbar.style.borderBottom = '1px solid rgba(46, 160, 67, 0.28)';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.82)';
        navbar.style.borderBottom = '1px solid rgba(48, 54, 61, 0.9)';
    }

    let seccionActual = '';
    secciones.forEach(seccion => {
        const inicio = seccion.offsetTop - 140;
        const fin = inicio + seccion.offsetHeight;
        if (window.scrollY >= inicio && window.scrollY < fin) {
            seccionActual = seccion.getAttribute('id');
        }
    });

    enlacesMenu.forEach(enlace => {
        enlace.classList.toggle('link-activo', enlace.getAttribute('href') === `#${seccionActual}`);
    });
}

window.addEventListener('scroll', actualizarNavbar);
actualizarNavbar();

// ==========================================
// ANIMACIÓN DE APARICIÓN AL HACER SCROLL
// ==========================================

const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementosAnimados = document.querySelectorAll('#hero .hero-contenido, #hero .hero-imagen, #sobre-mi .sobre-mi-texto, #sobre-mi .dato, .habilidad-categoria, .tarjeta-proyecto, #certificados .certificados-carrusel, #certificados .certificados-contador, #contacto .contacto-descripcion, #contacto .contacto-item');

if (!prefiereMenosMovimiento) {
    const observador = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observador.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elementosAnimados.forEach((elemento, indice) => {
        elemento.classList.add('animar-entrada');
        elemento.style.transitionDelay = `${Math.min(indice % 6, 5) * 60}ms`;
        observador.observe(elemento);
    });
}

// ==========================================
// ANIMACIÓN DE ICONOS TECNOLÓGICOS EN EL HERO
// ==========================================

const tecnologias = [
    { nombre: 'Python',     icono: 'devicon-python-plain',     color: '#3572A5' },
    { nombre: 'FastAPI',    icono: 'devicon-fastapi-plain',    color: '#2ea043' },
    { nombre: 'Node.js',    icono: 'devicon-nodejs-plain',     color: '#5fa04e' },
    { nombre: 'React',      icono: 'devicon-react-original',    color: '#61DAFB' },
    { nombre: 'PostgreSQL', icono: 'devicon-postgresql-plain', color: '#336791' },
    { nombre: 'Docker',     icono: 'devicon-docker-plain',      color: '#2496ED' },
    { nombre: 'Git',        icono: 'devicon-git-plain',         color: '#F05032' },
    { nombre: 'MongoDB',    icono: 'devicon-mongodb-plain',     color: '#4DB33D' }
];

const contenedor = document.getElementById('techOrbit');

function obtenerCentroOrbita() {
    return contenedor.clientWidth / 2;
}

function obtenerRadioOrbita(mitadIcono) {
    const centro = obtenerCentroOrbita();
    const radioIdeal = centro * 0.76;
    const radioMaximo = centro - mitadIcono - 4;
    return Math.max(58, Math.min(radioIdeal, radioMaximo));
}

tecnologias.forEach((tech, indice) => {
    const anguloInicial = (indice / tecnologias.length) * 360;

    const elemento = document.createElement('div');
    elemento.className = 'tech-icono';
    elemento.style.setProperty('--color', tech.color);
    elemento.innerHTML = `
    <i class="${tech.icono} tech-emoji" style="color: ${tech.color}"></i>
    <span class="tech-nombre">${tech.nombre}</span>
  `;
    contenedor.appendChild(elemento);

    let angulo = anguloInicial;

    function obtenerTamanoIcono() {
        return elemento.offsetWidth || 70;
    }

    function animar() {
        const centro = obtenerCentroOrbita();
        const mitad = obtenerTamanoIcono() / 2;
        const radio = obtenerRadioOrbita(mitad);
        angulo += 0.22;
        const rad = (angulo * Math.PI) / 180;
        const x = centro + radio * Math.cos(rad) - mitad;
        const y = centro + radio * Math.sin(rad) - mitad;

        elemento.style.left = x + 'px';
        elemento.style.top = y + 'px';

        const escala = 0.84 + ((y / (centro * 2)) * 0.3);
        elemento.style.transform = `scale(${escala})`;
        elemento.style.zIndex = Math.round(escala * 10);

        requestAnimationFrame(animar);
    }

    function posicionarEstatico() {
        const centro = obtenerCentroOrbita();
        const mitad = obtenerTamanoIcono() / 2;
        const radio = obtenerRadioOrbita(mitad);
        const rad = (angulo * Math.PI) / 180;
        elemento.style.left = (centro + radio * Math.cos(rad) - mitad) + 'px';
        elemento.style.top = (centro + radio * Math.sin(rad) - mitad) + 'px';
    }

    if (!prefiereMenosMovimiento) {
        animar();
    } else {
        posicionarEstatico();
        window.addEventListener('resize', posicionarEstatico);
    }
});

// ==========================================
// CARRUSEL DE CERTIFICADOS
// ==========================================

const tarjetasCertificado = document.querySelectorAll('.tarjeta-certificado');
const botonAnterior = document.getElementById('certificadoAnterior');
const botonSiguiente = document.getElementById('certificadoSiguiente');
const contadorCertificados = document.getElementById('certificadosContador');
let indiceCertificado = 0;

function mostrarCertificado(indice) {
    if (tarjetasCertificado.length === 0) {
        return;
    }

    indiceCertificado = ((indice % tarjetasCertificado.length) + tarjetasCertificado.length) % tarjetasCertificado.length;

    tarjetasCertificado.forEach((tarjeta, posicion) => {
        const activa = posicion === indiceCertificado;
        tarjeta.classList.toggle('activa', activa);
        tarjeta.setAttribute('aria-hidden', activa ? 'false' : 'true');
    });

    contadorCertificados.textContent = `${indiceCertificado + 1} / ${tarjetasCertificado.length}`;
}

if (tarjetasCertificado.length > 0) {
    mostrarCertificado(0);

    botonAnterior.addEventListener('click', function() {
        mostrarCertificado(indiceCertificado - 1);
    });

    botonSiguiente.addEventListener('click', function() {
        mostrarCertificado(indiceCertificado + 1);
    });
}

// ==========================================
// COPIAR CORREO AL PORTAPAPELES
// ==========================================

function copiarCorreo() {
    const correo = 'juanmanuelfigueroavalencia@gmail.com';
    const label = document.getElementById('copiarLabel');
    const contenedorCorreo = document.getElementById('copiarCorreo');

    navigator.clipboard.writeText(correo).then(function() {
        label.textContent = '¡Copiado!';
        label.style.color = 'var(--color-acento)';
        label.style.borderColor = 'var(--color-acento)';
        contenedorCorreo.classList.add('copiado');

        setTimeout(function() {
            label.textContent = 'copiar';
            label.style.color = '';
            label.style.borderColor = '';
            contenedorCorreo.classList.remove('copiado');
        }, 2000);
    });
}
// ==========================================
// CARRUSELES DE PROYECTOS
// ==========================================

const carruselesProyecto = [];

function inicializarCarruselesProyectos() {
    const medios = document.querySelectorAll('.proyecto-media');

    medios.forEach((medio, indiceCarrusel) => {
        const imagenes = Array.from(medio.querySelectorAll('.proyecto-imagen'));
        const botonPrev = medio.querySelector('.proyecto-nav-prev');
        const botonNext = medio.querySelector('.proyecto-nav-next');
        const contadorActual = medio.querySelector('.proyecto-contador-actual');
        const contadorTotal = medio.querySelector('.proyecto-contador-total');
        const nombreProyecto = medio.dataset.proyecto || 'Proyecto';
        let indice = 0;

        if (imagenes.length === 0) {
            return;
        }

        if (contadorTotal) {
            contadorTotal.textContent = String(imagenes.length);
        }

        function mostrarImagen(nuevoIndice) {
            indice = ((nuevoIndice % imagenes.length) + imagenes.length) % imagenes.length;
            imagenes.forEach((imagen, posicion) => {
                const activa = posicion === indice;
                imagen.classList.toggle('activa', activa);
                imagen.setAttribute('aria-hidden', activa ? 'false' : 'true');
            });
            if (contadorActual) {
                contadorActual.textContent = String(indice + 1);
            }
        }

        if (imagenes.length <= 1) {
            if (botonPrev) botonPrev.style.display = 'none';
            if (botonNext) botonNext.style.display = 'none';
        }

        if (botonPrev) {
            botonPrev.addEventListener('click', function() {
                mostrarImagen(indice - 1);
            });
        }

        if (botonNext) {
            botonNext.addEventListener('click', function() {
                mostrarImagen(indice + 1);
            });
        }

        imagenes.forEach((imagen, posicionImagen) => {
            imagen.tabIndex = 0;
            imagen.setAttribute('role', 'button');
            imagen.addEventListener('click', function() {
                abrirLightboxProyecto(indiceCarrusel, posicionImagen);
            });
            imagen.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    abrirLightboxProyecto(indiceCarrusel, posicionImagen);
                }
            });
        });

        carruselesProyecto.push({
            nombre: nombreProyecto,
            imagenes: imagenes.map(imagen => ({ src: imagen.getAttribute('src'), alt: imagen.getAttribute('alt') })),
            obtenerIndice: function() { return indice; }
        });

        mostrarImagen(0);
    });
}

// ==========================================
// LIGHTBOX DE PROYECTOS
// ==========================================

const lightboxProyecto = document.getElementById('lightboxProyecto');
const lightboxProyectoImagen = document.getElementById('lightboxProyectoImagen');
const lightboxProyectoTitulo = document.getElementById('lightboxProyectoTitulo');
const lightboxProyectoContador = document.getElementById('lightboxProyectoContador');
const cerrarLightboxProyecto = document.getElementById('cerrarLightboxProyecto');
const lightboxProyectoAnterior = document.getElementById('lightboxProyectoAnterior');
const lightboxProyectoSiguiente = document.getElementById('lightboxProyectoSiguiente');
let indiceCarruselLightbox = 0;
let indiceImagenLightbox = 0;

function renderLightboxProyecto() {
    const carrusel = carruselesProyecto[indiceCarruselLightbox];
    if (!carrusel) {
        return;
    }
    const total = carrusel.imagenes.length;
    indiceImagenLightbox = ((indiceImagenLightbox % total) + total) % total;
    const imagen = carrusel.imagenes[indiceImagenLightbox];
    lightboxProyectoImagen.src = imagen.src;
    lightboxProyectoImagen.alt = imagen.alt;
    lightboxProyectoImagen.hidden = false;
    lightboxProyectoTitulo.textContent = carrusel.nombre;
    lightboxProyectoContador.textContent = `${indiceImagenLightbox + 1} / ${total}`;
    const mostrarControles = total > 1;
    lightboxProyectoAnterior.style.display = mostrarControles ? 'inline-flex' : 'none';
    lightboxProyectoSiguiente.style.display = mostrarControles ? 'inline-flex' : 'none';
}

function abrirLightboxProyecto(indiceCarrusel, indiceImagen) {
    indiceCarruselLightbox = indiceCarrusel;
    indiceImagenLightbox = indiceImagen;
    renderLightboxProyecto();
    lightboxProyecto.classList.add('activo');
    lightboxProyecto.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function cerrarLightboxProyectoModal() {
    lightboxProyecto.classList.remove('activo');
    lightboxProyecto.setAttribute('aria-hidden', 'true');
    lightboxProyectoImagen.removeAttribute('src');
    lightboxProyectoImagen.alt = '';
    lightboxProyectoImagen.hidden = true;
    document.body.style.overflow = '';
}

function moverLightboxProyecto(paso) {
    const carrusel = carruselesProyecto[indiceCarruselLightbox];
    if (!carrusel) return;
    indiceImagenLightbox = ((indiceImagenLightbox + paso) % carrusel.imagenes.length + carrusel.imagenes.length) % carrusel.imagenes.length;
    renderLightboxProyecto();
}

inicializarCarruselesProyectos();

if (cerrarLightboxProyecto) {
    cerrarLightboxProyecto.addEventListener('click', cerrarLightboxProyectoModal);
}

if (lightboxProyectoAnterior) {
    lightboxProyectoAnterior.addEventListener('click', function() { moverLightboxProyecto(-1); });
}

if (lightboxProyectoSiguiente) {
    lightboxProyectoSiguiente.addEventListener('click', function() { moverLightboxProyecto(1); });
}

if (lightboxProyecto) {
    lightboxProyecto.addEventListener('click', function(e) {
        if (e.target === lightboxProyecto) {
            cerrarLightboxProyectoModal();
        }
    });
}

document.addEventListener('keydown', function(e) {
    if (!lightboxProyecto || !lightboxProyecto.classList.contains('activo')) {
        return;
    }
    if (e.key === 'Escape') {
        cerrarLightboxProyectoModal();
    }
    if (e.key === 'ArrowLeft') {
        moverLightboxProyecto(-1);
    }
    if (e.key === 'ArrowRight') {
        moverLightboxProyecto(1);
    }
});
