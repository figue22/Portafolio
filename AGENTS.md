# AGENTS.md — Portafolio personal (Juan Manuel Figueroa)

Sitio web estático de portafolio personal (contenido en español) para presentar perfil, habilidades, proyectos y contacto. Objetivo: mostrar información profesional de forma clara y desplegarlo como archivos estáticos.

## Stack y estructura
- **Stack:** HTML5, CSS3, JavaScript vanilla (sin framework, sin bundler, sin gestor de paquetes).
- **Recurso externo:** Devicon vía CDN en `index.html` (`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css`).
- **Archivos clave:**
  - `index.html` — página única con secciones/anclas: navbar, `#hero`, `#sobre-mi`, `#habilidades`, `#proyectos`, `#contacto`, footer.
  - `css/estilos.css` — estilos globales; variables de tema en `:root`; estilos agrupados por sección con comentarios.
  - `js/main.js` — comportamiento: scroll suave, efecto de navbar al hacer scroll, animaciones con `IntersectionObserver`, órbita de iconos tech en el hero, `copiarCorreo()`.
  - `README.md` — descripción mínima del repo.

## Comandos
- Abrir directamente `index.html` en el navegador (doble clic o “Open File”).
- Servir como estático local (recomendado para pruebas):
  ```powershell
  python -m http.server 8000
  ```
  Luego abrir `http://localhost:8000`.
- **Build / lint / tests:** no configurados (no hay `npm`, ni runner de tests, ni lint/typecheck).

## Convenciones
- **Idioma:** contenido, textos y nombres de clases/IDs en español (ej. `titulo-seccion`, `tarjeta-proyecto`, `sobre-mi-texto`).
- **HTML:** mantener estructura semántica y anclas internas válidas (`href="#seccion"` debe existir como `id`).
- **CSS:** reutilizar variables de `:root` (`--color-*`, `--fuente-principal`, `--radio-borde`); seguir el patrón de agrupación por sección con encabezados de comentario; no duplicar estilos si ya existe una clase equivalente.
- **JS:** solo APIs DOM nativas, sin dependencias; mantener bloques separados por comentarios; usar `requestAnimationFrame` para animaciones continuas.
- **Referencia de estilo:** tomar como base los patrones existentes en `index.html`, `css/estilos.css` y `js/main.js` antes de introducir nuevos.

## Reglas de dominio / trampas conocidas
- **Inconsistencia hero:** `index.html` usa `class="hero-content"`, pero `css/estilos.css` define `.hero-contenido` (incluido en responsive). Al tocar el hero, unificar nombres o actualizar ambos lados.
- **Codificación/mojibake:** hay textos con acentos/emojis mal renderizados (ej. “Sobre m��”, “�Y"O”). Preservar el significado; al corregir, usar UTF-8 de forma consistente y revisar el archivo completo afectado.
- **Scroll suave dependiente de selectores:** `js/main.js` escucha `.nav-links a, .hero-botones a` y hace `document.querySelector(destino)`. Si se agrega un enlace con ancla rota, fallará.
- **Animación de entrada:** el `IntersectionObserver` aplica `opacity: 0`/`translateY` a `section` y `.tarjeta-proyecto`; cambios de estructura pueden afectar visibilidad si se rompe el selector/flujo.
- **Clipboard:** `copiarCorreo()` usa `navigator.clipboard` y depende del elemento `#copiarLabel`; mantener IDs coherentes con el HTML.

## Forma de trabajar
- Para cambios pequeños/localizados: editar directo siguiendo el patrón existente.
- Para cambios de layout/animación o refactors: revisar primero los 3 archivos (`index.html`, `css/estilos.css`, `js/main.js`) para no romper selectores/IDs compartidos.
- Mantener cambios mínimos y enfocados; no agregar tooling ni reestructurar sin necesidad.
- Al terminar, indicar qué se cambió y cómo verificarlo (archivo/sección afectada).

## Límites
- ✅ **Siempre:** mantener el sitio estático (HTML/CSS/JS vanilla); respetar el idioma español; reutilizar variables/patrones existentes; validar que anclas y selectores sigan coincidiendo.
- ✅ Siempre: actualizar `MEMORY.md` al terminar cada tarea. 
- ⚠️ **Pregunta antes:** agregar dependencias/CDNs nuevos, crear archivos/carpetas nuevas, cambiar la estructura de secciones/IDs, modificar datos de contacto o enlaces externos, agregar tooling (npm, bundler, tests).
- 🚫 **Nunca:** commitear/pushear o ejecutar acciones git de escritura remota sin pedido explícito; introducir secretos/credenciales; borrar contenido del portafolio sin confirmación.

## Verificación
- Servir la carpeta y abrir `http://localhost:8000` (o abrir `index.html`).
- Revisar visualmente en desktop y móvil (ancho ~375px): navbar, hero, grillas y tarjetas.
- Probar navegación: clic en links del nav y botones del hero deben hacer scroll a la sección correcta.
- Abrir consola del navegador (F12) y confirmar que no hay errores JS.
- Probar “copiar correo” en la sección de contacto y verificar que el texto cambie a “¡copiado!”.
- Si se tocó el hero/orbita: confirmar que los iconos giran y que el layout no se solapa.

## Memoria
- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones
tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su
porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md` en lugar de
dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales). 

