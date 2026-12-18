# MEMORY.md — Portafolio personal

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Sitio estático funcional: navbar, hero, sobre mí, habilidades, proyectos (4), certificados (2) y contacto.
- Contenido alineado al CV (`cv/Hoja_de_vida_Juan_Manuel_Figueroa.pdf`): perfil Backend, skills (incl. Frontend/Cloud/SDD), 4 proyectos CV, contacto (email, WhatsApp, GitHub, LinkedIn, ubicación).
- JS: scroll suave (ignora links no-ancla), menú móvil, navbar/link activo al scroll, reveal (`IntersectionObserver`), órbita tech responsive (radio según tamaño real), carrusel certificados, carruseles por proyecto + lightbox de imágenes, copiar correo.
- UI: estilo pulido/“editorial”, responsive, animaciones suaves y `prefers-reduced-motion`. Hero: en tablet/móvil la órbita se ve bajo nombre/rol (360x800); en desktop se mantiene la versión compacta/centrada de la última iteración.
- Imágenes de proyectos/certificados en WebP (optimizadas/redimensionadas) para carga rápida.
- Sin backend/dependencias/build; `python -m http.server 8000`.

## Decisiones (y por qué)
- HTML/CSS/JS vanilla + variables `:root`; contenido en español.
- Hero usa `hero-contenido` (consistente con CSS). Botón “Descargar CV” apunta al PDF local renombrado.
- Proyectos: carrusel por tarjeta (flechas + contador, wrap-around) con imágenes en `img/proyectos/` (`relojeriaee-*`, `agrovision-*`, `api-*`, `chatbot-*`) y lightbox al clic. Imágenes `object-fit: contain`.
- Certificados: carrusel 1 tarjeta, imagen completa `object-fit: contain`, PNGs en `img/certificados/`.
- Datos de contacto públicos según CV (sin correo académico). Contadores “Sobre mí” se mantuvieron.

## Aprendizajes y errores a evitar
- No adivinar URLs: proyectos tienen botón GitHub; solo `fastapi-users-api` y `ChatBot-SistemasInteligentesI` tienen repo confirmado; los demás quedan en `#`.
- Cuidar encoding UTF-8 al editar textos en español; evitar tocar texto con mojibake fuera de alcance.
- No animar con `opacity:0` slides ocultas del carrusel; al cambiar anclas/IDs actualizar selectores JS.
- Imágenes pesadas ralentizan: usar WebP, redimensionar y `loading="lazy"`/`decoding="async"`.
- Hero: no dejar la órbita bajo un bloque largo en móvil; mantener desktop como estaba; radio de órbita debe depender del tamaño real.

## Próximos pasos
- Reemplazar `#` por repos/demos reales de Relojería EE y AgroVision (ChatBot RAG ya tiene repo).
- Agregar 3er certificado cuando exista (imagen + tarjeta).
- Revisar visualmente capturas pesadas (relojeriaee) y ajustar orden/alt específicos si quieres.
