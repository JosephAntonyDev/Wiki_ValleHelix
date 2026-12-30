// Piezas HTML que usan los artículos.
const MATERIALES = { cr: 'CR', metal: 'metal', silice: 'sílice', plastico: 'plástico', agua: 'agua', sal: 'sal', chatarra: 'chatarra', aleacion: 'aleación' }
export const tecla = (t) => `<kbd>${t}</kbd>`
export const coste = (c) => `<span class="coste">${Object.entries(c).map(([k, n]) => `<span class="m m-${k}">${n} ${MATERIALES[k]}</span>`).join(' ')}</span>`
export const recorte = (id, alt) => `<img class="recorte" src="assets/img/r-${id}.webp" width="360" height="360" alt="${alt}" loading="lazy" decoding="async">`
const ANCHA = { destrozos: 880, pueblo: 950, ciudad: 950 }
export const imagen = (id, alt, { tam = '(max-width:900px) 100vw, 760px', pronto = false } = {}) => {
  const w = ANCHA[id] || 1440
  return `<img src="assets/img/${id}-720.webp" srcset="assets/img/${id}-720.webp 720w, assets/img/${id}-${w}.webp ${w}w" sizes="${tam}" width="1440" height="630" alt="${alt}"${pronto ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`
}
export const foto = (id, alt, pie) => `<figure class="foto">${imagen(id, alt)}<figcaption>${pie}</figcaption></figure>`
export const nota = (tipo, titulo, texto) => `<aside class="nota nota-${tipo}"><strong>${titulo}</strong><p>${texto}</p></aside>`
export const tabla = (cab, filas) => `<div class="tabla"><table><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c, i) => i ? `<td data-c="${cab[i]}"><span>${c}</span></td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
export const enMapa = (id) => `<a class="en-mapa" href="mapa.html#${id}">Ver en el mapa</a>`
