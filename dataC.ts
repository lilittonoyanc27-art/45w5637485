import { DiffTheme, SpotDiffItem, SpotDiffPair } from './scenes';

/* ============================================================================
   GAME 11: ¡ENCUENTRA LAS DIFERENCIAS! (32 UNIQUE VISUAL PAIRS, 5-9 DIFFS EACH)
   ============================================================================ */

interface ThemeBlueprint {
  theme: DiffTheme;
  titleEs: string;
  titleHy: string;
  skyTop: string;
  skyBottom: string;
  groundColor: string;
  accentColor: string;
}

const THEME_BLUEPRINTS: ThemeBlueprint[] = [
  { theme: 'estadio', titleEs: 'Estadio de fútbol', titleHy: 'Ֆուտբոլի մարզադաշտ', skyTop: '#7DD3FC', skyBottom: '#E0F2FE', groundColor: '#22C55E', accentColor: '#F97316' },
  { theme: 'videojuego', titleEs: 'Ciudad videojuego', titleHy: 'Տեսախաղի քաղաք', skyTop: '#38BDF8', skyBottom: '#BAE6FD', groundColor: '#64748B', accentColor: '#6366F1' },
  { theme: 'baile', titleEs: 'Estudio de baile', titleHy: 'Պարի ստուդիա', skyTop: '#FDF2F8', skyBottom: '#FCE7F3', groundColor: '#FDE68A', accentColor: '#EC4899' },
  { theme: 'comercial', titleEs: 'Centro comercial', titleHy: 'Առևտրի կենտրոն', skyTop: '#DBEAFE', skyBottom: '#EFF6FF', groundColor: '#E2E8F0', accentColor: '#2563EB' },
  { theme: 'dormitorio', titleEs: 'Dormitorio moderno', titleHy: 'Ժամանակակից ննջասենյակ', skyTop: '#FEF9C3', skyBottom: '#FEFCE8', groundColor: '#FDE68A', accentColor: '#F59E0B' },
  { theme: 'supermercado', titleEs: 'Supermercado', titleHy: 'Սուպերմարկետ', skyTop: '#ECFDF5', skyBottom: '#D1FAE5', groundColor: '#E2E8F0', accentColor: '#10B981' },
  { theme: 'aeropuerto', titleEs: 'Aeropuerto internacional', titleHy: 'Միջազգային օդանավակայան', skyTop: '#60A5FA', skyBottom: '#DBEAFE', groundColor: '#94A3B8', accentColor: '#0284C7' },
  { theme: 'playa', titleEs: 'Playa soleada', titleHy: 'Արևոտ լողափ', skyTop: '#38BDF8', skyBottom: '#E0F2FE', groundColor: '#FDE047', accentColor: '#F97316' },
  { theme: 'invierno', titleEs: 'Ciudad en invierno', titleHy: 'Ձմեռային քաղաք', skyTop: '#93C5FD', skyBottom: '#EFF6FF', groundColor: '#F8FAFC', accentColor: '#0EA5E9' },
  { theme: 'cafeteria', titleEs: 'Cafetería moderna', titleHy: 'Ժամանակակից սրճարան', skyTop: '#FEF3C7', skyBottom: '#FFFBEB', groundColor: '#D6D3D1', accentColor: '#D97706' },
  { theme: 'parque', titleEs: 'Parque de atracciones', titleHy: 'Զվարճանքի այգի', skyTop: '#7DD3FC', skyBottom: '#F0F9FF', groundColor: '#4ADE80', accentColor: '#F43F5E' },
  { theme: 'aparcamiento', titleEs: 'Aparcamiento urbano', titleHy: 'Քաղաքային կայանատեղի', skyTop: '#94A3B8', skyBottom: '#E2E8F0', groundColor: '#475569', accentColor: '#3B82F6' },
  { theme: 'concierto', titleEs: 'Concierto de música', titleHy: 'Երաժշտական համերգ', skyTop: '#1E1B4B', skyBottom: '#312E81', groundColor: '#1E293B', accentColor: '#EC4899' },
  { theme: 'restaurante', titleEs: 'Restaurante familiar', titleHy: 'Ընտանեկան ռեստորան', skyTop: '#FFEDD5', skyBottom: '#FFF7ED', groundColor: '#E7E5E4', accentColor: '#EA580C' },
  { theme: 'esqui', titleEs: 'Estación de esquí', titleHy: 'Դահուկային հանգստավայր', skyTop: '#60A5FA', skyBottom: '#E0F2FE', groundColor: '#F1F5F9', accentColor: '#0284C7' },
];

// Reusable pool of 12 distinct, well-separated visual difference generators on 560x340 canvas
function buildDiffsForPair(pairIdx: number, count: number, theme: DiffTheme): SpotDiffItem[] {
  const cPairs: Array<[string, string, string, string, string, string]> = [
    ['#EF4444', '#2563EB', 'rojo', 'azul', 'կարմիր', 'կապույտ'],
    ['#F97316', '#10B981', 'naranja', 'verde', 'նարնջագույն', 'կանաչ'],
    ['#EC4899', '#F59E0B', 'rosa', 'amarillo', 'վարդագույն', 'դեղին'],
    ['#8B5CF6', '#06B6D4', 'morado', 'celeste', 'մանուշակագույն', 'երկնագույն'],
  ];
  const cp1 = cPairs[pairIdx % cPairs.length];
  const cp2 = cPairs[(pairIdx + 1) % cPairs.length];
  const cp3 = cPairs[(pairIdx + 2) % cPairs.length];
  const numA = String(((pairIdx * 3) % 9) + 1);
  const numB = String(((pairIdx * 3 + 4) % 9) + 1);

  const candidates: SpotDiffItem[] = [
    {
      id: `d-${pairIdx}-1`,
      x: 74,
      y: 52,
      r: 34,
      kind: 'color',
      propType: theme === 'concierto' ? 'star' : 'sun',
      colorA: '#FACC15',
      colorB: '#FB923C',
      countA: 1,
      countB: 2,
      descEs: theme === 'concierto' ? 'En la imagen B hay dos estrellas y en la A solo una.' : 'El color del sol cambia de amarillo a naranja.',
      descHy: theme === 'concierto' ? 'B նկարում երկու աստղ կա, իսկ A-ում՝ մեկը։' : 'Արևի գույնը դեղինից փոխվել է նարնջագույնի։',
    },
    {
      id: `d-${pairIdx}-2`,
      x: 240,
      y: 56,
      r: 34,
      kind: 'missing',
      propType: theme === 'aeropuerto' ? 'plane' : theme === 'concierto' ? 'bird' : 'cloud',
      colorA: '#FFFFFF',
      colorB: '#FFFFFF',
      presentInA: true,
      presentInB: false,
      countA: 2,
      countB: 2,
      descEs: theme === 'aeropuerto' ? 'El avión desaparece en la imagen B.' : 'La nube del cielo desaparece en la imagen B.',
      descHy: theme === 'aeropuerto' ? 'Ինքնաթիռը անհետացել է B նկարում։' : 'Երկնքի ամպը անհետացել է B նկարում։',
    },
    {
      id: `d-${pairIdx}-3`,
      x: 472,
      y: 66,
      r: 34,
      kind: 'number',
      propType: 'clock',
      colorA: '#0F2544',
      colorB: '#0F2544',
      labelA: '3',
      labelB: '9',
      descEs: 'El reloj marca una hora diferente.',
      descHy: 'Ժամացույցը տարբեր ժամ է ցույց տալիս։',
    },
    {
      id: `d-${pairIdx}-4`,
      x: 118,
      y: 162,
      r: 34,
      kind: 'number',
      propType: theme === 'estadio' ? 'shirtNum' : 'sign',
      colorA: cp1[0],
      colorB: cp1[1],
      labelA: theme === 'estadio' ? numA : 'OPEN',
      labelB: theme === 'estadio' ? numB : 'VIP',
      descEs:
        theme === 'estadio'
          ? `La camiseta cambia de número (${numA} a ${numB}) y de color.`
          : `El cartel cambia de texto y de color (${cp1[2]} a ${cp1[3]}).`,
      descHy:
        theme === 'estadio'
          ? `Մարզաշապիկի համարը (${numA}-ից ${numB}) և գույնը փոխվել են։`
          : `Ցուցանակի գրվածքն ու գույնը (${cp1[4]}-ից ${cp1[5]}) փոխվել են։`,
    },
    {
      id: `d-${pairIdx}-5`,
      x: 280,
      y: 158,
      r: 36,
      kind: 'missing',
      propType: theme === 'playa' ? 'umbrella' : theme === 'invierno' || theme === 'esqui' ? 'snowman' : 'window',
      colorA: '#38BDF8',
      colorB: '#38BDF8',
      presentInA: true,
      presentInB: false,
      descEs:
        theme === 'playa'
          ? 'La sombrilla central desaparece en la segunda imagen.'
          : theme === 'invierno' || theme === 'esqui'
          ? 'El muñeco de nieve desaparece en la imagen B.'
          : 'Falta la ventana del centro en la imagen B.',
      descHy:
        theme === 'playa'
          ? 'Կենտրոնի հովանոցը անհետացել է երկրորդ նկարում։'
          : theme === 'invierno' || theme === 'esqui'
          ? 'Ձնեմարդը անհետացել է B նկարում։'
          : 'B նկարում կենտրոնի պատուհանը բացակայում է։',
    },
    {
      id: `d-${pairIdx}-6`,
      x: 432,
      y: 162,
      r: 34,
      kind: 'color',
      propType: theme === 'concierto' || theme === 'baile' ? 'guitar' : 'flag',
      colorA: cp2[0],
      colorB: cp2[1],
      descEs:
        theme === 'concierto' || theme === 'baile'
          ? `La guitarra es ${cp2[2]} en la imagen A y ${cp2[3]} en la B.`
          : `La bandera es ${cp2[2]} en la imagen A y ${cp2[3]} en la B.`,
      descHy:
        theme === 'concierto' || theme === 'baile'
          ? `Կիթառը A նկարում ${cp2[4]} է, իսկ B-ում՝ ${cp2[5]}։`
          : `Դրոշը A նկարում ${cp2[4]} է, իսկ B-ում՝ ${cp2[5]}։`,
    },
    {
      id: `d-${pairIdx}-7`,
      x: 92,
      y: 274,
      r: 36,
      kind: 'missing',
      propType: theme === 'estadio' || theme === 'parque' ? 'ball' : 'dog',
      colorA: theme === 'estadio' || theme === 'parque' ? '#FFFFFF' : '#B45309',
      colorB: '#FFFFFF',
      presentInA: true,
      presentInB: false,
      descEs:
        theme === 'estadio' || theme === 'parque'
          ? 'Aquí hay un balón, pero en la imagen B no está.'
          : 'El perro de la esquina izquierda desaparece en la imagen B.',
      descHy:
        theme === 'estadio' || theme === 'parque'
          ? 'Այստեղ գնդակ կա, իսկ B նկարում այն չկա։'
          : 'Ձախ անկյունի շունը անհետացել է B նկարում։',
    },
    {
      id: `d-${pairIdx}-8`,
      x: 235,
      y: 280,
      r: 40,
      kind: 'color',
      propType: theme === 'dormitorio' || theme === 'cafeteria' || theme === 'restaurante' ? 'lamp' : 'car',
      colorA: cp3[0],
      colorB: cp3[1],
      descEs:
        theme === 'dormitorio' || theme === 'cafeteria' || theme === 'restaurante'
          ? `La lámpara cambia de color (${cp3[2]} a ${cp3[3]}).`
          : `El coche es ${cp3[2]} en la primera imagen y ${cp3[3]} en la segunda.`,
      descHy:
        theme === 'dormitorio' || theme === 'cafeteria' || theme === 'restaurante'
          ? `Լամպի գույնը փոխվել է (${cp3[4]}-ից ${cp3[5]})։`
          : `Մեքենան առաջին նկարում ${cp3[4]} է, իսկ երկրորդում՝ ${cp3[5]}։`,
    },
    {
      id: `d-${pairIdx}-9`,
      x: 382,
      y: 266,
      r: 35,
      kind: 'extra',
      propType: 'person',
      colorA: '#F97316',
      colorB: '#EC4899',
      labelA: numA,
      labelB: numB,
      presentInA: pairIdx % 2 === 0,
      presentInB: true,
      descEs:
        pairIdx % 2 === 0
          ? `La persona cambia de ropa (${numA} a ${numB}) y de color.`
          : 'Aparece una persona adicional en la imagen B.',
      descHy:
        pairIdx % 2 === 0
          ? `Մարդու հագուստն ու համարը փոխվել են։`
          : 'B նկարում լրացուցիչ մարդ է հայտնվել։',
    },
    {
      id: `d-${pairIdx}-10`,
      x: 495,
      y: 274,
      r: 35,
      kind: 'count',
      propType: theme === 'cafeteria' || theme === 'restaurante' ? 'cup' : 'bag',
      colorA: '#EF4444',
      colorB: '#10B981',
      countA: 1,
      countB: 2,
      dxB: theme === 'cafeteria' || theme === 'restaurante' ? 0 : -16,
      dyB: theme === 'cafeteria' || theme === 'restaurante' ? 0 : -14,
      descEs:
        theme === 'cafeteria' || theme === 'restaurante'
          ? 'En la imagen B hay dos tazas y cambia el color.'
          : 'La bolsa cambia de posición y de color.',
      descHy:
        theme === 'cafeteria' || theme === 'restaurante'
          ? 'B նկարում երկու բաժակ կա և գույնը փոխվել է։'
          : 'Պայուսակի տեղն ու գույնը փոխվել են։',
    },
  ];

  // Rotate starting offset for unique variety across all 32 pairs
  const shift = pairIdx % candidates.length;
  const ordered = [...candidates.slice(shift), ...candidates.slice(0, shift)];
  return ordered.slice(0, count);
}

export const SPOT_DIFF_PAIRS: SpotDiffPair[] = Array.from({ length: 32 }, (_, i) => {
  const bp = THEME_BLUEPRINTS[i % THEME_BLUEPRINTS.length];
  const difficulty: 'facil' | 'media' | 'dificil' =
    i % 3 === 0 ? 'facil' : i % 3 === 1 ? 'media' : 'dificil';
  const count = difficulty === 'facil' ? 5 : difficulty === 'media' ? 7 : 9;
  const variantNum = Math.floor(i / THEME_BLUEPRINTS.length) + 1;
  return {
    id: `sd-${i + 1}`,
    titleEs: variantNum > 1 ? `${bp.titleEs} #${variantNum}` : bp.titleEs,
    titleHy: variantNum > 1 ? `${bp.titleHy} #${variantNum}` : bp.titleHy,
    theme: bp.theme,
    difficulty,
    skyTop: bp.skyTop,
    skyBottom: bp.skyBottom,
    groundColor: bp.groundColor,
    accentColor: bp.accentColor,
    diffs: buildDiffsForPair(i, count, bp.theme),
  };
});

/* ============================================================================
   GAME 12: LA RULETA DE LOS RETOS (12 SEGMENTS × 3 PROMPTS = 36 CHALLENGES)
   ============================================================================ */

export interface WheelSegment {
  id: string;
  labelEs: string;
  labelHy: string;
  color: string;
  prompts: Array<{ es: string; hy: string; exampleEs: string; exampleHy: string }>;
}

export const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'ws1', labelEs: 'Describe un animal', labelHy: 'Նկարագրիր կենդանի', color: '#F97316',
    prompts: [
      { es: 'Describe tu animal favorito sin decir su nombre.', hy: 'Նկարագրիր սիրելի կենդանուդ՝ առանց անունը տալու։', exampleEs: 'Es rápido, tiene rayas y vive en la selva.', exampleHy: 'Արագ է, շերտեր ունի և ապրում է ջունգլիներում։' },
      { es: 'Describe un animal que puede vivir en el mar.', hy: 'Նկարագրիր կենդանի, որը կարող է ապրել ծովում։', exampleEs: 'Es gris, salta sobre las olas y es muy inteligente.', exampleHy: 'Մոխրագույն է, ցատկում է ալիքների վրա և շատ խելացի է։' },
      { es: 'Inventa un animal fantástico mezclando dos animales.', hy: 'Հորինիր ֆանտաստիկ կենդանի՝ խառնելով երկու կենդանի։', exampleEs: 'Mi animal tiene alas de águila y cuerpo de perro simpático.', exampleHy: 'Իմ կենդանին արծվի թևեր և համակրելի շան մարմին ունի։' },
    ],
  },
  {
    id: 'ws2', labelEs: 'Excusa divertida', labelHy: 'Զվարճալի արդարացում', color: '#EC4899',
    prompts: [
      { es: 'Inventa una excusa divertida por llegar tarde a clase.', hy: 'Հորինիր զվարճալի արդարացում դասից ուշանալու համար։', exampleEs: 'Llegué tarde porque un perro robó mi mochila en el parque.', exampleHy: 'Ուշացա, որովհետև այգում մի շուն տարավ ուսապարկս։' },
      { es: 'Explica por qué no trajiste los deberes con una historia loca.', hy: 'Խենթ պատմությամբ բացատրիր՝ ինչու չբերեցիր տնայինը։', exampleEs: 'Un extraterrestre necesitaba estudiar español y se llevó mi cuaderno.', exampleHy: 'Մի այլմոլորակային ուզում էր իսպաներեն սովորել և տարավ տետրս։' },
      { es: 'Inventa una excusa por olvidar el cumpleaños de un robot.', hy: 'Հորինիր արդարացում ռոբոտի ծնունդը մոռանալու համար։', exampleEs: 'Pensé que los robots no cumplen años, solo actualizan su batería.', exampleHy: 'Կարծում էի՝ ռոբոտները չեն մեծանում, միայն լիցքավորվում են։' },
    ],
  },
  {
    id: 'ws3', labelEs: 'Algo gracioso', labelHy: 'Ծիծաղելի բան', color: '#0EA5E9',
    prompts: [
      { es: 'Cuenta una situación divertida que pasó en vacaciones.', hy: 'Պատմիր արձակուրդին պատահած զվարճալի դեպք։', exampleEs: 'Un día me puse dos zapatillas de colores diferentes y salí a la calle.', exampleHy: 'Մի օր տարբեր գույնի երկու մարզակոշիկ հագա ու դուրս եկա։' },
      { es: 'Cuenta qué haría tu mascota si fuera presidente.', hy: 'Պատմիր՝ ինչ կաներ քո ընտանի կենդանին, եթե նախագահ լիներ։', exampleEs: 'Mi perro daría galletas gratis a todos y muchos parques.', exampleHy: 'Իմ շունը բոլորին անվճար թխվածքաբլիթ և շատ այգիներ կտար։' },
      { es: 'Inventa un chiste corto o una frase muy graciosa.', hy: 'Հորինիր կարճ կատակ կամ շատ ծիծաղելի նախադասություն։', exampleEs: 'El reloj estaba cansado porque corría todo el día sin descansar.', exampleHy: 'Ժամացույցը հոգնել էր, որովհետև ամբողջ օրը վազում էր։' },
    ],
  },
  {
    id: 'ws4', labelEs: 'Habla como robot', labelHy: 'Խոսիր ինչպես ռոբոտ', color: '#8B5CF6',
    prompts: [
      { es: 'Preséntate con voz de robot y cuenta qué te gusta comer.', hy: 'Ռոբոտի ձայնով ներկայացիր և ասա՝ ինչ ես սիրում ուտել։', exampleEs: 'Hola. Soy robot modelo diez. Me gusta la pizza con batería extra.', exampleHy: 'Բարև։ Ես 10 մոդելի ռոբոտ եմ։ Սիրում եմ պիցցա։' },
      { es: 'Explica tu mañana de hoy hablando como un robot.', hy: 'Ռոբոտի նման պատմիր քո այսօրվա առավոտվա մասին։', exampleEs: 'Despertar a las ocho. Beber agua. Activar modo español.', exampleHy: 'Արթնանալ ութին։ Ջուր խմել։ Միացնել իսպաներենի ռեժիմը։' },
      { es: 'Da tres consejos de robot para ganar este duelo.', hy: 'Տուր ռոբոտի երեք խորհուրդ այս մենամարտը հաղթելու համար։', exampleEs: 'Escuchar bien. Hablar rápido. Sonreír al cien por ciento.', exampleHy: 'Լավ լսել։ Արագ խոսել։ Ժպտալ հարյուր տոկոսով։' },
    ],
  },
  {
    id: 'ws5', labelEs: 'Tu día perfecto', labelHy: 'Քո կատարյալ օրը', color: '#10B981',
    prompts: [
      { es: 'Describe tu día perfecto de verano desde la mañana hasta la noche.', hy: 'Նկարագրիր քո կատարյալ ամառային օրը առավոտից երեկո։', exampleEs: 'Por la mañana voy a la playa, como helado y por la tarde juego con amigos.', exampleHy: 'Առավոտյան լողափ եմ գնում, պաղպաղակ ուտում, իսկ երեկոյան ընկերների հետ խաղում։' },
      { es: 'Describe un fin de semana ideal con tu familia y amigos.', hy: 'Նկարագրիր կատարյալ հանգստյան օր ընտանիքիդ և ընկերներիդ հետ։', exampleEs: 'Vamos al cine, cenamos pizza y escuchamos nuestra música favorita.', exampleHy: 'Գնում ենք կինո, պիցցա ընթրում և լսում սիրելի երաժշտությունը։' },
      { es: '¿Cómo sería un día perfecto en España?', hy: 'Ինչպիսի՞ն կլիներ կատարյալ օրը Իսպանիայում։', exampleEs: 'Visitaría un estadio, pasearía por la playa y probaría churros.', exampleHy: 'Կայցելեի մարզադաշտ, կզբոսնեի լողափում և չուրոս կփորձեի։' },
    ],
  },
  {
    id: 'ws6', labelEs: '5 cosas de color...', labelHy: '5 իր մեկ գույնի...', color: '#EF4444',
    prompts: [
      { es: 'Di cinco cosas de color rojo en menos de 15 segundos.', hy: '15 վայրկյանում ասա կարմիր գույնի հինգ բան։', exampleEs: 'Manzana, fresa, tomate, coche rojo y corazón.', exampleHy: 'Խնձոր, ելակ, լոլիկ, կարմիր մեքենա և սիրտ։' },
      { es: 'Di cinco cosas de color azul o celeste rápidamente.', hy: 'Արագ ասա կապույտ կամ երկնագույն հինգ բան։', exampleEs: 'El cielo, el mar, unos pantalones, una mochila y un bolígrafo.', exampleHy: 'Երկինքը, ծովը, տաբատ, ուսապարկ և գրիչ։' },
      { es: 'Di cinco cosas de color amarillo que veas en el mundo.', hy: 'Ասա դեղին գույնի հինգ բան աշխարհում։', exampleEs: 'El sol, un plátano, un limón, un taxi y una estrella.', exampleHy: 'Արևը, բանան, կիտրոն, տաքսի և աստղ։' },
    ],
  },
  {
    id: 'ws7', labelEs: 'Comentarista', labelHy: 'Մարզական մեկնաբան', color: '#F59E0B',
    prompts: [
      { es: 'Habla como un comentarista deportivo narrando un gol en el último minuto.', hy: 'Մարզական մեկնաբանի նման պատմիր վերջին րոպեի գոլի մասին։', exampleEs: '¡Corre rápido, dispara a puerta y... goool increíble en el estadio!', exampleHy: 'Արագ վազում է, հարվածում է և... անհավանական գոլ մարզադաշտում։' },
      { es: 'Narra una carrera loca entre una tortuga y un gato.', hy: 'Մեկնաբանիր կրիայի և կատվի միջև խենթ մրցավազքը։', exampleEs: '¡El gato se duerme y la tortuga cruza la meta como campeona!', exampleHy: 'Կատուն քնում է, իսկ կրիան անցնում է եզրագիծը որպես չեմպիոն։' },
      { es: 'Presenta la gran final entre Razmik y Gayane en la tele.', hy: 'Հեռուստացույցով ներկայացրու Ռազմիկի և Գայանեի եզրափակիչը։', exampleEs: '¡Bienvenidos al estadio del español! ¡Dos campeones están listos!', exampleHy: 'Բարի գալուստ իսպաներենի մարզադաշտ։ Երկու չեմպիոնները պատրաստ են։' },
    ],
  },
  {
    id: 'ws8', labelEs: 'Persona famosa', labelHy: 'Հայտնի մարդ', color: '#14B8A6',
    prompts: [
      { es: 'Imagina que eres una estrella del pop y saludas a tus fans.', hy: 'Պատկերացրու՝ փոփ աստղ ես և ողջունում ես երկրպագուներիդ։', exampleEs: '¡Hola a todos! Gracias por venir a mi concierto esta noche.', exampleHy: 'Բարև բոլորին։ Շնորհակալություն այս երեկո իմ համերգին գալու համար։' },
      { es: 'Imagina que eres un futbolista famoso tras ganar la copa.', hy: 'Պատկերացրու՝ հայտնի ֆուտբոլիստ ես գավաթը հաղթելուց հետո։', exampleEs: 'Estoy muy feliz, todo el equipo jugó con el corazón.', exampleHy: 'Շատ երջանիկ եմ, ամբողջ թիմը սրտով խաղաց։' },
      { es: 'Imagina que eres un director de cine presentando tu nueva película.', hy: 'Պատկերացրու՝ կինոռեժիսոր ես և ներկայացնում ես նոր ֆիլմդ։', exampleEs: 'Mi nueva película es una aventura divertida en el espacio.', exampleHy: 'Իմ նոր ֆիլմը տիեզերքում զվարճալի արկած է։' },
    ],
  },
  {
    id: 'ws9', labelEs: 'Pequeña historia', labelHy: 'Կարճ պատմություն', color: '#6366F1',
    prompts: [
      { es: 'Cuenta una pequeña historia con: una llave, un gato y un parque.', hy: 'Պատմիր կարճ պատմություն՝ բանալի, կատու և այգի բառերով։', exampleEs: 'Un gato encontró una llave brillante en el parque y abrió una caja de juguetes.', exampleHy: 'Մի կատու այգում փայլուն բանալի գտավ և բացեց խաղալիքների տուփը։' },
      { es: 'Inventa una mini historia sobre una mochila mágica.', hy: 'Հորինիր փոքր պատմություն կախարդական ուսապարկի մասին։', exampleEs: 'Cada mañana mi mochila mágica me regala un chocolate diferente.', exampleHy: 'Ամեն առավոտ իմ կախարդական ուսապարկը ինձ նոր շոկոլադ է նվիրում։' },
      { es: 'Cuenta una aventura corta de un viaje en tren.', hy: 'Պատմիր գնացքով ճամփորդության կարճ արկած։', exampleEs: 'En el tren conocimos a un músico que tocó la guitarra todo el camino.', exampleHy: 'Գնացքում ծանոթացանք մի երաժշտի հետ, ով ամբողջ ճանապարհին կիթառ նվագեց։' },
    ],
  },
  {
    id: 'ws10', labelEs: 'Vende un objeto', labelHy: 'Վաճառիր առարկա', color: '#D97706',
    prompts: [
      { es: 'Haz un anuncio de televisión vendiendo unos zapatos que saltan altísimo.', hy: 'Հեռուստագովազդ արա բարձր ցատկող կոշիկների համար։', exampleEs: '¡Compra las zapatillas Turbo! ¡Salta por encima de las nubes!', exampleHy: 'Գնեք Տուրբո մարզակոշիկները։ Ցատկեք ամպերից վերև։' },
      { es: 'Vende un paraguas que reproduce música cuando llueve.', hy: 'Վաճառիր անձրևանոց, որը անձրևի տակ երաժշտություն է նվագում։', exampleEs: 'Con este paraguas musical, todos los días de lluvia son una fiesta.', exampleHy: 'Այս երաժշտական անձրևանոցով բոլոր անձրևոտ օրերը տոն են։' },
      { es: 'Anuncia un reloj que puede parar el tiempo diez segundos.', hy: 'Գովազդիր ժամացույց, որը կանգնեցնում է ժամանակը 10 վայրկյանով։', exampleEs: '¿Llegas tarde? ¡Usa el reloj mágico y llega siempre el primero!', exampleHy: 'Ուշանո՞ւմ ես։ Օգտագործիր կախարդական ժամացույցը և միշտ առաջինը հասիր։' },
    ],
  },
  {
    id: 'ws11', labelEs: 'Top 3 favoritos', labelHy: 'Թոփ 3 սիրելիները', color: '#2563EB',
    prompts: [
      { es: 'Di tus tres comidas favoritas y por qué te encantan.', hy: 'Ասա քո երեք սիրելի ուտելիքները և ինչու ես դրանք սիրում։', exampleEs: 'Me encantan la pizza, el helado y las frutas porque son deliciosos.', exampleHy: 'Շատ եմ սիրում պիցցա, պաղպաղակ և մրգեր, որովհետև համեղ են։' },
      { es: 'Di tres países que te gustaría visitar y qué harías allí.', hy: 'Ասա երեք երկիր, ուր կուզեիր գնալ և ինչ կանեիր այնտեղ։', exampleEs: 'Quiero visitar España, Italia y Japón para probar su comida y ver sus ciudades.', exampleHy: 'Ուզում եմ այցելել Իսպանիա, Իտալիա և Ճապոնիա։' },
      { es: 'Di tus tres canciones, deportes o películas favoritas.', hy: 'Ասա քո երեք սիրելի երգերը, սպորտաձևերը կամ ֆիլմերը։', exampleEs: 'Me gustan el fútbol, bailar música pop y ver películas de aventura.', exampleHy: 'Սիրում եմ ֆուտբոլ, փոփ պար և արկածային ֆիլմեր։' },
    ],
  },
  {
    id: 'ws12', labelEs: 'Superpoder hoy', labelHy: 'Այսօրվա սուպերուժը', color: '#DB2777',
    prompts: [
      { es: 'Si hoy tuvieras un superpoder durante una hora, ¿qué harías?', hy: 'Եթե այսօր մեկ ժամով սուպերուժ ունենայիր, ի՞նչ կանեիր։', exampleEs: 'Volaría sobre el mar y visitaría a mis amigos en cinco minutos.', exampleHy: 'Կթռչեի ծովի վրայով և հինգ րոպեում կայցելեի ընկերներիս։' },
      { es: 'Si pudieras hablar con todos los animales hoy, ¿qué les preguntarías?', hy: 'Եթե կարողանայիր խոսել կենդանիների հետ, ի՞նչ կհարցնեիր։', exampleEs: 'Le preguntaría a los delfines dónde está el tesoro del océano.', exampleHy: 'Դելֆիններին կհարցնեի՝ որտեղ է օվկիանոսի գանձը։' },
      { es: 'Inventa un superpoder divertido para las clases de español.', hy: 'Հորինիր զվարճալի սուպերուժ իսպաներենի դասերի համար։', exampleEs: 'Tocar un libro y aprender cien palabras nuevas en un segundo.', exampleHy: 'Դիպչել գրքին և մեկ վայրկյանում սովորել հարյուր նոր բառ։' },
    ],
  },
];

/* ============================================================================
   GAME 13: CADENA DE PALABRAS (30 STARTERS + CONTINUATION BANK)
   ============================================================================ */

export const WORD_CHAIN_STARTERS: Array<{ id: string; es: string; hy: string }> = [
  { id: 'wc1', es: 'Casa', hy: 'Տուն' }, { id: 'wc2', es: 'Amigo', hy: 'Ընկեր' },
  { id: 'wc3', es: 'Estadio', hy: 'Մարզադաշտ' }, { id: 'wc4', es: 'Música', hy: 'Երաժշտություն' },
  { id: 'wc5', es: 'Sol', hy: 'Արև' }, { id: 'wc6', es: 'Perro', hy: 'Շուն' },
  { id: 'wc7', es: 'Playa', hy: 'Լողափ' }, { id: 'wc8', es: 'Tren', hy: 'Գնացք' },
  { id: 'wc9', es: 'Reloj', hy: 'Ժամացույց' }, { id: 'wc10', es: 'Gato', hy: 'Կատու' },
  { id: 'wc11', es: 'Avión', hy: 'Ինքնաթիռ' }, { id: 'wc12', es: 'Libro', hy: 'Գիրք' },
  { id: 'wc13', es: 'Fútbol', hy: 'Ֆուտբոլ' }, { id: 'wc14', es: 'Coche', hy: 'Մեքենա' },
  { id: 'wc15', es: 'Luna', hy: 'Լուսին' }, { id: 'wc16', es: 'Flor', hy: 'Ծաղիկ' },
  { id: 'wc17', es: 'Mar', hy: 'Ծով' }, { id: 'wc18', es: 'Mesa', hy: 'Սեղան' },
  { id: 'wc19', es: 'Ropa', hy: 'Հագուստ' }, { id: 'wc20', es: 'Agua', hy: 'Ջուր' },
  { id: 'wc21', es: 'Baile', hy: 'Պար' }, { id: 'wc22', es: 'Cine', hy: 'Կինո' },
  { id: 'wc23', es: 'Pez', hy: 'Ձուկ' }, { id: 'wc24', es: 'Nieve', hy: 'Ձյուն' },
  { id: 'wc25', es: 'Tigre', hy: 'Վագր' }, { id: 'wc26', es: 'Silla', hy: 'Աթոռ' },
  { id: 'wc27', es: 'Fruta', hy: 'Միրգ' }, { id: 'wc28', es: 'Mapa', hy: 'Քարտեզ' },
  { id: 'wc29', es: 'Hotel', hy: 'Հյուրանոց' }, { id: 'wc30', es: 'Tiempo', hy: 'Ժամանակ' },
];

export const WORD_CHAIN_BANK: Record<string, Array<{ es: string; hy: string }>> = {
  a: [{ es: 'Amigo', hy: 'Ընկեր' }, { es: 'Avión', hy: 'Ինքնաթիռ' }, { es: 'Agua', hy: 'Ջուր' }, { es: 'Árbol', hy: 'Ծառ' }, { es: 'Azul', hy: 'Կապույտ' }],
  b: [{ es: 'Balón', hy: 'Գնդակ' }, { es: 'Barco', hy: 'Նավ' }, { es: 'Baile', hy: 'Պար' }, { es: 'Bosque', hy: 'Անտառ' }],
  c: [{ es: 'Casa', hy: 'Տուն' }, { es: 'Coche', hy: 'Մեքենա' }, { es: 'Cielo', hy: 'Երկինք' }, { es: 'Camisa', hy: 'Վերնաշապիկ' }],
  d: [{ es: 'Delfín', hy: 'Դելֆին' }, { es: 'Deporte', hy: 'Սպորտ' }, { es: 'Día', hy: 'Օր' }, { es: 'Dulce', hy: 'Քաղցր' }],
  e: [{ es: 'Estrella', hy: 'Աստղ' }, { es: 'Escuela', hy: 'Դպրոց' }, { es: 'Elefante', hy: 'Փիղ' }, { es: 'Estadio', hy: 'Մարզադաշտ' }],
  f: [{ es: 'Fútbol', hy: 'Ֆուտբոլ' }, { es: 'Fiesta', hy: 'Խնջույք' }, { es: 'Fruta', hy: 'Միրգ' }, { es: 'Foto', hy: 'Լուսանկար' }],
  g: [{ es: 'Gato', hy: 'Կատու' }, { es: 'Guitarra', hy: 'Կիթառ' }, { es: 'Gorra', hy: 'Կեպի' }, { es: 'Gol', hy: 'Գոլ' }],
  h: [{ es: 'Helado', hy: 'Պաղպաղակ' }, { es: 'Hotel', hy: 'Հյուրանոց' }, { es: 'Hora', hy: 'Ժամ' }, { es: 'Hoja', hy: 'Տերև' }],
  i: [{ es: 'Isla', hy: 'Կղզի' }, { es: 'Invierno', hy: 'Ձմեռ' }, { es: 'Idea', hy: 'Գաղափար' }, { es: 'Imagen', hy: 'Պատկեր' }],
  j: [{ es: 'Juego', hy: 'Խաղ' }, { es: 'Jirafa', hy: 'Ընձուղտ' }, { es: 'Jardín', hy: 'Պարտեզ' }, { es: 'Jugo', hy: 'Հյութ' }],
  l: [{ es: 'Luna', hy: 'Լուսին' }, { es: 'Libro', hy: 'Գիրք' }, { es: 'León', hy: 'Առյուծ' }, { es: 'Lluvia', hy: 'Անձրև' }],
  m: [{ es: 'Manzana', hy: 'Խնձոր' }, { es: 'Música', hy: 'Երաժշտություն' }, { es: 'Montaña', hy: 'Լեռ' }, { es: 'Mar', hy: 'Ծով' }],
  n: [{ es: 'Naranja', hy: 'Նարինջ' }, { es: 'Nieve', hy: 'Ձյուն' }, { es: 'Noche', hy: 'Գիշեր' }, { es: 'Nube', hy: 'Ամպ' }],
  o: [{ es: 'Oso', hy: 'Արջ' }, { es: 'Oreja', hy: 'Ականջ' }, { es: 'Oro', hy: 'Ոսկի' }, { es: 'Otoño', hy: 'Աշուն' }],
  p: [{ es: 'Perro', hy: 'Շուն' }, { es: 'Playa', hy: 'Լողափ' }, { es: 'Piano', hy: 'Դաշնամուր' }, { es: 'Puerta', hy: 'Դուռ' }],
  r: [{ es: 'Reloj', hy: 'Ժամացույց' }, { es: 'Río', hy: 'Գետ' }, { es: 'Rojo', hy: 'Կարմիր' }, { es: 'Ropa', hy: 'Հագուստ' }],
  s: [{ es: 'Sol', hy: 'Արև' }, { es: 'Silla', hy: 'Աթոռ' }, { es: 'Sopa', hy: 'Ապուր' }, { es: 'Sueño', hy: 'Երազ' }],
  t: [{ es: 'Tren', hy: 'Գնացք' }, { es: 'Tigre', hy: 'Վագր' }, { es: 'Tiempo', hy: 'Ժամանակ' }, { es: 'Teléfono', hy: 'Հեռախոս' }],
  u: [{ es: 'Uva', hy: 'Խաղող' }, { es: 'Universo', hy: 'Տիեզերք' }, { es: 'Uniforme', hy: 'Համազգեստ' }],
  v: [{ es: 'Verano', hy: 'Ամառ' }, { es: 'Viaje', hy: 'Ճամփորդություն' }, { es: 'Viento', hy: 'Քամի' }, { es: 'Verde', hy: 'Կանաչ' }],
  z: [{ es: 'Zapato', hy: 'Կոշիկ' }, { es: 'Zumo', hy: 'Հյութ' }, { es: 'Zorro', hy: 'Աղվես' }],
};

/* ============================================================================
   GAME 14: LA ISLA DESIERTA (30 SCENARIOS, 12 ITEMS EACH)
   ============================================================================ */

export interface IslandItem {
  id: string;
  emoji: string;
  es: string;
  hy: string;
  useful: number; // 1..3 logic score
}

export interface IslandScenario {
  id: string;
  placeEs: string;
  placeHy: string;
  emoji: string;
  items: IslandItem[];
  recommendedIds: string[];
  exampleEs: string;
  exampleHy: string;
}

const BASE_ISLAND_ITEMS: IslandItem[] = [
  { id: 'agua', emoji: '💧', es: 'Agua', hy: 'Ջուր', useful: 3 },
  { id: 'cuerda', emoji: '🪢', es: 'Cuerda', hy: 'Պարան', useful: 3 },
  { id: 'linterna', emoji: '🔦', es: 'Linterna', hy: 'Լապտեր', useful: 3 },
  { id: 'telefono', emoji: '📱', es: 'Teléfono', hy: 'Հեռախոս', useful: 2 },
  { id: 'manta', emoji: '🧣', es: 'Manta', hy: 'Վերմակ', useful: 3 },
  { id: 'comida', emoji: '🥪', es: 'Comida', hy: 'Ուտելիք', useful: 3 },
  { id: 'libro', emoji: '📖', es: 'Libro', hy: 'Գիրք', useful: 1 },
  { id: 'mapa', emoji: '🗺️', es: 'Mapa', hy: 'Քարտեզ', useful: 3 },
  { id: 'mochila', emoji: '🎒', es: 'Mochila', hy: 'Ուսապարկ', useful: 2 },
  { id: 'brujula', emoji: '🧭', es: 'Brújula', hy: 'Կողմնացույց', useful: 3 },
  { id: 'balon', emoji: '⚽', es: 'Balón', hy: 'Գնդակ', useful: 1 },
  { id: 'guitarra', emoji: '🎸', es: 'Guitarra', hy: 'Կիթառ', useful: 1 },
];

const ISLAND_PLACES: Array<[string, string, string, string[], string, string]> = [
  ['Isla tropical desierta', 'Անմարդաբնակ արևադարձային կղզի', '🏝️', ['agua', 'comida', 'cuerda'], 'Llevo agua para beber, comida para tener energía y cuerda para hacer un refugio.', 'Վերցնում եմ ջուր խմելու համար, ուտելիք՝ էներգիայի համար և պարան՝ ապաստան սարքելու։'],
  ['Isla helada del norte', 'Հյուսիսի սառցե կղզի', '🧊', ['manta', 'comida', 'linterna'], 'Elijo manta por el frío, comida caliente y linterna para las noches largas.', 'Ընտրում եմ վերմակ ցրտի համար, ուտելիք և լապտեր՝ երկար գիշերների համար։'],
  ['Selva misteriosa', 'Առեղծվածային ջունգլի', '🌴', ['agua', 'mapa', 'brujula'], 'Necesito agua, un mapa y una brújula para encontrar el camino de vuelta.', 'Ինձ պետք է ջուր, քարտեզ և կողմնացույց՝ վերադարձի ճանապարհը գտնելու համար։'],
  ['Montaña alta con nieve', 'Ձյունածածկ բարձր լեռ', '🏔️', ['manta', 'cuerda', 'comida'], 'La manta me abriga, la cuerda ayuda a bajar y la comida da fuerzas.', 'Վերմակը տաքացնում է, պարանը օգնում է իջնել, ուտելիքը ուժ է տալիս։'],
  ['Desierto bajo las estrellas', 'Անապատ աստղերի տակ', '🏜️', ['agua', 'manta', 'brujula'], 'En el desierto el agua es vital, la manta protege del frío nocturno y la brújula orienta.', 'Անապատում ջուրը կենսական է, վերմակը՝ գիշերվա ցրտից, կողմնացույցը՝ կողմնորոշվելու։'],
  ['Isla de los piratas', 'Ծովահենների կղզի', '🏴‍☠️', ['mapa', 'linterna', 'agua'], 'Con el mapa encuentro el tesoro, con la linterna exploro la cueva y bebo agua.', 'Քարտեզով գտնում եմ գանձը, լապտերով ուսումնասիրում քարանձավը և ջուր խմում։'],
];

export const ISLAND_SCENARIOS: IslandScenario[] = Array.from({ length: 30 }, (_, i) => {
  const base = ISLAND_PLACES[i % ISLAND_PLACES.length];
  const rot = [...BASE_ISLAND_ITEMS.slice(i % 6), ...BASE_ISLAND_ITEMS.slice(0, i % 6)];
  const missionNum = Math.floor(i / ISLAND_PLACES.length) + 1;
  return {
    id: `isl-${i + 1}`,
    placeEs: missionNum > 1 ? `${base[0]} · Expedición ${missionNum}` : base[0],
    placeHy: missionNum > 1 ? `${base[1]} · Արշավ ${missionNum}` : base[1],
    emoji: base[2],
    items: rot,
    recommendedIds: base[3],
    exampleEs: base[4],
    exampleHy: base[5],
  };
});

/* ============================================================================
   GAME 15: ¡ADIVINA LA PELÍCULA! (32 MOVIES & CHARACTERS)
   ============================================================================ */

export interface MovieRiddle {
  id: string;
  emojis: string;
  titleEs: string;
  titleHy: string;
  visualHintEs: string;
  visualHintHy: string;
  descEs: string;
  descHy: string;
  options: Array<{ es: string; hy: string }>;
}

type RawMovie = [string, string, string, string, string, string, string, [string, string][]];

const RAW_MOVIES: RawMovie[] = [
  ['🦁 👑 🌅', 'El rey león', 'Առյուծ արքան', 'Sabana africana y un cachorro llamado Simba.', 'Աֆրիկյան սավաննա և Սիմբա անունով ձագ։', 'Un joven león aprende a ser el rey justo de la sabana.', 'Երիտասարդ առյուծը սովորում է դառնալ սավաննայի արդար արքան։', [['El rey león', 'Առյուծ արքան'], ['Madagascar', 'Մադագասկար'], ['El libro de la selva', 'Ջունգլիների գիրքը'], ['Zootrópolis', 'Կենդանապոլիս']]],
  ['🚢 🌊 🧊', 'Titanic', 'Տիտանիկ', 'Un barco gigante cruza el océano Atlántico.', 'Հսկա նավը հատում է Ատլանտյան օվկիանոսը։', 'Historia romántica famosa a bordo de un barco histórico.', 'Հայտնի ռոմանտիկ պատմություն պատմական նավի վրա։', [['Titanic', 'Տիտանիկ'], ['Piratas del Caribe', 'Կարիբյան ծովահենները'], ['Moana', 'Մոանա'], ['Buscando a Nemo', 'Նեմոյին փնտրելիս']]],
  ['🕷️ 🕸️ 🏙️', 'Spider-Man', 'Սարդ-մարդ', 'Un joven héroe salta entre rascacielos de Nueva York.', 'Երիտասարդ հերոսը ցատկում է Նյու Յորքի երկնաքերերի միջով։', 'Peter Parker recibe poderes especiales tras la picadura de una araña.', 'Փիթեր Փարքերը սարդի խայթոցից հետո սուպերուժ է ստանում։', [['Spider-Man', 'Սարդ-մարդ'], ['Batman', 'Բեթմեն'], ['Superman', 'Սուպերմեն'], ['Iron Man', 'Երկաթե մարդ']]],
  ['❄️ 👸 ⛄', 'Frozen', 'Սառցե սիրտը', 'Dos hermanas, un castillo de hielo y un muñeco divertido.', 'Երկու քույր, սառցե ամրոց և զվարճալի ձնեմարդ։', 'Elsa y Anna viven una aventura mágica en el reino de Arendelle.', 'Էլզան և Աննան կախարդական արկած են ապրում Արենդելում։', [['Frozen', 'Սառցե սիրտը'], ['Enredados', 'Ռապունցել'], ['Cenicienta', 'Մոխրոտիկ'], ['Brave', 'Խիզախ արքայադուստր']]],
  ['⚡ 🧙‍♂️ 🦉', 'Harry Potter', 'Հարի Փոթեր', 'Un castillo mágico, escobas voladoras y varitas.', 'Կախարդական ամրոց, թռչող ցախավելներ և փայտիկներ։', 'Un niño descubre que es mago y entra en la escuela Hogwarts.', 'Մի տղա պարզում է, որ կախարդ է և ընդունվում է Հոգվարթս։', [['Harry Potter', 'Հարի Փոթեր'], ['El Señor de los Anillos', 'Մատանիների տիրակալը'], ['Narnia', 'Նարնիա'], ['Aladdín', 'Ալադին']]],
  ['🤠 🚀 🧸', 'Toy Story', 'Խաղալիքների պատմություն', 'Un vaquero y un guardián espacial en un dormitorio.', 'Կովբոյ և տիեզերական հերոս ննջասենյակում։', 'Los juguetes cobran vida cuando los humanos salen de la habitación.', 'Խաղալիքները կենդանանում են, երբ մարդիկ դուրս են գալիս սենյակից։', [['Toy Story', 'Խաղալիքների պատմություն'], ['Cars', 'Մեքենաներ'], ['Monsters', 'Հրեշների կորպորացիա'], ['Minions', 'Մինյոններ']]],
  ['🎸 💀 🌼', 'Coco', 'Կոկո', 'Música tradicional de México, guitarra blanca y flores naranjas.', 'Մեքսիկայի ավանդական երաժշտություն, սպիտակ կիթառ և նարնջագույն ծաղիկներ։', 'Miguel sueña con ser músico y viaja al mundo de sus antepasados.', 'Միգելը երազում է երաժիշտ դառնալ և հայտնվում է նախնիների աշխարհում։', [['Coco', 'Կոկո'], ['Encanto', 'Էնկանտո'], ['Río', 'Ռիո'], ['Soul', 'Հոգի']]],
  ['🐠 🌊 🤿', 'Buscando a Nemo', 'Նեմոյին փնտրելիս', 'Un pez payaso pequeño y su amiga azul Dory.', 'Փոքրիկ ծաղրածու ձուկ և նրա կապույտ ընկերուհի Դորին։', 'Un padre valiente cruza el océano para encontrar a su hijo.', 'Քաջ հայրը հատում է օվկիանոսը՝ որդուն գտնելու համար։', [['Buscando a Nemo', 'Նեմոյին փնտրելիս'], ['La Sirenita', 'Ջրահարսը'], ['Luca', 'Լուկա'], ['Moana', 'Մոանա']]],
  ['🏠 🎈 👴', 'Up', 'Վերև', 'Una casa colorida volando con miles de globos.', 'Հազարավոր փուչիկներով թռչող գունեղ տուն։', 'Un señor mayor y un niño explorador viajan a Sudamérica.', 'Տարեց տղամարդն ու փոքրիկ հետազոտողը մեկնում են Հարավային Ամերիկա։', [['Up', 'Վերև'], ['Inside Out', 'Գլուխկոտրուկ'], ['Wall-E', 'Վոլլի'], ['Ratatouille', 'Ռատատույ']]],
  ['🐀 👨‍🍳 🗼', 'Ratatouille', 'Ռատատույ', 'Una cocina famosa en París y un chef muy pequeño.', 'Փարիզի հայտնի խոհանոց և շատ փոքրիկ խոհարար։', 'Un ratoncito con talento extraordinario sueña con cocinar en París.', 'Հրաշալի տաղանդով մկնիկը երազում է Փարիզում խոհարար դառնալ։', [['Ratatouille', 'Ռատատույ'], ['Garfield', 'Գարֆիլդ'], ['Zootrópolis', 'Կենդանապոլիս'], ['Paddington', 'Փադինգթոն']]],
  ['🦖 🌴 🚙', 'Jurassic Park', 'Յուրայի դարաշրջանի այգի', 'Una isla secreta con criaturas prehistóricas gigantes.', 'Գաղտնի կղզի՝ հսկա նախապատմական արարածներով։', 'Los científicos crean un parque lleno de dinosaurios reales.', 'Գիտնականները ստեղծում են իրական դինոզավրերով լի այգի։', [['Jurassic Park', 'Յուրայի դարաշրջանի այգի'], ['King Kong', 'Քինգ Քոնգ'], ['Avatar', 'Ավատար'], ['Jumanji', 'Ջումանջի']]],
  ['🏴‍☠️ 🧭 ⛵', 'Piratas del Caribe', 'Կարիբյան ծովահենները', 'Un capitán divertido llamado Jack Sparrow.', 'Ջեք Ճնճղուկ անունով զվարճալի նավապետ։', 'Aventuras en el mar en busca de tesoros perdidos.', 'Ծովային արկածներ՝ կորած գանձերի որոնման մեջ։', [['Piratas del Caribe', 'Կարիբյան ծովահենները'], ['Peter Pan', 'Փիթեր Փեն'], ['Titanic', 'Տիտանիկ'], ['Moana', 'Մոանա']]],
  ['🟢 👹 🐴', 'Shrek', 'Շրեկ', 'Un ogro verde y un burro muy hablador.', 'Կանաչ հսկա և շատ խոսուն ավանակ։', 'Un ogro tranquilo emprende un viaje para rescatar a la princesa Fiona.', 'Հանգիստ հսկան ճամփորդում է՝ արքայադուստր Ֆիոնային փրկելու։', [['Shrek', 'Շրեկ'], ['Hulk', 'Հալք'], ['Monsters', 'Հրեշների կորպորացիա'], ['Trolls', 'Տրոլներ']]],
  ['🦋 🏠 🇨🇴', 'Encanto', 'Էնկանտո', 'Una casa mágica llena de música en Colombia.', 'Երաժշտությամբ լի կախարդական տուն Կոլումբիայում։', 'Toda la familia Madrigal tiene dones especiales menos Mirabel.', 'Ամբողջ Մադրիգալ ընտանիքը հատուկ շնորհ ունի՝ բացի Միրաբելից։', [['Encanto', 'Էնկանտո'], ['Coco', 'Կոկո'], ['Moana', 'Մոանա'], ['Frozen', 'Սառցե սիրտը']]],
  ['🦇 🌃 🚗', 'Batman', 'Բեթմեն', 'Una señal luminosa en el cielo nocturno de Gotham.', 'Լուսային նշան Գոթեմի գիշերային երկնքում։', 'Un héroe misterioso protege su ciudad con ingenio y tecnología.', 'Առեղծվածային հերոսը տեխնոլոգիայով պաշտպանում է իր քաղաքը։', [['Batman', 'Բեթմեն'], ['Spider-Man', 'Սարդ-մարդ'], ['Iron Man', 'Երկաթե մարդ'], ['Thor', 'Թոր']]],
  ['🏎️ ⚡ 🏁', 'Cars', 'Մեքենաներ', 'Un coche rojo rápido llamado Rayo McQueen.', 'Կայծակ ՄաքՔուին անունով արագ կարմիր մեքենա։', 'Un coche de carreras descubre el valor de la amistad.', 'Մրցարշավային մեքենան բացահայտում է ընկերության արժեքը։', [['Cars', 'Մեքենաներ'], ['Fast & Furious', 'Ֆորսաժ'], ['Turbo', 'Տուրբո'], ['Transformers', 'Տրանսֆորմերներ']]],
  ['🐼 🥋 🍜', 'Kung Fu Panda', 'Կունգ Ֆու Պանդա', 'Un panda alegre que adora los fideos.', 'Ուրախ պանդա, որը շատ է սիրում լապշա։', 'Po entrena duro para convertirse en un gran maestro de artes marciales.', 'Պոն քրտնաջան մարզվում է՝ մեծ վարպետ դառնալու համար։', [['Kung Fu Panda', 'Կունգ Ֆու Պանդա'], ['Mulan', 'Մուլան'], ['Madagascar', 'Մադագասկար'], ['Sing', 'Երգիր']]],
  ['🧠 😊 😢', 'Del revés (Inside Out)', 'Գլուխկոտրուկ', 'Alegría, Tristeza y otras emociones trabajando juntas.', 'Ուրախությունը, Տխրությունը և այլ հույզեր միասին աշխատում են։', 'Descubre qué ocurre dentro de la mente de una niña llamada Riley.', 'Բացահայտիր՝ ինչ է կատարվում Ռայլիի մտքի ներսում։', [['Del revés (Inside Out)', 'Գլուխկոտրուկ'], ['Soul', 'Հոգի'], ['Up', 'Վերև'], ['Elemental', 'Տարերային']]],
  ['🔵 🌳 🪐', 'Avatar', 'Ավատար', 'Un planeta lejano llamado Pandora con bosques luminosos.', 'Պանդորա հեռավոր մոլորակը՝ լուսավոր անտառներով։', 'Seres azules muy altos protegen la naturaleza de su mundo.', 'Շատ բարձրահասակ կապույտ արարածները պաշտպանում են իրենց բնությունը։', [['Avatar', 'Ավատար'], ['Star Wars', 'Աստղային պատերազմներ'], ['Dune', 'Դյունա'], ['Wall-E', 'Վոլլի']]],
  ['⚔️ 🌌 🤖', 'Star Wars', 'Աստղային պատերազմներ', 'Espadas de luz y naves en una galaxia muy lejana.', 'Լուսային թրեր և տիեզերանավեր հեռավոր գալակտիկայում։', 'Caballeros Jedi luchan por la paz en el universo.', 'Ջեդայները պայքարում են տիեզերքի խաղաղության համար։', [['Star Wars', 'Աստղային պատերազմներ'], ['Avatar', 'Ավատար'], ['Guardians', 'Գալակտիկայի պահապանները'], ['Matrix', 'Մատրիցա']]],
  ['🍌 💛 👓', 'Minions', 'Մինյոններ', 'Pequeños personajes amarillos que hablan de forma graciosa.', 'Փոքրիկ դեղին կերպարներ, որոնք ծիծաղելի են խոսում։', 'Criaturas divertidas con gafas que adoran los plátanos.', 'Ակնոցով զվարճալի արարածներ, որոնք պաշտում են բանան։', [['Minions', 'Մինյոններ'], ['Simpsons', 'Սիմփսոններ'], ['Bob Esponja', 'Սպունգ Բոբ'], ['Trolls', 'Տրոլներ']]],
  ['🍄 ⭐ 🐢', 'Super Mario Bros', 'Սուպեր Մարիո', 'Un fontanero con gorra roja y su hermano Luigi.', 'Կարմիր գլխարկով Մարիոն և նրա եղբայր Լուիջին։', 'Viaje lleno de monedas y estrellas por el Reino Champiñón.', 'Մետաղադրամներով ու աստղերով լի արկած Սնկերի թագավորությունում։', [['Super Mario Bros', 'Սուպեր Մարիո'], ['Sonic', 'Սոնիկ'], ['Minecraft', 'Մայնքրաֆթ'], ['Pokémon', 'Պոկեմոն']]],
  ['🧞 🪔 🕌', 'Aladdín', 'Ալադին', 'Una alfombra voladora y una lámpara mágica.', 'Թռչող գորգ և կախարդական լամպ։', 'Un joven amable encuentra un genio azul que concede tres deseos.', 'Բարի երիտասարդը գտնում է կապույտ ջինին, որը երեք ցանկություն է կատարում։', [['Aladdín', 'Ալադին'], ['Mulan', 'Մուլան'], ['Hércules', 'Հերկուլես'], ['Sinbad', 'Սինդբադ']]],
  ['🌊 ⛵ 🌺', 'Moana (Vaiana)', 'Մոանա', 'Una chica valiente navega por el océano Pacífico.', 'Քաջ աղջիկը նավարկում է Խաղաղ օվկիանոսով։', 'Junto al semidiós Maui busca salvar su isla.', 'Մաուիի հետ նա փորձում է փրկել իր կղզին։', [['Moana (Vaiana)', 'Մոանա'], ['Frozen', 'Սառցե սիրտը'], ['Lilo & Stitch', 'Լիլո և Ստիչ'], ['La Sirenita', 'Ջրահարսը']]],
  ['🦊 🐰 🚔', 'Zootrópolis', 'Կենդանապոլիս', 'Una ciudad moderna donde todos los animales conviven.', 'Ժամանակակից քաղաք, որտեղ բոլոր կենդանիները միասին են ապրում։', 'Una coneja policía y un zorro listo resuelven un misterio.', 'Ոստիկան նապաստակն ու խելացի աղվեսը առեղծված են բացահայտում։', [['Zootrópolis', 'Կենդանապոլիս'], ['Sing', 'Երգիր'], ['Madagascar', 'Մադագասկար'], ['Mascotas', 'Ընտանի կենդանիների գաղտնի կյանքը']]],
  ['🐉 ⚔️ 🏝️', 'Cómo entrenar a tu dragón', 'Ինչպես ընտելացնել վիշապին', 'Un chico vikingo y un dragón negro muy simpático.', 'Վիկինգ տղա և շատ համակրելի սև վիշապ։', 'Hipo y Desdentao demuestran que humanos y dragones pueden ser amigos.', 'Հիպոն և Անատամը ապացուցում են, որ մարդիկ ու վիշապները կարող են ընկերներ լինել։', [['Cómo entrenar a tu dragón', 'Ինչպես ընտելացնել վիշապին'], ['Shrek', 'Շրեկ'], ['Brave', 'Խիզախ արքայադուստր'], ['Raya', 'Ռայա']]],
  ['🦁 🦓 🦒', 'Madagascar', 'Մադագասկար', 'Cuatro amigos del zoo de Nueva York llegan a una isla.', 'Նյու Յորքի կենդանաբանական այգու չորս ընկերները հայտնվում են կղզում։', 'Un león, una cebra, una jirafa y unos pingüinos muy listos.', 'Առյուծ, զեբր, ընձուղտ և շատ խելացի պինգվիններ։', [['Madagascar', 'Մադագասկար'], ['El rey león', 'Առյուծ արքան'], ['Rio', 'Ռիո'], ['Zootrópolis', 'Կենդանապոլիս']]],
  ['🦔 💙 💨', 'Sonic', 'Սոնիկ', 'Un erizo azul supersónico con zapatillas rojas.', 'Կարմիր մարզակոշիկներով գերարագ կապույտ ոզնի։', 'Corre más rápido que el sonido recogiendo anillos dorados.', 'Ձայնից արագ է վազում՝ հավաքելով ոսկե օղակներ։', [['Sonic', 'Սոնիկ'], ['Super Mario Bros', 'Սուպեր Մարիո'], ['Pokémon', 'Պոկեմոն'], ['Flash', 'Ֆլեշ']]],
  ['🎤 🐨 🐷', 'Sing (¡Ven y canta!)', 'Երգիր', 'Un teatro de animales organiza un concurso musical.', 'Կենդանիների թատրոնը երաժշտական մրցույթ է կազմակերպում։', 'Un koala optimista busca a los mejores cantantes de la ciudad.', 'Լավատես կոալան փնտրում է քաղաքի լավագույն երգիչներին։', [['Sing (¡Ven y canta!)', 'Երգիր'], ['Zootrópolis', 'Կենդանապոլիս'], ['Trolls', 'Տրոլներ'], ['Coco', 'Կոկո']]],
  ['🍫 🎩 🏭', 'Charlie y la fábrica de chocolate', 'Չարլին և շոկոլադի գործարանը', 'Cinco billetes dorados escondidos en tabletas.', 'Սալիկներում թաքնված հինգ ոսկե տոմս։', 'Un niño visita la fábrica mágica de Willy Wonka.', 'Մի տղա այցելում է Վիլի Վոնկայի կախարդական գործարան։', [['Charlie y la fábrica de chocolate', 'Չարլին և շոկոլադի գործարանը'], ['Matilda', 'Մաթիլդա'], ['Paddington', 'Փադինգթոն'], ['Harry Potter', 'Հարի Փոթեր']]],
  ['🤖 🌱 🚀', 'WALL-E', 'Վոլլի', 'Un pequeño robot limpiador y una planta verde.', 'Փոքրիկ մաքրող ռոբոտ և կանաչ բույս։', 'Un robot solitario encuentra esperanza para el planeta Tierra.', 'Միայնակ ռոբոտը հույս է գտնում Երկիր մոլորակի համար։', [['WALL-E', 'Վոլլի'], ['Big Hero 6', 'Հերոսների քաղաքը'], ['Transformers', 'Տրանսֆորմերներ'], ['Robots', 'Ռոբոտներ']]],
  ['⚡ 🟡 🔴', 'Pokémon', 'Պոկեմոն', 'Un entrenador joven y su amigo eléctrico amarillo.', 'Երիտասարդ մարզիչ և նրա դեղին էլեկտրական ընկերը։', 'Ash y Pikachu viajan buscando aventuras y medallas.', 'Էշը և Պիկաչուն ճամփորդում են արկածների և մեդալների հետևից։', [['Pokémon', 'Պոկեմոն'], ['Sonic', 'Սոնիկ'], ['Super Mario Bros', 'Սուպեր Մարիո'], ['Digimon', 'Դիջիմոն']]],
];

export const MOVIE_RIDDLES: MovieRiddle[] = RAW_MOVIES.map((r, i) => ({
  id: `mv${i + 1}`,
  emojis: r[0],
  titleEs: r[1],
  titleHy: r[2],
  visualHintEs: r[3],
  visualHintHy: r[4],
  descEs: r[5],
  descHy: r[6],
  options: r[7].map(([es, hy]) => ({ es, hy })),
}));

/* ============================================================================
   GAME 16: EL MAPA SECRETO (30 SOLVABLE 7x5 CITY LABYRINTHS)
   ============================================================================ */

export interface SecretMapDef {
  id: string;
  titleEs: string;
  titleHy: string;
  targetEmoji: string;
  targetEs: string;
  targetHy: string;
  cols: number;
  rows: number;
  start: [number, number];
  goal: [number, number];
  walls: Array<[number, number]>;
  bonuses: Array<[number, number]>;
  solutionPath: Array<[number, number]>;
  instructions: Array<{ es: string; hy: string }>;
}

const MAP_GOALS: Array<[string, string, string]> = [
  ['💎', 'Encuentra el tesoro', 'Գտիր գանձը'],
  ['🛒', 'Ve al supermercado', 'Գնա սուպերմարկետ'],
  ['🚪', 'Busca la puerta azul', 'Գտիր կապույտ դուռը'],
  ['🏟️', 'Llega al estadio', 'Հասիր մարզադաշտ'],
  ['🏪', 'Entra en la tienda', 'Մտիր խանութ'],
  ['☕', 'Encuentra la cafetería', 'Գտիր սրճարանը'],
];

// 6 guaranteed-solvable 7x5 grid layouts, scaled to 30 unique missions with different destinations & bonus spots
const MAP_TEMPLATES: Array<{
  start: [number, number];
  goal: [number, number];
  walls: Array<[number, number]>;
  path: Array<[number, number]>;
  bonuses: Array<[number, number]>;
  steps: Array<[string, string]>;
}> = [
  {
    start: [0, 0], goal: [6, 4],
    walls: [[1, 0], [1, 1], [3, 1], [3, 2], [3, 3], [5, 0], [5, 2], [5, 3], [1, 4]],
    path: [[0,0],[0,1],[0,2],[1,2],[2,2],[2,1],[2,0],[3,0],[4,0],[4,1],[4,2],[4,3],[4,4],[5,4],[6,4]],
    bonuses: [[2, 0], [4, 2]],
    steps: [['Baja dos calles recto.', 'Երկու փողոց ուղիղ իջիր ներքև։'], ['Gira a la derecha y rodea el edificio.', 'Թեքվիր աջ և շրջանցիր շենքը։'], ['Cruza hacia el norte y luego baja al destino.', 'Անցիր հյուսիս, հետո իջիր նպատակակետ։']],
  },
  {
    start: [0, 4], goal: [6, 0],
    walls: [[0, 2], [1, 2], [2, 2], [2, 4], [4, 0], [4, 1], [4, 2], [5, 4]],
    path: [[0, 4], [1, 4], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [5, 2], [5, 1], [5, 0], [6, 0]],
    bonuses: [[3, 3], [5, 1]],
    steps: [['Avanza a la derecha desde la esquina.', 'Անկյունից շարժվիր աջ։'], ['Sigue recto por la calle central.', 'Կենտրոնական փողոցով ուղիղ գնա։'], ['Sube hasta la plaza del norte y gira a la derecha.', 'Բարձրացիր հյուսիսային հրապարակ և թեքվիր աջ։']],
  },
  {
    start: [0, 2], goal: [6, 2],
    walls: [[1, 1], [1, 2], [1, 3], [3, 0], [3, 1], [3, 2], [5, 2], [5, 3], [5, 4]],
    path: [[0,2],[0,1],[0,0],[1,0],[2,0],[2,1],[2,2],[2,3],[3,3],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2]],
    bonuses: [[2, 0], [4, 3]],
    steps: [['Sube hasta arriba para evitar el muro.', 'Բարձրացիր վերև՝ պատը շրջանցելու համար։'], ['Cruza el pasaje secreto en el centro-sur.', 'Անցիր հարավային գաղտնի անցումով։'], ['Baja desde la esquina derecha al objetivo.', 'Աջ անկյունից իջիր նպատակակետ։']],
  },
  {
    start: [6, 0], goal: [0, 4],
    walls: [[5, 0], [5, 1], [3, 1], [3, 2], [3, 3], [1, 2], [1, 3], [1, 4]],
    path: [[6,0],[6,1],[6,2],[5,2],[4,2],[4,1],[4,0],[3,0],[2,0],[2,1],[1,1],[0,1],[0,2],[0,3],[0,4]],
    bonuses: [[4, 0], [0, 2]],
    steps: [['Baja dos pasos y gira a la izquierda.', 'Երկու քայլ իջիր և թեքվիր ձախ։'], ['Sube a la avenida superior y cruza a la izquierda.', 'Բարձրացիր վերևի պողոտա և անցիր ձախ։'], ['Sigue recto hacia el sur hasta la meta.', 'Ուղիղ գնա հարավ մինչև նպատակակետ։']],
  },
  {
    start: [3, 0], goal: [3, 4],
    walls: [[2, 1], [3, 1], [4, 1], [1, 3], [2, 3], [3, 3], [5, 2], [5, 3]],
    path: [[3,0],[2,0],[1,0],[0,0],[0,1],[0,2],[1,2],[2,2],[3,2],[4,2],[4,3],[4,4],[3,4]],
    bonuses: [[0, 2], [4, 2]],
    steps: [['Gira a la izquierda por la calle norte.', 'Հյուսիսային փողոցով թեքվիր ձախ։'], ['Cruza todo el centro hacia la derecha.', 'Ամբողջ կենտրոնով անցիր աջ։'], ['Baja al final y entra a la izquierda.', 'Իջիր ներքև և մտիր ձախ։']],
  },
  {
    start: [0, 0], goal: [6, 0],
    walls: [[1, 0], [1, 1], [1, 2], [3, 2], [3, 3], [3, 4], [5, 0], [5, 1], [5, 2]],
    path: [[0,0],[0,1],[0,2],[0,3],[1,3],[2,3],[2,2],[2,1],[3,1],[4,1],[4,2],[4,3],[5,3],[6,3],[6,2],[6,1],[6,0]],
    bonuses: [[2, 1], [6, 3]],
    steps: [['Baja hasta el sur y gira a la derecha.', 'Իջիր հարավ և թեքվիր աջ։'], ['Pasa por el puente del centro.', 'Անցիր կենտրոնի կամրջով։'], ['Rodea el último edificio y sube recto.', 'Շրջանցիր վերջին շենքը և ուղիղ բարձրացիր։']],
  },
];

export const SECRET_MAPS: SecretMapDef[] = Array.from({ length: 30 }, (_, i) => {
  const tpl = MAP_TEMPLATES[i % MAP_TEMPLATES.length];
  const goalInfo = MAP_GOALS[i % MAP_GOALS.length];
  const num = i + 1;
  return {
    id: `map-${num}`,
    titleEs: `Mapa secreto #${num}: ${goalInfo[1]}`,
    titleHy: `Գաղտնի քարտեզ #${num}՝ ${goalInfo[2]}`,
    targetEmoji: goalInfo[0],
    targetEs: goalInfo[1],
    targetHy: goalInfo[2],
    cols: 7,
    rows: 5,
    start: tpl.start,
    goal: tpl.goal,
    walls: tpl.walls,
    bonuses: tpl.bonuses,
    solutionPath: tpl.path,
    instructions: [
      ...tpl.steps.map(([es, hy]) => ({ es, hy })),
      { es: `${goalInfo[1]} antes de que acabe el tiempo.`, hy: `${goalInfo[2]}՝ ժամանակի ավարտից առաջ։` },
    ],
  };
});
