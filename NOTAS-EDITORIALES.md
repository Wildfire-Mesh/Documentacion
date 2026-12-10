# Notas editoriales

Lista de puntos que necesitan una decisión del equipo de Ñandé. No son errores del sitio: son
decisiones de contenido que sólo puede tomar quien conoce el proyecto. Cada punto indica qué se verificó,
por qué importa y qué hace falta decidir.

Este archivo **no se publica**: vive en la raíz del repositorio y Docusaurus no lo incluye en el sitio.

---

## 1. Documentación (`docs/intro.md`)

**Resuelto 1.1 — Nombre del proyecto y herramientas evaluadas.**
El texto usa **Ñandé** como nombre del proyecto, con una mención al nombre anterior (WildfireMesh) para
que quien busque ese nombre llegue al sitio. ATAK ya no está bajo evaluación: se lo menciona brevemente
como herramienta descartada, con el motivo (Ñandé se orienta a iniciativas de código abierto). CRDT,
que no está bajo evaluación, se retiró del texto.

**Resuelto 1.2 — Enlaces a nico.today.**
Se quitaron los enlaces a nico.today. Se conserva la mención de las dos experiencias que se publicaron
allá ("A visit to rural Tanzania" y "Tracking boats with Meshtastic"), sin enlaces, y quedó un espacio
reservado para ir sumando los blogs personales de quienes participan del proyecto.

**Resuelto 1.4 — Marcadores de cita.**
Los corchetes "[19, 21]" se eliminaron: no había ninguna fuente detrás y quedan como ruido en un texto
del sitio.

**Pendiente 1.3 — Nombres de brigadas.**
El texto menciona "Brigada Chiviquín en Unquillo, Córdoba", y también "Sierra de los Padres y Coronel
Dorrego (Buenos Aires), Unquillo (Córdoba) y El Bolsón (Río Negro)". El contexto del proyecto pide
autorización explícita para publicar nombres, imágenes o logos de brigadas. Decisión: mantener los
nombres, anonimizarlos o retirarlos.

---

## 2. Bitácora (`blog/`)

**Resuelto 2.1 — Fechas explícitas.**
Los 18 artículos declaran ahora su fecha en el frontmatter. El valor cargado es la fecha de creación del
archivo en Git, que es la que el sitio ya mostraba: el listado no cambia. Falta que el equipo confirme
o corrija cada fecha con la de publicación real, que es la única que no puede deducirse del repositorio.

**Resuelto 2.2 — URL con extensión.**
`analisis-primera-compra` ya no expone la dirección `/blog/analisis-primera-compra.md`. La dirección
anterior sigue respondiendo con una página de reenvío (`static/blog/analisis-primera-compra.md/index.html`).

**Resuelto 2.3 — Etiquetas.**
La etiqueta `compra` quedó definida en `blog/tags.yml` con su etiqueta legible, su descripción y su
dirección (`/blog/tags/compras`). El artículo que usaba `Meshtastic` con mayúscula ahora usa `meshtastic`,
que es la etiqueta que ya existía.

**Resuelto 2.4 — Resúmenes del listado.**
Los 16 artículos que no lo tenían ahora llevan marcador de truncado después del primer párrafo, así que el
listado paginado muestra resúmenes cortos en lugar de artículos enteros.

---

## 3. Identidad y recursos

**Resuelto 3.1 — Tarjeta para redes sociales.**
Se generó una tarjeta de Ñandé de 1200×630 con el símbolo oficial, la tipografía del logotipo y la paleta
de marca (`static/img/brand/social-card-nande.png`), y el sitio la usa para los enlaces de compartir.

**Resuelto 3.2 — Versiones del logo en uso.**
La barra usa el símbolo en color (`logo-simbolo-color.svg`, equivalente a `Logo-Reducido-Color.png`) y,
para que ese símbolo se lea, la barra pasó a fondo crema. El pie usa el lockup vertical completo
(`logo-vertical-blanco.svg`): símbolo, nombre y bajada, en la versión blanca apta para el fondo oscuro.

---

## 4. Decisiones tomadas

**Resuelto 4.1 — Casilla de correo institucional.**
`nandelatoficial@gmail.com`. Queda cargada en `src/components/ContactForm.tsx` (`CORREO_CONTACTO`), así
que el formulario abre el cliente de correo con el mensaje escrito; también aparece en el pie y en la
página de contacto y participación.

**Resuelto 4.2 — Financiador actual.**
ARDC se publica como financiador actual en `/transparencia`. Los montos, acuerdos y rendiciones quedan
pendientes hasta que el equipo defina qué puede hacerse público.

**Resuelto 4.3 — Idiomas.**
El español es el idioma por defecto y el sitio se mantiene completo en español; el inglés se traduce a
mano y a medida. La arquitectura ya permite sumar idiomas sin rehacer el sitio: el procedimiento está en el
README, en la sección "Agregar un idioma".

**Resuelto 4.4 — Vías de contacto.**
Los enlaces de redes, WhatsApp y GitHub están vigentes; se conservaron los que ya usaba la portada.

---

## 5. Pendientes de definición

- **Fechas de publicación de los artículos.** Verificar o corregir los valores cargados (punto 2.1).
- **Nombres de brigadas** en la documentación (punto 1.3).
- **Tarjeta social en otros formatos.** La tarjeta de 1200×630 sirve para las plataformas que la toman tal
  cual; si hace falta una versión para cada red, se puede generar desde el mismo script.
