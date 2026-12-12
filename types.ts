export type PlayerId = 'razmik' | 'gayane';

export type CompetitionMode =
  | 'rapida'
  | 'competicion10'
  | 'competicion20'
  | 'torneo'
  | 'libre'
  | 'sorpresa'
  | 'duelo';

export type BonusKey =
  | 'escudo'
  | 'tiempo'
  | 'cambiar'
  | 'doble'
  | 'pista'
  | 'sorpresa'
  | 'congelar';

export type AwardCategory =
  | 'speed'
  | 'memory'
  | 'detective'
  | 'speaking'
  | 'attention'
  | 'creativity';

export interface GameMeta {
  id: number;
  emoji: string;
  titleEs: string;
  titleHy: string;
  defaultSeconds: number;
  descEs: string;
  descHy: string;
  category: AwardCategory;
  isVisual?: boolean;
}

export interface BonusDef {
  key: BonusKey;
  emoji: string;
  nameEs: string;
  nameHy: string;
  descEs: string;
  descHy: string;
}

export interface PlayerTimerState {
  durationSec: number;
  remainingMs: number;
  running: boolean;
  finished: boolean;
  expired: boolean;
  frozenUntil: number;
  completedElapsedMs: number | null;
}

export interface PlayerStats {
  points: number;
  roundWins: number;
  correctCount: number;
  responseTimesMs: number[];
  gamePoints: Record<number, number>;
  bonuses: Record<BonusKey, number>;
}

export interface RoundRecord {
  id: string;
  roundNumber: number;
  gameId: number;
  gameTitleEs: string;
  gameTitleHy: string;
  razmikPoints: number;
  gayanePoints: number;
  razmikTimeMs: number | null;
  gayaneTimeMs: number | null;
  winner: PlayerId | 'empate';
  timestamp: number;
}

export interface TeacherAnswerPayload {
  titleEs: string;
  titleHy: string;
  lines: Array<{ es: string; hy: string }>;
}

export interface GameRuntimeProps {
  gameId: number;
  activePlayer: PlayerId;
  timerRunning: boolean;
  remainingMs: number;
  totalDurationMs: number;
  timeExpired: boolean;
  showAnswer: boolean;
  setShowAnswer: (val: boolean) => void;
  answerPenaltyActive: boolean;
  onAwardPoints: (points: number, reasonEs?: string, reasonHy?: string, countsAsCorrect?: boolean) => void;
  onWrongAttempt: (deductSec?: number) => void;
  onMarkTurnDone: () => void;
  onStartTimer: (skipCountdown?: boolean) => void;
  onPauseTimer: () => void;
  onResetTimer: (seconds?: number) => void;
  onSetTeacherAnswer: (payload: TeacherAnswerPayload) => void;
  onSwitchPlayer: (next?: PlayerId) => void;
  nextSignal: number;
  hintSignal: number;
  swapSignal: number;
  acceptSignal: number;
  shieldActive: boolean;
  consumeShield: () => boolean;
  doubleActive: boolean;
  voiceTranscript: string;
  clearVoiceTranscript: () => void;
  usedPool: Record<number, string[]>;
  markUsedItem: (gameId: number, itemId: string) => void;
}

export const TIME_PRESETS = [15, 20, 30, 45, 60, 90, 120] as const;

export const BONUS_DEFS: BonusDef[] = [
  {
    key: 'escudo',
    emoji: '🛡️',
    nameEs: 'Escudo',
    nameHy: 'Վահան',
    descEs: 'Protege de un error.',
    descHy: 'Պաշտպանում է մեկ սխալից։',
  },
  {
    key: 'tiempo',
    emoji: '⏳',
    nameEs: 'Tiempo extra',
    nameHy: 'Լրացուցիչ ժամանակ',
    descEs: 'Añade 10 segundos más.',
    descHy: 'Ավելացնում է 10 վայրկյան։',
  },
  {
    key: 'cambiar',
    emoji: '🔄',
    nameEs: 'Cambiar reto',
    nameHy: 'Փոխել առաջադրանքը',
    descEs: 'Cambia el reto actual por otro nuevo.',
    descHy: 'Փոխարինում է ընթացիկ առաջադրանքը նորով։',
  },
  {
    key: 'doble',
    emoji: '💎',
    nameEs: 'Doble punto',
    nameHy: 'Կրկնակի միավոր',
    descEs: 'Duplica los puntos en este turno.',
    descHy: 'Կրկնապատկում է այս քայլի միավորները։',
  },
  {
    key: 'pista',
    emoji: '💡',
    nameEs: 'Pista secreta',
    nameHy: 'Գաղտնի հուշում',
    descEs: 'Abre una pista adicional.',
    descHy: 'Բացում է լրացուցիչ հուշում։',
  },
  {
    key: 'sorpresa',
    emoji: '🎁',
    nameEs: 'Caja sorpresa',
    nameHy: 'Անակնկալ տուփ',
    descEs: 'Activa un bono sorpresa al azar.',
    descHy: 'Ակտիվացնում է պատահական անակնկալ բոնուս։',
  },
  {
    key: 'congelar',
    emoji: '❄️',
    nameEs: 'Congelar tiempo',
    nameHy: 'Սառեցնել ժամանակը',
    descEs: 'Detiene tu reloj durante 5 segundos.',
    descHy: 'Կանգնեցնում է քո ժամաչափը 5 վայրկյանով։',
  },
];

export const INITIAL_BONUSES: Record<BonusKey, number> = {
  escudo: 1,
  tiempo: 1,
  cambiar: 1,
  doble: 1,
  pista: 1,
  sorpresa: 1,
  congelar: 1,
};

export const GAMES_CATALOG: GameMeta[] = [
  {
    id: 1,
    emoji: '👁️',
    titleEs: '¡Ojo de águila!',
    titleHy: 'Արծվի աչք',
    defaultSeconds: 40,
    descEs: 'Observa la escena durante 10 segundos y responde a las preguntas de memoria.',
    descHy: 'Դիտիր տեսարանը 10 վայրկյան և պատասխանիր հարցերին հիշողությամբ։',
    category: 'memory',
    isVisual: true,
  },
  {
    id: 2,
    emoji: '🚫',
    titleEs: '¡Palabra prohibida!',
    titleHy: 'Արգելված բառ',
    defaultSeconds: 60,
    descEs: 'Explica la palabra en español sin pronunciar las palabras prohibidas.',
    descHy: 'Բացատրիր բառը իսպաներեն՝ առանց արգելված բառերն ասելու։',
    category: 'speaking',
  },
  {
    id: 3,
    emoji: '🎭',
    titleEs: '¿Quién soy?',
    titleHy: 'Ո՞վ եմ ես',
    defaultSeconds: 45,
    descEs: 'Adivina el personaje, animal u objeto usando las menos pistas posibles.',
    descHy: 'Գուշակիր կերպարին, կենդանուն կամ առարկան՝ օգտագործելով որքան հնարավոր է քիչ հուշում։',
    category: 'detective',
  },
  {
    id: 4,
    emoji: '😀',
    titleEs: 'Descifra los emojis',
    titleHy: 'Վերծանիր էմոջիները',
    defaultSeconds: 60,
    descEs: 'Crea una frase en español para cada combinación de emojis en un minuto.',
    descHy: 'Կազմիր իսպաներեն նախադասություն էմոջիների յուրաքանչյուր համադրության համար։',
    category: 'speed',
  },
  {
    id: 5,
    emoji: '🎒',
    titleEs: '¿Qué ha desaparecido?',
    titleHy: 'Ի՞նչն է անհետացել',
    defaultSeconds: 30,
    descEs: 'Recuerda los objetos de la mesa y descubre cuáles han desaparecido.',
    descHy: 'Հիշիր սեղանի առարկաները և գտիր, թե որոնք են անհետացել։',
    category: 'memory',
    isVisual: true,
  },
  {
    id: 6,
    emoji: '🤥',
    titleEs: '¡Detecta la mentira!',
    titleHy: 'Գտիր սուտը',
    defaultSeconds: 45,
    descEs: 'Lee las tres frases, elige la mentira y explica por qué.',
    descHy: 'Կարդա երեք նախադասությունները, ընտրիր սուտը և բացատրիր՝ ինչու։',
    category: 'detective',
  },
  {
    id: 7,
    emoji: '🎁',
    titleEs: 'La caja misteriosa',
    titleHy: 'Առեղծվածային տուփը',
    defaultSeconds: 45,
    descEs: 'Abre pistas poco a poco y adivina qué objeto está escondido dentro.',
    descHy: 'Բացիր հուշումները աստիճանաբար և գուշակիր՝ ինչ առարկա է թաքնված ներսում։',
    category: 'detective',
    isVisual: true,
  },
  {
    id: 8,
    emoji: '🧩',
    titleEs: '¡Encuentra al intruso!',
    titleHy: 'Գտիր ավելորդը',
    defaultSeconds: 45,
    descEs: 'Selecciona el elemento que no pertenece al grupo y explica tu decisión.',
    descHy: 'Ընտրիր խմբին չպատկանող տարրը և բացատրիր ընտրությունդ։',
    category: 'attention',
    isVisual: true,
  },
  {
    id: 9,
    emoji: '🎧',
    titleEs: '¿Qué sonido es?',
    titleHy: 'Ի՞նչ ձայն է սա',
    defaultSeconds: 60,
    descEs: 'Escucha el sonido y di en español qué lo produce.',
    descHy: 'Լսիր ձայնը և իսպաներեն ասա՝ ինչն է այն արձակում։',
    category: 'attention',
  },
  {
    id: 10,
    emoji: '🖼️',
    titleEs: '¡Describe la imagen!',
    titleHy: 'Նկարագրիր նկարը',
    defaultSeconds: 60,
    descEs: 'Di tantas frases diferentes como puedas sobre la escena en un minuto.',
    descHy: 'Մեկ րոպեում ասա որքան հնարավոր է շատ տարբեր նախադասություններ տեսարանի մասին։',
    category: 'speaking',
    isVisual: true,
  },
  {
    id: 11,
    emoji: '🔍',
    titleEs: '¡Encuentra las diferencias!',
    titleHy: 'Գտիր տարբերությունները',
    defaultSeconds: 60,
    descEs: 'Haz clic en todas las diferencias entre las dos imágenes y descríbelas.',
    descHy: 'Սեղմիր երկու նկարների բոլոր տարբերությունների վրա և նկարագրիր դրանք։',
    category: 'attention',
    isVisual: true,
  },
  {
    id: 12,
    emoji: '🎡',
    titleEs: 'La ruleta de los retos',
    titleHy: 'Փորձությունների անիվը',
    defaultSeconds: 45,
    descEs: 'Gira la ruleta y cumple el reto oral antes de que acabe el tiempo.',
    descHy: 'Պտտիր անիվը և կատարիր բանավոր փորձությունը ժամանակի ավարտից առաջ։',
    category: 'creativity',
    isVisual: true,
  },
  {
    id: 13,
    emoji: '🔗',
    titleEs: 'Cadena de palabras',
    titleHy: 'Բառերի շղթա',
    defaultSeconds: 60,
    descEs: 'Cada nueva palabra empieza por la última letra de la anterior. ¡Sin repetir!',
    descHy: 'Յուրաքանչյուր նոր բառ սկսվում է նախորդի վերջին տառով։ Առանց կրկնելու։',
    category: 'speed',
  },
  {
    id: 14,
    emoji: '🏝️',
    titleEs: 'La isla desierta',
    titleHy: 'Անմարդաբնակ կղզին',
    defaultSeconds: 60,
    descEs: 'Elige solo tres objetos para la mochila y explica por qué los necesitas.',
    descHy: 'Ընտրիր միայն երեք առարկա ուսապարկի համար և բացատրիր՝ ինչու են պետք։',
    category: 'creativity',
    isVisual: true,
  },
  {
    id: 15,
    emoji: '🎬',
    titleEs: '¡Adivina la película!',
    titleHy: 'Գուշակիր ֆիլմը',
    defaultSeconds: 60,
    descEs: 'Descubre la película o personaje con emojis y pistas progresivas.',
    descHy: 'Գուշակիր ֆիլմը կամ կերպարը էմոջիներով և աստիճանական հուշումներով։',
    category: 'memory',
  },
  {
    id: 16,
    emoji: '🗺️',
    titleEs: 'El mapa secreto',
    titleHy: 'Գաղտնի քարտեզը',
    defaultSeconds: 60,
    descEs: 'Sigue las indicaciones en español para mover tu personaje hasta el destino.',
    descHy: 'Հետևիր իսպաներեն ցուցումներին՝ կերպարին նպատակակետ հասցնելու համար։',
    category: 'attention',
    isVisual: true,
  },
  {
    id: 17,
    emoji: '🎤',
    titleEs: 'El presentador de televisión',
    titleHy: 'Հեռուստահաղորդավարը',
    defaultSeconds: 45,
    descEs: '¡Estás en directo! Presenta el tema de hoy con frases claras en español.',
    descHy: 'Դու ուղիղ եթերում ես։ Ներկայացրու օրվա թեման հստակ իսպաներեն նախադասություններով։',
    category: 'speaking',
    isVisual: true,
  },
  {
    id: 18,
    emoji: '🧠',
    titleEs: 'Memoria visual',
    titleHy: 'Տեսողական հիշողություն',
    defaultSeconds: 45,
    descEs: 'Memoriza el orden durante 10 segundos, ordénalo de nuevo y nombra cada objeto.',
    descHy: 'Հիշիր հերթականությունը 10 վայրկյան, վերականգնիր այն և անվանիր առարկաները։',
    category: 'memory',
    isVisual: true,
  },
  {
    id: 19,
    emoji: '🤔',
    titleEs: '¿Qué prefieres?',
    titleHy: 'Ի՞նչ ես նախընտրում',
    defaultSeconds: 30,
    descEs: 'Elige una de las dos opciones y defiende tu idea en español.',
    descHy: 'Ընտրիր երկու տարբերակներից մեկը և հիմնավորիր միտքդ իսպաներեն։',
    category: 'speaking',
  },
  {
    id: 20,
    emoji: '🕵️',
    titleEs: 'El detective',
    titleHy: 'Խուզարկուն',
    defaultSeconds: 90,
    descEs: 'Examina las pistas y los diálogos para resolver el misterio.',
    descHy: 'Ուսումնասիրիր ապացույցներն ու երկխոսությունները՝ առեղծվածը բացահայտելու համար։',
    category: 'detective',
    isVisual: true,
  },
  {
    id: 21,
    emoji: '🛒',
    titleEs: 'Compra inteligente',
    titleHy: 'Խելացի գնումներ',
    defaultSeconds: 60,
    descEs: 'Cumple la misión del supermercado sin superar el presupuesto.',
    descHy: 'Կատարիր սուպերմարկետի առաջադրանքը՝ առանց բյուջեն գերազանցելու։',
    category: 'attention',
    isVisual: true,
  },
  {
    id: 22,
    emoji: '🧱',
    titleEs: 'Construye una historia',
    titleHy: 'Կառուցիր պատմություն',
    defaultSeconds: 60,
    descEs: 'Ordena las cinco imágenes e inventa una historia usando todos los elementos.',
    descHy: 'Դասավորիր հինգ պատկերները և հորինիր պատմություն՝ օգտագործելով բոլորը։',
    category: 'creativity',
    isVisual: true,
  },
  {
    id: 23,
    emoji: '💣',
    titleEs: 'La bomba de palabras',
    titleHy: 'Բառերի ռումբը',
    defaultSeconds: 60,
    descEs: 'Di una palabra de la categoría en menos de 5 segundos y pasa la bomba.',
    descHy: '5 վայրկյանից պակաս ժամանակում ասա բառ կատեգորիայից և փոխանցիր ռումբը։',
    category: 'speed',
    isVisual: true,
  },
  {
    id: 24,
    emoji: '🛸',
    titleEs: '¿Qué harías si…?',
    titleHy: 'Ի՞նչ կանեիր, եթե...',
    defaultSeconds: 30,
    descEs: 'Imagina una situación loca y responde rápidamente en español.',
    descHy: 'Պատկերացրու անսովոր իրավիճակ և արագ պատասխանիր իսպաներեն։',
    category: 'creativity',
  },
  {
    id: 25,
    emoji: '🎨',
    titleEs: 'Colores imposibles',
    titleHy: 'Անհնար գույներ',
    defaultSeconds: 60,
    descEs: 'Supera el reto de atención: elige el color real de las letras, no la palabra.',
    descHy: 'Հաղթահարիր ուշադրության փորձությունը՝ ընտրիր տառերի գույնը, ոչ թե բառը։',
    category: 'speed',
  },
  {
    id: 26,
    emoji: '🚪',
    titleEs: 'Escape Room',
    titleHy: 'Գաղտնի սենյակ',
    defaultSeconds: 120,
    descEs: 'Explora la habitación, reúne pistas secretas y abre la puerta para escapar.',
    descHy: 'Հետազոտիր սենյակը, հավաքիր գաղտնի հուշումներ և բացիր դուռը դուրս գալու համար։',
    category: 'detective',
    isVisual: true,
  },
  {
    id: 27,
    emoji: '🌀',
    titleEs: 'El mundo al revés',
    titleHy: 'Աշխարհը՝ գլխիվայր',
    defaultSeconds: 45,
    descEs: 'Describe con imaginación qué ocurre en este mundo tan divertido.',
    descHy: 'Երևակայությամբ նկարագրիր՝ ինչ է կատարվում այս զվարճալի աշխարհում։',
    category: 'creativity',
    isVisual: true,
  },
  {
    id: 28,
    emoji: '🎮',
    titleEs: 'Misión contrarreloj',
    titleHy: 'Առաքելություն ժամանակի դեմ',
    defaultSeconds: 90,
    descEs: 'Recorre la ciudad y completa todos los pasos de la misión en orden.',
    descHy: 'Շրջիր քաղաքում և հերթականությամբ կատարիր առաքելության բոլոր քայլերը։',
    category: 'speed',
    isVisual: true,
  },
  {
    id: 29,
    emoji: '📱',
    titleEs: 'El teléfono misterioso',
    titleHy: 'Առեղծվածային հեռախոսը',
    defaultSeconds: 60,
    descEs: 'Lee mensajes, notas y fotos en el teléfono para completar la misión.',
    descHy: 'Կարդա հաղորդագրությունները, գրառումները և լուսանկարները՝ առաքելությունը կատարելու համար։',
    category: 'detective',
    isVisual: true,
  },
  {
    id: 30,
    emoji: '👑',
    titleEs: 'La gran batalla final',
    titleHy: 'Մեծ եզրափակիչ մարտը',
    defaultSeconds: 120,
    descEs: 'Siete mini-retos seguidos con puntos dobles para decidir al campeón.',
    descHy: 'Յոթ անընդմեջ փորձություն կրկնակի միավորներով՝ չեմպիոնին որոշելու համար։',
    category: 'speaking',
  },
];

export const GAME_BY_ID: Record<number, GameMeta> = Object.fromEntries(
  GAMES_CATALOG.map((g) => [g.id, g])
);

export const MODE_DEFS: Array<{
  id: CompetitionMode;
  emoji: string;
  labelEs: string;
  labelHy: string;
  descEs: string;
  descHy: string;
  count?: number;
}> = [
  {
    id: 'rapida',
    emoji: '⚡',
    labelEs: 'Batalla rápida',
    labelHy: 'Արագ մարտ',
    descEs: '5 juegos al azar',
    descHy: '5 պատահական խաղ',
    count: 5,
  },
  {
    id: 'competicion10',
    emoji: '🏆',
    labelEs: 'Competición (10)',
    labelHy: 'Մրցույթ (10)',
    descEs: '10 juegos variados',
    descHy: '10 բազմազան խաղ',
    count: 10,
  },
  {
    id: 'competicion20',
    emoji: '🏆',
    labelEs: 'Competición (20)',
    labelHy: 'Մրցույթ (20)',
    descEs: '20 juegos variados',
    descHy: '20 բազմազան խաղ',
    count: 20,
  },
  {
    id: 'torneo',
    emoji: '🔥',
    labelEs: 'Gran torneo',
    labelHy: 'Մեծ մրցաշար',
    descEs: 'Los 30 juegos completos',
    descHy: 'Բոլոր 30 խաղերը',
    count: 30,
  },
  {
    id: 'libre',
    emoji: '🎯',
    labelEs: 'Práctica libre',
    labelHy: 'Ազատ պրակտիկա',
    descEs: 'Elige cualquier juego',
    descHy: 'Ընտրիր ցանկացած խաղ',
  },
  {
    id: 'sorpresa',
    emoji: '🎲',
    labelEs: 'Modo sorpresa',
    labelHy: 'Անակնկալ ռեժիմ',
    descEs: 'Siguiente juego al azar',
    descHy: 'Հաջորդ խաղը պատահական է',
  },
  {
    id: 'duelo',
    emoji: '⚔️',
    labelEs: 'Duelo directo',
    labelHy: 'Ուղիղ մենամարտ',
    descEs: 'Un solo juego cara a cara',
    descHy: 'Մեկ խաղ՝ դեմ առ դեմ',
    count: 1,
  },
];
