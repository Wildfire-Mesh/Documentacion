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

**Pendiente 1.3 — Nombres de brigadas.**
El texto menciona "Brigada Chiviquín en Unquillo, Córdoba", y también "Sierra de los Padres y Coronel
Dorrego (Buenos Aires), Unquillo (Córdoba) y El Bolsón (Río Negro)". El contexto del proyecto pide
autorización explícita para publicar nombres, imágenes o logos de brigadas. Decisión: mantener los
nombres, anonimizarlos o retirarlos.

**Pendiente 1.4 — Marcadores de cita.**
Quedaron los corchetes "[19, 21]" al final de una frase, que son referencias sin destino. Decisión:
eliminarlos o reemplazarlos por las fuentes que correspondan.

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

**Pendiente 3.1 — Tarjeta para redes sociales.**
El sitio sigue usando `img/wfm_social_card.png`, la tarjeta de Wildfire Mesh, como imagen de compartir.
Falta una tarjeta de Ñandé (recomendado 1200×630) hecha con el logo y la paleta oficiales.

**Pendiente 3.2 — Versiones del logo en uso.**
Hoy se usa el símbolo (símbolo + wordmark apilados) en la barra y en el pie. La portada usa la
ilustración `nande-hero.png`. El manual ofrece versiones del logo adaptadas a fondos verde, crema y
oscuros, que todavía no se están usando. Decisión: cuáles se usan y dónde.

---

## 4. Pendientes de definición

- **Casilla de correo institucional.** No existe ninguna dirección publicada en el repositorio, en los
  recursos de marca ni en la guía. El formulario de contacto funciona hoy copiando el mensaje al
  portapapeles; con la casilla cargada en `src/components/ContactForm.tsx` (`CORREO_CONTACTO`) abre el
  cliente de correo con el mensaje escrito.
- **Apoyos y transparencia.** `/transparencia` es hoy un esqueleto: falta definir qué se puede publicar
  (incluido el financiador actual) y con qué nivel de detalle, y quién valida cada texto.
- **Idiomas.** Hoy es español e inglés. Falta decidir los siguientes idiomas y quién revisa las
  traducciones, que son manuales.
- **Vías de contacto.** El pie y la página de participación usan los enlaces de redes, WhatsApp y GitHub
  que estaban en la portada anterior. Conviene confirmar que siguen vigentes.
