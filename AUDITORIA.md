# Rendimiento y accesibilidad · Wiki de Valle Helix

Lighthouse 13.9.1 en Chrome local, 29 de diciembre de 2026, una ejecución por perfil. Las cifras cambian con la máquina y con el alojamiento.

| Página | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Portada | Móvil | 100 | 100 | 100 | 100 | 1.6 s | 10 ms | 0 |
| Portada | Escritorio | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |
| Laboratorio | Móvil | 99 | 100 | 100 | 100 | | | |
| Laboratorio | Escritorio | 100 | 100 | 100 | 100 | | | |
| Mapa | Móvil | 99 | 100 | 100 | 100 | | | |
| Mapa | Escritorio | 100 | 100 | 100 | 100 | | | 0.02 |

Las cuatro puntuaciones van de 0 a 100. LCP mide cuándo aparece el elemento principal, TBT el tiempo de bloqueo y CLS los saltos de la página; en las tres, menos es mejor.

Se abrieron las 15 páginas a 1440 y 390 px, de día y de noche, y a 320, 768 y 1024 px: 105 casos sin errores de consola, desbordes, imágenes rotas ni avisos de axe. También se comprobaron todos los enlaces y anclas, el buscador y las direcciones de la web anterior.

La comprobación automática no cubre toda la accesibilidad. Falta probar en teléfonos reales, con lector de pantalla y con la latencia del alojamiento final.
