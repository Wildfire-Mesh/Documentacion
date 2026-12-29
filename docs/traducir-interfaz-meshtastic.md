---
date: 2026-12-27
slug: traduccion-interfaz-castellano-meshtastic
title: "Experimento: Traducir al castellano la interfaz de Meshtastic"
description: "Crónica de un experimento para traducir la interfaz gráfica del firmware de Meshtastic al castellano, qué se tuvo que hardcodear, qué problemas aparecieron y por qué el proyecto necesita un sistema de i18n."
sidebar_label: "Traducción de la interfaz"
sidebar_position: 13
last_update:
  date: '2026-12-27'
  author: Agus Las Peñas, Nicolas Pace, Pablo Acosta Cuestas
authors:
  - key: aguslasp
    title: Autor
  - key: nicopace
    title: Colaborador
  - key: MrNetsky
    title: Colaborador
tags: [firmware, meshtastic, i18n, castellano, español, wildfiremesh, ia]
---

:::warning
Este es un artículo técnico, que busca documentar una experiencia para el público técnico que esté interesado en darle continuidad al experimento.
:::


Si bien el proyecto Meshtastic ha iniciado su recorrido para ser accesible en castellano, el punto más flaco se encuentra en el dispositivo en sí.
Nos propusimos explorar la posibilidad de traducir los textos que forman parte de esta experiencia de usuario.
Para realizar éste experimento trabajamos sobre el firmware de [Meshtastic](https://meshtastic.org/). Se nos ocurrió hacerlo porque una de las problemáticas que encontramos en Argentina es que la interfaz de la pantalla OLED está completamente en inglés. En un contexto de emergencia, leer "Reboot", "GPS off" o "Alert Received" bajo presión no es lo mismo que leer "Reiniciando", "GPS apagado" o "Alerta Recibida".


Nos propusimos traducir toda la interfaz visible en pantalla al castellano, usando IA como asistente de traducción, y ver qué tan lejos se podía llegar sin tocar la arquitectura del firmware.


Spoiler: se puede llegar bastante lejos, pero al costo de tener que hardcodear la traducción directamente en el código C++, string por string, en 25 archivos distintos.

{/* truncate */}


## El punto de partida: no hay ningún sistema de i18n

Lo primero que encontramos al buscar "dónde vive el texto de la interfaz" es que no vive en ningún lado centralizado. Meshtastic dibuja la UI con la librería OLEDDisplay, y cada pantalla imprime literales de C directamente en el punto donde se renderiza:


```cpp title="C++"
// src/graphics/draw/MenuHandler.cpp (antes)
void menuHandler::loraMenu()
{
    static const char *optionsArray[] = {"Back", "Device Role", "Radio Preset", "Frequency Slot", "LoRa Region"};
    ...
    bannerOptions.message = "LoRa Actions";
```


No hay una tabla de strings, no hay claves (`ids`) de traducción, no hay `gettext`, no hay un archivo `strings_en.json` / `strings_es.json` seleccionable en tiempo de compilación o de ejecución o algún otro mecanismo que permita sencillamente cambiar el idioma. El texto que ve el usuario es el mismo string que usa el firmware internamente.


## Qué se hizo


Dado que no existía ninguna capa de indirección, la única forma de tener la interfaz en castellano sin reescribir el sistema de renderizado era reemplazar cada literal en el lugar donde aparece. Usamos un modelo de lenguaje, Claude, para generar y revisar la traducción de forma consistente a lo largo de los ~25 archivos afectados, dado el volumen de strings dispersos (más de 300 líneas modificadas). El resultado, por ejemplo en el mismo menú de arriba:


```cpp title="C++"
// src/graphics/draw/MenuHandler.cpp (después)
void menuHandler::loraMenu()
{
    static const char *optionsArray[] = {"Volver", "Rol del Dispositivo", "Preset de Radio", "Ranura de Frecuencia", "Region LoRa"};
    ...
    bannerOptions.message = "Acciones LoRa";
```


Esto tocó menús, banners de notificación, pantallas de estado (GPS, batería, LoRa, Bluetooth), la lista de nodos, los mensajes de texto y los prompts de confirmación. En sí mismo, el resultado funcionó logrando que el dispositivo arranque, muestre los menús y responda en castellano. Pero llegar ahí obligó a resolver, uno por uno, varios problemas que un sistema de i18n habría evitado de raíz.


## Problema 1: las pantallas OLED no soportan cualquier caracter


Las pantallas usan una fuente de mapa de bits (bitmap font) con un rango de glifos limitado, y el firmware ya tiene una función pensada justamente para chequear esto:


```cpp title="C++"
// src/graphics/draw/UIRenderer.cpp
bool UIRenderer::haveGlyphs(const char *str)
{
    bool have = true;
    for (uint16_t i = 0; i < strlen(str); i++) {
        uint8_t result = Screen::customFontTableLookup((uint8_t)str[i]);
        // Si la fuente no soporta un carácter, se sustituye por ¿
        if (result == 191 && (uint8_t)str[i] != 191) {
            have = false;
            break;
        }
    }
    return have;
}
```


Y en `Screen.h` hay una tabla de conversión de UTF-8 al charset de la fuente, con ramas especiales según la variante de fuente compilada (`OLED_PL`, `OLED_UA`, `OLED_RU`, `OLED_CS`) — es decir, ya existen precedentes de fuentes bitmap dedicadas para polaco, ucraniano, ruso y checo, cada una resolviendo su propio conjunto de caracteres especiales (ń, ź, ó, etc.).


Para el castellano no creamos ninguna variante `OLED_ES` equivalente: en la mayoría de los casos la fuente por defecto sí soporta tildes y la `ñ` (vía Latin-1), así que se optó por confiar en eso en vez de invertir en una fuente dedicada. El costo fue la inconsistencia que describo abajo.


## Problema 2: inconsistencia en el uso de tildes


Al no haber una única fuente de verdad, distintos archivos (y distintas pasadas de traducción) terminaron resolviendo la tilde de forma diferente. Por ejemplo, en `UIRenderer.cpp` se optó por quitarlas:


```cpp title="C++"
const char *titleStr = "Posicion"; // sin tilde
```


mientras que en `SystemCommandsModule.cpp`, a pocos archivos de distancia, sí se mantuvieron:


```cpp title="C++"
IF_SCREEN(screen->showSimpleBanner("Posición\nEnviada", 3000)); // con tilde
```


Ninguna de las dos es "incorrecta" en el sentido de que ambas se ven bien en pantalla (la fuente por defecto soporta la tilde), pero la inconsistencia es un síntoma claro de que faltó una política única y un mecanismo automático que la hiciera cumplir. En un proyecto con un solo sistema de strings, esto se resuelve con una regla y un linter; hardcodeado, depende de que cada persona (o cada corrida de IA) recuerde el criterio.


## Problema 3: el texto también es lógica interna


El hallazgo más importante del experimento, y el que mejor explica por qué esto no debería resolverse así de forma permanente, es que en varios lugares el string mostrado en pantalla se reutiliza como identificador interno. Por ejemplo, en el listado de nodos:


```cpp title="C++"
// src/graphics/draw/NodeListRenderer.cpp
if (strcmp(title, "Rumbos") == 0)       // antes: "Bearings"
    locationScreen = true;
else if (strcmp(title, "Distancia") == 0)  // antes: "Distance"
    locationScreen = true;
```


El título que ve el usuario decide, vía `strcmp`, qué pantalla se está dibujando. Traducir el string sin tocar la comparación rompe la lógica en silencio (sin error de compilación, sin warning: el `if` simplemente deja de activarse). Encontramos el mismo patrón en `NotificationRenderer.cpp`, donde una notificación de alerta se detecta buscando un substring dentro del banner ya renderizado:


```cpp title="C++"
needs_bell |= (strstr(alertBannerMessage, "Alerta Recibida") != nullptr ||
               strstr(alertBannerMessage, "Alerta de") != nullptr);
```


Notá que acá hicieron falta **dos** condiciones donde antes había una sola (`"Alert Received"`), porque el mensaje traducido varía según si hay nombre de remitente o no (`"Alerta de\n%s"` vs `"Alerta Recibida"`). Es exactamente el tipo de acoplamiento que un sistema de i18n con claves (`ALERT_RECEIVED`, `ALERT_FROM`) separadas del texto visible elimina por diseño porque la lógica compara claves, nunca el string final que ve el usuario.


## Problema 4: el castellano no entra en la pantalla


Las pantallas OLED más chicas (128px de ancho, fuentes reducidas, modo E-Ink) fueron diseñadas pensando en palabras cortas en inglés. El castellano es sistemáticamente más largo ("Hops/Signal" → "Saltos/Señal", "Last Heard" → "Última Escucha"), así que hubo que abreviar para no romper el layout:


```cpp title="C++"
// src/graphics/draw/NodeListRenderer.cpp
case MODE_LAST_HEARD:
    return "Ult. Escucha";     // "Last Heard"
...
return "Saltos/Sen";           // "Hops/Sig" (variante E-Ink)
```


```cpp title="C++"
// src/graphics/draw/MenuHandler.cpp
snprintf(channelText[ch - 1], sizeof(channelText[ch - 1]), "Ran. %lu", (unsigned long)ch); // antes: "Slot %lu"
```


Estas abreviaturas no son obvias para quien lee el código sin contexto, y son otro punto donde una capa de i18n con reglas de truncado por idioma (en vez de una abreviatura fija por string) sería mucho mejor.


## Problema 5: la traducción es solo de salida, no de entrada


Un detalle que quedó afuera del alcance de este experimento es que el teclado virtual (`VirtualKeyboard.cpp`) sólo tuvo cambios cosméticos en las teclas de acción ("BACK" → "ATRÁS", "SPACE" → "ESPACIO"), pero el layout de teclas en sí no se tocó. Eso significa que, aunque la interfaz ahora "hable" en castellano, la persona usuaria todavía no puede escribir una ñ ni una vocal acentuada al redactar un mensaje desde el propio dispositivo. Traducir la UI y traducir la experiencia completa de escribir en castellano son dos problemas distintos, y solo experimentamos resolver el primero.


## Qué aprendimos y sugerencias para el proceso


Si alguien más quiere repetir este experimento, o si el proyecto en algún momento decide encarar una traducción de otro modo, esto es lo que nos hubiera ahorrado tiempo:


- **Nunca comparar por el texto traducido.** Si una pantalla necesita saber "¿soy la vista de rumbos o la de distancia?", eso tiene que resolverse con un `enum` o una constante interna, nunca con `strcmp` sobre el título visible.
- **Definir una política de tildes explícita y validarla con `haveGlyphs()`.** Ya existe la función pero falta un paso (manual o de CI) que la corra sobre cada string nuevo antes de mergear.
- **Aprovechar el patrón de fuentes por idioma que ya existe** (`OLEDDisplayFontsPL.cpp`, `...UA.cpp`, `...RU.cpp`, `...CS.cpp`) y crear una variante `OLED_ES` si en algún momento se necesitan caracteres que la fuente por defecto no cubre bien.
- **Probar siempre en la resolución más chica y en modo E-Ink primero.** Ahí es donde el castellano "no entra" y donde se necesitan las abreviaturas; diseñar para esa restricción desde el principio evita reescribir dos veces.
- **Usar IA para generar un primer borrador consistente, pero revisar con una pasada dedicada a glifos y ancho de pantalla**, no solo a que la traducción tenga sentido semántico. La IA fue muy útil para mantener un tono uniforme en 300+ líneas dispersas en 25 archivos, pero no reemplaza probar el resultado en un dispositivo real a cada resolución soportada.
- **Extraer los strings a un lugar único antes de traducir**, aunque sea con un script simple que liste todos los literales de UI. Traducir hardcodeando en 25 archivos es lo que en un archivo centralizado evita tener que repetir en cada idioma nuevo.


## Por qué esto importa más allá del experimento


Este cambio, tal como está, no es mergeable tal cual al proyecto oficial porque toca 25 archivos con literales hardcodeados, no es configurable (no hay forma de volver a inglés sin revertir el commit), y cualquier actualización futura del firmware en inglés va a generar conflictos de merge en cada uno de esos archivos, para siempre. Es un gran ejemplo de por qué el texto de una interfaz no debería vivir mezclado con su lógica.


Pero el experimento cumplió su propósito que fue probar, en un dispositivo real, que la interfaz en castellano es usable, identificar cada punto de fricción (glifos, ancho de pantalla, teclado, strings usados como lógica) y dejar un mapa concreto de lo que un sistema de traducción real tendría que resolver. Meshtastic hoy no tiene ese sistema implementado de forma oficial, no hay selector de idioma, no hay tabla de strings, no hay fuentes seleccionables por configuración, y consideramos que debería tenerlo. No sólo por la accesibilidad, sino porque en un proyecto pensado para comunicación en emergencias, que la interfaz hable el idioma de quien la usa es esencial. Hardcodear la traducción nos permitió demostrarlo rápido. Consideramos importante construir la capa que permita tener traducciones sin tener que hacerlo del modo demostrado en éste experimento.
