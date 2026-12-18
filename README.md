# Portafolio personal — Juan Manuel Figueroa

Portafolio web estático (en español) para presentar mi perfil como desarrollador backend, habilidades, proyectos, certificados y contacto.

## Secciones

- **Inicio (Hero):** presentación, rol y enlaces rápidos (proyectos, CV, contacto).
- **Sobre mí:** resumen profesional y datos destacados.
- **Habilidades:** lenguajes, frontend, backend, bases de datos, cloud/DevOps, herramientas y metodologías.
- **Proyectos:** tarjetas con carrusel de capturas, descripción, tecnologías y enlace a GitHub.
- **Certificados:** carrusel con vista de certificados.
- **Contacto:** correo (copiable), WhatsApp, GitHub, LinkedIn y ubicación.

## Tecnologías

- HTML5
- CSS3 (variables en `:root`, diseño responsive)
- JavaScript vanilla (DOM, `IntersectionObserver`, carruseles/lightbox)
- [Devicon](https://devicon.dev/) (CDN) para iconos de tecnologías

## Ejecutar en local

Opción 1: abrir `index.html` directamente en el navegador.

Opción 2 (recomendada): servir la carpeta con un servidor estático.

```powershell
python -m http.server 8000
```

Luego abrir `http://localhost:8000`.

## Estructura del proyecto

```text
.
├── css/
│   └── estilos.css      # Estilos globales y responsive
├── js/
│   └── main.js          # Interacciones (menú, animaciones, carruseles, copiar correo)
├── img/
│   ├── certificados/    # Imágenes de certificados (.webp)
│   └── proyectos/       # Capturas de proyectos (.webp)
├── cv/
│   └── Hoja_de_vida_Juan_Manuel_Figueroa.pdf
├── index.html           # Página principal
└── README.md
```

## Personalización rápida

- **Contenido/textos:** editar `index.html`.
- **Estilos/colores:** editar variables y reglas en `css/estilos.css`.
- **CV:** reemplazar el archivo en `cv/` y actualizar el enlace en `index.html` si cambia el nombre.
- **Proyectos:** agregar imágenes en `img/proyectos/` y actualizar la tarjeta correspondiente en `index.html`.
- **Certificados:** agregar imagen en `img/certificados/` y sumar una tarjeta en la sección `#certificados` de `index.html`.

## Autor

**Juan Manuel Figueroa Valencia**  
- GitHub: [figue22](https://github.com/figue22)
- LinkedIn: [juan-manuel-figueroa-valencia](https://www.linkedin.com/in/juan-manuel-figueroa-valencia-039702419/)
