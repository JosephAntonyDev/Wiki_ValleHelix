// Contenido de la Wiki. Cada página es un objeto; scripts/build.mjs le pone cabecera, índice y pie.
import { coste, foto, nota, recorte, tecla, tabla, enMapa } from './piezas.mjs'
const k = tecla

export const GRUPOS = ['Primeros pasos', 'Dinosaurios', 'Laboratorio', 'Exploración']

const maquina = (id, img, placa, nombre, cuesta, para, detalle) => `<article class="maquina" id="${id}">
${recorte(img, '')}<div><h3>${placa ? `<span class="placa">${placa}</span> ` : ''}${nombre}</h3><p class="para">${para}</p>${coste(cuesta)}<div class="detalle">${detalle}</div></div></article>`

export const PAGINAS = [
{
  id: 'empezar', grupo: 'Primeros pasos', titulo: 'Empieza aquí', foto: 'plaza', alt: 'La plaza central con su monumento y dos de las cinco torres',
  resumen: 'Del círculo de llegada a tu primera máquina en unos minutos: elige laboratorio, arranca el analizador y cobra tus primeros CR.',
  claves: 'inicio tutorial comenzar parcela elegir laboratorio torre directorio primeros minutos analizador filtro mesa lecciones',
  cuerpo: `
<h2>Elige tu laboratorio</h2>
<p>Apareces en la plaza central. A tu alrededor hay cinco torres, y cada una reparte cuatro laboratorios de su distrito. Entra en una y pulsa ${k('E')} en el directorio.</p>
<p>Los veinte laboratorios son iguales: mismo tamaño, mismo equipo y mismas máquinas. Cambian las vistas y los vecinos. Si juegas con amigos, elijan torre juntos.</p>
${tabla(['Distrito', 'Torre', 'Laboratorios', 'Qué tiene cerca'], [
  ['Cedral', 'C-01', '01 a 04', 'Barranco de las Huellas y Gruta del Espejo'],
  ['Cantera', 'C-02', '05 a 08', 'Cueva Cantera, Tajo del Alto y Recinto del Alto'],
  ['Humedal', 'C-03', '09 a 12', 'Laguna Umbral y Bosque de los Ahuehuetes'],
  ['Ladera', 'C-04', '13 a 16', 'La Guarida, Yacimiento E-17 y la playa del oeste'],
  ['Ribera', 'C-05', '17 a 20', 'Pinar Quebrado, Ciudad Helix y el aeródromo'],
])}
<h2>Llega en rover</h2>
<p>En la misma torre pulsa <strong>Abrir garaje</strong> y sube a un rover. La flecha te lleva hasta tu puerta. No necesitas comprarlo: los vehículos son de todos.</p>
<h2>Construye tus tres primeras máquinas</h2>
<p>Empiezas con ${coste({ cr: 300, metal: 18, silice: 12, plastico: 8, agua: 6, sal: 3 })} y con eso te alcanza para las tres. Abre <strong>Construir</strong> ${k('B')}, elige la máquina y colócala donde la silueta se vea verde.</p>
<ol class="pasos">
<li><strong>Analizador M-0.</strong> Identifica fósiles y te paga 30 CR por minuto de juego.</li>
<li><strong>Filtro de partículas.</strong> Limpia los fragmentos antes de analizarlos.</li>
<li><strong>Mesa de mezclas.</strong> Prepara el medio L-1 que necesita el raptor.</li>
</ol>
${nota('consejo', 'Cobra a tiempo', `El analizador guarda hasta 150 CR. Cuando se llena deja de producir, así que pasa a cobrar con ${k('C')} cada cinco minutos.`)}
<h2>Si te faltan materiales</h2>
<p>Delante de tu laboratorio hay una <a href="materiales.html#caja-de-suministros">caja de suministros</a> gratis. Se rellena cada 30 segundos, así que nunca te quedas atascado.</p>`,
},
{
  id: 'primera-noche', grupo: 'Primeros pasos', titulo: 'Tu primera noche', foto: 'raptor-noche', alt: 'El raptor emplumado frente al laboratorio, de noche',
  resumen: 'Reconstruye al raptor de día y aguanta 90 segundos con él suelto en tu laboratorio.',
  claves: 'raptor noche ensayo sobrevivir contener señuelo pértiga camara c-1 energia e-1 medio l-1 fragmentos escapar destrozos perder',
  cuerpo: `
<h2>De día: prepara al raptor</h2>
<ol class="pasos">
<li>Recoge <strong>tres fragmentos</strong> en el Yacimiento E-17. ${enMapa('yacimiento-e17')}</li>
<li>Límpialos en el filtro. Cada limpieza gasta 1 de agua.</li>
<li>Identifícalos en el analizador M-0.</li>
<li>Prepara el <strong>medio L-1</strong> en la mesa de mezclas: 2 de agua y 1 de sal.</li>
<li>Construye la <strong>cámara C-1</strong> y después la <strong>reserva E-1</strong>. Mete los tres fósiles en la cámara.</li>
<li>Carga E-1 al máximo. Es gratis.</li>
<li>Prueba el respaldo una vez. Gasta 20 de energía, así que vuelve a cargar después.</li>
<li>Activa al raptor y obsérvalo seis segundos.</li>
</ol>
<h2>Recoge tu equipo</h2>
<p>Te dan gratis dos herramientas. Llévalas siempre durante el ensayo.</p>
${tabla(['Herramienta', 'Tecla', 'Qué hace', 'Recarga'], [
  ['Señuelo', k('G'), 'Atrae al raptor durante 6 segundos', '10 segundos'],
  ['Pértiga', k('H'), 'Lo aturde 1,8 segundos si está cerca', '8 segundos'],
])}
<h2>De noche: aguanta 90 segundos</h2>
<p>El ensayo empieza cuando tú quieras, siempre que E-1 tenga al menos 80 de energía. Hay una cuenta atrás de cinco segundos y la cámara se abre.</p>
<ol class="pasos">
<li><strong>Déjalo salir</strong> y mantén la distancia. Avisa antes de golpear.</li>
<li>Lanza el <strong>señuelo cerca de la consola</strong> de C-1 para que vuelva hacia la cámara.</li>
<li>Usa la <strong>pértiga</strong> solo si lo tienes encima.</li>
<li>Cuando esté dentro, <strong>cierra C-1 desde fuera</strong> con ${k('E')}.</li>
</ol>
${nota('peligro', 'Correr hace ruido', 'El raptor persigue lo que oye. Camina cuando esté lejos y guarda el impulso para esquivar su golpe.')}
<h2>Si algo sale mal</h2>
<p>No pierdes CR, máquinas ni al raptor. Puedes repetir el ensayo las veces que quieras.</p>
<h2>A la mañana siguiente</h2>
${foto('destrozos', 'Un laboratorio con un cristal roto, cables colgando y una caja volcada', 'Así queda el laboratorio después de una mala noche.')}
<p>El raptor deja marcas: unas pocas si lo contienes y muchas más si te gana. Son solo visuales. Recarga E-1 y desaparecen.</p>
<p>Al superar tu primera noche recibes la linterna de campo y se abren las <a href="excavaciones.html">excavaciones</a>, las <a href="cuevas.html">cuevas</a> y el reciclador R-1.</p>`,
},
{
  id: 'controles', grupo: 'Primeros pasos', titulo: 'Controles', foto: null,
  resumen: 'Todas las teclas de PC y los botones del teléfono.',
  claves: 'teclas teclado movil telefono tactil correr saltar impulso dash zoom botones wasd',
  cuerpo: `
<h2>Moverte</h2>
${tabla(['Acción', 'PC', 'Teléfono'], [
  ['Caminar', `${k('W')} ${k('A')} ${k('S')} ${k('D')}`, 'Joystick izquierdo'],
  ['Correr', `Mantén ${k('Shift')}`, 'Un toque en Correr'],
  ['Saltar (y otra vez en el aire)', k('Espacio'), 'Salto'],
  ['Impulso, cada 1,5 segundos', k('Q'), 'Impulso'],
  ['Acercar o alejar la cámara', `${k('I')} ${k('O')} o la rueda`, 'Dos dedos'],
])}
<h2>Usar cosas</h2>
${tabla(['Acción', 'PC', 'Teléfono'], [
  ['Usar, abrir, recoger', k('E'), 'Toca el aviso'],
  ['Alimentar o segunda acción', k('F'), 'Toca el aviso'],
  ['Cobrar CR', k('C'), 'Toca el aviso'],
  ['Señuelo', k('G'), 'Botón del señuelo'],
  ['Pértiga', k('H'), 'Botón de la pértiga'],
  ['Guardar lo que llevas', k('X'), 'Botón de guardar'],
  ['Girar una máquina al construir', k('R'), 'Girar'],
  ['Cancelar', k('Esc'), 'La X del aviso'],
])}
<h2>Abrir menús</h2>
${tabla(['Menú', 'PC'], [
  ['Construir', k('B')], ['Mochila', k('M')], ['Misiones', k('N')], ['Libro', k('L')], ['Vehículos', k('V')], ['Ajustes', k('P')],
])}
<p>En el teléfono, todos están en el botón <strong>Menú</strong>.</p>
<h2>Conducir</h2>
${tabla(['Acción', 'PC', 'Teléfono'], [
  ['Acelerar, frenar y girar', `${k('W')} ${k('A')} ${k('S')} ${k('D')}`, 'Joystick'],
  ['Bajar', k('Espacio'), 'Bajar'],
  ['Enderezar si te vuelcas', k('R'), 'Enderezar'],
])}`,
},
{
  id: 'raptor', grupo: 'Dinosaurios', titulo: 'Raptor emplumado', foto: 'raptor-dia', alt: 'Retrato del raptor emplumado de día',
  resumen: 'Tu primer dinosaurio. De día come y descansa en la cámara C-1; de noche sale a probar tu laboratorio.',
  claves: 'raptor velociraptor carnivoro mutacion eco persistente reflejos lentos hembra macho racion comida c-1',
  ficha: [['Tipo', 'Terópodo carnívoro'], ['Vive en', 'Cámara C-1'], ['Come', 'Ración carnívora'], ['Aguanta lleno', '12 minutos'], ['Fósiles', '3, del Yacimiento E-17'], ['Le atrae', 'El ruido']],
  cuerpo: `
<h2>Cómo conseguirlo</h2>
<p>Junta tres fragmentos en el Yacimiento E-17, límpialos, identifícalos y llévalos a la cámara C-1. La guía de <a href="primera-noche.html">tu primera noche</a> lo explica paso a paso.</p>
<h2>Cómo se comporta</h2>
<p>De día está tranquilo dentro de C-1. Durante el ensayo nocturno sale y busca el ruido: si corres cerca, va hacia ti. Antes de golpear hace un gesto de aviso, y ese es el momento de usar el impulso ${k('Q')}.</p>
<p>Cada golpe quita 18 de salud. El señuelo ${k('G')} lo distrae y la pértiga ${k('H')} lo aturde.</p>
<h2>Mutaciones</h2>
<p>Tu raptor puede ser hembra o macho, y puede nacer con una mutación que cambia cómo contenerlo.</p>
${tabla(['Mutación', 'Qué cambia al repetir el ensayo'], [
  ['Común', 'Nada: señuelo de 6 segundos y aturdimiento de 1,8'],
  ['Eco persistente', 'El señuelo lo distrae 8 segundos'],
  ['Reflejos lentos', 'La pértiga lo aturde 2,4 segundos'],
])}
<h2>Aliméntalo</h2>
<p>Pon una ración carnívora en el comedero de C-1 con ${k('F')}. Lleno aguanta 12 minutos. Si lo descuidas pierde salud, pero nunca muere: mira <a href="cuidados.html">cuidados</a>.</p>`,
},
{
  id: 'coahuilaceratops', grupo: 'Dinosaurios', titulo: 'Coahuilaceratops', foto: 'coahuila', alt: 'El Coahuilaceratops, con sus grandes cuernos, frente al laboratorio',
  resumen: 'Un herbívoro enorme y tranquilo. Lo reconstruyes con seis piezas que tienes que excavar.',
  claves: 'coahuila ceratopsido triceratops herbivoro recinto del alto forraje variantes terracota arcilla sombra seis piezas cuerno huevo',
  ficha: [['Tipo', 'Ceratópsido herbívoro'], ['Vive en', 'Recinto del Alto'], ['Come', 'Forraje del Alto'], ['Aguanta lleno', '16 minutos'], ['Fósiles', '6 piezas distintas'], ['De noche', 'No sale']],
  cuerpo: `
<h2>Las seis piezas</h2>
<p>Salen en cualquiera de las cuatro <a href="excavaciones.html">excavaciones</a>. Cada una tiene seis puntos numerados y cada número da siempre la misma pieza.</p>
<ol class="piezas">
${[['horn', 'Cuerno'], ['rib', 'Costilla'], ['vertebra', 'Vértebra'], ['skull', 'Cráneo'], ['pelvis', 'Pelvis'], ['limb', 'Extremidad']].map(([a, b]) => `<li>${recorte('coahuila' + a, '')}<span>${b}</span></li>`).join('')}
</ol>
<h2>Reconstrúyelo</h2>
<p>Con las seis piezas, ve al Recinto del Alto y usa la consola. ${enMapa('recinto')}</p>
<h2>Variantes</h2>
<p>A cada jugador le toca una de estas tres. Es permanente y ninguna da ventaja.</p>
${tabla(['Variante', 'Carácter'], [['Terracota', 'Equilibrado'], ['Arcilla', 'El más atento: te sigue con la mirada'], ['Sombra', 'El más tranquilo']])}
<h2>Aliméntalo</h2>
<p>Pon forraje del Alto en el comedero del recinto con ${k('F')}. Lleno aguanta 16 minutos.</p>
<h2>El huevo fosilizado</h2>
<p>Cuando completes las seis piezas puede aparecer un huevo al excavar. Es muy raro. Si no sale, sigue excavando: tarde o temprano aparece.</p>`,
},
{
  id: 'cuidados', grupo: 'Dinosaurios', titulo: 'Cuidados', foto: null,
  resumen: 'Cuánto aguantan sin comer, qué pasa si se te olvida y cómo recuperarlos.',
  claves: 'comida hambre saciedad salud debil critico alimentar comedero muere racion forraje',
  cuerpo: `
<h2>Cuándo alimentarlos</h2>
${tabla(['Dinosaurio', 'Comida', 'Dónde', 'Lleno aguanta'], [
  ['Raptor', 'Ración carnívora', 'Comedero de C-1', '12 minutos'],
  ['Coahuilaceratops', 'Forraje del Alto', 'Comedero del recinto', '16 minutos'],
])}
<p>El tiempo solo corre mientras juegas. Si te desconectas, no pasan hambre.</p>
<h2>Si se te olvida</h2>
<ol class="pasos">
<li>Por debajo del 30 % de saciedad tienes <strong>cinco minutos</strong> para darle de comer sin consecuencias.</li>
<li>Después empieza a perder salud. Con menos de 75 está débil y con menos de 50, en estado crítico.</li>
<li>La salud nunca baja de 30. <strong>Tu dinosaurio no muere.</strong></li>
</ol>
<h2>Cómo recuperarlo</h2>
<p>Mantén la saciedad por encima del 50 % y la salud sube sola.</p>
${nota('consejo', 'Una rutina que funciona', 'Cada vez que vuelvas al laboratorio: cobra los CR, llena el comedero y recarga E-1. Son tres paradas y menos de un minuto.')}`,
},
{
  id: 'laboratorio', grupo: 'Laboratorio', titulo: 'Máquinas y ampliaciones', foto: 'maquinas', alt: 'Las seis máquinas en fila frente al Laboratorio Helix, de noche',
  resumen: 'Qué hace cada máquina, cuánto cuesta y en qué orden conviene construir.',
  claves: 'construir maquinas coste precio analizador m-0 filtro mesa mezclas camara c-1 reserva e-1 reciclador r-1 deposito ampliar ala piso mover limite',
  cuerpo: `
<h2>Las máquinas</h2>
<div class="maquinas">
${maquina('analizador', 'analyzer', 'M-0', 'Analizador', { cr: 120, metal: 8, silice: 4, plastico: 2 }, 'Identifica fósiles y te da dinero.', `Paga 30 CR por minuto mientras juegas y guarda hasta 150. Con el <strong>depósito ampliado</strong> guarda 240: cuesta 200 CR, 6 de metal, 4 de sílice y 2 de plástico.`)}
${maquina('filtro', 'filter', '', 'Filtro de partículas', { cr: 90, metal: 4, silice: 4, plastico: 2 }, 'Limpia los fragmentos de fósil.', 'Cada limpieza gasta 1 de agua.')}
${maquina('mesa', 'bench', '', 'Mesa de mezclas', { cr: 60, metal: 4, silice: 2, plastico: 2 }, 'Prepara el medio L-1 para el raptor.', 'Cada mezcla lleva 2 de agua y 1 de sal.')}
${maquina('camara', 'chamber', 'C-1', 'Cámara de contención', { cr: 200, metal: 8, silice: 4, plastico: 2 }, 'La casa de tu raptor.', 'Se desbloquea al terminar las lecciones del laboratorio. Deja espacio delante: necesitas llegar a la consola de noche.')}
${maquina('reserva', 'battery', 'E-1', 'Reserva de energía', { cr: 80, metal: 4, plastico: 2 }, 'Alimenta la cámara durante la noche.', 'Guarda 100 de energía y recargarla es gratis. Al recargar también se limpian los destrozos.')}
${maquina('reciclador', 'recycler', 'R-1', 'Reciclador', { cr: 140, metal: 6, plastico: 4 }, 'Convierte chatarra en aleación.', 'Se desbloquea después de tu primera noche. Transforma 3 de chatarra en 1 de aleación cada 20 segundos.')}
</div>
<p>Caben doce máquinas por laboratorio. Moverlas es gratis.</p>
<h2>Ampliaciones</h2>
${tabla(['Ampliación', 'Tamaño', 'Coste', 'Requisito'], [
  ['Ala de trabajo', '72 × 40', coste({ cr: 400, metal: 8, silice: 6, plastico: 4 }), 'Entregar una ruta de suministros'],
  ['Primer piso completo', '96 × 64', coste({ cr: 800, metal: 16, silice: 10, plastico: 8 }), 'Tener el ala de trabajo'],
  ['Sótano S-1', 'Bajo tierra', coste({ cr: 600, metal: 12, plastico: 6, aleacion: 2 }), 'Tener el ala de trabajo'],
  ['Ramal T-1', 'Túnel al búnker', coste({ cr: 300, metal: 8, silice: 4, aleacion: 1 }), 'Tener el sótano'],
])}
<h2>En qué orden construir</h2>
<ol class="pasos">
<li>Analizador, filtro y mesa. Te alcanza con lo que traes al empezar.</li>
<li>Cámara C-1 y después reserva E-1, para tu primera noche.</li>
<li>Depósito ampliado: cobras cada ocho minutos en lugar de cada cinco.</li>
<li>Una ruta de suministros y, con ella, el ala de trabajo.</li>
<li>Reciclador R-1, que necesitas para el sótano y el ramal.</li>
</ol>`,
},
{
  id: 'materiales', grupo: 'Laboratorio', titulo: 'CR y materiales', foto: null,
  resumen: 'De dónde sale el dinero y cómo conseguir cada material sin quedarte atascado.',
  claves: 'dinero cr ganar rapido metal silice plastico agua sal chatarra aleacion datos xp suministros caja ruta entrega',
  cuerpo: `
<h2>Cómo ganar CR</h2>
${tabla(['Fuente', 'Cuánto', 'Cada cuánto'], [
  ['Analizador M-0', '30 CR', 'Cada minuto jugando, hasta 150 guardados'],
  ['Ruta de suministros', '120 CR, materiales, 60 XP y 2 datos', 'Por cada entrega'],
])}
<h2>Dónde sale cada material</h2>
${tabla(['Material', 'Dónde conseguirlo'], [
  ['Metal, sílice y plástico', 'Caja de suministros y ruta de suministros'],
  ['Agua y sal', 'Caja de suministros'],
  ['Chatarra', 'Tres montones en cada <a href="cuevas.html">cueva</a>; vuelven a los 2 minutos'],
  ['Aleación', 'Reciclador R-1: 3 de chatarra dan 1 de aleación'],
  ['Datos', 'Ruta de suministros y muestras ultravioleta de las cuevas'],
])}
<h2>Caja de suministros</h2>
<p>Está delante de tu laboratorio y es gratis. Cada 30 segundos te da ${coste({ metal: 4, silice: 3, plastico: 2, agua: 3, sal: 1 })}.</p>
<h2>Ruta de suministros</h2>
<p>Cada distrito tiene su circuito de tres paradas: metal, sílice y plástico. Recógelos en rover y llévalos al muelle <strong>ENTREGA</strong> de tu laboratorio.</p>
<p>Ganas ${coste({ cr: 120, metal: 6, silice: 4, plastico: 2 })}, 60 XP y 2 datos. Tu primera entrega también desbloquea el <a href="laboratorio.html#ampliaciones">ala de trabajo</a>.</p>
${nota('consejo', 'Aprovecha el viaje', 'Vacía el analizador antes de salir. Mientras haces la ruta vuelve a llenarse y cobras las dos cosas al llegar.')}`,
},
{
  id: 'excavaciones', grupo: 'Exploración', titulo: 'Excavaciones', foto: 'yacimiento-e17', alt: 'El esqueleto del Yacimiento E-17 y sus puntos de excavación',
  resumen: 'Cuatro yacimientos y las mismas piezas en todos: ve al que te quede más cerca.',
  claves: 'excavar fosiles tajo del alto yacimiento e-17 playa gigantes barranco huellas pincel capas kit punto huevo',
  cuerpo: `
<h2>Cómo se excava</h2>
<ol class="pasos">
<li>Supera tu <a href="primera-noche.html">primera noche</a>. Hasta entonces los puntos están cerrados.</li>
<li>Recoge el <strong>kit gratis</strong> en el puesto del yacimiento.</li>
<li>Baja del rover, busca un punto con el fósil asomando y pulsa ${k('E')}.</li>
<li>Limpia las <strong>tres capas</strong>. Cada una pide tres pasadas completas.</li>
<li>La pieza sale entera y se guarda en tu colección.</li>
</ol>
<p>Cada punto vuelve a estar listo a los dos minutos, y ese tiempo se comparte entre yacimientos: si vacías el punto 1 aquí, también esperas en los demás. Cambia de número, no de lugar.</p>
<h2>Yacimiento E-17</h2>
<p>El más cercano a la plaza, al suroeste. Si dudas, empieza por este. ${enMapa('yacimiento-e17')}</p>
<h2>Tajo del Alto</h2>
${foto('tajo', 'Un cráneo de ceratópsido gigante en la pared del Tajo del Alto', 'El recinto del Coahuilaceratops está a unos pasos.')}
<p>Al este, junto al laboratorio 08. Es el más cómodo cuando te falta poco para reconstruir al Coahuilaceratops. ${enMapa('tajo')}</p>
<h2>Playa de los Gigantes</h2>
${foto('playa', 'El esqueleto de un reptil marino sobre la arena', 'Un reptil marino varado hace millones de años.')}
<p>En la costa oeste, pasado el aeródromo. ${enMapa('playa')}</p>
<h2>Barranco de las Huellas</h2>
${foto('barranco', 'Una losa clara con pisadas entre troncos petrificados y el mar al fondo', 'Las pisadas son de adorno; los fósiles están alrededor.')}
<p>En la costa norte. Entra por la pista de tierra del desfiladero. La Gruta del Espejo queda al lado, así que puedes hacer las dos en un viaje. ${enMapa('barranco')}</p>
<h2>Qué puedes sacar</h2>
${tabla(['Punto', 'Pieza', 'Además te llevas'], [['1', 'Cuerno', 'Metal'], ['2', 'Costilla', 'Sílice'], ['3', 'Vértebra', 'Metal'], ['4', 'Cráneo', 'Metal'], ['5', 'Pelvis', 'Sílice'], ['6', 'Extremidad', 'Metal']])}
<p>Con las seis reconstruyes al <a href="coahuilaceratops.html">Coahuilaceratops</a>. Después puede aparecer un huevo fosilizado.</p>`,
},
{
  id: 'cuevas', grupo: 'Exploración', titulo: 'Cuevas', foto: 'gruta-del-espejo', alt: 'La Gruta del Espejo: una pasarela sobre una laguna rodeada de cristales',
  resumen: 'Chatarra para el reciclador, un puesto de campo y muestras que solo se ven con luz ultravioleta.',
  claves: 'cueva cantera gruta espejo guarida chatarra ultravioleta uv modulo muestras linterna puesto de campo mina cristales',
  cuerpo: `
<h2>Qué hay en cada cueva</h2>
<p>Las tres dan lo mismo. Elige por cercanía o por las vistas.</p>
<ul>
<li><strong>Tres montones de chatarra</strong>, que vuelven a los dos minutos. Las cuevas comparten ese tiempo.</li>
<li><strong>Un puesto de campo</strong> donde entregas el encargo y ganas 20 XP.</li>
<li><strong>Dos muestras ultravioleta</strong>, CN-1 y CN-2. Cada una da 1 dato y 10 XP, una sola vez.</li>
</ul>
<h2>Antes de entrar</h2>
<p>Lleva la linterna de campo, que recibes al superar tu primera noche. Para ver las muestras fabrica el <strong>módulo ultravioleta</strong>: ${coste({ cr: 60, aleacion: 1, plastico: 2 })}. Necesitas tener un <a href="laboratorio.html#reciclador">reciclador R-1</a>.</p>
<h2>Cueva Cantera</h2>
${foto('cantera', 'Una vagoneta cargada sobre los raíles de la mina', 'Sigue los raíles y no te pierdes.')}
<p>Una mina al este del valle. La carretera llega hasta la entrada, así que es la más fácil para la primera visita. ${enMapa('cantera')}</p>
<h2>Gruta del Espejo</h2>
<p>En la costa norte. Una pasarela de madera cruza la laguna y los cristales iluminan casi todo. ${enMapa('gruta-del-espejo')}</p>
<h2>La Guarida</h2>
${foto('la-guarida', 'Un costillar gigante dentro de una cueva de luz rojiza', 'Aquí la linterna sí hace falta.')}
<p>En las colinas del oeste. Atraviesas un costillar enorme para llegar al fondo. ${enMapa('la-guarida')}</p>`,
},
{
  id: 'bunker', grupo: 'Exploración', titulo: 'Búnker y túneles', foto: 'bunker', alt: 'La sala del búnker con la mesa del valle y el tablero de expediciones',
  resumen: 'La sala común bajo la plaza. Desde su tablero eliges adónde ir y el regreso siempre es gratis.',
  claves: 'bunker tablero expediciones sotano s-1 ramal t-1 tunel viaje rapido regreso esclusa',
  cuerpo: `
<h2>El tablero de expediciones</h2>
<p>Está en la sala central y muestra nueve destinos: las tres cuevas, las cuatro excavaciones, la Laguna Umbral y el Aeródromo Helix. Elige uno y la guía te lleva.</p>
<p>Volver no cuesta nada desde ningún sitio.</p>
<h2>Sótano S-1</h2>
<p>Un piso bajo tu laboratorio. Cuesta ${coste({ cr: 600, metal: 12, plastico: 6, aleacion: 2 })} y necesitas tener el ala de trabajo.</p>
<h2>Ramal T-1</h2>
<p>Un túnel que une tu sótano con el búnker, para bajar sin cruzar el valle. Cuesta ${coste({ cr: 300, metal: 8, silice: 4, aleacion: 1 })}.</p>
<p>La aleación sale del <a href="laboratorio.html#reciclador">reciclador R-1</a>, y la chatarra que gasta, de las <a href="cuevas.html">cuevas</a>.</p>`,
},
{
  id: 'vehiculos', grupo: 'Exploración', titulo: 'Vehículos', foto: 'vehiculos', alt: 'El Rover Helix y el Camión de muestras frente al laboratorio',
  resumen: 'Dos vehículos gratis y compartidos en el garaje de cada torre.',
  claves: 'rover camion muestras coche carro volcar volcado enderezar garaje velocidad atascado desatascar lancha helicoptero',
  cuerpo: `
<h2>Cuál elegir</h2>
<div class="maquinas">
<article class="maquina" id="rover">${recorte('rover', '')}<div><h3>Rover Helix</h3><p class="para">Rápido y con sitio para tres.</p><p>Es el mejor para casi todo: rutas de suministros, excavaciones y viajes con amigos.</p></div></article>
<article class="maquina" id="camion">${recorte('camion', '')}<div><h3>Camión de muestras</h3><p class="para">Dos plazas y más tranquilo.</p><p>Tarda más en acelerar y corre un poco menos. De momento no transporta carga.</p></div></article>
</div>
<h2>Sacar uno del garaje</h2>
<p>Pulsa <strong>Abrir garaje</strong> en cualquier torre. Si no queda ninguno, mantén ${k('R')} en <strong>Reponer rover</strong>.</p>
<h2>Si te vuelcas</h2>
<p>Verás el aviso <strong>¡Te volcaste!</strong> Pulsa ${k('R')} o toca Enderezar, y el vehículo queda sobre sus ruedas contigo dentro. También funciona desde fuera si estás cerca.</p>
<p>Si no cabe donde está, abre Vehículos ${k('V')} y elige <strong>Volver al garaje</strong>.</p>
<h2>Todavía cerrados</h2>
<p>El Rover de campo, la Lancha Boreal y el Helicóptero H-3 aparecen en el menú, pero aún no se pueden usar.</p>`,
},
{
  id: 'novedades', grupo: 'Exploración', titulo: 'Novedades', foto: 'ahuehuetes', alt: 'El Bosque de los Ahuehuetes',
  resumen: 'Qué cambió en las últimas versiones de la prueba privada.',
  claves: 'version actualizacion cambios parche bosques interfaz v110 v107 v106',
  cuerpo: `
<h2>Versión 110: dos bosques nuevos</h2>
<ul>
<li><strong>Bosque de los Ahuehuetes</strong>, al sur, con dos árboles huecos donde cabes tú. ${enMapa('ahuehuetes')}</li>
<li><strong>Pinar Quebrado</strong>, al oeste, con un rover volcado y un puesto destrozado. ${enMapa('pinar')}</li>
<li>Rocas, cajas y vallas rotas junto a los caminos.</li>
</ul>
${foto('refugio', 'Un ahuehuete hueco iluminado por un farol ámbar, de noche', 'De noche, el farol ámbar señala el árbol hueco.')}
<h2>Versión 107: interfaz nueva</h2>
<ul>
<li>Menú, ventanas y avisos rehechos, con menos cosas en pantalla en el teléfono.</li>
<li>Misiones se abre en la pestaña donde tienes algo que hacer.</li>
</ul>
<h2>Versión 106: cuevas y excavaciones</h2>
<ul>
<li>La Cueva Cantera se rehízo y llegaron la Gruta del Espejo y La Guarida.</li>
<li>Dos excavaciones nuevas: Playa de los Gigantes y Barranco de las Huellas.</li>
</ul>
<h2>Versión 104: destrozos y vehículos</h2>
<ul>
<li>El raptor deja marcas en el laboratorio después de cada noche.</li>
<li>Botón para enderezar el vehículo cuando vuelcas.</li>
<li>Casas, torres y hangares con diseño nuevo.</li>
</ul>`,
},
]
