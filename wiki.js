// Tema día/noche, buscador, menú del teléfono e índice de la página. Sin dependencias.
const raiz = document.documentElement
const $ = (s, d = document) => d.querySelector(s)
const calma = matchMedia('(prefers-reduced-motion: reduce)')

// Enlaces de la Wiki anterior, que vivía en una sola página
const antiguos = { empezar: 'empezar', 'primera-noche': 'primera-noche', excavacion: 'excavaciones', laboratorio: 'laboratorio', recinto: 'coahuilaceratops', bunker: 'bunker', controles: 'controles', cuidado: 'cuidados', desarrollo: 'novedades' }
if ($('.heroe') && antiguos[location.hash.slice(1)]) location.replace(`${antiguos[location.hash.slice(1)]}.html`)

const astro = $('[data-tema-cambio]')
const rotula = () => astro.setAttribute('aria-label', raiz.dataset.tema === 'dia' ? 'Cambiar a modo noche' : 'Cambiar a modo día')
rotula()
astro.addEventListener('click', async () => {
  const dia = raiz.dataset.tema !== 'dia'
  const cambia = () => {
    if (dia) raiz.dataset.tema = 'dia'
    else delete raiz.dataset.tema
    try { localStorage.helixTema = dia ? 'dia' : 'noche' } catch {}
    rotula()
  }
  if (!document.startViewTransition || calma.matches) return cambia()
  document.startViewTransition(async () => {
    cambia()
    const img = [...document.querySelectorAll('.heroe img,.mapa-lienzo picture img,.portadilla img')].find((i) => i.offsetWidth)
    if (img) await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 900))])
  })
})

for (const d of document.querySelectorAll('dialog')) {
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close() })
}
$('[data-menu]').addEventListener('click', () => $('#menu').showModal())
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) $('#menu').close() })

// Buscador: el índice se carga la primera vez que se abre
const caja = $('#buscador'), campo = $('input', caja), salida = $('#resultados')
const llano = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const VACIAS = /^(el|la|los|las|de|del|en|un|una|como|cómo|que|a|mi|me|se|y|o|con|para|por|donde|cuando|cual|cuales|hay|es|son|puedo|tengo|hago|hacer|consigo|conseguir|obtener|sacar|usar|uso|sirve|al|lo|le)$/
let indice, elegida = -1
const carga = () => indice ||= new Promise((si, no) => {
  const s = document.createElement('script')
  s.src = 'buscador.js'
  s.onload = () => si(window.HELIX_INDICE.map((e) => ({ ...e, lt: llano(e.t), lk: llano(e.k || ''), lx: llano(`${e.p || ''} ${e.x}`) })))
  s.onerror = no
  document.head.append(s)
})
const escapa = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`)
function trozo(e, palabras) {
  const i = Math.max(0, ...palabras.map((p) => llano(e.x).indexOf(p)))
  const desde = i > 70 ? e.x.lastIndexOf(' ', i - 40) + 1 : 0
  let t = escapa(`${desde ? '…' : ''}${e.x.slice(desde, desde + 130)}${e.x.length > desde + 130 ? '…' : ''}`)
  for (const p of palabras.filter((q) => q.length > 2)) t = t.replace(new RegExp(`(${p.replace(/[^a-z0-9]/g, '.').replace(/[aeioun]/g, (c) => ({ a: '[aá]', e: '[eé]', i: '[ií]', o: '[oó]', u: '[uúü]', n: '[nñ]' })[c])})`, 'gi'), '<mark>$1</mark>')
  return t
}
async function busca() {
  const dichas = llano(campo.value).replace(/[¿?¡!.,]/g, ' ').split(/\s+/).filter(Boolean)
  const utiles = dichas.filter((p) => !VACIAS.test(p)), palabras = utiles.length ? utiles : dichas
  const datos = await carga().catch(() => [])
  let r
  if (!palabras.length) r = datos.filter((e) => ['empezar.html', 'primera-noche.html', 'materiales.html', 'mapa.html#plaza', 'controles.html'].includes(e.u))
  else {
    r = datos.map((e) => {
      let n = 0, todas = true
      for (const p of palabras) {
        const q = p.length > 4 ? p.replace(/(es|s|ar|er|ir)$/, '') : p
        const v = e.lt.startsWith(q) ? 12 : e.lt.includes(q) ? 9 : e.lk.includes(q) ? 6 : e.lx.includes(q) ? 3 : 0
        if (v) n += v + (e.p ? 0 : 1)
        else todas = false
      }
      return [n + (n && todas ? 50 : 0), e]
    }).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 9).map(([, e]) => e)
  }
  salida.innerHTML = r.length ? r.map((e) => `<li><a href="${e.u}"><b>${escapa(e.t)}</b><span>${e.p ? `${escapa(e.p)}. ` : ''}${trozo(e, palabras)}</span></a></li>`).join('')
    : `<li class="vacio">No hay nada con «${escapa(campo.value)}». Prueba con el nombre de una máquina, un lugar o un material.</li>`
  elegida = palabras.length && r.length ? 0 : -1
  marca()
}
const marca = () => [...salida.querySelectorAll('a')].forEach((a, i) => { a.classList.toggle('sel', i === elegida); if (i === elegida) a.scrollIntoView({ block: 'nearest' }) })
const abre = () => { if (caja.open) return; caja.showModal(); campo.select(); busca() }
campo.addEventListener('input', busca)
campo.addEventListener('keydown', (e) => {
  const enlaces = salida.querySelectorAll('a')
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); elegida = Math.max(0, Math.min(enlaces.length - 1, elegida + (e.key === 'ArrowDown' ? 1 : -1))); marca() }
  else if (e.key === 'Enter' && enlaces[Math.max(0, elegida)]) { e.preventDefault(); enlaces[Math.max(0, elegida)].click() }
})
salida.addEventListener('click', (e) => { if (e.target.closest('a')) caja.close() })
document.querySelectorAll('[data-buscar]').forEach((b) => { b.addEventListener('click', abre); b.addEventListener('pointerenter', () => carga().catch(() => {}), { once: true }) })
addEventListener('keydown', (e) => {
  if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); abre() }
})

// Índice de la página: plegado en el teléfono y con la sección actual marcada
const enPagina = $('.en-pagina')
if (enPagina) {
  if (matchMedia('(max-width:1140px)').matches) enPagina.open = false
  const enlaces = new Map([...enPagina.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]))
  const visibles = new Set()
  const mira = new IntersectionObserver((es) => {
    es.forEach((e) => visibles[e.isIntersecting ? 'add' : 'delete'](e.target.id))
    const actual = [...enlaces.keys()].find((id) => visibles.has(id))
    if (actual) enlaces.forEach((a, id) => a.classList.toggle('aqui', id === actual))
  }, { rootMargin: '-70px 0px -45% 0px' })
  enlaces.forEach((_, id) => mira.observe(document.getElementById(id)))
}
