// Mapa interactivo: arrastrar, acercar (botones, dos dedos o Ctrl y rueda), filtrar y elegir lugar.
for (const mapa of document.querySelectorAll('[data-mapa]')) {
  const lienzo = mapa.querySelector('.mapa-lienzo'), lugares = JSON.parse(document.getElementById('lugares').textContent)
  const ficha = document.querySelector('[data-ficha]'), pines = new Map([...lienzo.querySelectorAll('.pin')].map((p) => [p.dataset.id, p]))
  const datos = [...pines.values()].map((p) => ({ p, u: parseFloat(p.style.left) / 100, v: parseFloat(p.style.top) / 100, t: p.dataset.t, torre: p.dataset.id.startsWith('torre'), ancho: 0 }))
  const PESO = { base: 0, excavacion: 1, cueva: 2, naturaleza: 3, poblado: 4, lab: 9 }, MAX = 8
  let ancho, alto, lado, z = 1, x = 0, y = 0, cuadro = 0, previo = 0
  const limita = () => {
    z = Math.max(1, Math.min(MAX, z))
    const s = lado * z
    x = s <= ancho ? (ancho - s) / 2 : Math.max(ancho - s, Math.min(0, x))
    y = s <= alto ? (alto - s) / 2 : Math.max(alto - s, Math.min(0, y))
  }
  // Separa los pines que se pisan y pone cada nombre donde quepa; los que no caben aparecen al acercarse.
  function ordena() {
    const s = lado * z, r = s < 560 ? 9 : 12
    mapa.style.setProperty('--r', `${r}px`)
    const vis = datos.filter((d) => {
      d.elegido = d.p.classList.contains('elegido')
      const si = !d.oculto && (d.elegido || (d.torre ? s > 1500 : d.t !== 'lab' || s > 560))
      d.p.hidden = !si
      return si
    })
    vis.forEach((d) => { d.x = d.u * s; d.y = d.v * s; d.dx = d.dy = 0 })
    for (let i = 0; i < 24; i++) {
      for (let a = 0; a < vis.length; a++) for (let b = a + 1; b < vis.length; b++) {
        const A = vis[a], B = vis[b], ex = B.x + B.dx - A.x - A.dx, ey = B.y + B.dy - A.y - A.dy, min = r * 2.1 + 3, d = Math.hypot(ex, ey) || .1
        if (d >= min) continue
        const f = (min - d) / d / 2
        A.dx -= ex * f; A.dy -= ey * f; B.dx += ex * f; B.dy += ey * f
      }
    }
    const ocupa = vis.map((d) => [d.x + d.dx - r - 2, d.y + d.dy - r - 2, d.x + d.dx + r + 2, d.y + d.dy + r + 2])
    const libre = (c, yo) => c[0] > -x + 4 && c[2] < -x + ancho - 4 && c[1] > -y + 4 && c[3] < -y + alto - 4 && ocupa.every((o, i) => i === yo || c[0] >= o[2] || c[2] <= o[0] || c[1] >= o[3] || c[3] <= o[1])
    vis.forEach((d) => { d.p.style.setProperty('--nx', `${d.dx.toFixed(1)}px`); d.p.style.setProperty('--ny', `${d.dy.toFixed(1)}px`) })
    vis.map((d, i) => [d, i]).filter(([d]) => d.t !== 'lab').sort(([a], [b]) => b.elegido - a.elegido || PESO[a.t] - PESO[b.t]).forEach(([d, i]) => {
      const px = d.x + d.dx, py = d.y + d.dy, w = d.ancho ||= d.p.firstElementChild.offsetWidth + 2, h = 26, m = r + 6
      const sitios = { der: [px + m, py - h / 2, px + m + w, py + h / 2], izq: [px - m - w, py - h / 2, px - m, py + h / 2], aba: [px - w / 2, py + m - 2, px + w / 2, py + m - 2 + h], arr: [px - w / 2, py - m + 2 - h, px + w / 2, py - m + 2] }
      const hay = Object.keys(sitios).find((k) => libre(sitios[k], i))
      d.p.dataset.pos = hay || 'der'
      d.p.classList.toggle('mudo', !hay && !d.elegido)
      if (hay) ocupa.push(sitios[hay])
    })
  }
  const pinta = () => {
    cuadro = 0
    limita()
    const s = lado * z
    if (s !== previo) { lienzo.style.width = lienzo.style.height = `${s}px`; previo = s }
    lienzo.style.transform = `translate(${x}px,${y}px)`
    mapa.classList.toggle('lejos', z > 1.01)
    ordena()
  }
  const pide = () => { cuadro ||= requestAnimationFrame(pinta) }
  const mide = () => { ancho = mapa.clientWidth; alto = mapa.clientHeight; lado = Math.min(ancho, alto); pide() }
  const acerca = (f, px = ancho / 2, py = alto / 2) => { const n = Math.max(1, Math.min(MAX, z * f)); x = px - (px - x) * n / z; y = py - (py - y) * n / z; z = n; pide() }
  const calma = matchMedia('(prefers-reduced-motion: reduce)')
  // Acerca poco a poco hacia un punto fijo de la pantalla
  function anima(hasta) {
    if (calma.matches) { hasta(1); return pide() }
    const t0 = performance.now(), paso = (t) => { const k = Math.min(1, (t - t0) / 320); hasta(1 - (1 - k) ** 3); limita(); pinta(); if (k < 1) anima.id = requestAnimationFrame(paso) }
    cancelAnimationFrame(anima.id)
    anima.id = requestAnimationFrame(paso)
  }
  const zoom = (f) => { const z0 = z, x0 = x, y0 = y, n = Math.max(1, Math.min(MAX, z * f)), cx = ancho / 2, cy = alto / 2; anima((k) => { z = z0 * (n / z0) ** k; x = cx - (cx - x0) * z / z0; y = cy - (cy - y0) * z / z0 }) }
  function elige(id, centra) {
    const l = lugares[id], pin = pines.get(id)
    if (!l) return
    pines.forEach((p) => { p.classList.toggle('elegido', p === pin); if (p === pin) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current') })
    const boton = document.querySelector(`.filtros [data-t="${pin.dataset.t}"][aria-pressed=false]`)
    if (boton) boton.click()
    if (ficha) {
      const [nombre, texto, llegar, foto, enlace] = l
      ficha.innerHTML = `${foto ? `<img src="assets/img/${foto}-720.webp" width="720" height="315" alt="">` : ''}<div><h2></h2><p></p><p class="llegar"></p>${enlace ? `<a class="boton" href="${enlace}">Leer más</a>` : ''}</div>`
      ficha.querySelector('h2').textContent = nombre
      ;[texto, llegar].forEach((t, i) => { ficha.querySelectorAll('p')[i].textContent = t })
    }
    pide()
    if (centra) {
      const d = datos.find((q) => q.p === pin), z0 = z, x0 = x, y0 = y, z1 = Math.max(z, ancho < 600 ? 3.4 : 2.6)
      anima((k) => { z = z0 + (z1 - z0) * k; x = x0 + (ancho / 2 - d.u * lado * z1 - x0) * k; y = y0 + (alto / 2 - d.v * lado * z1 - y0) * k })
    }
  }
  const dedos = new Map()
  let movido = 0, separa = 0
  const toque = ([a, b]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
  mapa.addEventListener('pointerdown', (e) => { if (e.target.closest('.mapa-zoom')) return; if (!dedos.size) movido = 0; dedos.set(e.pointerId, e); if (dedos.size === 2) separa = toque([...dedos.values()]) })
  addEventListener('pointermove', (e) => {
    const antes = dedos.get(e.pointerId)
    if (!antes) return
    dedos.set(e.pointerId, e)
    movido += Math.abs(e.clientX - antes.clientX) + Math.abs(e.clientY - antes.clientY)
    if (dedos.size === 1) { if (z > 1.01) { x += e.clientX - antes.clientX; y += e.clientY - antes.clientY; if (movido > 5) mapa.classList.add('moviendo'); pide() } }
    else if (dedos.size === 2) { const par = [...dedos.values()], d = toque(par), r = mapa.getBoundingClientRect(); acerca(d / separa, (par[0].clientX + par[1].clientX) / 2 - r.left, (par[0].clientY + par[1].clientY) / 2 - r.top); separa = d }
  })
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => { dedos.delete(e.pointerId); mapa.classList.remove('moviendo') })
  mapa.addEventListener('touchstart', (e) => { if (e.touches.length === 2) e.preventDefault() }, { passive: false })
  mapa.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); const r = mapa.getBoundingClientRect(); acerca(Math.exp(-e.deltaY * .004), e.clientX - r.left, e.clientY - r.top) }, { passive: false })
  mapa.addEventListener('dblclick', (e) => { if (e.target.closest('button')) return; const r = mapa.getBoundingClientRect(); acerca(1.8, e.clientX - r.left, e.clientY - r.top) })
  mapa.addEventListener('click', (e) => {
    const b = e.target.closest('[data-zoom]')
    if (b) return zoom(+b.dataset.zoom)
    const pin = e.target.closest('.pin')
    if (pin && movido < 8) { elige(pin.dataset.id); history.replaceState(null, '', `#${pin.dataset.id}`) }
  })
  mapa.addEventListener('dragstart', (e) => e.preventDefault())
  document.querySelectorAll('.filtros button').forEach((b) => b.addEventListener('click', () => {
    const si = b.getAttribute('aria-pressed') !== 'true'
    b.setAttribute('aria-pressed', si)
    datos.forEach((d) => { if (d.t === b.dataset.t) d.oculto = !si })
    pide()
  }))
  document.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => { elige(b.dataset.ir, true); history.replaceState(null, '', `#${b.dataset.ir}`); mapa.scrollIntoView({ block: 'center' }) }))
  new ResizeObserver(mide).observe(mapa)
  mide()
  document.fonts?.ready.then(() => { datos.forEach((d) => { d.ancho = 0 }); pide() })
  const deHash = () => elige(decodeURIComponent(location.hash.slice(1)), true)
  addEventListener('hashchange', deHash)
  if (location.hash) deHash()
  else pines.get('plaza')?.classList.add('elegido')
}
