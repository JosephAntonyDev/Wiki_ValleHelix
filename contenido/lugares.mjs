// Lugares del Valle Helix. x, z son posiciones reales del mapa (norte = -Z); el mapa dibuja de -2430 a 2430.
export const MEDIO_LADO = 2430
export const TIPOS = {
  base: 'Plaza y torres', excavacion: 'Excavaciones', cueva: 'Cuevas', naturaleza: 'Bosques y laguna', poblado: 'Pueblos y edificios', lab: 'Laboratorios',
}
const L = (id, tipo, nombre, x, z, foto, texto, llegar, enlace, extra = {}) => ({ id, tipo, nombre, x, z, foto, texto, llegar, enlace, ...extra })
export const LUGARES = [
  L('plaza', 'base', 'Plaza central', 0, 0, 'plaza', 'Aquí empiezas. La rodean cinco torres, una por distrito, con el directorio para elegir laboratorio y el garaje. Debajo está el búnker.', 'Es el punto de partida. Todas las carreteras vuelven a ella.', 'empezar.html'),
  L('torre-c01', 'base', 'Torre C-01', 0, -280, 'plaza-noche', 'Torre del distrito Cedral, laboratorios 01 a 04.', 'Norte de la plaza.', 'empezar.html#elige-tu-laboratorio', { placa: 'C-01' }),
  L('torre-c02', 'base', 'Torre C-02', 270, -80, 'plaza-noche', 'Torre del distrito Cantera, laboratorios 05 a 08.', 'Este de la plaza.', 'empezar.html#elige-tu-laboratorio', { placa: 'C-02' }),
  L('torre-c03', 'base', 'Torre C-03', 150, 225, 'plaza-noche', 'Torre del distrito Humedal, laboratorios 09 a 12.', 'Sureste de la plaza.', 'empezar.html#elige-tu-laboratorio', { placa: 'C-03' }),
  L('torre-c04', 'base', 'Torre C-04', -160, 210, 'plaza-noche', 'Torre del distrito Ladera, laboratorios 13 a 16.', 'Suroeste de la plaza.', 'empezar.html#elige-tu-laboratorio', { placa: 'C-04' }),
  L('torre-c05', 'base', 'Torre C-05', -260, -80, 'plaza-noche', 'Torre del distrito Ribera, laboratorios 17 a 20.', 'Oeste de la plaza.', 'empezar.html#elige-tu-laboratorio', { placa: 'C-05' }),
  L('yacimiento-e17', 'excavacion', 'Yacimiento E-17', -570, 520, 'yacimiento-e17', 'El esqueleto de un terópodo asoma en la tierra. De aquí salen los tres fragmentos de tu primer raptor.', 'La excavación más cercana a la plaza, al suroeste.', 'excavaciones.html#yacimiento-e-17'),
  L('tajo', 'excavacion', 'Tajo del Alto', 1187, 725, 'tajo', 'Un cráneo gigante clavado en la pared de piedra. El recinto del Coahuilaceratops queda al lado.', 'Al este, junto al laboratorio 08.', 'excavaciones.html#tajo-del-alto'),
  L('playa', 'excavacion', 'Playa de los Gigantes', -2143, 700, 'playa', 'Un reptil marino tumbado en la arena, en la costa.', 'Costa oeste. Toma la carretera del aeródromo y baja hacia el sur.', 'excavaciones.html#playa-de-los-gigantes'),
  L('barranco', 'excavacion', 'Barranco de las Huellas', 200, -1500, 'barranco', 'Una losa con pisadas de dinosaurio entre paredes de roca.', 'Costa norte, por la pista de tierra del desfiladero.', 'excavaciones.html#barranco-de-las-huellas'),
  L('cantera', 'cueva', 'Cueva Cantera', 1500, -60, 'cantera', 'Una mina con raíles, vagonetas y una perforadora parada.', 'Este del valle, al final de la carretera de la cantera.', 'cuevas.html#cueva-cantera'),
  L('gruta-del-espejo', 'cueva', 'Gruta del Espejo', -170, -1600, 'gruta-del-espejo', 'Una laguna turquesa rodeada de cristales que brillan.', 'Costa norte, cerca del Barranco de las Huellas.', 'cuevas.html#gruta-del-espejo'),
  L('la-guarida', 'cueva', 'La Guarida', -1465, 650, 'la-guarida', 'Un costillar gigante y nidos de hueso. Es la cueva más oscura.', 'Colinas del oeste, pasado Pueblo Ladera.', 'cuevas.html#la-guarida'),
  L('laguna', 'naturaleza', 'Laguna Umbral', -30, 610, 'laguna', 'Agua tranquila, un muelle y un bote.', 'Sur de la plaza. A pie, entra por la playa del lado oeste.', 'mapa.html'),
  L('vaguada', 'naturaleza', 'Bosque de la Vaguada', 1240, -250, 'vaguada', 'Un baobab con escalera y mirador, y un árbol hueco donde cabe un jugador.', 'Este, cerca del laboratorio 05.', 'mapa.html'),
  L('mezquite', 'naturaleza', 'Bosque del Mezquite', 1370, 750, 'recinto', 'Árboles bajos y cactus detrás del recinto.', 'Este, detrás del Recinto del Alto.', 'mapa.html'),
  L('ahuehuetes', 'naturaleza', 'Bosque de los Ahuehuetes', -640, 1320, 'ahuehuetes', 'Árboles anchos y viejos. Dos están huecos: un farol ámbar marca la entrada.', 'Sur, entre los laboratorios 12 y 13. Tiene sendero para el rover.', 'novedades.html'),
  L('pinar', 'naturaleza', 'Pinar Quebrado', -1230, -640, 'pinar', 'Pinos partidos, un rover volcado y un puesto destrozado. Algo grande pasó por aquí.', 'Oeste, entre los laboratorios 17 y 18. Frena antes de la curva en bajada.', 'novedades.html'),
  L('recinto', 'poblado', 'Recinto del Alto', 1265, 730, 'recinto', 'Aquí reconstruyes y cuidas a tu Coahuilaceratops.', 'Este, junto al Tajo del Alto.', 'coahuilaceratops.html'),
  L('aerodromo', 'poblado', 'Aeródromo Helix', -1960, 100, 'hangares', 'Pista, torre de control y dos hangares; en el segundo hay un taller abierto.', 'En rover por la carretera oeste.', 'mapa.html'),
  L('ciudad', 'poblado', 'Ciudad Helix', -490, -370, 'ciudad', 'El núcleo más grande del valle. Puedes entrar en sus edificios.', 'Noroeste de la plaza.', 'mapa.html'),
  L('pueblo-cedral', 'poblado', 'Pueblo Cedral', 800, -750, 'pueblo', 'Casas abiertas, con muebles dentro.', 'Noreste, junto al anillo de carretera.', 'mapa.html'),
  L('pueblo-ladera', 'poblado', 'Pueblo Ladera', -1000, 600, 'pueblo', 'Casas abiertas, con muebles dentro.', 'Suroeste, junto al anillo de carretera.', 'mapa.html'),
  L('pueblo-ribera', 'poblado', 'Pueblo Ribera', 725, 825, 'pueblo', 'Casas abiertas, con muebles dentro.', 'Sureste, junto al anillo de carretera.', 'mapa.html'),
  L('muelle-boreal', 'poblado', 'Muelle Boreal', 0, -2120, 'puerto', 'Un puerto con grúa y lancha. La conexión con otras islas está cerrada por ahora.', 'Extremo norte.', 'mapa.html'),
]
