export const familia = [
  ['Aum', 'A los siete años, arma naves con lo que encuentra. Desde la ventana de su cuarto, bajo tierra, sigue el recorrido de las dos lunas.'],
  ['Rala', 'Tiene catorce y es la mayor. Le alcanza un vistazo para saber qué parte de la nave de Aum está torcida. Y se lo dice.'],
  ['Teno', 'A los trece, prefiere jugar y hacer rabiar a sus hermanos. Cuando la discusión se pone seria, se queda mirando.'],
  ['Eowzee', 'La mamá de los tres. Mientras sirve el guiku, sigue cada conversación de la mesa. Lleva pequeños meteoritos entre el pelo.'],
  ['Baro', 'El papá. Lleva encima piedras que pasaron de generación en generación. Esta noche intenta arreglar un reloj sin perderse las noticias.'],
];

export const historia = [
  'En el pueblo de Nokura, Aum llega a la cena con una nave que hizo a mano. Rala y Teno se ríen de las alas torcidas. Eowzee reparte el guiku y Baro trata de escuchar la tele.',
  'El noticiero habla de Zaguna, un planeta que acaba de colapsar. ¿Qué habrá sido de sus habitantes? La pregunta se instala en la mesa. Más tarde, cuando los chicos ya están en sus cuartos, Baro escucha un ruido del otro lado de la puerta.',
];

export const preguntas = [
  ['¿Qué mira Aum por la ventana?', 'Noku orbita alrededor de Giomra, el gigante que ocupa buena parte del cielo. Más cerca pasan Nhor y Fyl, las dos lunas que Aum ve desde su cuarto.'],
  ['¿Por qué llevan piedras encima?', 'Los adultos guardan fragmentos de meteoritos que heredaron de su familia. En Baro forman parte de la ropa. En Eowzee aparecen entre los mechones de pelo.'],
  ['¿Quiénes aparecen en la tele?', 'Aira y Zomat conducen el noticiero. Su transmisión llega al comedor a través de una pantalla redonda que tiñe de azul las caras de la familia.'],
];

export const objetos = [
  ['La nave de Aum', 'Fragmentos de meteorito, fibras y cuerdas sujetan las alas. Una piedra de color hace de ventana.'],
  ['La mesa', 'Eowzee sirve el guiku en cuencos de piedra. Cada uno tiene su cuchara y los padres tienen tazas distintas.'],
  ['El reloj', 'La tapa, las agujas y las dos versiones del reloj, roto y reparado, permiten seguir el trabajo de Baro de un plano al siguiente.'],
  ['La televisión', 'Para el noticiero se diseñaron la pantalla encendida y apagada, el control remoto, el estudio y sus dos conductores.'],
];

export const proceso = [
  ['Del guion a la mesa', 'La cena reunió a cinco personajes en un mismo espacio. Antes de animarla se definieron los rasgos, las prendas y las proporciones de cada integrante de la familia en láminas de referencia.'],
  ['Diseño con IA', 'Se trabajaron por separado la arquitectura de Nokura, la vegetación y los objetos. Las distintas versiones de una misma pieza sirvieron para mantener la continuidad entre planos. En el guiku, por ejemplo, hasta la cantidad de comida cambia a medida que avanza la cena.'],
  ['Cámara y movimiento', 'En Blender se prepararon versiones simples de los personajes y la casa para ensayar posiciones y recorridos de cámara. Esas animaciones sirvieron de guía para los planos del living y del cuarto de Aum.'],
];

export const gracias = [
  'Agustín Stegmann', 'Tomás Boetsch', 'Mauro Palacios', 'Manuel Messina', 'Gastón Del Torto',
  'Bárbra Zaghi', 'Ame Blanco', 'Tomás Scigliano', 'Anita Serrano', 'Santiago Rey',
  'Víctor Gruszczuk', 'Lucas Salomón', 'Salvador Rondón', 'Diego Atlas',
];

export const laminas: Record<number,string> = {
  7: 'La casa de los Narg', 8: 'Vegetación mediana', 9: 'Plantas pequeñas', 10: 'Árboles gigantes',
  11: 'El cuarto de los padres', 12: 'Nokura bajo Giomra', 13: 'Las dos lunas sobre Nokura',
  14: 'Fyl', 15: 'Nhor', 16: 'Noku', 17: 'Cristales azules', 18: 'Gemas y colgantes',
  19: 'Agujas', 20: 'El reloj roto', 21: 'El reloj reparado', 22: 'Tapa del reloj',
  23: 'Destornillador', 24: 'Mazoku', 25: 'Cucharas', 26: 'Jarra', 27: 'Lámpara', 28: 'Mesa',
  29: 'Pava', 30: 'Taza de Baro', 31: 'Taza de Eowzee', 32: 'Vasos', 33: 'La nave de Aum',
  34: 'El cuarto de Rala', 35: 'El cuarto de Teno', 36: 'El comedor', 37: 'La mesa de trabajo',
  38: 'Eowzee', 39: 'Aum', 40: 'Baro', 41: 'Rala', 42: 'Teno', 43: 'Sensor', 44: 'Collar',
  45: 'Comunicador', 46: 'Vehículo de demolición', 47: 'Jaula de transporte', 48: 'Televisor',
  49: 'Control remoto', 50: 'Brukka camuflado', 51: 'Anatomía del brukka', 52: 'Poku',
  53: 'Kimillas', 54: 'Estudio del noticiero', 55: 'Frasco de brukkas', 56: 'Nave de exploración',
  57: 'Vistas exteriores', 58: 'Cabina de mando', 59: 'Cabina de pasajeros', 60: 'Aira', 61: 'Zomat',
  62: 'Guiku servido', 63: 'A mitad de la cena', 64: 'Fin de la cena', 65: 'Semillas',
};
export const colecciones: [string, number[]][] = [
  ['La mesa y la cocina', [28,25,26,29,30,31,32,27,55]],
  ['Alimentos', [62,63,64,65,52,53]],
  ['El taller y los juguetes', [33,24,23,20,21,19,22,18,37]],
  ['Televisión', [48,49,54]],
  ['Exploración espacial · contiene spoilers', [56,57,58,59,43,44,45,46,47]],
];
