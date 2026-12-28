# Lighthouse · Wiki Valle Helix

Se midió la portada en Chrome local con Lighthouse 13.9.1, con los perfiles de móvil y escritorio y una ejecución por versión y perfil. La referencia corresponde al commit 6a43391. Las cifras pueden variar según la máquina y el alojamiento.

| Perfil | Versión | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Móvil | 6a43391 | 100 | 100 | 96 | 91 | 1.73 s | 0 ms | 0.001 |
| Móvil | Actual | 98 | 100 | 100 | 100 | 2.33 s | 0 ms | 0.002 |
| Escritorio | 6a43391 | 100 | 100 | 96 | 91 | 0.40 s | 0 ms | 0.001 |
| Escritorio | Actual | 100 | 100 | 100 | 100 | 0.73 s | 0 ms | 0.002 |

Las cuatro puntuaciones van de 0 a 100. LCP mide cuándo aparece el elemento principal, TBT el tiempo de bloqueo y CLS los desplazamientos inesperados de la página. En las tres métricas finales, menos es mejor.

Se añadió una portada móvil, una descripción para buscadores y un icono de pestaña. Se probaron la búsqueda, los filtros, las fichas, los enlaces directos y el cierre con Escape.

Se revisó el ancho de la página a 320, 390, 768, 1366 y 1440 px. La evaluación automática de accesibilidad tiene cobertura parcial. Queda por contrastar la experiencia en dispositivos físicos y con la latencia del alojamiento final.
