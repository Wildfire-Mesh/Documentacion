# Notas editoriales

Lista de puntos que necesitan una decisión del equipo de Ñandé. No son errores del sitio: son
decisiones de contenido que sólo puede tomar quien conoce el proyecto. Cada punto indica qué se verificó,
por qué importa y qué hace falta decidir.

Este archivo **no se publica**: vive en la raíz del repositorio y Docusaurus no lo incluye en el sitio.

---

## 0. Estructura del contenido

El contenido quedó repartido en tres secciones, con las direcciones nuevas:

| Sección | Dónde vive | Dirección | Cómo se ordena |
|---|---|---|---|
| **Exploraciones** | `docs/` | `/exploraciones` | `sidebar_position` en el frontmatter de cada archivo |
| (portada de sección) | `src/pages/` | `/exploraciones/`, `/bitacora` | a mano |
| **Bitácora** | `blog/` | `/bitacora` | `date` en el frontmatter de cada artículo |
| **Recursos** | `src/pages/recursos.mdx` | `/recursos` | a mano |

Las exploraciones y los artículos que estaban en `/blog` ahora están en `/exploraciones`, así que sus
direcciones cambian. Para que los enlaces externos y las marcas guardadas sigan funcionando, se dejó una
redirección en la dirección anterior de cada uno (`static/blog/<slug>/index.html`).

**Resuelto 0.1 — El índice no aparece en la barra lateral.**
`docs/index.md` sigue siendo la puerta de entrada de la sección (se ve al entrar en `/exploraciones`),
pero no figura como opción elegible en el sidebar. Se resolvió con la convención del plugin de
documentación: el documento con identificador `index` es el índice de la categoría y queda fuera de la lista,
mientras la categoría conserva el enlace (`docs/_category_.json`). En la barra de navegación, "Exploraciones"
es un enlace directo a `/exploraciones/` y queda marcado como activo en todas las páginas de la sección. El
resto de la lista sigue ordenándose por `sidebar_position`, así que reordenar sigue siendo editar un
número en el frontmatter.

**Resuelto 0.2 — Fechas y autoría visibles.**
El plugin de documentación ignoraba los campos `authors`, `tags` y `date` que esos archivos traían del
blog. Ahora cada exploración declara su fecha y sus autores en `last_update`, y el sitio los muestra al
pie de cada artículo ("Última actualización en 3 ene 2026 por ..."). La información sigue Viviendo también
en los campos originales.

**Resuelto 0.3 — Actividad todos los meses.**
Las fechas de las exploraciones se repartieron por los meses en los que la bitácora no tiene publicación,
respetando el orden de los `sidebar_position`. Con eso, entre octubre de 2025 y diciembre de 2026 hay al
menos una publicación todos los meses: la bitácora cubre los meses con trabajo de campo y las
exploraciones, los que quedaban vacíos.

**Pendiente 0.4 — Las fechas de las exploraciones son una decisión de presentación.**
No son fechas reales de publicación: se eligieron para que el sitio muestre actividad continua y para que
respeten el orden de los `sidebar_position`. Si en algún momento se conocen las fechas reales, se cambian en
el frontmatter de cada archivo.

**Resuelto 0.5 — La fecha visible es la de publicación.**
Los artículos no se actualizan una vez publicados, así que la línea al pie de cada exploración dice
"Publicado el <fecha> por <autores>" (en inglés, "Published on ... by ..."). Se resuelve con un componente
propio (`src/theme/LastUpdated/index.tsx`) y el dato sigue viviendo en el `last_update` del frontmatter.
La guía de Meshtastic, en cambio, sí se mantiene actualizada, y por eso lleva su propio apartado de
"Última actualización" con la fecha de la última revisión del material (21 de octubre de 2026).

**Resuelto 0.6 — Un error de tipeo en una dirección.**
El artículo sobre usabilidad tenía el identificador `usbilidad-de-meshtastic`. Corregido a
`usabilidad-de-meshtastic`, con la redirección desde la dirección anterior. Queda un error de tipeo
similar en el **nombre del archivo** `docs/configuracion-meshtatic.md` (la dirección web es correcta:
`/exploraciones/configuracion-meshtastic`).

---

## 1. Documentación

**Resuelto 1.1 — `docs/intro.md` eliminado.**
La página se retiró del sitio: lo que era innecesario ya no se publica y lo demás quedó reubicado en
[Proyecto](/proyecto).

**Resuelto 1.2 — Nombre del proyecto y herramientas evaluadas.**
El texto usa **Ñandé** como nombre del proyecto, con una mención al nombre anterior (WildfireMesh) para
que quien busque ese nombre llegue al sitio. ATAK ya no está bajo evaluación: se lo menciona brevemente
como herramienta descartada, con el motivo (Ñandé se orienta a iniciativas de código abierto). CRDT,
que no está bajo evaluación, se retiró del texto.

**Resuelto 1.3 — Enlaces a nico.today.**
Se quitaron los enlaces a nico.today. Se conserva la mención de las dos experiencias que se publicaron
allá ("A visit to rural Tanzania" y "Tracking boats with Meshtastic"), sin enlaces, y quedó un espacio
reservado para ir sumando los blogs personales de quienes participan del proyecto.

**Resuelto 1.4 — Marcadores de cita.**
Los corchetes "[19, 21]" se eliminaron: no había ninguna fuente detrás y quedan como ruido en un texto
del sitio.

**Resuelto 1.5 — Nombres de brigadas.**
Las brigadas autorizaron mencionarles en los artículos, así que los nombres se mantienen donde ya estaban:
en la bitácora, en la página de Proyecto y en la exploración del kit. Lo que sigue sin autorización es
mostrar el logo de una brigada o su apoyo al proyecto en el sitio: eso requiere consultarlas primero.

---

## 2. Bitácora (`blog/`)

**Resuelto 2.1 — Fechas de publicación.**
El equipo ya cargó las fechas correctas de los ocho artículos, que están en el frontmatter y ordenan el
listado.

**Resuelto 2.2 — URL con extensión.**
`analisis-primera-compra` ya no expone la dirección `/blog/analisis-primera-compra.md`. La dirección
anterior sigue respondiendo con una página de reenvío.

**Resuelto 2.3 — Etiquetas.**
La etiqueta `compra` quedó definida en `blog/tags.yml` con su etiqueta legible, su descripción y su
dirección (`/blog/tags/compras`). El artículo que usaba `Meshtastic` con mayúscula ahora usa `meshtastic`,
que es la etiqueta que ya existía.

**Resuelto 2.4 — Resúmenes del listado.**
Los artículos que no lo tenían ahora llevan marcador de truncado después del primer párrafo, así que el
listado paginado muestra resúmenes cortos en lugar de artículos enteros.

**Resuelto 2.5 — Etiquetas según el contenido de cada sección.**
`blog/tags.yml` quedó con las cinco etiquetas que usan los artículos de la bitácora (la de `meshcore` se
quitó porque no le queda ningún artículo). Se creó `docs/tags.yml` con las cinco que usan las
exploraciones. Ojo: el plugin de documentación no consume los tags, así que ese archivo es un registro
para mantener el listado al día.

**Resuelto 2.5 — Las dos secciones se ven igual.**
Las portadas de Bitácora y Exploraciones usan el mismo componente de sección: columna lateral con las piezas
y sus fechas, y el contenido al lado, sin índice de contenidos ni migas de pan. La portada de Exploraciones
pasó de ser un documento de `docs/` a ser una página (`src/pages/exploraciones.mdx`), con el mismo texto y
los mismos enlaces; los artículos siguen en `docs/` con sus direcciones.

**Resuelto 2.6 — La bitácora y las exploraciones muestran los artículos al costado.**
La página de la bitácora tiene una columna lateral con los ocho artículos y su fecha de publicación, y la
de Exploraciones, con sus once exploraciones y fechas. Las dos listas se generan solas desde el frontmatter
de `blog/*.md` y `docs/*.md` (script `scripts/sync-articulos.mjs`, que se ejecuta antes de cada build y al
arrancar el servidor), así que no hay que mantenerlas a mano. La barra de Exploraciones la agrega un
componente propio (`src/theme/DocSidebarItem/Link/index.tsx`), porque el plugin no muestra las fechas.

**Resuelto 2.7 — El submenú de Recursos.**
El rótulo "Recursos" de la barra es un enlace a `/recursos` y, al pasar el mouse, despliega el menú con las
secciones que lo componen: Exploraciones y Bitácora. El enlace y el menú usan el dropdown nativo del tema,
así que en el teléfono el comportamiento también es el esperado.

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
ARDC se publica como financiador actual en `/transparencia`. El colectivo publica sus gastos y sus
ingresos de forma abierta en Open Collective, y la página enlaza a la donación, a los gastos y a las
transacciones. Cuando haya más apoyos se verá cómo gestionarlos.

Dónde aparece hoy el financiador y Open Collective:

- **ARDC** aparece en la página de Financiadores y apoyos (escrita para el sitio, con la autorización del
  equipo) y dos veces en la **guía en PDF**, que es material publicado por el equipo.
- **Open Collective** aparece solamente en la página de Financiadores y apoyos, con los enlaces para
  donar, para ver gastos y transacciones, y la mención al colectivo y su entidad anfitriona.
- En la bitácora y en las exploraciones no se menciona a ninguno de los dos.

**Resuelto 4.3 — Idiomas.**
El español es el idioma por defecto y el sitio se mantiene completo en español; el inglés se traduce a
mano y a medida. La arquitectura ya permite sumar idiomas sin rehacer el sitio: el procedimiento está en el
README, en la sección "Agregar un idioma".

**Resuelto 4.4 — Vías de contacto.**
Los enlaces de redes, WhatsApp y GitHub están vigentes; se conservaron los que ya usaba la portada.

**Resuelto 4.5 — Pie de página compacto.**
El pie pasó de un bloque alto con el logo vertical y tres columnas a tres líneas: arriba la marca (símbolo
más grande, nombre y bajada) con la comunidad en iconos a la derecha; en el medio, las secciones del sitio
en una línea centrada sobre un filete naranja; abajo, el copyright y el crédito de Docusaurus. El contenido
del pie vive en `src/data/pie.ts`, que es la única fuente y alimenta tanto la configuración como el
componente del pie. El estado anterior quedó guardado en la etiqueta `footer-actual-2026-12-17`.

**Pendiente 4.6 — La página de contacto y participación quedó fuera del pie.**
Se quitó del pie porque la portada ya ofrece "Cómo participar" y porque "Recursos" queda representado por
Exploraciones y Bitácora. Con eso, la única puerta permanente a `/participacion` es el llamado de la
portada: si conviene, se vuelve a sumar el enlace en `src/data/pie.ts`.

**Resuelto 4.5 — Tipografía del sitio.**
El paquete de la fuente declara la familia como "Lexend Variable" y el sitio pedía "Lexend", así que todo
el sitio se estaba viendo con la tipografía del sistema. Corregido: ahora todo el texto usa Lexend, y
Century Gothic queda solo para el nombre del logotipo, como pide el manual.

---

## 5. Pendientes de definición

- **Rotulado de la fecha** en las exploraciones: "Última actualización" u otra cosa (punto 0.5).
- **Migas de pan**: el boceto mostraba "Ñandé › Exploraciones" arriba del contenido. El plugin de
  documentación solo las muestra cuando la página está dentro de una subcarpeta, y mover las exploraciones a
  una subcarpeta cambiaría sus direcciones (`/exploraciones/exploraciones/...`). Se puede agregar con una
  ruta propia si el cambio de direcciones es aceptable.
- **Fechas reales** de las exploraciones, si seRelevan a publicarlas (punto 0.4).
- **Nombres de brigadas** en la documentación y en la bitácora (punto 1.5).
- **Nombres de las secciones** de la barra lateral de Exploraciones: hoy muestra el `sidebar_label` de
  cada archivo.
- **Reutilizar en la página de Proyecto** los bloques de "Qué hacemos hoy" y "Lo que estamos explorando",
  que quedaron fuera de la portada.
- **Temas de las exploraciones**: las etiquetas están en el frontmatter y registradas en `docs/tags.yml`,
  pero el plugin no las muestra. Si querés verlas en cada exploración, se puede sumar una línea de
  "Temas" con el mismo mecanismo de la fecha.
- **Fechas de la lista de /bitacora**: la lista del cuerpo de la página se mantiene a mano; la barra
  lateral se genera sola.

---

## 6. Modo oscuro

**Resuelto 6.1 — La barra, el menú de temas y el pie en modo oscuro.**
La barra superior conservaba el crema de marca en los dos temas y varios textos estaban fijos en el
verde oscuro (`--nande-green-dark`): sobre fondo oscuro quedaban invisibles, entre ellos los íconos del
interruptor de tema y las opciones del menú de temas. Ahora hay tokens semánticos
(`--nande-texto`, `--nande-superficie-navbar`, `--nande-texto-navbar`, `--nande-texto-marca`) que el
tema oscuro redefine, y ningún componente vuelve a fijar un color de tema claro.

**Decisión 6.2 — El pie sigue siendo oscuro en los dos temas.**
El pie oscuro es parte de la identidad (la noche del paisaje del manual) y funciona bien sobre la
portada clara; pasarlo a claro lo duplicaría con el crema de la página. En modo oscuro el pie baja un
tono (`#16201a`) para que se siga leyendo como una capa propia, y la portada cierra en ese mismo verde
para que el encuentro sea invisible.

**Resuelto 6.3 — La portada tiene su propia versión oscura.**
El degradé de la portada se rehízo en la paleta oscura: mismo recorrido (cielo, crema, arena,
atardecer) con los tonos de la marca sobre fondo oscuro, el velo del hero en verde profundo y los
textos en crema. La ilustración baja un 14 % de opacidad para no deslumbrar.

---

## 7. Revisión de responsividad

**Resuelto 7.1 — Los botones del hero se salían de la pantalla en móvil.**
La regla que los ajustaba usaba `.heroBotones .button`, pero los módulos de CSS
hashean los selectores de clase: en el DOM el botón se llama `button`, no
`button_JGCe`, así que la regla nunca aplicaba y "Explorar la bitácora" se
pasaba del borde en 360 y 375 px. Ahora se seleccionan por elemento.

**Resuelto 7.2 — Franja blanca entre el cierre y el pie de la portada.**
Cuando la portada es más corta que la pantalla, el sobrante quedaba con el
fondo blanco del layout. La portada ahora declara su propio wrapper, que
toma el color del cierre.

**Resuelto 7.3 — Las pestañas de la bitácora quedaban cortadas en móvil.**
Ahora se reparten en varias filas en vez de desbordar horizontalmente.

**Resuelto 7.4 — Orden de la columna lateral en Bitácora y Exploraciones.**
En una sola columna el contenido va primero y la lista de piezas de la sección
después: la propia página ya enlaza todas.

**Resuelto 7.5 — Medida de lectura en las páginas de sección.**
El texto de Bitácora y Exploraciones ocupaba más de cien caracteres por línea;
ahora se limita a 48 rem.

**Resuelto 7.6 — Contraste del botón primario en modo oscuro.**
El verde claro de la marca llevaba texto blanco; en oscuro el texto va en verde
oscuro.

---

## 8. Financiadores y apoyos: página renovada

**Resuelto 8.1 — La página dejó de ser un texto.**
`/transparencia` pasó a tener identidad propia: banda de encabezado con el degradé de la portada, tarjetas
de financiadores con su rótulo de rol, bloques de acceso a Open Collective, un panel de transparencia que
explica el circuito del registro público, y un mosaico del equipamiento con fotos del trabajo en terreno.

**Resuelto 8.2 — Una sola fuente y ningún sistema de gestión.**
Todo el contenido vive en `src/data/financiadores.ts`, en español e inglés. Para sumar un financiador, una
organización colaboradora o una brigada alcanza con agregar una entrada; los grupos sin entradas confirmadas
no se renderizan, así que la página no muestra espacios vacíos.

**Resuelto 8.3 — Datos públicos de Open Collective.**
`scripts/sync-opencollective.mjs` consulta la API GraphQL pública del colectivo (sin token) y escribe
`src/data/opencollective.json`, que se versiona. Si la API no responde, el build sigue con el último dato
guardado. La página muestra el circuito de transparencia y los enlaces al registro; **no muestra cifras**:
la constante `publicarCifras` de `src/components/financiadores/Financiadores.tsx` las habilita cuando el
equipo lo autorice.

**Pendiente 8.4 — Confirmar quién es ARDC.**
El sitio `ardc.org.au` redirige a `ardc.edu.au`, la *Australian Research Data Commons*, que no es lo mismo
que *Amateur Radio Digital Communications*. La tarjeta usa el nombre tal como lo escribe el equipo y el
enlace a `https://ardc.edu.au/`; hay que confirmar la organización y pedir su logotipo.

**Pendiente 8.5 — Logotipos de terceros.**
Ni ARDC ni Open Collective tienen logotipo en la página: las tarjetas работа con tratamiento tipográfico.
Se necesitan los logos con su autorización antes de sumarlos.

**Pendiente 8.6 — Organizaciones colaboradoras y brigadas.**
Las dos categorías están implementadas y vacías. Cargarlas requiere la autorización de cada organización
para publicar su nombre y su logotipo, y la confirmación de que las fotos de terreno puedan usarse acá.

**Pendiente 8.7 — Qué cifras se publican.**
La constante `publicarCifras` deja lista la fila de totales (recibido, gastado, cantidad de gastos
publicados). Hay que decidir cuáles se autorizan antes de activarla.
