# Notas editoriales

Lista de puntos que necesitan una decisión del equipo de Ñandé. No son errores del sitio: son
decisiones de contenido que sólo puede tomar quien conoce el proyecto. Cada punto indica qué se verificó,
por qué importa y qué hace falta decidir.

Este archivo **no se publica**: vive en la raíz del repositorio y Docusaurus no lo incluye en el sitio.

---

## 1. Documentación (`docs/intro.md`)

El texto original se conserva íntegro. Antes de la publicación se agregaron: un enlace al
repositorio del sitio, un enlace a la guía en PDF y un enlace a las redes sociales.

**Punto 1.1 — El texto mezcla momentos distintos del proyecto.**
La página describe ATAK y CRDT como trabajo en curso ("estamos investigando y desarrollando
activamente"), y en su momento el proyecto se llamaba WildfireMesh. La página actual de
[Proyecto](/proyecto) marca ATAK y CRDT como exploraciones y Ñandé como nombre vigente.
Decisión: si el texto de `intro.md` debe actualizarse, con qué redacción.

**Punto 1.2 — Aparecen brigadas nombradas.**
El texto menciona "Brigada Chiviquín en Unquillo, Córdoba", y también "Sierra de los Padres y Coronel
Dorrego (Buenos Aires), Unquillo (Córdoba) y El Bolsón (Río Negro)", con un enlace a una experiencia en
nico.today. El contexto del proyecto pide autorización explícita para publicar nombres, imágenes o logos
de brigadas. Decisión: mantener los nombres, anonimizarlos o retirarlos.

**Punto 1.3 — Enlaces a un dominio personal.**
El texto enlaza tres artículos publicados en `nico.today`. Decisión: si se mantienen, si se sustituyen por
las entradas propias de la bitácora, o si ese material se traslada al repositorio del proyecto.

---

## 2. Bitácora (`blog/`)

Los 18 artículos se conservan sin modificar. Lo que sigue es sobre los metadatos que los[indexan].

**Punto 2.1 — Ningún artículo tiene fecha de publicación.**
Verificado: ningún archivo de `blog/` declara `date:` en el frontmatter. Docusaurus, cuando no encuentra
la fecha, usa la fecha de creación del archivo en Git. Por eso el listado cronológico muestra fechas de
2026 para artículos cuyo contenido es anterior, y las dos entradas con fecha en el nombre de archivo
(`2025-10-25-alpa-corral.md` y `2025-11-20-primer-borrador-de-compra.md`) aparecen en 2025.
Cada artículo debería declarar su fecha real de publicación en el frontmatter.
Decisión: quién completa esas fechas y con qué criterio (fecha de publicación o de la experiencia).

**Punto 2.2 — Una URL incluye la extensión del archivo.**
`blog/analisis-primera-compra.md` declara `slug: analisis-primera-compra.md`, de modo que su dirección es
`/blog/analisis-primera-compra.md`, con `.md` al final, a diferencia de las otras 17 entradas.
Corregirlo cambia una dirección ya publicada, así que requiere una redirección. Decisión: corregir y
dejar redirección, o dejarlo como está.

**Punto 2.3 — Dos etiquetas usadas sin definir.**
Los artículos usan las etiquetas `compra` y `Meshtastic`, que no están declaradas en `blog/tags.yml`.
Docusaurus genera las páginas igual, pero sin etiqueta legible ni descripción. Decisión: definirlas en
`tags.yml` o unificar esos artículos con las etiquetas existentes.

**Punto 2.4 — Resúmenes muy extensos en el listado.**
17 de los 18 artículos no tienen marcador de truncado (`<!-- truncate -->`), así que el listado paginado
muestra textos larguísimos en lugar de un resumen. Agregar el marcador es una modificación que no altera
el contenido del artículo, pero conviene decidirlo conscientemente.

---

## 3. Identidad y recursos

**Punto 3.1 — Tarjeta para redes sociales.**
El sitio sigue usando `img/wfm_social_card.png`, la tarjeta de Wildfire Mesh, como imagen de compartir.
Falta una tarjeta de Ñandé (recomendado 1200×630) hecha con el logo y la paleta oficiales.

**Punto 3.2 — Versiones del logo en uso.**
Hoy se usa el símbolo (símbolo + wordmark apilados) en la barra y en el pie. La portada usa la
ilustración `nande-hero.png`. El manual ofrece versiones del logo adaptadas a fondos verde, crema y
oscuros, que todavía no se están usando. Decisión: cuáles se usan y dónde.

---

## 4. Pendientes de definición

- **Casilla de correo institucional.** No existe ninguna dirección publicada en el repositorio, en los
  recursos de marca ni en la guía. El formulario de contacto funciona aujourd'hui copiando el mensaje al
  portapapeles; con la casilla cargada en `src/components/ContactForm.tsx` (`CORREO_CONTACTO`) abre el
  cliente de correo con el mensaje escrito.
- **Apoyos y transparencia.** `/transparencia` es hoy un esqueleto: falta definir qué se puede publicar
  (incluido el financiador actual) y con qué nivel de detalle, y quién valida cada texto.
- **Idiomas.** Hoy es español e inglés. Falta decidir los siguientes idiomas y quién revisa las
  traducciones, que son manuales.
- **Vías de contacto.** El pie y la página de participación usan los enlaces de redes, WhatsApp y GitHub
  que estaban en la portada anterior. Conviene confirmar que siguen vigentes.
