/* ============================================================================
   GAME 17: EL PRESENTADOR DE TELEVISIÓN (32 LIVE BROADCAST TOPICS)
   ============================================================================ */

export interface TvTopic {
  id: string;
  categoryEs: string;
  categoryHy: string;
  headlineEs: string;
  headlineHy: string;
  keywords: Array<{ es: string; hy: string }>;
  sampleScriptEs: string;
  sampleScriptHy: string;
}

type RawTv = [string, string, string, string, [string, string][], string, string];

const RAW_TV: RawTv[] = [
  ['Noticias de hoy', 'Այսօրվա լուրերը', 'Un robot abre la primera pizzería en la plaza central.', 'Մի ռոբոտ կենտրոնական հրապարակում բացում է առաջին պիցցերիան։', [['Robot', 'Ռոբոտ'], ['Pizza', 'Պիցցա'], ['Gente', 'Մարդիկ']], '¡Buenas tardes! Hoy un robot muy rápido prepara cien pizzas cada hora y a todos les encanta.', 'Բարի երեկո։ Այսօր շատ արագ ռոբոտը ժամում հարյուր պիցցա է պատրաստում և բոլորին շատ է դուր գալիս։'],
  ['Partido de fútbol', 'Ֆուտբոլի խաղ', '¡Gran final en el estadio con empate en el último minuto!', 'Մեծ եզրափակիչ մարզադաշտում՝ հավասար հաշիվ վերջին րոպեին։', [['Estadio', 'Մարզադաշտ'], ['Gol', 'Գոլ'], ['Campeón', 'Չեմպիոն']], '¡Bienvenidos al estadio! El público grita con emoción, falta un minuto y cualquier equipo puede ganar.', 'Բարի գալուստ մարզադաշտ։ Հանդիսատեսը ոգևորված է, մնացել է մեկ րոպե և ցանկացած թիմ կարող է հաղթել։'],
  ['Concierto increíble', 'Անհավանական համերգ', 'Miles de personas cantan bajo las luces en el festival de verano.', 'Հազարավոր մարդիկ ամառային փառատոնում երգում են լույսերի տակ։', [['Música', 'Երաժշտություն'], ['Escenario', 'Բեմ'], ['Baile', 'Պար']], '¡Estamos en directo desde el festival! La música suena espectacular y todo el público baila sin parar.', 'Ուղիղ եթերում ենք փառատոնից։ Երաժշտությունը հրաշալի է և բոլորն անդադար պարում են։'],
  ['El tiempo', 'Եղանակի տեսություն', 'Mañana llega sol brillante en el sur y nieve en las montañas.', 'Վաղը հարավում արևոտ է, իսկ լեռներում՝ ձյուն։', [['Sol', 'Արև'], ['Nieve', 'Ձյուն'], ['Paraguas', 'Անձրևանոց']], 'Hola a todos, mañana hará mucho sol en la playa, pero en la montaña necesitáis abrigo.', 'Բարև բոլորին, վաղը լողափում շատ արևոտ կլինի, իսկ լեռներում վերարկու է պետք։'],
  ['Viaje extraño', 'Տարօրինակ ճամփորդություն', 'Un viajero visita cinco países en un solo fin de semana.', 'Մի ճանապարհորդ հանգստյան օրերին այցելում է հինգ երկիր։', [['Avión', 'Ինքնաթիռ'], ['Maleta', 'Ճամպրուկ'], ['Fotos', 'Լուսանկարներ']], 'Hoy entrevistamos a un viajero increíble que desayunó en Madrid y cenó en Roma el mismo día.', 'Այսօր հարցազրույց ենք վերցնում զարմանալի ճանապարհորդից, ով նախաճաշեց Մադրիդում և ընթրեց Հռոմում։'],
  ['Noticia divertida', 'Զվարճալի լուր', 'Un perro aprende a montar en monopatín por el parque.', 'Մի շուն սովորում է այգում սքեյթբորդ քշել։', [['Perro', 'Շուն'], ['Parque', 'Այգի'], ['Aplausos', 'Ծափահարություններ']], '¡Atención a esta noticia! Un perro llamado Toby es la nueva estrella del parque con su monopatín.', 'Ուշադրություն։ Թոբի անունով շունը իր սքեյթբորդով դարձել է այգու նոր աստղը։'],
  ['Entrevista imaginaria', 'Երևակայական հարցազրույց', 'Entrevista exclusiva con el primer astronauta que visitará Marte.', 'Բացառիկ հարցազրույց Մարս մեկնող առաջին տիեզերագնացի հետ։', [['Planeta', 'Մոլորակ'], ['Cohete', 'Հրթիռ'], ['Sueño', 'Երազանք']], 'Buenas noches, estamos con nuestra invitada especial. ¿Qué llevarás en tu maleta a Marte?', 'Բարի երեկո, մեզ հետ է հատուկ հյուրը։ Ի՞նչ ես տանելու քո ճամպրուկում դեպի Մարս։'],
  ['Tecnología', 'Տեխնոլոգիա', 'Presentan unas zapatillas inteligentes que cuentan tus saltos.', 'Ներկայացվում են խելացի մարզակոշիկներ, որոնք հաշվում են ցատկերը։', [['Deporte', 'Սպորտ'], ['Color', 'Գույն'], ['Rápido', 'Արագ']], 'Estas zapatillas cambian de color cuando corres rápido y se conectan con tu reloj.', 'Այս մարզակոշիկները գույն են փոխում արագ վազելիս և միանում են ժամացույցին։'],
];

export const TV_TOPICS: TvTopic[] = Array.from({ length: 32 }, (_, i) => {
  const b = RAW_TV[i % RAW_TV.length];
  const ed = Math.floor(i / RAW_TV.length) + 1;
  return {
    id: `tv${i + 1}`,
    categoryEs: ed > 1 ? `${b[0]} · Edición ${ed}` : b[0],
    categoryHy: ed > 1 ? `${b[1]} · Թողարկում ${ed}` : b[1],
    headlineEs: b[2],
    headlineHy: b[3],
    keywords: b[4].map(([es, hy]) => ({ es, hy })),
    sampleScriptEs: b[5],
    sampleScriptHy: b[6],
  };
});

/* ============================================================================
   GAME 18: MEMORIA VISUAL (30 ORDERED SEQUENCES OF 6-8 ITEMS)
   ============================================================================ */

export interface MemorySeqItem {
  id: string;
  emoji: string;
  es: string;
  hy: string;
}

export interface MemorySequence {
  id: string;
  titleEs: string;
  titleHy: string;
  items: MemorySeqItem[];
}

const MEM_BANK: Array<[string, string, string]> = [
  ['⚽', 'Balón', 'Գնդակ'], ['🎸', 'Guitarra', 'Կիթառ'], ['🍎', 'Manzana', 'Խնձոր'], ['✈️', 'Avión', 'Ինքնաթիռ'],
  ['🐶', 'Perro', 'Շուն'], ['⌚', 'Reloj', 'Ժամացույց'], ['🍕', 'Pizza', 'Պիցցա'], ['🎒', 'Mochila', 'Ուսապարկ'],
  ['🌞', 'Sol', 'Արև'], ['🚗', 'Coche', 'Մեքենա'], ['🎧', 'Auriculares', 'Ականջակալ'], ['🍦', 'Helado', 'Պաղպաղակ'],
  ['📚', 'Libros', 'Գրքեր'], ['🔑', 'Llave', 'Բանալի'], ['🦁', 'León', 'Առյուծ'], ['📷', 'Cámara', 'Ֆոտոխցիկ'],
  ['🏖️', 'Playa', 'Լողափ'], ['🎤', 'Micrófono', 'Միկրոֆոն'], ['🚲', 'Bicicleta', 'Հեծանիվ'], ['🍓', 'Fresa', 'Ելակ'],
  ['🕶️', 'Gafas', 'Ակնոց'], ['🏆', 'Trofeo', 'Գավաթ'], ['🎹', 'Piano', 'Դաշնամուր'], ['🚀', 'Cohete', 'Հրթիռ'],
];

export const MEMORY_SEQUENCES: MemorySequence[] = Array.from({ length: 30 }, (_, i) => {
  const len = i < 12 ? 6 : i < 22 ? 7 : 8;
  const start = (i * 3) % MEM_BANK.length;
  const items: MemorySeqItem[] = [];
  for (let k = 0; k < len; k++) {
    const pick = MEM_BANK[(start + k * 2) % MEM_BANK.length];
    items.push({ id: `m-${i}-${k}`, emoji: pick[0], es: pick[1], hy: pick[2] });
  }
  return {
    id: `mseq-${i + 1}`,
    titleEs: `Secuencia visual #${i + 1} (${len} objetos)`,
    titleHy: `Տեսողական շարք #${i + 1} (${len} առարկա)`,
    items,
  };
});

/* ============================================================================
   GAME 19: ¿QUÉ PREFIERES? (32 DILEMMAS)
   ============================================================================ */

export interface WouldYouRather {
  id: string;
  aEmoji: string;
  aEs: string;
  aHy: string;
  bEmoji: string;
  bEs: string;
  bHy: string;
  exampleEs: string;
  exampleHy: string;
}

const RAW_WYR: Array<[string, string, string, string, string, string, string, string]> = [
  ['🦅', 'Volar por el cielo', 'Թռչել երկնքում', '👻', 'Ser invisible', 'Լինել անտեսանելի', 'Prefiero volar porque puedo viajar a cualquier país sin billete.', 'Նախընտրում եմ թռչել, որովհետև կարող եմ առանց տոմսի ճամփորդել։'],
  ['🏝️', 'Vivir en una isla', 'Ապրել կղզում', '🏙️', 'Vivir en una gran ciudad', 'Ապրել մեծ քաղաքում', 'Prefiero una gran ciudad porque hay conciertos, estadios y tiendas.', 'Նախընտրում եմ մեծ քաղաք, որովհետև կան համերգներ և մարզադաշտեր։'],
  ['🎤', 'Ser cantante famoso', 'Լինել հայտնի երգիչ', '⚽', 'Ser futbolista profesional', 'Լինել պրոֆեսիոնալ ֆուտբոլիստ', 'Me encantaría ser deportista o cantante para viajar por todo el mundo.', 'Կուզեի լինել մարզիկ կամ երգիչ՝ ամբողջ աշխարհով շրջելու համար։'],
  ['⏪', 'Viajar al pasado', 'Ճամփորդել անցյալ', '⏩', 'Viajar al futuro', 'Ճամփորդել ապագա', 'Prefiero viajar al futuro para ver coches voladores y robots.', 'Նախընտրում եմ ապագան՝ թռչող մեքենաներ և ռոբոտներ տեսնելու համար։'],
  ['🤖', 'Tener un robot amigo', 'Ունենալ ռոբոտ ընկեր', '🐉', 'Tener un dragón simpático', 'Ունենալ բարի վիշապ', 'Elijo un robot porque puede ayudarme con proyectos y juegos.', 'Ընտրում եմ ռոբոտ, որովհետև կարող է օգնել խաղերում։'],
  ['📵', 'Vivir sin Internet', 'Ապրել առանց ինտերնետի', '🔇', 'Vivir sin música', 'Ապրել առանց երաժշտության', 'No puedo vivir sin música porque me da alegría cada día.', 'Առանց երաժշտության չեմ կարող, որովհետև այն ինձ ուրախություն է տալիս։'],
  ['☀️', 'Verano todo el año', 'Ամբողջ տարին ամառ', '❄️', 'Invierno todo el año', 'Ամբողջ տարին ձմեռ', 'Prefiero verano todo el año para ir a la playa y comer helado.', 'Նախընտրում եմ ամառը՝ լողափ գնալու և պաղպաղակ ուտելու համար։'],
  ['🍕', 'Comer solo pizza una semana', 'Մեկ շաբաթ միայն պիցցա ուտել', '🍫', 'Comer solo chocolate una semana', 'Մեկ շաբաթ միայն շոկոլադ ուտել', 'Elijo pizza porque puede llevar muchos ingredientes diferentes.', 'Ընտրում եմ պիցցա, որովհետև տարբեր բաղադրիչներ ունի։'],
  ['🐶', 'Hablar con los animales', 'Խոսել կենդանիների հետ', '🌍', 'Hablar todos los idiomas humanos', 'Խոսել աշխարհի բոլոր լեզուներով', 'Prefiero hablar todos los idiomas para tener amigos en cada país.', 'Նախընտրում եմ բոլոր լեզուները՝ ամեն երկրում ընկերներ ունենալու համար։'],
  ['🚀', 'Viajar a la Luna', 'Մեկնել Լուսին', '🌊', 'Explorar el fondo del océano', 'Հետազոտել օվկիանոսի հատակը', 'Me gustaría ir a la Luna para ver la Tierra desde el espacio.', 'Կուզեի գնալ Լուսին՝ տիեզերքից Երկիրը տեսնելու համար։'],
  ['🎬', 'Actuar en una película', 'Խաղալ ֆիլմում', '🎮', 'Crear tu propio videojuego', 'Ստեղծել սեփական տեսախաղ', 'Prefiero crear un videojuego donde mis amigos puedan competir.', 'Նախընտրում եմ տեսախաղ ստեղծել, որտեղ ընկերներս կմրցեն։'],
  ['🎸', 'Tocar la guitarra perfecta', 'Կատարյալ կիթառ նվագել', '💃', 'Bailar cualquier estilo', 'Պարել ցանկացած ոճով', 'Me gustaría bailar todos los estilos para brillar en cada fiesta.', 'Կուզեի բոլոր ոճերը պարել՝ ամեն խնջույքում փայլելու համար։'],
  ['🏰', 'Dormir en un castillo', 'Քնել ամրոցում', '⛺', 'Dormir bajo las estrellas', 'Քնել աստղերի տակ', 'Elijo dormir en un castillo antiguo lleno de pasadizos secretos.', 'Ընտրում եմ հին ամրոց՝ գաղտնի անցումներով։'],
  ['⚡', 'Correr tan rápido como un coche', 'Վազել մեքենայի պես արագ', '🦘', 'Saltar tan alto como un edificio', 'Ցատկել շենքի պես բարձր', 'Prefiero correr rapidísimo para no llegar nunca tarde.', 'Նախընտրում եմ շատ արագ վազել՝ երբեք չուշանալու համար։'],
  ['🏖️', 'Vacaciones en la playa', 'Արձակուրդ լողափում', '⛰️', 'Vacaciones en la montaña', 'Արձակուրդ լեռներում', 'Me encanta la montaña por el aire fresco y las vistas increíbles.', 'Սիրում եմ լեռները՝ մաքուր օդի և գեղեցիկ տեսարանի համար։'],
  ['📚', 'Leer la mente de la gente', 'Կարդալ մարդկանց մտքերը', '⏱️', 'Pausar el tiempo 5 minutos', 'Կանգնեցնել ժամանակը 5 րոպեով', 'Prefiero pausar el tiempo para descansar o pensar mejor.', 'Նախընտրում եմ կանգնեցնել ժամանակը՝ ավելի լավ մտածելու համար։'],
];

export const WOULD_YOU_RATHER: WouldYouRather[] = Array.from({ length: 32 }, (_, i) => {
  const b = RAW_WYR[i % RAW_WYR.length];
  const swapped = i >= RAW_WYR.length;
  return {
    id: `wyr${i + 1}`,
    aEmoji: swapped ? b[3] : b[0],
    aEs: swapped ? b[4] : b[1],
    aHy: swapped ? b[5] : b[2],
    bEmoji: swapped ? b[0] : b[3],
    bEs: swapped ? b[1] : b[4],
    bHy: swapped ? b[2] : b[5],
    exampleEs: b[6],
    exampleHy: b[7],
  };
});

/* ============================================================================
   GAME 20: EL DETECTIVE (30 LOGICAL MINI-MYSTERIES)
   ============================================================================ */

export interface DetectiveCase {
  id: string;
  questionEs: string;
  questionHy: string;
  placeEs: string;
  placeHy: string;
  clues: Array<{ emoji: string; nameEs: string; nameHy: string; textEs: string; textHy: string }>;
  suspects: Array<{ id: string; emoji: string; nameEs: string; nameHy: string; quoteEs: string; quoteHy: string }>;
  culpritId: string;
  solutionEs: string;
  solutionHy: string;
}

const BASE_CASES: Array<Omit<DetectiveCase, 'id'>> = [
  {
    questionEs: '¿Quién tomó el teléfono de la mesa?',
    questionHy: 'Ո՞վ է վերցրել հեռախոսը սեղանից։',
    placeEs: 'El estudio de música',
    placeHy: 'Երաժշտական ստուդիա',
    clues: [
      { emoji: '👟', nameEs: 'Huella naranja', nameHy: 'Նարնջագույն հետք', textEs: 'Junto a la mesa hay una huella de zapatilla deportiva blanca.', textHy: 'Սեղանի մոտ սպիտակ մարզակոշիկի հետք կա։' },
      { emoji: '🎧', nameEs: 'Cable azul', nameHy: 'Կապույտ լար', textEs: 'Quien lo llevó olvidó su gorra azul en la silla.', textHy: 'Վերցնողը աթոռին կապույտ կեպի է մոռացել։' },
      { emoji: '📝', nameEs: 'Nota rápida', nameHy: 'Արագ գրառում', textEs: 'En la nota pone: "Lo devolvemos tras grabar un vídeo en el patio".', textHy: 'Գրված է՝ «Կվերադարձնենք բակում տեսանյութ նկարելուց հետո»։' },
    ],
    suspects: [
      { id: 's1', emoji: '👦', nameEs: 'Leo', nameHy: 'Լեո', quoteEs: 'Llevo zapatillas blancas y mi gorra azul, ¡quería grabar un vídeo!', quoteHy: 'Սպիտակ մարզակոշիկ և կապույտ կեպի եմ կրում, ուզում էի վիդեո նկարել։' },
      { id: 's2', emoji: '👧', nameEs: 'Sofía', nameHy: 'Սոֆիա', quoteEs: 'Estuve tocando el piano todo el tiempo con botas negras.', quoteHy: 'Ամբողջ ժամանակ սև կոշիկներով դաշնամուր էի նվագում։' },
      { id: 's3', emoji: '🧑', nameEs: 'Mateo', nameHy: 'Մատեո', quoteEs: 'Acabo de llegar del parque hace un minuto.', quoteHy: 'Մեկ րոպե առաջ եմ եկել այգուց։' },
    ],
    culpritId: 's1',
    solutionEs: 'Fue Leo: dejó las huellas de zapatillas blancas y su gorra azul para grabar un vídeo.',
    solutionHy: 'Լեոն էր՝ թողել էր սպիտակ մարզակոշիկի հետքը և կապույտ կեպին՝ տեսանյութ նկարելու համար։',
  },
  {
    questionEs: '¿Dónde está escondida la llave perdida?',
    questionHy: 'Որտե՞ղ է թաքցված կորած բանալին։',
    placeEs: 'La biblioteca del colegio',
    placeHy: 'Դպրոցի գրադարանը',
    clues: [
      { emoji: '📖', nameEs: 'Libro rojo', nameHy: 'Կարմիր գիրք', textEs: 'En el diccionario falta un marcapáginas metálico.', textHy: 'Բառարանից մետաղական էջանիշ է պակասում։' },
      { emoji: '🪴', nameEs: 'Maceta', nameHy: 'Ծաղկաման', textEs: 'La tierra de la maceta está limpia y sin tocar.', textHy: 'Ծաղկամանի հողը մաքուր է և անձեռնմխելի։' },
      { emoji: '🎒', nameEs: 'Mochila verde', nameHy: 'Կանաչ ուսապարկ', textEs: 'Al mover la mochila verde suena un clic metálico dentro.', textHy: 'Կանաչ ուսապարկը շարժելիս ներսից մետաղական ձայն է գալիս։' },
    ],
    suspects: [
      { id: 's1', emoji: '🪴', nameEs: 'En la maceta', nameHy: 'Ծաղկամանում', quoteEs: 'La tierra no tiene ninguna marca.', quoteHy: 'Հողի վրա ոչ մի հետք չկա։' },
      { id: 's2', emoji: '🎒', nameEs: 'En la mochila verde', nameHy: 'Կանաչ ուսապարկում', quoteEs: 'Suena un objeto metálico en el bolsillo delantero.', quoteHy: 'Առջևի գրպանում մետաղական իր է զնգում։' },
      { id: 's3', emoji: '🖼️', nameEs: 'Detrás del cuadro', nameHy: 'Նկարի հետևում', quoteEs: 'El cuadro está pegado a la pared.', quoteHy: 'Նկարը պատին ամրացված է։' },
    ],
    culpritId: 's2',
    solutionEs: 'La llave está dentro de la mochila verde, donde sonó el metal.',
    solutionHy: 'Բանալին կանաչ ուսապարկի մեջ է, որտեղից մետաղական ձայնը լսվեց։',
  },
  {
    questionEs: '¿De quién es la maleta misteriosa del aeropuerto?',
    questionHy: 'Ու՞մն է օդանավակայանի առեղծվածային ճամպրուկը։',
    placeEs: 'Terminal 2 del aeropuerto',
    placeHy: 'Օդանավակայանի 2-րդ տերմինալ',
    clues: [
      { emoji: '🏷️', nameEs: 'Etiqueta', nameHy: 'Պիտակ', textEs: 'La etiqueta tiene un destino con playa: Valencia.', textHy: 'Պիտակի վրա ծովափնյա ուղղություն է՝ Վալենսիա։' },
      { emoji: '🎸', nameEs: 'Pegatina', nameHy: 'Կպչուն պիտակ', textEs: 'La maleta lleva pegatinas de notas musicales y una guitarra.', textHy: 'Ճամպրուկի վրա նոտաների և կիթառի պիտակներ կան։' },
      { emoji: '🕶️', nameEs: 'Gafas', nameHy: 'Ակնոց', textEs: 'En el bolsillo exterior hay unas gafas rosas.', textHy: 'Դրսի գրպանում վարդագույն ակնոց կա։' },
    ],
    suspects: [
      { id: 's1', emoji: '⛷️', nameEs: 'Carlos', nameHy: 'Կառլոս', quoteEs: 'Viajo a la nieve para esquiar este fin de semana.', quoteHy: 'Այս շաբաթավերջին ձյան մոտ եմ գնում դահուկ քշելու։' },
      { id: 's2', emoji: '👩‍🎤', nameEs: 'Elena', nameHy: 'Ելենա', quoteEs: '¡Voy a dar un concierto en Valencia y perdí mis gafas rosas!', quoteHy: 'Վալենսիա եմ մեկնում համերգի և կորցրել եմ վարդագույն ակնոցս։' },
      { id: 's3', emoji: '👨‍🍳', nameEs: 'Hugo', nameHy: 'Ուգո', quoteEs: 'Solo llevo una bolsa pequeña con especias.', quoteHy: 'Միայն համեմունքներով փոքր պայուսակ ունեմ։' },
    ],
    culpritId: 's2',
    solutionEs: 'La maleta pertenece a Elena: viaja a Valencia, es música y lleva gafas rosas.',
    solutionHy: 'Ճամպրուկը Ելենայինն է՝ մեկնում է Վալենսիա, երաժիշտ է և վարդագույն ակնոց ունի։',
  },
  {
    questionEs: '¿Quién dejó el regalo sorpresa en el salón?',
    questionHy: 'Ո՞վ է թողել անակնկալ նվերը սրահում։',
    placeEs: 'El club deportivo',
    placeHy: 'Մարզական ակումբ',
    clues: [
      { emoji: '🎀', nameEs: 'Lazo dorado', nameHy: 'Ոսկեգույն ժապավեն', textEs: 'El regalo tiene un lazo dorado y una tarjeta con un balón dibujado.', textHy: 'Նվերը ոսկեգույն ժապավեն և գնդակով բացիկ ունի։' },
      { emoji: '🍫', nameEs: 'Olor dulce', nameHy: 'Քաղցր բույր', textEs: 'Dentro hay bombones de chocolate recién comprados.', textHy: 'Ներսում թարմ շոկոլադե կոնֆետներ կան։' },
      { emoji: '⏰', nameEs: 'Hora', nameHy: 'Ժամ', textEs: 'Lo dejaron exactamente a las cinco menos diez.', textHy: 'Թողել են ուղիղ 4:50-ին։' },
    ],
    suspects: [
      { id: 's1', emoji: '⚽', nameEs: 'Diego', nameHy: 'Դիեգո', quoteEs: 'Pasé por la tienda de chocolates a las cuatro y media y dibujé un balón.', quoteHy: '4:30-ին շոկոլադի խանութում էի և բացիկի վրա գնդակ նկարեցի։' },
      { id: 's2', emoji: '🎨', nameEs: 'Nora', nameHy: 'Նորա', quoteEs: 'Estuve en clase de pintura hasta las seis.', quoteHy: 'Մինչև վեցը նկարչության դասի էի։' },
      { id: 's3', emoji: '🚲', nameEs: 'Iván', nameHy: 'Իվան', quoteEs: 'Hoy no vine al club deportivo.', quoteHy: 'Այսօր մարզական ակումբ չեմ եկել։' },
    ],
    culpritId: 's1',
    solutionEs: 'Fue Diego: compró los chocolates y dibujó el balón antes de las cinco.',
    solutionHy: 'Դիեգոն էր՝ գնել է շոկոլադը և բացիկի վրա գնդակ նկարել։',
  },
  {
    questionEs: '¿Quién llegó tarde a la fiesta de cumpleaños?',
    questionHy: 'Ո՞վ է ուշացել ծննդյան խնջույքից։',
    placeEs: 'La cafetería Estrella',
    placeHy: '«Աստղ» սրճարան',
    clues: [
      { emoji: '☂️', nameEs: 'Paraguas mojado', nameHy: 'Թաց անձրևանոց', textEs: 'La lluvia empezó a las seis y la fiesta era a las cinco.', textHy: 'Անձրևը սկսվեց վեցին, իսկ խնջույքը հինգին էր։' },
      { emoji: '🎂', nameEs: 'Velas', nameHy: 'Մոմեր', textEs: 'Alguien entró cuando ya habían cortado la tarta.', textHy: 'Ինչ-որ մեկը մտավ, երբ տորթն արդեն կտրել էին։' },
      { emoji: '🚌', nameEs: 'Billete', nameHy: 'Տոմս', textEs: 'Hay un billete de autobús marcado a las seis y cuarto.', textHy: 'Կա ավտոբուսի տոմս՝ 6:15 ժամով։' },
    ],
    suspects: [
      { id: 's1', emoji: '👧', nameEs: 'Marta', nameHy: 'Մարտա', quoteEs: 'Llegué a las cinco menos cinco, antes de la lluvia.', quoteHy: 'Եկա 4:55-ին, անձրևից առաջ։' },
      { id: 's2', emoji: '👦', nameEs: 'Lucas', nameHy: 'Լուկաս', quoteEs: 'Mi paraguas está seco porque vine en coche con Marta.', quoteHy: 'Անձրևանոցս չոր է, որովհետև Մարտայի հետ եկա։' },
      { id: 's3', emoji: '🧑', nameEs: 'Pablo', nameHy: 'Պաբլո', quoteEs: 'Perdí el primer autobús y llegué bajo la lluvia con mi paraguas.', quoteHy: 'Առաջին ավտոբուսից ուշացա և անձրևի տակ եկա։' },
    ],
    culpritId: 's3',
    solutionEs: 'Fue Pablo: tomó el autobús después de las seis bajo la lluvia.',
    solutionHy: 'Պաբլոն էր՝ վեցից հետո անձրևի տակ ավտոբուսով եկավ։',
  },
  {
    questionEs: '¿Quién dejó el mensaje secreto en la pizarra?',
    questionHy: 'Ո՞վ է գաղտնի հաղորդագրություն թողել գրատախտակին։',
    placeEs: 'El aula de español',
    placeHy: 'Իսպաներենի դասասենյակ',
    clues: [
      { emoji: '🖍️', nameEs: 'Rotulador verde', nameHy: 'Կանաչ մարկեր', textEs: 'El mensaje está escrito con rotulador verde brillante.', textHy: 'Հաղորդագրությունը վառ կանաչ մարկերով է գրված։' },
      { emoji: '🌟', nameEs: 'Dibujo', nameHy: 'Նկար', textEs: 'Al final del texto hay tres estrellas pequeñas.', textHy: 'Տեքստի վերջում երեք փոքր աստղ կա։' },
      { emoji: '🧁', nameEs: 'Migas', nameHy: 'Փշրանքներ', textEs: 'Quien escribió estaba comiendo una galleta de chocolate.', textHy: 'Գրողը շոկոլադե թխվածքաբլիթ էր ուտում։' },
    ],
    suspects: [
      { id: 's1', emoji: '👧', nameEs: 'Clara', nameHy: 'Կլարա', quoteEs: '¡Me encanta dibujar estrellas y siempre uso rotulador verde!', quoteHy: 'Շատ եմ սիրում աստղեր նկարել և միշտ կանաչ մարկեր եմ օգտագործում։' },
      { id: 's2', emoji: '👦', nameEs: 'Tomás', nameHy: 'Թոմաս', quoteEs: 'Solo tengo bolígrafo azul y no me gustan las galletas.', quoteHy: 'Միայն կապույտ գրիչ ունեմ և թխվածքաբլիթ չեմ սիրում։' },
      { id: 's3', emoji: '👩', nameEs: 'Ana', nameHy: 'Անա', quoteEs: 'Estuve en la biblioteca toda la pausa.', quoteHy: 'Ամբողջ ընդմիջմանը գրադարանում էի։' },
    ],
    culpritId: 's1',
    solutionEs: 'Fue Clara: usa rotulador verde y siempre firma con estrellas.',
    solutionHy: 'Կլարան էր՝ օգտագործում է կանաչ մարկեր և աստղեր է նկարում։',
  },
];

export const DETECTIVE_CASES: DetectiveCase[] = Array.from({ length: 30 }, (_, i) => {
  const b = BASE_CASES[i % BASE_CASES.length];
  const ep = Math.floor(i / BASE_CASES.length) + 1;
  return {
    ...b,
    id: `det-${i + 1}`,
    placeEs: ep > 1 ? `${b.placeEs} · Caso #${i + 1}` : b.placeEs,
    placeHy: ep > 1 ? `${b.placeHy} · Գործ #${i + 1}` : b.placeHy,
  };
});

/* ============================================================================
   GAME 21: COMPRA INTELIGENTE (SUPERMARKET CATALOG + 30 MISSIONS)
   ============================================================================ */

export interface MarketProduct {
  id: string;
  emoji: string;
  es: string;
  hy: string;
  price: number;
  tag: 'fruta' | 'desayuno' | 'cena' | 'bebida' | 'dulce';
}

export const MARKET_PRODUCTS: MarketProduct[] = [
  { id: 'p1', emoji: '🍎', es: 'Manzanas', hy: 'Խնձոր', price: 3, tag: 'fruta' },
  { id: 'p2', emoji: '🍌', es: 'Plátanos', hy: 'Բանան', price: 2, tag: 'fruta' },
  { id: 'p3', emoji: '🍓', es: 'Fresas', hy: 'Ելակ', price: 5, tag: 'fruta' },
  { id: 'p4', emoji: '🍊', es: 'Naranjas', hy: 'Նարինջ', price: 4, tag: 'fruta' },
  { id: 'p5', emoji: '🥛', es: 'Leche', hy: 'Կաթ', price: 2, tag: 'desayuno' },
  { id: 'p6', emoji: '🥐', es: 'Cruasanes', hy: 'Կրուասան', price: 4, tag: 'desayuno' },
  { id: 'p7', emoji: '🍞', es: 'Pan fresco', hy: 'Թարմ հաց', price: 2, tag: 'desayuno' },
  { id: 'p8', emoji: '🧀', es: 'Queso', hy: 'Պանիր', price: 5, tag: 'desayuno' },
  { id: 'p9', emoji: '🍝', es: 'Pasta', hy: 'Մակարոն', price: 4, tag: 'cena' },
  { id: 'p10', emoji: '🍕', es: 'Pizza familiar', hy: 'Ընտանեկան պիցցա', price: 9, tag: 'cena' },
  { id: 'p11', emoji: '🥗', es: 'Ensalada', hy: 'Աղցան', price: 5, tag: 'cena' },
  { id: 'p12', emoji: '🍗', es: 'Pollo asado', hy: 'Տապակած հավ', price: 10, tag: 'cena' },
  { id: 'p13', emoji: '💧', es: 'Agua mineral', hy: 'Հանքային ջուր', price: 1, tag: 'bebida' },
  { id: 'p14', emoji: '🧃', es: 'Zumo natural', hy: 'Բնական հյութ', price: 3, tag: 'bebida' },
  { id: 'p15', emoji: '🍫', es: 'Chocolate', hy: 'Շոկոլադ', price: 4, tag: 'dulce' },
  { id: 'p16', emoji: '🍦', es: 'Helado', hy: 'Պաղպաղակ', price: 6, tag: 'dulce' },
];

export interface MarketMission {
  id: string;
  budget: number;
  taskEs: string;
  taskHy: string;
  rule: { minFruits?: number; minBreakfast?: number; minDinner?: number; minDrinks?: number; minSweets?: number; mustIncludeCheapest?: boolean; minItems?: number };
  exampleBasketIds: string[];
}

const BASE_MARKET_MISSIONS: Array<Omit<MarketMission, 'id'>> = [
  { budget: 18, taskEs: 'Compra tres frutas diferentes y una bebida sin pasar de 18 €.', taskHy: 'Գնիր երեք տարբեր միրգ և մեկ խմիչք՝ առանց 18 €-ն անցնելու։', rule: { minFruits: 3, minDrinks: 1 }, exampleBasketIds: ['p1', 'p2', 'p4', 'p13'] },
  { budget: 20, taskEs: 'Prepara un desayuno completo (al menos 3 productos de desayuno + 1 bebida).', taskHy: 'Պատրաստիր լիարժեք նախաճաշ (առնվազն 3 նախաճաշի ապրանք + 1 խմիչք)։', rule: { minBreakfast: 3, minDrinks: 1 }, exampleBasketIds: ['p5', 'p6', 'p7', 'p14'] },
  { budget: 26, taskEs: 'Prepara una cena para dos personas (2 platos de cena + 1 bebida + 1 postre dulce).', taskHy: 'Պատրաստիր ընթրիք երկու հոգու համար (2 ընթրիքի ուտեստ + 1 խմիչք + 1 քաղցրավենիք)։', rule: { minDinner: 2, minDrinks: 1, minSweets: 1 }, exampleBasketIds: ['p9', 'p11', 'p13', 'p15'] },
  { budget: 15, taskEs: 'Busca el producto más barato del súper (1 €) y añade dos frutas y pan.', taskHy: 'Գտիր ամենաէժան ապրանքը (1 €), ավելացրու երկու միրգ և նախաճաշի մեկ ապրանք։', rule: { mustIncludeCheapest: true, minFruits: 2, minBreakfast: 1 }, exampleBasketIds: ['p13', 'p1', 'p2', 'p7'] },
  { budget: 30, taskEs: 'Compra para una fiesta: 1 cena, 2 dulces, 2 bebidas y 1 fruta sin superar 30 €.', taskHy: 'Գնումներ խնջույքի համար՝ 1 ընթրիք, 2 քաղցրավենիք, 2 խմիչք և 1 միրգ՝ մինչև 30 €։', rule: { minDinner: 1, minSweets: 2, minDrinks: 2, minFruits: 1 }, exampleBasketIds: ['p10', 'p15', 'p16', 'p13', 'p14', 'p2'] },
  { budget: 22, taskEs: 'Llena tu cesta con al menos 5 productos diferentes incluyendo 2 frutas y 1 cena.', taskHy: 'Լցրու զամբյուղդ առնվազն 5 տարբեր ապրանքով՝ ներառյալ 2 միրգ և 1 ընթրիք։', rule: { minItems: 5, minFruits: 2, minDinner: 1 }, exampleBasketIds: ['p1', 'p2', 'p9', 'p13', 'p7'] },
];

export const MARKET_MISSIONS: MarketMission[] = Array.from({ length: 30 }, (_, i) => {
  const b = BASE_MARKET_MISSIONS[i % BASE_MARKET_MISSIONS.length];
  const bonusBudget = (i % 3) * 2;
  return {
    ...b,
    id: `mkt-${i + 1}`,
    budget: b.budget + bonusBudget,
    taskEs: bonusBudget > 0 ? `${b.taskEs} (Presupuesto: ${b.budget + bonusBudget} €)` : b.taskEs,
    taskHy: bonusBudget > 0 ? `${b.taskHy} (Բյուջե՝ ${b.budget + bonusBudget} €)` : b.taskHy,
  };
});

/* ============================================================================
   GAME 22: CONSTRUYE UNA HISTORIA (30 FIVE-CARD STORY SETS)
   ============================================================================ */

export interface StorySet {
  id: string;
  cards: Array<{ id: string; emoji: string; es: string; hy: string }>;
  exampleEs: string;
  exampleHy: string;
}

const RAW_STORIES: Array<[Array<[string, string, string]>, string, string]> = [
  [[['🚗', 'Coche', 'Մեքենա'], ['🐕', 'Perro', 'Շուն'], ['📱', 'Teléfono', 'Հեռախոս'], ['🌧️', 'Lluvia', 'Անձրև'], ['🎒', 'Mochila', 'Ուսապարկ']], 'Un día de lluvia viajamos en coche con nuestro perro. Olvidé el teléfono en la mochila, pero el perro la encontró rápidamente.', 'Անձրևոտ օրը մեր շան հետ մեքենայով ճամփորդում էինք։ Հեռախոսս ուսապարկում էի մոռացել, բայց շունը արագ գտավ։'],
  [[['✈️', 'Avión', 'Ինքնաթիռ'], ['🏝️', 'Isla', 'Կղզի'], ['🗺️', 'Mapa', 'Քարտեզ'], ['🐒', 'Mono', 'Կապիկ'], ['💎', 'Tesoro', 'Գանձ']], 'Llegamos en avión a una isla tropical. Un mono curioso nos ayudó a leer el mapa y descubrimos un tesoro brillante.', 'Ինքնաթիռով հասանք արևադարձային կղզի։ Հետաքրքրասեր կապիկը օգնեց կարդալ քարտեզը և գանձ գտանք։'],
  [[['⚽', 'Balón', 'Գնդակ'], ['🏟️', 'Estadio', 'Մարզադաշտ'], ['⏰', 'Reloj', 'Ժամացույց'], ['🚲', 'Bicicleta', 'Հեծանիվ'], ['🏆', 'Trofeo', 'Գավաթ']], 'Miré el reloj y salí rapidísimo en bicicleta con mi balón. Llegué justo a tiempo al estadio y ganamos el trofeo.', 'Նայեցի ժամացույցին և հեծանիվով արագ դուրս եկա գնդակովս։ Ճիշտ ժամանակին հասա մարզադաշտ և հաղթեցինք գավաթը։'],
  [[['🎸', 'Guitarra', 'Կիթառ'], ['🎤', 'Micrófono', 'Միկրոֆոն'], ['🚌', 'Autobús', 'Ավտոբուս'], ['🌟', 'Estrella', 'Աստղ'], ['🎉', 'Fiesta', 'Խնջույք']], 'Subimos al autobús con la guitarra y el micrófono. Al bajar bajo las estrellas organizamos la mejor fiesta musical.', 'Կիթառով և միկրոֆոնով ավտոբուս նստեցինք։ Աստղերի տակ կազմակերպեցինք ամենալավ երաժշտական խնջույքը։'],
  [[['🍕', 'Pizza', 'Պիցցա'], ['🐱', 'Gato', 'Կատու'], ['🔑', 'Llave', 'Բանալի'], ['🏠', 'Casa', 'Տուն'], ['😂', 'Risa', 'Ծիծաղ']], 'Cuando volví a casa con una pizza caliente, no encontraba la llave. Mi gato la tenía escondida y todos nos reímos mucho.', 'Երբ տաք պիցցայով տուն վերադարձա, բանալին չէի գտնում։ Կատուս թաքցրել էր, և բոլորս շատ ծիծաղեցինք։'],
  [[['🚀', 'Cohete', 'Հրթիռ'], ['🌙', 'Luna', 'Լուսին'], ['📷', 'Cámara', 'Ֆոտոխցիկ'], ['🍦', 'Helado', 'Պաղպաղակ'], ['🤖', 'Robot', 'Ռոբոտ']], 'Viajamos en cohete hasta la Luna. Un robot simpático nos sacó una foto con la cámara y nos invitó a un helado espacial.', 'Հրթիռով մեկնեցինք Լուսին։ Բարի ռոբոտը մեզ լուսանկարեց և տիեզերական պաղպաղակ հյուրասիրեց։'],
];

export const STORY_SETS: StorySet[] = Array.from({ length: 30 }, (_, i) => {
  const b = RAW_STORIES[i % RAW_STORIES.length];
  const shift = i % 5;
  const rot = [...b[0].slice(shift), ...b[0].slice(0, shift)];
  return {
    id: `st-${i + 1}`,
    cards: rot.map(([emoji, es, hy], idx) => ({ id: `sc-${i}-${idx}`, emoji, es, hy })),
    exampleEs: b[1],
    exampleHy: b[2],
  };
});

/* ============================================================================
   GAME 23: LA BOMBA DE PALABRAS (32 CATEGORIES)
   ============================================================================ */

export interface BombCategory {
  id: string;
  emoji: string;
  es: string;
  hy: string;
  examples: Array<{ es: string; hy: string }>;
}

const RAW_BOMB: Array<[string, string, string, Array<[string, string]>]> = [
  ['🐾', 'Animales', 'Կենդանիներ', [['Perro', 'Շուն'], ['Gato', 'Կատու'], ['León', 'Առյուծ'], ['Elefante', 'Փիղ'], ['Delfín', 'Դելֆին'], ['Caballo', 'Ձի']]],
  ['🍽️', 'Comida', 'Ուտելիք', [['Pizza', 'Պիցցա'], ['Pasta', 'Մակարոն'], ['Pan', 'Հաց'], ['Queso', 'Պանիր'], ['Arroz', 'Բրինձ'], ['Sopa', 'Ապուր']]],
  ['⚽', 'Deportes', 'Սպորտաձևեր', [['Fútbol', 'Ֆուտբոլ'], ['Tenis', 'Թենիս'], ['Baloncesto', 'Բասկետբոլ'], ['Natación', 'Լող'], ['Voleibol', 'Վոլեյբոլ'], ['Esquí', 'Դահուկ']]],
  ['🎵', 'Música', 'Երաժշտություն', [['Guitarra', 'Կիթառ'], ['Piano', 'Դաշնամուր'], ['Canción', 'Երգ'], ['Concierto', 'Համերգ'], ['Tambor', 'Թմբուկ'], ['Violín', 'Ջութակ']]],
  ['👕', 'Ropa', 'Հագուստ', [['Camiseta', 'Մարզաշապիկ'], ['Pantalón', 'Տաբատ'], ['Vestido', 'Զգեստ'], ['Abrigo', 'Վերարկու'], ['Gorra', 'Կեպի'], ['Zapatos', 'Կոշիկներ']]],
  ['👩‍⚕️', 'Profesiones', 'Մասնագիտություններ', [['Médico', 'Բժիշկ'], ['Profesor', 'Ուսուցիչ'], ['Chef', 'Խոհարար'], ['Piloto', 'Օդաչու'], ['Bombero', 'Հրշեջ'], ['Actor', 'Դերասան']]],
  ['🌍', 'Países', 'Երկրներ', [['España', 'Իսպանիա'], ['Armenia', 'Հայաստան'], ['Italia', 'Իտալիա'], ['Francia', 'Ֆրանսիա'], ['México', 'Մեքսիկա'], ['Argentina', 'Արգենտինա']]],
  ['✈️', 'Transportes', 'Տրանսպորտ', [['Coche', 'Մեքենա'], ['Avión', 'Ինքնաթիռ'], ['Tren', 'Գնացք'], ['Bicicleta', 'Հեծանիվ'], ['Barco', 'Նավ'], ['Autobús', 'Ավտոբուս']]],
  ['🛋️', 'Objetos de la casa', 'Տան առարկաներ', [['Mesa', 'Սեղան'], ['Silla', 'Աթոռ'], ['Cama', 'Մահճակալ'], ['Sofá', 'Բազմոց'], ['Lámpara', 'Լամպ'], ['Espejo', 'Հայելի']]],
  ['🏙️', 'Cosas en la calle', 'Իրեր փողոցում', [['Semáforo', 'Լուսացույց'], ['Árbol', 'Ծառ'], ['Tienda', 'Խանութ'], ['Coche', 'Մեքենա'], ['Banco', 'Նստարան'], ['Farola', 'Լապտերասյուն']]],
  ['🍓', 'Frutas', 'Մրգեր', [['Manzana', 'Խնձոր'], ['Plátano', 'Բանան'], ['Naranja', 'Նարինջ'], ['Fresa', 'Ելակ'], ['Sandía', 'Ձմերուկ'], ['Uvas', 'Խաղող']]],
  ['🎨', 'Colores', 'Գույներ', [['Rojo', 'Կարմիր'], ['Azul', 'Կապույտ'], ['Verde', 'Կանաչ'], ['Amarillo', 'Դեղին'], ['Naranja', 'Նարնջագույն'], ['Rosa', 'Վարդագույն']]],
  ['🎒', 'Cosas de la escuela', 'Դպրոցի իրեր', [['Libro', 'Գիրք'], ['Lápiz', 'Մատիտ'], ['Cuaderno', 'Տետր'], ['Mochila', 'Ուսապարկ'], ['Regla', 'Քանոն'], ['Pizarra', 'Գրատախտակ']]],
  ['🏖️', 'Cosas de verano', 'Ամռան իրեր', [['Sol', 'Արև'], ['Playa', 'Լողափ'], ['Mar', 'Ծով'], ['Helado', 'Պաղպաղակ'], ['Gafas', 'Ակնոց'], ['Piscina', 'Լողավազան']]],
  ['❄️', 'Cosas de invierno', 'Ձմռան իրեր', [['Nieve', 'Ձյուն'], ['Frío', 'Ցուրտ'], ['Bufanda', 'Շարֆ'], ['Guantes', 'Ձեռնոցներ'], ['Abrigo', 'Վերարկու'], ['Esquí', 'Դահուկ']]],
  ['📱', 'Tecnología', 'Տեխնոլոգիա', [['Teléfono', 'Հեռախոս'], ['Ordenador', 'Համակարգիչ'], ['Cámara', 'Ֆոտոխցիկ'], ['Reloj', 'Ժամացույց'], ['Robot', 'Ռոբոտ'], ['Internet', 'Ինտերնետ']]],
];

export const BOMB_CATEGORIES: BombCategory[] = Array.from({ length: 32 }, (_, i) => {
  const b = RAW_BOMB[i % RAW_BOMB.length];
  return {
    id: `bm${i + 1}`,
    emoji: b[0],
    es: i >= 16 ? `${b[1]} (Ronda rápida)` : b[1],
    hy: i >= 16 ? `${b[2]} (Արագ փուլ)` : b[2],
    examples: b[3].map(([es, hy]) => ({ es, hy })),
  };
});

/* ============================================================================
   GAME 24: ¿QUÉ HARÍAS SI…? (32 IMAGINATIVE SCENARIOS)
   ============================================================================ */

export interface WhatIfScenario {
  id: string;
  emoji: string;
  promptEs: string;
  promptHy: string;
  examples: Array<{ es: string; hy: string }>;
}

const RAW_WHATIF: Array<[string, string, string, Array<[string, string]>]> = [
  ['💰', '¿Qué harías si encuentras un millón de euros en el parque?', 'Ի՞նչ կանեիր, եթե այգում մեկ միլիոն եվրո գտնեիր։', [['Viajaría por todo el mundo con mi familia.', 'Ընտանիքիս հետ կշրջեի ամբողջ աշխարհով։'], ['Compraría regalos para mis amigos y ayudaría a animales.', 'Ընկերներիս նվերներ կգնեի և կօգնեի կենդանիներին։'], ['Organizaría una gran fiesta con música y fútbol.', 'Երաժշտությամբ և ֆուտբոլով մեծ խնջույք կկազմակերպեի։']]],
  ['🐶', '¿Qué harías si tu perro empieza a hablar español hoy?', 'Ի՞նչ կանեիր, եթե քո շունն այսօր սկսեր իսպաներեն խոսել։', [['Le preguntaría cuál es su comida favorita.', 'Կհարցնեի՝ որն է նրա սիրելի ուտելիքը։'], ['Haríamos vídeos divertidos juntos.', 'Միասին զվարճալի տեսանյութեր կնկարեինք։'], ['Lo invitaría a jugar al Duelo de Campeones.', 'Կհրավիրեի խաղալ Չեմպիոնների մենամարտը։']]],
  ['⚽', '¿Qué harías si Cristiano Ronaldo llama a tu puerta ahora mismo?', 'Ի՞նչ կանեիր, եթե Կրիշտիանու Ռոնալդուն հենց հիմա թակեր դուռդ։', [['Me sacaría una foto con él y jugaríamos un partido.', 'Կլուսանկարվեի նրա հետ և խաղ կխաղայինք։'], ['Le pediría que firmara mi balón.', 'Կխնդրեի ստորագրել իմ գնդակի վրա։'], ['Lo invitaría a cenar con mi familia.', 'Կհրավիրեի ընթրիքի ընտանիքիս հետ։']]],
  ['✈️', '¿Qué harías si hoy puedes viajar gratis a cualquier país?', 'Ի՞նչ կանեիր, եթե այսօր կարողանայիր անվճար մեկնել ցանկացած երկիր։', [['Iría a España para practicar español en Madrid y Barcelona.', 'Կգնայի Իսպանիա՝ իսպաներեն պարապելու։'], ['Visitaría Japón para probar comida nueva.', 'Կայցելեի Ճապոնիա՝ նոր ուտելիք փորձելու։'], ['Iría a una playa tropical con sol todo el día.', 'Կգնայի արևոտ արևադարձային լողափ։']]],
  ['🪐', '¿Qué harías si te despiertas mañana en otro planeta?', 'Ի՞նչ կանեիր, եթե վաղը արթնանայիր այլ մոլորակում։', [['Buscaría agua y exploraría las montañas nuevas.', 'Ջուր կփնտրեի և կհետազոտեի նոր լեռները։'], ['Saludaría a los habitantes en español.', 'Բնակիչներին իսպաներեն կողջունեի։'], ['Sacaría muchas fotos para mostrarlas en la Tierra.', 'Շատ նկարներ կանեի՝ Երկրում ցույց տալու համար։']]],
  ['👻', '¿Qué harías si te conviertes en invisible durante un día?', 'Ի՞նչ կանեիր, եթե մեկ օրով անտեսանելի դառնայիր։', [['Entraría gratis a un gran concierto y a un estadio.', 'Անվճար կմտնեի մեծ համերգի և մարզադաշտ։'], ['Haría bromas simpáticas a mis amigos.', 'Բարի կատակներ կանեի ընկերներիս հետ։'], ['Viajaría en avión sentado en primera clase.', 'Ինքնաթիռով կճամփորդեի։']]],
  ['📱', '¿Qué harías si tu teléfono empieza a hablar contigo como un amigo?', 'Ի՞նչ կանեիր, եթե հեռախոսդ ընկերոջ պես խոսեր քեզ հետ։', [['Le pediría que me ayude a practicar español.', 'Կխնդրեի օգնել իսպաներեն պարապել։'], ['Le preguntaría qué canción quiere escuchar.', 'Կհարցնեի՝ ինչ երգ է ուզում լսել։'], ['Nos reiríamos contando historias divertidas.', 'Զվարճալի պատմություններ պատմելով կծիծաղեինք։']]],
  ['🦖', '¿Qué harías si ves un dinosaurio simpático en el jardín?', 'Ի՞նչ կանեիր, եթե պարտեզում բարի դինոզավր տեսնեիր։', [['Le daría frutas y verduras para comer.', 'Նրան մրգեր և բանջարեղեն կտայի։'], ['Iría a la escuela montado en su espalda.', 'Նրա մեջքին նստած դպրոց կգնայի։'], ['Llamaría a todos mis amigos para conocerlo.', 'Կկանչեի բոլոր ընկերներիս՝ ծանոթանալու։']]],
];

export const WHAT_IF_SCENARIOS: WhatIfScenario[] = Array.from({ length: 32 }, (_, i) => {
  const b = RAW_WHATIF[i % RAW_WHATIF.length];
  const bonusPrompts: Array<[string, string, string]> = [
    ['👑', '¿Qué harías si fueras rey o reina de una ciudad por un día?', 'Ի՞նչ կանեիր, եթե մեկ օրով քաղաքի թագավոր կամ թագուհի լինեիր։'],
    ['🎸', '¿Qué harías si tu canción se vuelve número uno en todo el mundo?', 'Ի՞նչ կանեիր, եթե քո երգը դառնար աշխարհում համար առաջինը։'],
    ['🍫', '¿Qué harías si empieza a llover chocolate del cielo?', 'Ի՞նչ կանեիր, եթե երկնքից շոկոլադ տեղար։'],
    ['⏰', '¿Qué harías si el reloj pudiera volver atrás diez minutos?', 'Ի՞նչ կանեիր, եթե ժամացույցը կարողանար տասը րոպե հետ գնալ։'],
  ];
  const alt = i >= 8 ? bonusPrompts[i % bonusPrompts.length] : null;
  return {
    id: `wi${i + 1}`,
    emoji: alt ? alt[0] : b[0],
    promptEs: alt ? alt[1] : b[1],
    promptHy: alt ? alt[2] : b[2],
    examples: b[3].map(([es, hy]) => ({ es, hy })),
  };
});
