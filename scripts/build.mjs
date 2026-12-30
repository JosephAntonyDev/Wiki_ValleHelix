// Genera las páginas de la Wiki a partir de contenido/. Sin dependencias: node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { GRUPOS, PAGINAS } from '../contenido/paginas.mjs'
import { LUGARES, MEDIO_LADO, TIPOS } from '../contenido/lugares.mjs'
import { imagen } from '../contenido/piezas.mjs'

const raiz = new URL('../', import.meta.url)
const lee = (f) => readFileSync(new URL(f, raiz), 'utf8')
const escribe = (f, t) => writeFileSync(new URL(f, raiz), t.replace(/\r\n/g, '\n'))
const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const texto = (h) => h.replace(/<\/(td|th|li|p|h\d|dt|dd|span|figcaption)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const min = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}')

const LUPA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>'
const ENLACES = [...PAGINAS.map(({ id, grupo, titulo }) => ({ id, grupo, titulo })), { id: 'mapa', grupo: 'Exploración', titulo: 'Mapa del valle' }]
const orden = ['mapa', 'excavaciones', 'cuevas', 'bunker', 'vehiculos', 'novedades']
const delGrupo = (g) => ENLACES.filter((e) => e.grupo === g).sort((a, b) => g === 'Exploración' ? orden.indexOf(a.id) - orden.indexOf(b.id) : 0)
const lista = (g, actual) => `<ul>${delGrupo(g).map((e) => `<li><a href="${e.id}.html"${e.id === actual ? ' aria-current="page"' : ''}>${e.titulo}</a></li>`).join('')}</ul>`
const grupos = (actual) => GRUPOS.map((g) => `<h2>${g}</h2>${lista(g, actual)}`).join('')

const css = min(lee('contenido/marca.css') + lee('contenido/wiki.css'))
const huella = (t) => createHash('sha256').update(t).digest('hex').slice(0, 8)
const js = { wiki: huella(lee('wiki.js')), mapa: huella(lee('mapa.js')) }
escribe('estilo.css', css)

const PRIMERA = { empezar: 'Primeros pasos', raptor: 'Dinosaurios', laboratorio: 'Laboratorio', excavaciones: 'Exploración' }
function pagina({ id, titulo, descripcion, cuerpo, grupo, extra = '', cabeza = '' }) {
  const menu = Object.entries(PRIMERA).map(([p, t]) => `<a href="${p}.html"${t === grupo && id !== 'mapa' ? ' aria-current="true"' : ''}>${t}</a>`).join('') + `<a href="mapa.html"${id === 'mapa' ? ' aria-current="page"' : ''}>Mapa</a>`
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
<meta name="theme-color" content="#112624">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${descripcion}"><meta property="og:type" content="website">
<script>try{if(localStorage.helixTema==='dia')document.documentElement.dataset.tema='dia'}catch{}</script>
<link rel="icon" href="assets/marca/helix.svg" type="image/svg+xml">
<link rel="preload" href="assets/marca/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/marca/helix-campo-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilo.css?${huella(css)}">
${cabeza}<script src="wiki.js?${js.wiki}" defer></script>${extra}
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><div class="contenedor">
<a class="marca" href="index.html"><img src="assets/marca/helix.svg" width="36" height="36" alt=""><span>Wiki Helix</span></a>
<nav class="menu" aria-label="Secciones">${menu}</nav>
<button class="lupa" type="button" data-buscar>${LUPA}<span>Buscar</span><kbd aria-hidden="true">Ctrl K</kbd></button>
<button class="astro" type="button" data-tema-cambio aria-label="Cambiar a modo día"></button>
<button class="icono solo-movil" type="button" data-menu aria-label="Abrir el menú"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie"><div class="contenedor">
<div class="pie-grupos">${GRUPOS.map((g) => `<nav aria-label="${g}"><h2>${g}</h2>${lista(g, id)}</nav>`).join('')}</div>
<p class="pie-nota"><span>Guía de <strong>Fósiles a Medianoche: Valle Helix</strong>, un juego de Roblox en desarrollo. Está en prueba privada y todavía no se puede entrar. Lo que lees corresponde a la versión 110. Mira también el <a href="../Atlas_ValleHelix/index.html">Atlas del valle</a>. Roblox no participa en esta guía ni la patrocina.</span></p>
</div></footer>
<dialog id="buscador" aria-label="Buscar en la Wiki"><div class="busca">
<label>${LUPA}<span class="oculto">Qué buscas</span><input type="search" autocomplete="off" spellcheck="false" placeholder="Máquinas, lugares o dudas" aria-controls="resultados"><button class="icono" type="button" data-cerrar aria-label="Cerrar el buscador"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></label>
<ul id="resultados" aria-live="polite"></ul></div></dialog>
<dialog id="menu" aria-label="Menú"><div class="menu-alto"><span>Todas las páginas</span><button class="icono" type="button" data-cerrar aria-label="Cerrar el menú"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
<nav class="menu-grupos" aria-label="Todas las páginas"><ul><li><a href="index.html"${id === 'index' ? ' aria-current="page"' : ''}>Portada</a></li></ul>${grupos(id)}</nav></dialog>
</body>
</html>
`
}

// Artículos
const indice = []
PAGINAS.forEach((p, i) => {
  const h2 = []
  const cuerpo = p.cuerpo.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const s = slug(t); h2.push([s, t]); return `<h2 id="${s}">${t}<a class="ancla" href="#${s}" aria-label="Enlace a ${t}">#</a></h2>` })
  const sigue = PAGINAS[i + 1] || PAGINAS[0]
  const ficha = p.ficha ? `<div class="ficha"><h2>${p.titulo}</h2><dl>${p.ficha.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>` : ''
  escribe(`${p.id}.html`, pagina({
    id: p.id, grupo: p.grupo, titulo: `${p.titulo} · Wiki Helix`, descripcion: p.resumen,
    cuerpo: `<div class="contenedor articulo">
<nav class="lateral" aria-label="Páginas de la Wiki">${grupos(p.id)}</nav>
<header class="titular"><h1>${p.titulo}</h1><p>${p.resumen}</p>${p.foto ? `<div class="portadilla">${imagen(p.foto, p.alt, { pronto: true, tam: '(max-width:900px) 100vw, 1020px' })}</div>` : ''}</header>
<aside class="margen">${ficha}<details class="en-pagina" open><summary>En esta página</summary><ul>${h2.map(([s, t]) => `<li><a href="#${s}">${t}</a></li>`).join('')}</ul></details></aside>
<article class="cuerpo">${cuerpo}
<a class="sigue" href="${sigue.id}.html"><span><small>Sigue con</small><b>${sigue.titulo}</b></span></a></article>
</div>`,
  }))
  indice.push({ t: p.titulo, u: `${p.id}.html`, x: p.resumen, k: p.claves })
  const trozos = p.cuerpo.split(/<h2>/).slice(1)
  trozos.forEach((z, n) => indice.push({ t: h2[n][1], p: p.titulo, u: `${p.id}.html#${h2[n][0]}`, x: texto(z.slice(z.indexOf('</h2>') + 5)).slice(0, 420) }))
  for (const [, id, , nombre, para] of p.cuerpo.matchAll(/<article class="maquina" id="([^"]+)">([\s\S]*?)<h3>([\s\S]*?)<\/h3><p class="para">([\s\S]*?)<\/p>/g)) indice.push({ t: texto(nombre), p: p.titulo, u: `${p.id}.html#${id}`, x: texto(para) })
})
LUGARES.forEach((l) => indice.push({ t: l.nombre, p: 'Mapa', u: `mapa.html#${l.id}`, x: `${l.texto} ${l.llegar}` }))
escribe('buscador.js', `window.HELIX_INDICE=${JSON.stringify(indice)}\n`)

// Mapa
const pct = (v) => ((v + MEDIO_LADO) / (2 * MEDIO_LADO) * 100).toFixed(2)
const LABS = Object.entries(JSON.parse(lee('contenido/laboratorios.json'))).map(([n, [x, z]]) => ({ n: n.slice(4), x, z }))
const fondo = (pronto) => ['noche', 'dia'].map((t) => `<picture class="solo-${t}"><source type="image/avif" srcset="assets/img/mapa-${t}-1024.avif 1024w, assets/img/mapa-${t}-2048.avif 2048w" sizes="${pronto ? '(max-width:900px) 250vw, 1700px' : '1180px'}"><img src="assets/img/mapa-${t}-1024.webp" width="1024" height="1024" alt=""${pronto && t === 'noche' ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`).join('')
const pinLugar = (l, et = 'button') => `<${et}${et === 'button' ? ' type="button"' : ` href="mapa.html#${l.id}"`} class="pin${l.x > 900 ? ' izq' : ''}" data-t="${l.tipo}" data-id="${l.id}" style="left:${pct(l.x)}%;top:${pct(l.z)}%${l.nx ? `;--nx:${l.nx}px;--ny:${l.ny}px` : ''}"><b>${l.placa || l.nombre}</b></${et === 'button' ? 'button' : 'a'}>`
const distritos = [['Cedral', 'C-01'], ['Cantera', 'C-02'], ['Humedal', 'C-03'], ['Ladera', 'C-04'], ['Ribera', 'C-05']]
const pinLab = (l) => `<button type="button" class="pin" data-t="lab" data-id="lab-${l.n}" aria-label="Laboratorio ${l.n}" style="left:${pct(l.x)}%;top:${pct(l.z)}%"><b>${l.n}</b></button>`
const datos = { ...Object.fromEntries(LUGARES.map((l) => [l.id, [l.nombre, l.texto, l.llegar, l.foto, l.enlace === 'mapa.html' ? '' : l.enlace]])), ...Object.fromEntries(LABS.map((l) => { const [d, c] = distritos[Math.floor((+l.n - 1) / 4)]; return [`lab-${l.n}`, [`Laboratorio ${l.n}`, `Distrito ${d}. Lo reclamas en el directorio de la torre ${c}.`, 'Sigue la carretera desde el anillo.', '', 'empezar.html#elige-tu-laboratorio']] })) }
const h = LUGARES[0]
escribe('mapa.html', pagina({
  id: 'mapa', grupo: 'Exploración', titulo: 'Mapa del Valle Helix · Wiki Helix', descripcion: 'Mapa del Valle Helix con excavaciones, cuevas, bosques, laboratorios y cómo llegar a cada lugar.',
  extra: `<script src="mapa.js?${js.mapa}" defer></script>`,
  cuerpo: `<div class="contenedor mapa-pagina">
<div class="mapa-marco">
<div class="mapa" data-mapa aria-label="Mapa interactivo" role="group"><div class="mapa-lienzo">${fondo(true)}${LABS.map(pinLab).join('')}${LUGARES.map((l) => pinLugar(l)).join('')}</div>
<div class="mapa-zoom"><button type="button" data-zoom="1.7" aria-label="Acercar">+</button><button type="button" data-zoom="0.588" aria-label="Alejar">−</button></div></div>
<div class="mapa-lado"><h1>Mapa del valle</h1>
<div class="filtros" role="group" aria-label="Qué mostrar en el mapa">${Object.entries(TIPOS).map(([t, n]) => `<button type="button" data-t="${t}" aria-pressed="true">${n}</button>`).join('')}</div>
<section class="lugar" data-ficha aria-live="polite">${imagen(h.foto, '', { tam: '(max-width:900px) 100vw, 330px' })}<div><h2>${h.nombre}</h2><p>${h.texto}</p><p class="llegar">${h.llegar}</p><a class="boton" href="${h.enlace}">Leer más</a></div></section></div>
</div>
<div class="lista-lugares">${Object.entries(TIPOS).filter(([t]) => t !== 'lab').map(([t, n]) => `<section><h2>${n}</h2><ul>${LUGARES.filter((l) => l.tipo === t && !l.placa).map((l) => `<li><button type="button" data-ir="${l.id}">${l.nombre}</button></li>`).join('')}</ul></section>`).join('')}</div>
<script type="application/json" id="lugares">${JSON.stringify(datos)}</script>
</div>`,
}))

// Portada
const heroe = (t) => `<picture class="solo-${t}"><source media="(max-width:600px)" type="image/avif" srcset="assets/img/portada-${t}-alta-900.avif"><source media="(max-width:600px)" srcset="assets/img/portada-${t}-alta-900.webp"><source type="image/avif" srcset="assets/img/portada-${t}-1440.avif 1440w, assets/img/portada-${t}-2400.avif 2400w" sizes="100vw"><img src="assets/img/portada-${t}-1440.webp" width="1440" height="720" alt="${t === 'noche' ? 'Un raptor emplumado frente al Laboratorio Helix, bajo la luna llena' : 'Un raptor emplumado frente al Laboratorio Helix, de día'}"${t === 'noche' ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`
const pasos = [
  ['empezar.html', 'rover', 'Elige laboratorio', 'Hay veinte. Llegas en rover desde la plaza.'],
  ['empezar.html#construye-tus-tres-primeras-maquinas', 'analyzer', 'Gana tus primeros CR', 'El analizador M-0 te paga 30 CR por minuto.'],
  ['primera-noche.html', 'chamber', 'Despierta al raptor', 'Tres fósiles, un filtro y una cámara segura.'],
  ['primera-noche.html#de-noche-aguanta-90-segundos', 'battery', 'Aguanta la noche', 'Noventa segundos con él suelto en tu laboratorio.'],
  ['excavaciones.html', 'coahuilaskull', 'Sal a excavar', 'Seis piezas para un dinosaurio mucho más grande.'],
]
const dudas = [
  ['materiales.html#como-ganar-cr', '¿Cómo gano CR?'], ['materiales.html#donde-sale-cada-material', '¿Dónde consigo cada material?'],
  ['primera-noche.html#si-algo-sale-mal', '¿Qué pierdo si el raptor me gana?'], ['laboratorio.html#en-que-orden-construir', '¿Qué construyo primero?'],
  ['vehiculos.html#si-te-vuelcas', 'Me volqué con el rover'], ['cuidados.html#si-se-te-olvida', 'Olvidé alimentar a mi dinosaurio'],
  ['cuevas.html#antes-de-entrar', '¿Qué llevo a una cueva?'], ['controles.html', '¿Qué hace cada tecla?'],
]
const tema = (n, d, alt, tam) => `${imagen(n, alt, { tam }).replace('<img', '<img class="solo-noche"')}${imagen(d, alt, { tam }).replace('<img', '<img class="solo-dia"')}`
escribe('index.html', pagina({
  id: 'index', titulo: 'Wiki de Fósiles a Medianoche: Valle Helix', descripcion: 'Guía para jugar a Fósiles a Medianoche: Valle Helix. Primeros pasos, dinosaurios, máquinas, mapa, cuevas y excavaciones.',
  cuerpo: `<section class="heroe">${heroe('noche')}${heroe('dia')}
<div class="contenedor"><div class="heroe-texto"><h1><span>De día, cría.</span> <span>De noche, contén.</span></h1>
<p>La guía de Fósiles a Medianoche: Valle Helix. Reconstruye dinosaurios en tu laboratorio y aguanta cuando se apagan las luces.</p>
<button class="heroe-buscar" type="button" data-buscar>${LUPA}<span>Busca máquinas, lugares o dudas</span><kbd aria-hidden="true">Ctrl K</kbd></button>
<div class="heroe-acciones"><a class="boton" href="empezar.html">Empieza aquí</a></div></div></div></section>
<div class="franja" aria-hidden="true"></div>
<section class="seccion contenedor"><h2>Tu primera partida</h2>
<ol class="ruta">${pasos.map(([u, r, t, d]) => `<li><a href="${u}"><img src="assets/img/r-${r}.webp" width="360" height="360" alt="" loading="lazy" decoding="async"><div><h3>${t}</h3><p>${d}</p></div></a></li>`).join('')}</ol></section>
<section class="seccion contenedor"><h2>Los dinosaurios</h2>
<div class="fieras"><a class="fiera" href="raptor.html">${tema('raptor-noche', 'raptor-dia', 'Retrato del raptor emplumado', '(max-width:900px) 100vw, 680px')}<div><h3>Raptor emplumado</h3><p>Rápido, curioso y atento al ruido.</p></div></a>
<a class="fiera" href="coahuilaceratops.html">${imagen('coahuila', 'El Coahuilaceratops con sus grandes cuernos', { tam: '(max-width:900px) 100vw, 590px' })}<div><h3>Coahuilaceratops</h3><p>Enorme, herbívoro y tranquilo.</p></div></a></div></section>
<section class="seccion"><div class="contenedor"><h2>El valle</h2><p class="bajada">Veinte laboratorios, cuatro excavaciones y tres cuevas alrededor de una plaza.</p></div>
<div class="asomo"><div class="asomo-lienzo">${fondo(false)}${LUGARES.filter((l) => ['excavacion', 'cueva'].includes(l.tipo) || ['plaza', 'ahuehuetes', 'pinar'].includes(l.id)).map((l) => pinLugar(l, 'a')).join('')}</div><a class="boton" href="mapa.html">Abrir el mapa</a></div></section>
<section class="seccion contenedor"><h2>¿Qué necesitas saber?</h2><ul class="dudas">${dudas.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></section>
<section class="seccion contenedor"><div class="nuevo">${imagen('ahuehuetes', 'Ahuehuetes altos bajo el sol en el bosque nuevo', { tam: '(max-width:900px) 100vw, 760px' })}<div><h2>Dos bosques nuevos</h2><p>El de los Ahuehuetes, con árboles huecos donde cabes tú, y el Pinar Quebrado, donde algo grande volcó un rover.</p><a class="boton sereno" href="novedades.html">Ver novedades</a></div></div></section>`,
}))
console.log(`Listo: ${PAGINAS.length + 2} páginas, ${indice.length} entradas de búsqueda, estilo.css ${(css.length / 1024).toFixed(1)} KB (${fileURLToPath(raiz)})`)
