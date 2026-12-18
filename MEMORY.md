# MEMORY.md — Portafolio personal

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Sitio estático funcional: navbar, hero, sobre mí, habilidades, proyectos (4), certificados (2) y contacto.
- Contenido alineado al CV (`cv/Hoja_de_vida_Juan_Manuel_Figueroa.pdf`): perfil Backend, skills (incl. Frontend/Cloud/SDD), 4 proyectos CV, contacto (email, WhatsApp, GitHub, LinkedIn, ubicación).
- JS: scroll suave (ignora links no-ancla), menú móvil, navbar/link activo al scroll, reveal (`IntersectionObserver`), órbita tech responsive, carrusel certificados, carruseles por proyecto + lightbox de imágenes, copiar correo.
- UI: estilo pulido/“editorial”, responsive, animaciones suaves y `prefers-reduced-motion`.
- Imágenes de proyectos/certificados convertidas a WebP (optimizadas/redimensionadas) para carga rápida.
- Sin backend/dependencias/build; `python -m http.server 8000`.

## Decisiones (y por qué)
- HTML/CSS/JS vanilla + variables `:root`; contenido en español.
- Hero usa `hero-contenido` (consistente con CSS). Botón “Descargar CV” apunta al PDF local renombrado.
- Proyectos: carrusel por tarjeta (flechas + contador, wrap-around) con imágenes en `img/proyectos/` (`relojeriaee-*`, `agrovision-*`, `api-*`, `chatbot-*`) y lightbox al clic. Imágenes `object-fit: contain`.
- Certificados: carrusel 1 tarjeta, imagen completa `object-fit: contain`, PNGs en `img/certificados/`.
- Datos de contacto públicos según CV (sin correo académico). Contadores “Sobre mí” se mantuvieron.

## Aprendizajes y errores a evitar
- No adivinar URLs: proyectos tienen botón GitHub; solo `fastapi-users-api` tiene repo confirmado; los demás quedan en `#` hasta que el usuario pase links/demos.
- Cuidar encoding UTF-8 al editar textos en español; evitar tocar texto con mojibake fuera de alcance.
- No animar con `opacity:0` slides ocultas del carrusel; al cambiar anclas/IDs actualizar selectores JS (`#navToggle`, `#navMenu`, carrusel, copiar correo).
- Imágenes pesadas ralentizan mucho: usar WebP, redimensionar y `loading="lazy"`/`decoding="async"`.

## Próximos pasos
- Reemplazar `#` por repos/demos reales de Relojería EE y AgroVision (ChatBot RAG ya tiene repo).
- Agregar 3er certificado cuando exista (imagen + tarjeta).
- Revisar visualmente capturas pesadas (relojeriaee) y ajustar orden/alt específicos si quieres.
