# Wiki de Valle Helix

Guía para jugadores de **Fósiles a Medianoche: Valle Helix**, un juego de Roblox en desarrollo. Está en prueba privada y todavía no se puede entrar.

Abre [index.html](index.html) en un navegador. No necesita instalación ni servidor.

## Qué hay

- **13 guías:** primeros pasos, primera noche, controles, dinosaurios, laboratorio, materiales, excavaciones, cuevas, búnker, vehículos y novedades.
- **Mapa del valle:** arrastra para moverte y usa la rueda con `Ctrl`, dos dedos o los botones para acercar. Se filtra por tipo de lugar.
- **Buscador:** `Ctrl K` o `/`. No distingue tildes y entiende preguntas como «cómo consigo aleación».
- **Modo día y noche:** la luna de arriba. La web recuerda tu elección y la comparte con el Atlas cuando las dos están en el mismo dominio.

## Cómo editarla

Los `.html`, `estilo.css` y `buscador.js` se generan. Edita `contenido/` y ejecuta:

```
node scripts/build.mjs
```

| Archivo | Contenido |
|---|---|
| `contenido/paginas.mjs` | Texto de las guías |
| `contenido/lugares.mjs` | Lugares del mapa, con sus coordenadas del juego |
| `contenido/laboratorios.json` | Las 20 parcelas |
| `contenido/piezas.mjs` | Teclas, costes, avisos, tablas y fotos |
| `contenido/marca.css` | Colores, letras y botones. Es la misma hoja en la Wiki, el Atlas y el Laboratorio |
| `contenido/wiki.css` | Diseño propio de la Wiki |
| `wiki.js`, `mapa.js` | Tema, buscador, menú y mapa. Se editan directamente |

`assets/img` y `assets/marca` son las imágenes y letras en uso. `assets/field` y `assets/previews` conservan los renders de la web anterior.

El [Atlas](https://github.com/JosephAntonyDev/Atlas_ValleHelix) recorre el mismo valle con fotos. Los enlaces entre ambas webs son relativos: las dos carpetas deben estar una junto a la otra.

## Licencias

Barlow Condensed, de Jeremy Tribby, se incluye con su [licencia OFL 1.1](assets/marca/BARLOW-OFL.txt). Helix Campo es un recorte renombrado de Source Sans Pro, de Adobe, con su [licencia OFL 1.1](assets/marca/HELIX-CAMPO-OFL.txt). Las imágenes y la marca pertenecen al proyecto. Roblox no participa en esta wiki ni la patrocina.

[Mediciones de rendimiento y accesibilidad](AUDITORIA.md)
