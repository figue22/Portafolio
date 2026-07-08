// Navegación suave al hacer scroll

const navLinks = document.querySelectorAll('.nav-links a, .hero-botones a');

navLinks.forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const destino = this.getAttribute('href');

        const seccion = document.querySelector(destino);

        seccion.scrollIntoView({ behavior: 'smooth'});
    });

});


//Cambiar apariencia de la navbar al hacer scroll

const navbar = document.querySelector('.navbar');


window.addEventListener('scroll', function() {

  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
    navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.98)'; 
    navbar.style.borderBottom = '1px solid rgba(46, 160, 67, 0.4)'; 
  } else {
    navbar.style.boxShadow = 'none';
    navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.9)'; 
    navbar.style.borderBottom = '1px solid #30363d';
  }
});



// Seleccionamos todas las secciones Y las tarjetas de proyectos
const elementosAnimados = document.querySelectorAll('section, .tarjeta-proyecto');


const observador = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

elementosAnimados.forEach(elemento => {
  elemento.style.opacity = '0';
  elemento.style.transform = 'translateY(20px)';
  elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observador.observe(elemento);
});

// ==========================================
// ANIMACIÓN DE ICONOS TECNOLÓGICOS EN EL HERO
// ==========================================

const tecnologias = [
  { nombre: 'Python',     icono: 'devicon-python-plain',     color: '#3572A5' },
  { nombre: 'FastAPI',    icono: 'devicon-fastapi-plain',    color: '#2ea043' },
  { nombre: 'Flask',     icono: 'devicon-flask-plain',     color: '#5daeed' },
  { nombre: 'PostgreSQL', icono: 'devicon-postgresql-plain', color: '#336791' },
  { nombre: 'Git',        icono: 'devicon-git-plain',        color: '#F05032' },
  { nombre: 'MongoDb',    icono: 'devicon-mongodb-plain',    color: '#4DB33D' },
  { nombre: 'Django',     icono: 'devicon-django-plain',     color: '#44b78b' },
  { nombre: 'MySQL',      icono: 'devicon-mysql-plain',      color: '#e36209' },
];

const contenedor = document.getElementById('techOrbit');
const CENTRO = 160;
const RADIO = 120;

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

  function animar() {
    angulo += 0.3;
    const rad = (angulo * Math.PI) / 180;
    const x = CENTRO + RADIO * Math.cos(rad) - 35;
    const y = CENTRO + RADIO * Math.sin(rad) - 35;

    elemento.style.left = x + 'px';
    elemento.style.top  = y + 'px';

    const escala = 0.75 + ((y / (CENTRO * 2)) * 0.5);
    elemento.style.transform = `scale(${escala})`;
    elemento.style.zIndex = Math.round(escala * 10);

    requestAnimationFrame(animar);
  }

  animar();
});

// ==========================================
// COPIAR CORREO AL PORTAPAPELES
// ==========================================

function copiarCorreo() {
    const correo = 'juanmanuelfigueroavalencia@gmail.com';
    const label = document.getElementById('copiarLabel');

    navigator.clipboard.writeText(correo).then(function() {

        label.textContent = '¡copiado!';
        label.style.color = 'var(--color-acento)';
        label.style.borderColor = 'var(--color-acento)';

        setTimeout(function() {
            label.textContent = 'copiar';
            label.style.color = '';
            label.style.borderColor = '';
        }, 2000);
    });
}