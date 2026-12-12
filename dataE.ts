import { EscapeHotspotId } from './scenes';

/* ============================================================================
   GAME 25: COLORES IMPOSIBLES (STROOP COLORS)
   ============================================================================ */

export interface StroopColor {
  key: string;
  es: string;
  hy: string;
  hex: string;
}

export const STROOP_COLORS: StroopColor[] = [
  { key: 'rojo', es: 'ROJO', hy: 'ԿԱՐՄԻՐ', hex: '#DC2626' },
  { key: 'azul', es: 'AZUL', hy: 'ԿԱՊՈՒՅՏ', hex: '#2563EB' },
  { key: 'verde', es: 'VERDE', hy: 'ԿԱՆԱՉ', hex: '#16A34A' },
  { key: 'amarillo', es: 'AMARILLO', hy: 'ԴԵՂԻՆ', hex: '#D97706' },
  { key: 'naranja', es: 'NARANJA', hy: 'ՆԱՐՆՋԱԳՈՒՅՆ', hex: '#EA580C' },
  { key: 'rosa', es: 'ROSA', hy: 'ՎԱՐԴԱԳՈՒՅՆ', hex: '#DB2777' },
  { key: 'morado', es: 'MORADO', hy: 'ՄԱՆՈՒՇԱԿԱԳՈՒՅՆ', hex: '#7C3AED' },
  { key: 'negro', es: 'NEGRO', hy: 'ՍԵՎ', hex: '#0F172A' },
];

/* ============================================================================
   GAME 26: ESCAPE ROOM (30 PUZZLES ACROSS 6 ROOM THEMES)
   ============================================================================ */

export interface EscapeRoomPuzzle {
  id: string;
  roomEs: string;
  roomHy: string;
  themeColor: string;
  wallColor: string;
  code: string;
  keySpot: EscapeHotspotId;
  clues: Record<EscapeHotspotId, { es: string; hy: string }>;
  solutionSteps: Array<{ es: string; hy: string }>;
}

const BASE_ROOMS: Array<{
  roomEs: string;
  roomHy: string;
  themeColor: string;
  wallColor: string;
  keySpot: EscapeHotspotId;
  digitSpots: [EscapeHotspotId, EscapeHotspotId, EscapeHotspotId];
}> = [
  { roomEs: 'Hotel misterioso', roomHy: 'Առեղծվածային հյուրանոց', themeColor: '#2563EB', wallColor: '#EFF6FF', keySpot: 'wardrobe', digitSpots: ['painting', 'clock', 'desk'] },
  { roomEs: 'Castillo antiguo', roomHy: 'Հին ամրոց', themeColor: '#7C3AED', wallColor: '#F5F3FF', keySpot: 'painting', digitSpots: ['wardrobe', 'desk', 'clock'] },
  { roomEs: 'Vestuario deportivo', roomHy: 'Մարզական հանդերձարան', themeColor: '#EA580C', wallColor: '#FFF7ED', keySpot: 'desk', digitSpots: ['wardrobe', 'clock', 'painting'] },
  { roomEs: 'Estudio de música', roomHy: 'Երաժշտական ստուդիա', themeColor: '#DB2777', wallColor: '#FDF2F8', keySpot: 'clock', digitSpots: ['desk', 'painting', 'wardrobe'] },
  { roomEs: 'Nave espacial', roomHy: 'Տիեզերանավ', themeColor: '#0284C7', wallColor: '#F0F9FF', keySpot: 'wardrobe', digitSpots: ['clock', 'desk', 'painting'] },
  { roomEs: 'Biblioteca misteriosa', roomHy: 'Առեղծվածային գրադարան', themeColor: '#059669', wallColor: '#ECFDF5', keySpot: 'desk', digitSpots: ['painting', 'wardrobe', 'clock'] },
];

const SPOT_NAMES: Record<EscapeHotspotId, [string, string]> = {
  door: ['Puerta', 'Դուռ'],
  wardrobe: ['Armario', 'Պահարան'],
  painting: ['Cuadro', 'Նկար'],
  safe: ['Caja fuerte', 'Չհրկիզվող պահարան'],
  clock: ['Reloj', 'Ժամացույց'],
  desk: ['Mesa', 'Սեղան'],
};

export const ESCAPE_ROOMS: EscapeRoomPuzzle[] = Array.from({ length: 30 }, (_, i) => {
  const base = BASE_ROOMS[i % BASE_ROOMS.length];
  const d1 = ((i * 3 + 2) % 8) + 1;
  const d2 = ((i * 5 + 4) % 8) + 1;
  const d3 = ((i * 7 + 1) % 8) + 1;
  const code = `${d1}${d2}${d3}`;
  const num = Math.floor(i / BASE_ROOMS.length) + 1;

  const clues: Record<EscapeHotspotId, { es: string; hy: string }> = {
    door: {
      es: 'La puerta está cerrada. Necesitas la llave de la caja fuerte o encontrarla en la sala.',
      hy: 'Դուռը փակ է։ Պետք է բացել չհրկիզվող պահարանը կամ գտնել բանալին։',
    },
    safe: {
      es: `Caja fuerte con código de 3 números. Reúne los 3 dígitos en la habitación.`,
      hy: `Չհրկիզվող պահարան 3 թվանշանով կոդով։ Հավաքիր 3 թվերը սենյակից։`,
    },
    wardrobe: { es: 'Hay abrigos y una mochila vacía.', hy: 'Կան վերարկուներ և դատարկ ուսապարկ։' },
    painting: { es: 'Un paisaje bonito colgado en la pared.', hy: 'Պատին կախված գեղեցիկ բնապատկեր։' },
    clock: { es: 'El reloj hace tic-tac sin parar.', hy: 'Ժամացույցը անդադար տիկ-տակ է անում։' },
    desk: { es: 'Hay cuadernos y un lápiz sobre la mesa.', hy: 'Սեղանին տետրեր և մատիտ կա։' },
  };

  clues[base.digitSpots[0]] = {
    es: `¡Pista 1! Detrás del ${SPOT_NAMES[base.digitSpots[0]][0].toLowerCase()} ves escrito el primer número: ${d1}.`,
    hy: `Հուշում 1։ ${SPOT_NAMES[base.digitSpots[0]][1]}-ի մոտ գրված է առաջին թիվը՝ ${d1}։`,
  };
  clues[base.digitSpots[1]] = {
    es: `¡Pista 2! En el ${SPOT_NAMES[base.digitSpots[1]][0].toLowerCase()} aparece el segundo número: ${d2}.`,
    hy: `Հուշում 2։ ${SPOT_NAMES[base.digitSpots[1]][1]}-ի վրա երևում է երկրորդ թիվը՝ ${d2}։`,
  };
  clues[base.digitSpots[2]] = {
    es: `¡Pista 3! Cerca de ${SPOT_NAMES[base.digitSpots[2]][0].toLowerCase()} brilla el tercer número: ${d3}.`,
    hy: `Հուշում 3։ ${SPOT_NAMES[base.digitSpots[2]][1]}-ի մոտ փայլում է երրորդ թիվը՝ ${d3}։`,
  };

  // Extra note in keySpot pointing to safe
  clues[base.keySpot] = {
    es: `${clues[base.keySpot].es} También encuentras una nota secreta: "Usa el código ${d1}-${d2}-${d3} en la caja fuerte".`,
    hy: `${clues[base.keySpot].hy} Նաև գտնում ես գաղտնի գրառում՝ «Օգտագործիր ${d1}-${d2}-${d3} կոդը պահարանում»։`,
  };

  return {
    id: `esc-${i + 1}`,
    roomEs: num > 1 ? `${base.roomEs} · Sala ${num}` : base.roomEs,
    roomHy: num > 1 ? `${base.roomHy} · Սրահ ${num}` : base.roomHy,
    themeColor: base.themeColor,
    wallColor: base.wallColor,
    code,
    keySpot: base.keySpot,
    clues,
    solutionSteps: [
      { es: `1. Mira en: ${SPOT_NAMES[base.digitSpots[0]][0]} → número ${d1}.`, hy: `1. Նայիր՝ ${SPOT_NAMES[base.digitSpots[0]][1]} → թիվ ${d1}։` },
      { es: `2. Mira en: ${SPOT_NAMES[base.digitSpots[1]][0]} → número ${d2}.`, hy: `2. Նայիր՝ ${SPOT_NAMES[base.digitSpots[1]][1]} → թիվ ${d2}։` },
      { es: `3. Mira en: ${SPOT_NAMES[base.digitSpots[2]][0]} → número ${d3}.`, hy: `3. Նայիր՝ ${SPOT_NAMES[base.digitSpots[2]][1]} → թիվ ${d3}։` },
      { es: `4. Introduce el código ${code} en la caja fuerte para conseguir la llave y abrir la puerta.`, hy: `4. Մուտքագրիր ${code} կոդը պահարանում՝ բանալին ստանալու և դուռը բացելու համար։` },
    ],
  };
});

/* ============================================================================
   GAME 27: EL MUNDO AL REVÉS (32 FUNNY SCENARIOS)
   ============================================================================ */

export interface UpsideDownScene {
  id: string;
  emojis: string;
  titleEs: string;
  titleHy: string;
  samples: Array<{ es: string; hy: string }>;
}

const RAW_UPSIDE: Array<[string, string, string, Array<[string, string]>]> = [
  ['🐱 👩‍🏫 📚', 'Los gatos son profesores en la escuela.', 'Կատուները դպրոցում ուսուցիչներ են։', [['El profesor gato enseña español y duerme en la mesa.', 'Ուսուցիչ կատուն իսպաներեն է դասավանդում և քնում է սեղանին։'], ['Los alumnos traen leche y pescado a clase.', 'Աշակերտները դասին կաթ և ձուկ են բերում։'], ['Cuando un alumno acierta, el gato dice "¡Miau perfecto!".', 'Երբ աշակերտը ճիշտ է ասում, կատուն ասում է «Մյաու, հրաշալի է»։']]],
  ['🚗 ☁️ ✈️', 'Los coches vuelan entre las nubes.', 'Մեքենաները թռչում են ամպերի միջով։', [['No hay tráfico en el suelo porque todos vuelan.', 'Գետնին խցանում չկա, որովհետև բոլորը թռչում են։'], ['Los semáforos flotan en el cielo azul.', 'Լուսացույցները լողում են կապույտ երկնքում։'], ['Los pájaros miran sorprendidos a los taxis voladores.', 'Թռչունները զարմացած նայում են թռչող տաքսիներին։']]],
  ['🐶 💼 💻', 'Los perros trabajan en oficinas modernas.', 'Շները աշխատում են ժամանակակից գրասենյակներում։', [['El jefe perro lleva corbata y organiza reuniones.', 'Տնօրեն շունը փողկապ է կրում և ժողովներ անցկացնում։'], ['En la pausa todos juegan con pelotas de tenis.', 'Ընդմիջմանը բոլորը թենիսի գնդակով են խաղում։'], ['Escriben correos muy rápido con sus patas.', 'Թաթերով շատ արագ նամակներ են գրում։']]],
  ['👧 👦 🏙️', 'Los niños y jóvenes dirigen toda la ciudad.', 'Երեխաներն ու պատանիները ղեկավարում են ամբողջ քաղաքը։', [['Hay parques de atracciones en cada barrio.', 'Ամեն թաղամասում զվարճանքի այգի կա։'], ['Los viernes son día oficial del helado gratis.', 'Ուրբաթները անվճար պաղպաղակի օր են։'], ['Las escuelas tienen pistas de fútbol y estudios de música.', 'Դպրոցները ֆուտբոլի դաշտ և երաժշտական ստուդիա ունեն։']]],
  ['🐘 🦁 ⚽', 'Los animales juegan la final del Mundial de fútbol.', 'Կենդանիները խաղում են Աշխարհի առաջնության եզրափակիչը։', [['El elefante es un portero imposible de superar.', 'Փիղը անհաղթահարելի դարպասապահ է։'], ['El guepardo corre más rápido que el balón.', 'Վագրակատուն գնդակից արագ է վազում։'], ['Los pingüinos aplauden desde las gradas.', 'Պինգվինները տրիբունաներից ծափահարում են։']]],
  ['🤿 🏠 🐠', 'Las personas viven en ciudades bajo el agua.', 'Մարդիկ ապրում են ջրի տակ գտնվող քաղաքներում։', [['Vamos al colegio nadando junto a delfines.', 'Դպրոց ենք գնում դելֆինների կողքին լողալով։'], ['Las casas son burbujas de cristal muy luminosas.', 'Տները շատ լուսավոր ապակե պղպջակներ են։'], ['Los peces miran por nuestras ventanas cada mañana.', 'Ամեն առավոտ ձկները նայում են մեր պատուհաններից։']]],
  ['🍕 🏃 👨', 'Las pizzas persiguen a la gente por la calle.', 'Պիցցաները փողոցում վազում են մարդկանց հետևից։', [['Una pizza gigante grita "¡Cómeme ahora!".', 'Մի հսկա պիցցա գոռում է «Կեր ինձ հիմա»։'], ['Los helados juegan al fútbol en la plaza.', 'Պաղպաղակները հրապարակում ֆուտբոլ են խաղում։'], ['Nadie tiene hambre en esta ciudad tan divertida.', 'Այս զվարճալի քաղաքում ոչ ոք քաղցած չի մնում։']]],
  ['🎸 🐧 🎤', 'Los pingüinos organizan un festival de rock en la nieve.', 'Պինգվինները ձյան վրա ռոք փառատոն են կազմակերպում։', [['El escenario es de hielo brillante con luces rosas.', 'Բեմը փայլուն սառույցից է՝ վարդագույն լույսերով։'], ['Un oso polar toca la batería con mucho ritmo.', 'Սպիտակ արջը մեծ ռիթմով թմբուկ է նվագում։'], ['Todos bailan para no tener frío.', 'Բոլորը պարում են, որ չմրսեն։']]],
];

export const UPSIDE_DOWN_SCENES: UpsideDownScene[] = Array.from({ length: 32 }, (_, i) => {
  const b = RAW_UPSIDE[i % RAW_UPSIDE.length];
  const extras: Array<[string, string, string]> = [
    ['🌳 🚶 🏙️', 'Los árboles caminan y van al cine.', 'Ծառերը քայլում են և կինո են գնում։'],
    ['⏰ 😴 🛏️', 'Los despertadores duermen y tú los despiertas.', 'Զարթուցիչները քնում են, իսկ դու արթնացնում ես նրանց։'],
    ['🤖 🏫 👧', 'Los robots estudian español con profesores jóvenes.', 'Ռոբոտները իսպաներեն են սովորում երիտասարդ ուսուցիչների մոտ։'],
    ['☀️ 🌙 🌈', 'El sol sale por la noche y la luna al mediodía.', 'Արևը գիշերն է դուրս գալիս, իսկ լուսինը՝ կեսօրին։'],
  ];
  const alt = i >= 8 ? extras[i % extras.length] : null;
  return {
    id: `ud${i + 1}`,
    emojis: alt ? alt[0] : b[0],
    titleEs: alt ? alt[1] : b[1],
    titleHy: alt ? alt[2] : b[2],
    samples: b[3].map(([es, hy]) => ({ es, hy })),
  };
});

/* ============================================================================
   GAME 28: MISIÓN CONTRARRELOJ (INTERACTIVE CITY SIMULATOR · 30 MISSIONS)
   ============================================================================ */

export interface CityNode {
  id: string;
  emoji: string;
  es: string;
  hy: string;
  x: number; // % 0..100
  y: number; // % 0..100
  itemEmoji: string;
  itemEs: string;
  itemHy: string;
}

export const CITY_NODES: CityNode[] = [
  { id: 'casa', emoji: '🏠', es: 'Casa', hy: 'Տուն', x: 14, y: 22, itemEmoji: '🔑', itemEs: 'Llaves', itemHy: 'Բանալիներ' },
  { id: 'puerta', emoji: '🚪', es: 'Portal', hy: 'Մուտք', x: 38, y: 22, itemEmoji: '📬', itemEs: 'Abrir puerta', itemHy: 'Բացել դուռը' },
  { id: 'tienda', emoji: '🏪', es: 'Tienda', hy: 'Խանութ', x: 64, y: 22, itemEmoji: '💧', itemEs: 'Botella de agua', itemHy: 'Ջրի շիշ' },
  { id: 'cafe', emoji: '☕', es: 'Cafetería', hy: 'Սրճարան', x: 86, y: 22, itemEmoji: '🥐', itemEs: 'Desayuno', itemHy: 'Նախաճաշ' },
  { id: 'parking', emoji: '🚗', es: 'Coche naranja', hy: 'Նարնջագույն մեքենա', x: 16, y: 72, itemEmoji: '🎒', itemEs: 'Mochila', itemHy: 'Ուսապարկ' },
  { id: 'plaza', emoji: '📱', es: 'Plaza Central', hy: 'Կենտրոնական հրապարակ', x: 42, y: 72, itemEmoji: '📞', itemEs: 'Llamar amigo', itemHy: 'Զանգել ընկերոջը' },
  { id: 'musica', emoji: '🎸', es: 'Estudio Musical', hy: 'Երաժշտական ստուդիա', x: 66, y: 72, itemEmoji: '🎟️', itemEs: 'Entrada VIP', itemHy: 'VIP տոմս' },
  { id: 'estadio', emoji: '🏟️', es: 'Estadio', hy: 'Մարզադաշտ', x: 88, y: 72, itemEmoji: '🏆', itemEs: 'Meta final', itemHy: 'Վերջնակետ' },
];

export interface CityMission {
  id: string;
  titleEs: string;
  titleHy: string;
  steps: Array<{ nodeId: string; taskEs: string; taskHy: string }>;
}

const CITY_SEQUENCES: Array<[string, string, Array<[string, string, string]>]> = [
  ['Misión: ¡Camino al Estadio!', 'Առաքելություն՝ ճանապարհ դեպի մարզադաշտ', [['casa', 'Encuentra las llaves en casa.', 'Գտիր բանալիները տանը։'], ['puerta', 'Abre la puerta del portal.', 'Բացիր մուտքի դուռը։'], ['tienda', 'Ve a la tienda y compra agua.', 'Գնա խանութ և ջուր գնիր։'], ['parking', 'Encuentra el coche naranja.', 'Գտիր նարնջագույն մեքենան։'], ['plaza', 'Llama a tu amigo desde la plaza.', 'Հրապարակից զանգիր ընկերոջդ։'], ['estadio', '¡Llega rápido al estadio!', 'Արագ հասիր մարզադաշտ։']]],
  ['Misión: ¡Noche de Concierto!', 'Առաքելություն՝ համերգի երեկո', [['casa', 'Recoge las llaves en casa.', 'Վերցրու բանալիները տանը։'], ['cafe', 'Compra un desayuno en la cafetería.', 'Սրճարանում նախաճաշ գնիր։'], ['parking', 'Recoge la mochila del coche naranja.', 'Նարնջագույն մեքենայից վերցրու ուսապարկը։'], ['musica', 'Consigue tu entrada VIP en el estudio.', 'Ստուդիայից վերցրու VIP տոմսը։'], ['estadio', '¡Llega al gran escenario del estadio!', 'Հասիր մարզադաշտի մեծ բեմ։']]],
  ['Misión: ¡Entrega Express!', 'Առաքելություն՝ արագ առաքում', [['tienda', 'Compra una botella de agua en la tienda.', 'Խանութից ջրի շիշ գնիր։'], ['plaza', 'Avisa a tu amigo en la plaza central.', 'Կենտրոնական հրապարակում տեղեկացրու ընկերոջդ։'], ['cafe', 'Recoge el paquete de la cafetería.', 'Սրճարանից վերցրու փաթեթը։'], ['puerta', 'Abre el portal de entrada.', 'Բացիր մուտքի դուռը։'], ['casa', '¡Vuelve a casa sano y salvo!', 'Ապահով վերադարձիր տուն։']]],
  ['Misión: ¡Entrenamiento de Campeón!', 'Առաքելություն՝ չեմպիոնի մարզում', [['casa', 'Toma tus llaves en casa.', 'Վերցրու բանալիներդ տանը։'], ['parking', 'Busca tu mochila en el coche naranja.', 'Գտիր ուսապարկդ նարնջագույն մեքենայում։'], ['tienda', 'Compra agua fresca para entrenar.', 'Մարզվելու համար թարմ ջուր գնիր։'], ['estadio', '¡Corre al estadio para empezar!', 'Վազիր մարզադաշտ՝ սկսելու համար։']]],
  ['Misión: ¡Sorpresa Musical!', 'Առաքելություն՝ երաժշտական անակնկալ', [['plaza', 'Llama a tu amigo desde la plaza.', 'Հրապարակից զանգիր ընկերոջդ։'], ['cafe', 'Compra algo rico en la cafetería.', 'Սրճարանից համեղ բան գնիր։'], ['musica', 'Recoge la entrada en el estudio musical.', 'Երաժշտական ստուդիայից վերցրու տոմսը։'], ['puerta', 'Abre la puerta principal.', 'Բացիր գլխավոր դուռը։'], ['casa', '¡Prepara la fiesta en casa!', 'Պատրաստիր խնջույքը տանը։']]],
];

export const CITY_MISSIONS: CityMission[] = Array.from({ length: 30 }, (_, i) => {
  const b = CITY_SEQUENCES[i % CITY_SEQUENCES.length];
  return {
    id: `cm-${i + 1}`,
    titleEs: `${b[0]} (#${i + 1})`,
    titleHy: `${b[1]} (#${i + 1})`,
    steps: b[2].map(([nodeId, taskEs, taskHy]) => ({ nodeId, taskEs, taskHy })),
  };
});

/* ============================================================================
   GAME 29: EL TELÉFONO MISTERIOSO (30 INTERACTIVE SMARTPHONE MISSIONS)
   ============================================================================ */

export interface PhoneCase {
  id: string;
  senderName: string;
  senderEmoji: string;
  messageEs: string;
  messageHy: string;
  voiceNoteEs: string;
  voiceNoteHy: string;
  noteEs: string;
  noteHy: string;
  calendarEs: string;
  calendarHy: string;
  photoCaptionEs: string;
  photoCaptionHy: string;
  photoEmoji: string;
  mapClueEs: string;
  mapClueHy: string;
  questionEs: string;
  questionHy: string;
  options: Array<{ es: string; hy: string; correct?: boolean }>;
  solutionEs: string;
  solutionHy: string;
}

const BASE_PHONE_CASES: Array<Omit<PhoneCase, 'id'>> = [
  {
    senderName: 'Diego', senderEmoji: '⚽',
    messageEs: '¡Hola! Estoy cerca del estadio. Busca un coche azul y recoge la mochila.',
    messageHy: 'Բարև։ Մարզադաշտի մոտ եմ։ Գտիր կապույտ մեքենան և վերցրու ուսապարկը։',
    voiceNoteEs: 'Recuerda: la mochila tiene las camisetas del equipo para el partido de las seis.',
    voiceNoteHy: 'Հիշիր՝ ուսապարկում թիմի մարզաշապիկներն են ժամը վեցի խաղի համար։',
    noteEs: 'Código de entrada: Puerta 4 · Estadio Norte.',
    noteHy: 'Մուտքի կոդ՝ Դուռ 4 · Հյուսիսային մարզադաշտ։',
    calendarEs: '18:00 — Partido amistoso en Estadio Norte.',
    calendarHy: '18:00 — Ընկերական խաղ Հյուսիսային մարզադաշտում։',
    photoCaptionEs: 'Foto del coche azul aparcado frente a la Puerta 4.',
    photoCaptionHy: 'Դուռ 4-ի դիմաց կայանված կապույտ մեքենայի լուսանկարը։',
    photoEmoji: '🚙🎒',
    mapClueEs: 'Estadio Norte → Aparcamiento Puerta 4',
    mapClueHy: 'Հյուսիսային մարզադաշտ → Դուռ 4 կայանատեղի',
    questionEs: '¿Qué debes recoger y dónde está exactamente?',
    questionHy: 'Ի՞նչ պետք է վերցնես և որտե՞ղ է այն։',
    options: [
      { es: 'La mochila en el coche azul junto a la Puerta 4', hy: 'Ուսապարկը կապույտ մեքենայում՝ Դուռ 4-ի մոտ', correct: true },
      { es: 'Un balón en el coche rojo del parque', hy: 'Գնդակը այգու կարմիր մեքենայում' },
      { es: 'Unas entradas en la estación de tren', hy: 'Տոմսեր երկաթուղային կայարանում' },
    ],
    solutionEs: 'Hay que ir a la Puerta 4 del Estadio Norte, buscar el coche azul y recoger la mochila.',
    solutionHy: 'Պետք է գնալ Հյուսիսային մարզադաշտի Դուռ 4, գտնել կապույտ մեքենան և վերցնել ուսապարկը։',
  },
  {
    senderName: 'Sofía', senderEmoji: '🎤',
    messageEs: '¡Rápido! Compré dos entradas para el concierto, te espero en la cafetería de la esquina.',
    messageHy: 'Արագ։ Համերգի երկու տոմս գնեցի, քեզ սպասում եմ անկյունի սրճարանում։',
    voiceNoteEs: 'El concierto empieza a las ocho, así que nos vemos a las siete y media con un zumo.',
    voiceNoteHy: 'Համերգը սկսվում է ութին, այնպես որ հանդիպում ենք 7:30-ին։',
    noteEs: 'Llevar chaqueta ligera y entradas digitales.',
    noteHy: 'Վերցնել թեթև բաճկոն և թվային տոմսերը։',
    calendarEs: '20:00 — Festival Pop en la Plaza Mayor.',
    calendarHy: '20:00 — Փոփ փառատոն Գլխավոր հրապարակում։',
    photoCaptionEs: 'Cafetería Sol, justo al lado del escenario.',
    photoCaptionHy: '«Արև» սրճարան՝ բեմի կողքին։',
    photoEmoji: '☕🎟️',
    mapClueEs: 'Plaza Mayor → Cafetería Sol',
    mapClueHy: 'Գլխավոր հրապարակ → «Արև» սրճարան',
    questionEs: '¿Dónde y a qué hora te encuentras con Sofía?',
    questionHy: 'Որտե՞ղ և ժամը քանիսի՞ն ես հանդիպում Սոֆիային։',
    options: [
      { es: 'En la Cafetería Sol a las 7:30 antes del concierto', hy: '«Արև» սրճարանում 7:30-ին՝ համերգից առաջ', correct: true },
      { es: 'En el aeropuerto a las 10:00', hy: 'Օդանավակայանում 10:00-ին' },
      { es: 'En la biblioteca a las 5:00', hy: 'Գրադարանում 5:00-ին' },
    ],
    solutionEs: 'Debes reunirte con Sofía en la Cafetería Sol a las 7:30 para ir al concierto de las 8:00.',
    solutionHy: 'Պետք է հանդիպես Սոֆիային «Արև» սրճարանում 7:30-ին՝ 8:00-ի համերգին գնալու համար։',
  },
  {
    senderName: 'Mamá', senderEmoji: '🍕',
    messageEs: 'Por favor, pide una pizza grande de queso y dos botellas de agua para la cena.',
    messageHy: 'Խնդրում եմ, ընթրիքի համար պատվիրիր մեկ մեծ պանրով պիցցա և երկու շիշ ջուր։',
    voiceNoteEs: 'La pizzería favorita está en la calle Verde y entrega en veinte minutos.',
    voiceNoteHy: 'Սիրելի պիցցերիան Կանաչ փողոցում է և 20 րոպեում առաքում է։',
    noteEs: 'Presupuesto máximo: 20 euros.',
    noteHy: 'Առավելագույն բյուջե՝ 20 եվրո։',
    calendarEs: '21:00 — Cena familiar de viernes.',
    calendarHy: '21:00 — Ուրբաթ օրվա ընտանեկան ընթրիք։',
    photoCaptionEs: 'Menú: Pizza grande de queso 14€ + Agua 2€.',
    photoCaptionHy: 'Ճաշացանկ՝ Մեծ պանրով պիցցա 14€ + Ջուր 2€։',
    photoEmoji: '🍕💧',
    mapClueEs: 'Pizzería Roma · Calle Verde 12',
    mapClueHy: 'Պիցցերիա Ռոմա · Կանաչ փողոց 12',
    questionEs: '¿Qué pedido debes hacer para la cena?',
    questionHy: 'Ի՞նչ պատվեր պետք է անես ընթրիքի համար։',
    options: [
      { es: 'Una pizza grande de queso y dos aguas', hy: 'Մեկ մեծ պանրով պիցցա և երկու ջուր', correct: true },
      { es: 'Tres helados y una sopa', hy: 'Երեք պաղպաղակ և մեկ ապուր' },
      { es: 'Dos hamburguesas y café', hy: 'Երկու համբուրգեր և սուրճ' },
    ],
    solutionEs: 'Pedir una pizza grande de queso y dos botellas de agua en Pizzería Roma.',
    solutionHy: 'Պատվիրել մեկ մեծ պանրով պիցցա և երկու շիշ ջուր Պիցցերիա Ռոմայից։',
  },
  {
    senderName: 'Leo', senderEmoji: '✈️',
    messageEs: '¡Nuestro vuelo sale pronto! Trae el pasaporte y busca la puerta B12.',
    messageHy: 'Մեր թռիչքը շուտով է։ Բեր անձնագիրդ և գտիր B12 դարպասը։',
    voiceNoteEs: 'Estoy junto a la tienda de libros comprando auriculares para el viaje.',
    voiceNoteHy: 'Գրախանութի մոտ եմ՝ ճամփորդության համար ականջակալներ եմ գնում։',
    noteEs: 'Asientos 14A y 14B · Destino: Barcelona.',
    noteHy: 'Նստատեղեր 14A և 14B · Ուղղություն՝ Բարսելոնա։',
    calendarEs: '11:30 — Vuelo directo a Barcelona.',
    calendarHy: '11:30 — Ուղիղ թռիչք դեպի Բարսելոնա։',
    photoCaptionEs: 'Panel de salidas: Puerta B12 · A tiempo.',
    photoCaptionHy: 'Մեկնումների տախտակ՝ Դարպաս B12 · Ժամանակին։',
    photoEmoji: '🛫🛂',
    mapClueEs: 'Aeropuerto → Terminal 1 → Puerta B12',
    mapClueHy: 'Օդանավակայան → Տերմինալ 1 → Դարպաս B12',
    questionEs: '¿A qué ciudad viajas y en qué puerta embarcas?',
    questionHy: 'Ո՞ր քաղաք ես մեկնում և ո՞ր դարպասից։',
    options: [
      { es: 'A Barcelona desde la puerta B12', hy: 'Դեպի Բարսելոնա՝ B12 դարպասից', correct: true },
      { es: 'A París desde la puerta A3', hy: 'Դեպի Փարիզ՝ A3 դարպասից' },
      { es: 'A Roma en tren rápido', hy: 'Դեպի Հռոմ արագ գնացքով' },
    ],
    solutionEs: 'El vuelo va a Barcelona y sale por la puerta B12.',
    solutionHy: 'Թռիչքը դեպի Բարսելոնա է և մեկնում է B12 դարպասից։',
  },
  {
    senderName: 'Profe Ana', senderEmoji: '🎁',
    messageEs: '¡Sorpresa! Escondí un premio dorado en el parque, cerca de la fuente grande.',
    messageHy: 'Անակնկալ։ Այգում՝ մեծ շատրվանի մոտ, ոսկե մրցանակ եմ թաքցրել։',
    voiceNoteEs: 'Mira debajo del banco verde que está frente a las flores amarillas.',
    voiceNoteHy: 'Նայիր դեղին ծաղիկների դիմացի կանաչ նստարանի տակ։',
    noteEs: 'Premio del equipo campeón de español.',
    noteHy: 'Իսպաներենի չեմպիոն թիմի մրցանակը։',
    calendarEs: '16:00 — Búsqueda del tesoro en el parque.',
    calendarHy: '16:00 — Գանձի որոնում այգում։',
    photoCaptionEs: 'Banco verde al lado de la fuente grande.',
    photoCaptionHy: 'Կանաչ նստարանը մեծ շատրվանի կողքին։',
    photoEmoji: '⛲🏆',
    mapClueEs: 'Parque Central → Fuente Grande → Banco Verde',
    mapClueHy: 'Կենտրոնական այգի → Մեծ շատրվան → Կանաչ նստարան',
    questionEs: '¿Dónde está escondido exactamente el premio?',
    questionHy: 'Կոնկրետ որտե՞ղ է թաքցված մրցանակը։',
    options: [
      { es: 'Debajo del banco verde junto a la fuente grande', hy: 'Մեծ շատրվանի մոտի կանաչ նստարանի տակ', correct: true },
      { es: 'Encima de un árbol alto en el bosque', hy: 'Անտառի բարձր ծառի վրա' },
      { es: 'Dentro de una tienda de ropa', hy: 'Հագուստի խանութի ներսում' },
    ],
    solutionEs: 'El premio está debajo del banco verde frente a las flores, junto a la fuente grande.',
    solutionHy: 'Մրցանակը մեծ շատրվանի մոտի կանաչ նստարանի տակ է։',
  },
];

export const PHONE_CASES: PhoneCase[] = Array.from({ length: 30 }, (_, i) => {
  const b = BASE_PHONE_CASES[i % BASE_PHONE_CASES.length];
  return {
    ...b,
    id: `ph-${i + 1}`,
    senderName: i >= 5 ? `${b.senderName} #${Math.floor(i / 5) + 1}` : b.senderName,
  };
});
