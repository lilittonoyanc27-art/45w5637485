import { DiffTheme, EagleSceneConfig } from './scenes';

/* ============================================================================
   GAME 1: ¡OJO DE ÁGUILA! (30 UNIQUE SCENES)
   ============================================================================ */

const DOOR_COLORS = [
  { hex: '#EF4444', es: 'roja', hy: 'կարմիր' },
  { hex: '#2563EB', es: 'azul', hy: 'կապույտ' },
  { hex: '#10B981', es: 'verde', hy: 'կանաչ' },
  { hex: '#F59E0B', es: 'amarilla', hy: 'դեղին' },
  { hex: '#F97316', es: 'naranja', hy: 'նարնջագույն' },
  { hex: '#8B5CF6', es: 'morada', hy: 'մանուշակագույն' },
];

const CAR_COLORS = [
  { hex: '#DC2626', es: 'rojo', hy: 'կարմիր' },
  { hex: '#2563EB', es: 'azul', hy: 'կապույտ' },
  { hex: '#F97316', es: 'naranja', hy: 'նարնջագույն' },
  { hex: '#16A34A', es: 'verde', hy: 'կանաչ' },
  { hex: '#EAB308', es: 'amarillo', hy: 'դեղին' },
];

const EAGLE_PLACES: Array<{ es: string; hy: string; theme: DiffTheme }> = [
  { es: 'Estadio', hy: 'Մարզադաշտ', theme: 'estadio' },
  { es: 'Supermercado', hy: 'Սուպերմարկետ', theme: 'supermercado' },
  { es: 'Dormitorio', hy: 'Ննջասենյակ', theme: 'dormitorio' },
  { es: 'Playa', hy: 'Լողափ', theme: 'playa' },
  { es: 'Aeropuerto', hy: 'Օդանավակայան', theme: 'aeropuerto' },
  { es: 'Restaurante', hy: 'Ռեստորան', theme: 'restaurante' },
  { es: 'Calle de la ciudad', hy: 'Քաղաքի փողոց', theme: 'videojuego' },
  { es: 'Estudio de baile', hy: 'Պարի ստուդիա', theme: 'baile' },
  { es: 'Centro comercial', hy: 'Առևտրի կենտրոն', theme: 'comercial' },
  { es: 'Cafetería', hy: 'Սրճարան', theme: 'cafeteria' },
  { es: 'Parque', hy: 'Այգի', theme: 'parque' },
  { es: 'Ciudad en invierno', hy: 'Ձմեռային քաղաք', theme: 'invierno' },
  { es: 'Aparcamiento', hy: 'Կայանատեղի', theme: 'aparcamiento' },
  { es: 'Concierto', hy: 'Համերգ', theme: 'concierto' },
  { es: 'Montaña', hy: 'Լեռ', theme: 'esqui' },
];

const BOY_ITEMS = [
  { emoji: '⚽', es: 'un balón de fútbol', hy: 'ֆուտբոլի գնդակ' },
  { emoji: '🎸', es: 'una guitarra', hy: 'կիթառ' },
  { emoji: '🎒', es: 'una mochila', hy: 'ուսապարկ' },
  { emoji: '☂️', es: 'un paraguas', hy: 'անձրևանոց' },
  { emoji: '📚', es: 'unos libros', hy: 'գրքեր' },
  { emoji: '🍦', es: 'un helado', hy: 'պաղպաղակ' },
  { emoji: '📷', es: 'una cámara', hy: 'ֆոտոխցիկ' },
  { emoji: '🎧', es: 'unos auriculares', hy: 'ականջակալներ' },
  { emoji: '🎁', es: 'un regalo', hy: 'նվեր' },
  { emoji: '🏀', es: 'un balón de baloncesto', hy: 'բասկետբոլի գնդակ' },
];

const PHONE_SPOTS: Array<{ pos: 'mesa' | 'suelo' | 'silla'; es: string; hy: string }> = [
  { pos: 'mesa', es: 'Encima de la mesa', hy: 'Սեղանի վրա' },
  { pos: 'silla', es: 'En la silla', hy: 'Աթոռի վրա' },
  { pos: 'suelo', es: 'En el suelo', hy: 'Հատակին' },
];

export const EAGLE_SCENES: EagleSceneConfig[] = Array.from({ length: 30 }, (_, i) => {
  const place = EAGLE_PLACES[i % EAGLE_PLACES.length];
  const door = DOOR_COLORS[(i * 2 + 1) % DOOR_COLORS.length];
  const item = BOY_ITEMS[(i * 3) % BOY_ITEMS.length];
  const phone = PHONE_SPOTS[i % PHONE_SPOTS.length];
  const car = i % 2 === 0 ? CAR_COLORS[i % CAR_COLORS.length] : undefined;
  const isSunny = i % 3 !== 2;
  return {
    id: `eagle-${i + 1}`,
    placeEs: place.es,
    placeHy: place.hy,
    theme: place.theme,
    doorColorHex: door.hex,
    doorColorEs: door.es,
    doorColorHy: door.hy,
    peopleCount: (i % 4) + 2,
    hasDog: i % 2 === 0,
    phonePos: phone.pos,
    phonePlaceEs: phone.es,
    phonePlaceHy: phone.hy,
    boyItemEmoji: item.emoji,
    boyItemEs: item.es,
    boyItemHy: item.hy,
    isSunny,
    weatherEs: isSunny ? 'Hacía sol' : 'Estaba lloviendo',
    weatherHy: isSunny ? 'Արևոտ էր' : 'Անձրև էր գալիս',
    carColorHex: car?.hex,
    carColorEs: car?.es,
    carColorHy: car?.hy,
  };
});

/* ============================================================================
   GAME 2: ¡PALABRA PROHIBIDA! (32 CARDS)
   ============================================================================ */

export interface TabooCard {
  id: string;
  wordEs: string;
  wordHy: string;
  emoji: string;
  forbidden: Array<{ es: string; hy: string }>;
  exampleEs: string;
  exampleHy: string;
}

type RawTaboo = [string, string, string, [string, string][], string, string];

const RAW_TABOO: RawTaboo[] = [
  ['Fútbol', 'Ֆուտբոլ', '⚽', [['Balón', 'Գնդակ'], ['Gol', 'Գոլ'], ['Jugador', 'Խաղացող'], ['Estadio', 'Մարզադաշտ']], 'Deporte muy famoso con dos equipos de once personas sobre la hierba.', 'Շատ հայտնի սպորտաձև՝ խոտի վրա 11 հոգանոց երկու թիմերով։'],
  ['Chocolate', 'Շոկոլադ', '🍫', [['Dulce', 'Քաղցր'], ['Marrón', 'Շագանակագույն'], ['Cacao', 'Կակաո'], ['Postre', 'Աղանդեր']], 'Algo delicioso en tableta que se derrite cuando hace calor.', 'Համեղ սալիկ, որը շոգին հալվում է։'],
  ['Avión', 'Ինքնաթիռ', '✈️', [['Volar', 'Թռչել'], ['Aeropuerto', 'Օդանավակայան'], ['Piloto', 'Օդաչու'], ['Cielo', 'Երկինք']], 'Transporte gigante con alas para viajar entre países en pocas horas.', 'Թևերով հսկա փոխադրամիջոց՝ մի քանի ժամում այլ երկիր գնալու համար։'],
  ['Teléfono', 'Հեռախոս', '📱', [['Llamar', 'Զանգել'], ['Pantalla', 'Էկրան'], ['Mensaje', 'Հաղորդագրություն'], ['Internet', 'Ինտերնետ']], 'Aparato pequeño del bolsillo que sirve para fotos y charlar con amigos.', 'Գրպանի փոքր սարք՝ նկարելու և ընկերների հետ խոսելու համար։'],
  ['Música', 'Երաժշտություն', '🎵', [['Canción', 'Երգ'], ['Escuchar', 'Լսել'], ['Cantante', 'Երգիչ'], ['Bailar', 'Պարել']], 'Arte con ritmo y melodía creado con guitarra, piano o voz.', 'Ռիթմով ու մեղեդիով արվեստ՝ կիթառով, դաշնամուրով կամ ձայնով։'],
  ['Perro', 'Շուն', '🐶', [['Animal', 'Կենդանի'], ['Ladrar', 'Հաչել'], ['Gato', 'Կատու'], ['Mascota', 'Ընտանի կենդանի']], 'El mejor amigo humano; tiene cuatro patas y mueve la cola al verte.', 'Մարդու լավագույն ընկերը՝ չորս թաթով, քեզ տեսնելիս պոչն է շարժում։'],
  ['Restaurante', 'Ռեստորան', '🍽️', [['Comer', 'Ուտել'], ['Camarero', 'Մատուցող'], ['Mesa', 'Սեղան'], ['Menú', 'Ճաշացանկ']], 'Lugar donde la familia cena platos hechos por un chef.', 'Վայր, որտեղ ընտանիքը ընթրում է շեֆ-խոհարարի ուտեստները։'],
  ['Montaña', 'Լեռ', '⛰️', [['Alto', 'Բարձր'], ['Nieve', 'Ձյուն'], ['Subir', 'Բարձրանալ'], ['Roca', 'Ժայռ']], 'Paisaje gigante donde la gente va a esquiar o hacer excursiones.', 'Հսկա բնապատկեր, ուր գնում են դահուկ քշելու կամ արշավի։'],
  ['Playa', 'Լողափ', '🏖️', [['Mar', 'Ծով'], ['Arena', 'Ավազ'], ['Sol', 'Արև'], ['Verano', 'Ամառ']], 'Lugar de vacaciones donde nadamos, tomamos helado y usamos gafas oscuras.', 'Հանգստի վայր, որտեղ լողում ենք, պաղպաղակ ուտում և արևային ակնոց դնում։'],
  ['Bicicleta', 'Հեծանիվ', '🚲', [['Ruedas', 'Անիվներ'], ['Pedales', 'Ոտնակներ'], ['Parque', 'Այգի'], ['Coche', 'Մեքենա']], 'Vehículo ecológico sin motor que se mueve con tus piernas.', 'Առանց շարժիչի փոխադրամիջոց, որը շարժվում է ոտքերի ուժով։'],
  ['Cine', 'Կինոթատրոն', '🎬', [['Película', 'Ֆիլմ'], ['Palomitas', 'Պոպկորն'], ['Pantalla', 'Էկրան'], ['Actor', 'Դերասան']], 'Sala oscura con muchas butacas donde vemos historias famosas.', 'Մութ դահլիճ՝ շատ աթոռներով, որտեղ հայտնի պատմություններ ենք դիտում։'],
  ['Pizza', 'Պիցցա', '🍕', [['Italia', 'Իտալիա'], ['Queso', 'Պանիր'], ['Tomate', 'Լոլիկ'], ['Redonda', 'Կլոր']], 'Comida caliente cortada en triángulos muy popular en fiestas.', 'Եռանկյունների կտրատված տաք ուտեստ՝ շատ տարածված խնջույքներին։'],
  ['Guitarra', 'Կիթառ', '🎸', [['Cuerdas', 'Լարեր'], ['Música', 'Երաժշտություն'], ['Tocar', 'Նվագել'], ['Instrumento', 'Գործիք']], 'Objeto de madera famoso en España para acompañar canciones.', 'Իսպանիայում հայտնի փայտե իր՝ երգերին նվագակցելու համար։'],
  ['Reloj', 'Ժամացույց', '⌚', [['Hora', 'Ժամ'], ['Tiempo', 'Ժամանակ'], ['Minuto', 'Րոպե'], ['Mano', 'Ձեռք']], 'Objeto con números que miras para no llegar tarde.', 'Թվերով իր, որին նայում ես չուշանալու համար։'],
  ['Invierno', 'Ձմեռ', '❄️', [['Frío', 'Ցուրտ'], ['Nieve', 'Ձյուն'], ['Abrigo', 'Վերարկու'], ['Diciembre', 'Դեկտեմբեր']], 'Estación en la que celebramos la Navidad y bebemos chocolate caliente.', 'Տարվա եղանակ, երբ նշում ենք Ամանորը և տաք շոկոլադ ենք խմում։'],
  ['Escuela', 'Դպրոց', '🏫', [['Profesor', 'Ուսուցիչ'], ['Estudiar', 'Սովորել'], ['Clase', 'Դասարան'], ['Libro', 'Գիրք']], 'Edificio al que van los alumnos de lunes a viernes por la mañana.', 'Շենք, ուր աշակերտները գնում են երկուշաբթիից ուրբաթ առավոտյան։'],
  ['Helado', 'Պաղպաղակ', '🍦', [['Frío', 'Սառը'], ['Verano', 'Ամառ'], ['Dulce', 'Քաղցր'], ['Vainilla', 'Վանիլ']], 'Postre cremoso de fresa o limón servido en cono.', 'Ելակի կամ կիտրոնի սերուցքային աղանդեր՝ կոնի մեջ։'],
  ['Hospital', 'Հիվանդանոց', '🏥', [['Médico', 'Բժիշկ'], ['Enfermo', 'Հիվանդ'], ['Ambulancia', 'Շտապօգնություն'], ['Medicina', 'Դեղ']], 'Edificio importante donde especialistas con bata blanca cuidan tu salud.', 'Կարևոր շենք, որտեղ սպիտակ խալաթով մասնագետները բուժում են մարդկանց։'],
  ['Gafas de sol', 'Արևային ակնոց', '🕶️', [['Ojos', 'Աչքեր'], ['Sol', 'Արև'], ['Ver', 'Տեսնել'], ['Cara', 'Դեմք']], 'Accesorio oscuro que llevas en la playa cuando hay mucha luz.', 'Մուգ աքսեսուար, որը դնում ես լողափում ուժեղ լույսի ժամանակ։'],
  ['Cumpleaños', 'Ծննդյան օր', '🎂', [['Fiesta', 'Խնջույք'], ['Tarta', 'Տորթ'], ['Regalo', 'Նվեր'], ['Velas', 'Մոմեր']], 'Día especial una vez al año cuando celebras que cumples un año más.', 'Տարին մեկ անգամ նշվող հատուկ օր, երբ մեկ տարով մեծանում ես։'],
  ['Tren', 'Գնացք', '🚆', [['Estación', 'Կայարան'], ['Vías', 'Ռելսեր'], ['Rápido', 'Արագ'], ['Viajar', 'Ճանապարհորդել']], 'Transporte muy largo con vagones que une distintas ciudades.', 'Շատ երկար փոխադրամիջոց վագոններով, որը միացնում է քաղաքները։'],
  ['Zapatillas', 'Մարզակոշիկներ', '👟', [['Pies', 'Ոտքեր'], ['Correr', 'Վազել'], ['Deporte', 'Սպորտ'], ['Zapatos', 'Կոշիկներ']], 'Calzado muy cómodo para entrenar, caminar y saltar.', 'Շատ հարմար կոշիկ՝ մարզվելու, քայլելու և ցատկելու համար։'],
  ['Lluvia', 'Անձրև', '🌧️', [['Agua', 'Ջուր'], ['Paraguas', 'Անձրևանոց'], ['Nubes', 'Ամպեր'], ['Mojado', 'Թաց']], 'Miles de gotas que caen del cielo y ayudan a crecer a las flores.', 'Երկնքից թափվող կաթիլներ, որոնք օգնում են ծաղիկներին աճել։'],
  ['Cámara', 'Ֆոտոխցիկ', '📷', [['Foto', 'Լուսանկար'], ['Imagen', 'Պատկեր'], ['Mirar', 'Նայել'], ['Sonreír', 'Ժպտալ']], 'Aparato con lente que usan los viajeros para guardar recuerdos.', 'Ոսպնյակով սարք՝ ճամփորդության հուշերը պահելու համար։'],
  ['Mochila', 'Ուսապարկ', '🎒', [['Espalda', 'Մեջք'], ['Libros', 'Գրքեր'], ['Escuela', 'Դպրոց'], ['Bolsa', 'Պայուսակ']], 'Accesorio con cremallera para llevar cuadernos y una botella.', 'Կայծակաճարմանդով պայուսակ՝ տետրեր և ջուր տանելու համար։'],
  ['Bailar', 'Պարել', '💃', [['Música', 'Երաժշտություն'], ['Ritmo', 'Ռիթմ'], ['Mover', 'Շարժել'], ['Fiesta', 'Խնջույք']], 'Actividad alegre en pareja o grupo siguiendo una melodía.', 'Ուրախ զբաղմունք զույգով կամ խմբով՝ մեղեդուն հետևելով։'],
  ['Supermercado', 'Սուպերմարկետ', '🛒', [['Comprar', 'Գնել'], ['Comida', 'Ուտելիք'], ['Dinero', 'Փող'], ['Carrito', 'Սայլակ']], 'Tienda grande con pasillos donde hay frutas, leche y pan.', 'Մեծ խանութ՝ շարքերով, որտեղ կան մրգեր, կաթ և հաց։'],
  ['Delfín', 'Դելֆին', '🐬', [['Mar', 'Ծով'], ['Nadar', 'Լողալ'], ['Saltar', 'Ցատկել'], ['Pez', 'Ձուկ']], 'Animal gris muy inteligente y simpático que vive en el océano.', 'Շատ խելացի և համակրելի մոխրագույն ծովային կենդանի։'],
  ['Concierto', 'Համերգ', '🎤', [['Cantante', 'Երգիչ'], ['Música', 'Երաժշտություն'], ['Escenario', 'Բեմ'], ['Entradas', 'Տոմսեր']], 'Evento en directo donde miles de fans aplauden y disfrutan juntos.', 'Կենդանի միջոցառում, որտեղ հազարավոր երկրպագուներ ծափահարում են։'],
  ['Paraguas', 'Անձրևանոց', '☂️', [['Lluvia', 'Անձրև'], ['Agua', 'Ջուր'], ['Abrir', 'Բացել'], ['Cabeza', 'Գլուխ']], 'Objeto con mango que llevas un día gris para no mojarte.', 'Բռնակով իր, որը պահում ես մռայլ օրը չթրջվելու համար։'],
  ['Videojuego', 'Տեսախաղ', '🎮', [['Jugar', 'Խաղալ'], ['Consola', 'Խաղային սարք'], ['Pantalla', 'Էկրան'], ['Nivel', 'Մակարդակ']], 'Entretenimiento digital donde controlas un personaje y cumples misiones.', 'Թվային զվարճանք, որտեղ կառավարում ես կերպար և կատարում առաքելություններ։'],
  ['Desayuno', 'Նախաճաշ', '🥐', [['Mañana', 'Առավոտ'], ['Café', 'Սուրճ'], ['Comer', 'Ուտել'], ['Pan', 'Հաց']], 'La primera comida del día que te da energía antes de salir.', 'Օրվա առաջին կերակուրը, որը էներգիա է տալիս դուրս գալուց առաջ։'],
];

export const TABOO_CARDS: TabooCard[] = RAW_TABOO.map((r, i) => ({
  id: `t${i + 1}`,
  wordEs: r[0],
  wordHy: r[1],
  emoji: r[2],
  forbidden: r[3].map(([es, hy]) => ({ es, hy })),
  exampleEs: r[4],
  exampleHy: r[5],
}));

/* ============================================================================
   GAME 3: ¿QUIÉN SOY? (32 RIDDLES)
   ============================================================================ */

export interface WhoAmIRiddle {
  id: string;
  answerEs: string;
  answerHy: string;
  emoji: string;
  categoryEs: string;
  categoryHy: string;
  clues: Array<{ es: string; hy: string }>;
  options: Array<{ es: string; hy: string }>;
}

type RawWho = [string, string, string, string, string, [string, string][], [string, string][]];

const RAW_WHO: RawWho[] = [
  ['Médico', 'Բժիշկ', '🩺', 'Profesión', 'Մասնագիտություն', [['Trabajo en un hospital.', 'Աշխատում եմ հիվանդանոցում։'], ['Llevo una bata blanca.', 'Կրում եմ սպիտակ խալաթ։'], ['Escucho tu corazón.', 'Լսում եմ քո սրտի զարկը։'], ['Ayudo a las personas a curarse.', 'Օգնում եմ մարդկանց բուժվել։']], [['Médico', 'Բժիշկ'], ['Chef', 'Խոհարար'], ['Piloto', 'Օդաչու'], ['Actor', 'Դերասան']]],
  ['Futbolista', 'Ֆուտբոլիստ', '⚽', 'Deporte', 'Սպորտ', [['Entreno casi todos los días.', 'Մարզվում եմ գրեթե ամեն օր։'], ['Llevo camiseta con número.', 'Կրում եմ համարով մարզաշապիկ։'], ['Juego en un gran estadio.', 'Խաղում եմ մեծ մարզադաշտում։'], ['Marco goles con el pie.', 'Ոտքով գոլեր եմ խփում։']], [['Futbolista', 'Ֆուտբոլիստ'], ['Nadador', 'Լողորդ'], ['Cantante', 'Երգիչ'], ['Bombero', 'Հրշեջ']]],
  ['Cantante', 'Երգիչ', '🎤', 'Música', 'Երաժշտություն', [['Viajo a muchas ciudades.', 'Ճամփորդում եմ շատ քաղաքներ։'], ['Subo a un escenario con luces.', 'Բարձրանում եմ լույսերով բեմ։'], ['Siempre llevo un micrófono.', 'Միշտ միկրոֆոն եմ պահում։'], ['La gente escucha mis canciones.', 'Մարդիկ լսում են իմ երգերը։']], [['Cantante', 'Երգիչ'], ['Pintor', 'Նկարիչ'], ['Profesor', 'Ուսուցիչ'], ['Dentista', 'Ատամնաբույժ']]],
  ['Elefante', 'Փիղ', '🐘', 'Animal', 'Կենդանի', [['Soy un animal terrestre gigante.', 'Հսկա ցամաքային կենդանի եմ։'], ['Tengo orejas enormes.', 'Ունեմ հսկա ականջներ։'], ['Tengo una trompa larga.', 'Ունեմ երկար կնճիթ։'], ['Soy gris y tengo gran memoria.', 'Մոխրագույն եմ և լավ հիշողություն ունեմ։']], [['Elefante', 'Փիղ'], ['Jirafa', 'Ընձուղտ'], ['León', 'Առյուծ'], ['Oso', 'Արջ']]],
  ['Spider-Man', 'Սարդ-մարդ', '🕷️', 'Película', 'Ֆիլմ', [['Vivo en Nueva York.', 'Ապրում եմ Նյու Յորքում։'], ['Llevo un traje rojo y azul.', 'Կրում եմ կարմիր և կապույտ կոստյում։'], ['Subo por las paredes.', 'Բարձրանում եմ պատերով։'], ['Lanzo telarañas con las manos.', 'Ձեռքերով սարդոստայն եմ արձակում։']], [['Spider-Man', 'Սարդ-մարդ'], ['Batman', 'Բեթմեն'], ['Harry Potter', 'Հարի Փոթեր'], ['Shrek', 'Շրեկ']]],
  ['Bombero', 'Հրշեջ', '🚒', 'Profesión', 'Մասնագիտություն', [['Llevo un casco resistente.', 'Կրում եմ ամուր սաղավարտ։'], ['Conduzco un camión rojo.', 'Վարում եմ կարմիր բեռնատար։'], ['Uso mucha agua en mi trabajo.', 'Շատ ջուր եմ օգտագործում։'], ['Apago incendios y rescato gente.', 'Հանգցնում եմ հրդեհներ և փրկում մարդկանց։']], [['Bombero', 'Հրշեջ'], ['Policía', 'Ոստիկան'], ['Taxista', 'Տաքսու վարորդ'], ['Músico', 'Երաժիշտ']]],
  ['Chef', 'Շեֆ-խոհարար', '👨‍🍳', 'Profesión', 'Մասնագիտություն', [['Trabajo rodeado de aromas.', 'Աշխատում եմ համեղ բույրերի մեջ։'], ['Llevo un gorro blanco alto.', 'Կրում եմ բարձր սպիտակ գլխարկ։'], ['Cocino en un restaurante.', 'Եփում եմ ռեստորանում։'], ['Creo platos deliciosos.', 'Պատրաստում եմ համեղ ուտեստներ։']], [['Chef', 'Շեֆ-խոհարար'], ['Médico', 'Բժիշկ'], ['Cartero', 'Փոստատար'], ['Guía', 'Զբոսավար']]],
  ['Astronauta', 'Տիեզերագնաց', '🧑‍🚀', 'Profesión', 'Մասնագիտություն', [['Llevo un traje blanco especial.', 'Կրում եմ հատուկ սպիտակ հագուստ։'], ['Viajo dentro de un cohete.', 'Թռչում եմ հրթիռով։'], ['Veo la Tierra desde lejos.', 'Հեռվից տեսնում եմ Երկիրը։'], ['Floto en el espacio.', 'Լողում եմ տիեզերքում։']], [['Astronauta', 'Տիեզերագնաց'], ['Piloto', 'Օդաչու'], ['Científico', 'Գիտնական'], ['Buzo', 'Ջրասուզակ']]],
  ['Jirafa', 'Ընձուղտ', '🦒', 'Animal', 'Կենդանի', [['Vivo en África.', 'Ապրում եմ Աֆրիկայում։'], ['Soy amarilla con manchas.', 'Դեղին եմ՝ բծերով։'], ['Como hojas muy altas.', 'Ուտում եմ բարձր ծառերի տերևներ։'], ['Tengo el cuello más largo.', 'Ունեմ ամենաերկար վիզը։']], [['Jirafa', 'Ընձուղտ'], ['Cebra', 'Զեբր'], ['Tigre', 'Վագր'], ['Camello', 'Ուղտ']]],
  ['Pingüino', 'Պինգվին', '🐧', 'Animal', 'Կենդանի', [['Soy un ave que no vuela.', 'Թռչուն եմ, բայց չեմ թռչում։'], ['Soy blanco y negro.', 'Սև ու սպիտակ եմ։'], ['Me encanta el hielo.', 'Սիրում եմ սառույցը։'], ['Nado muy rápido para pescar.', 'Արագ լողում եմ ձուկ բռնելու համար։']], [['Pingüino', 'Պինգվին'], ['Águila', 'Արծիվ'], ['Oso polar', 'Սպիտակ արջ'], ['Pato', 'Բադ']]],
  ['Piloto', 'Օդաչու', '👨‍✈️', 'Profesión', 'Մասնագիտություն', [['Llevo uniforme con gorra.', 'Կրում եմ համազգեստ և գլխարկ։'], ['Trabajo sobre las nubes.', 'Աշխատում եմ ամպերից վերև։'], ['Saludo a los pasajeros.', 'Ողջունում եմ ուղևորներին։'], ['Conduzco un avión.', 'Վարում եմ ինքնաթիռ։']], [['Piloto', 'Օդաչու'], ['Capitán', 'Նավապետ'], ['Taxista', 'Վարորդ'], ['Ingeniero', 'Ինժեներ']]],
  ['Harry Potter', 'Հարի Փոթեր', '⚡', 'Personaje', 'Կերպար', [['Llevo gafas redondas.', 'Կրում եմ կլոր ակնոց։'], ['Tengo un rayo en la frente.', 'Ճակատիս կայծակի նշան ունեմ։'], ['Estudio magia en Hogwarts.', 'Մոգություն եմ սովորում Հոգվարթսում։'], ['Tengo una varita y una lechuza.', 'Կախարդական փայտիկ և բու ունեմ։']], [['Harry Potter', 'Հարի Փոթեր'], ['Aladdín', 'Ալադին'], ['Batman', 'Բեթմեն'], ['Mario', 'Մարիո']]],
  ['Teléfono móvil', 'Բջջային հեռախոս', '📱', 'Objeto', 'Առարկա', [['Casi siempre estoy contigo.', 'Գրեթե միշտ քեզ հետ եմ։'], ['Necesito batería.', 'Մարտկոցի կարիք ունեմ։'], ['Tengo cámara y reloj.', 'Ունեմ տեսախցիկ և ժամացույց։'], ['Sirvo para llamar y chatear.', 'Ծառայում եմ զանգելու և գրելու համար։']], [['Teléfono móvil', 'Բջջային հեռախոս'], ['Televisor', 'Հեռուստացույց'], ['Reloj', 'Ժամացույց'], ['Libro', 'Գիրք']]],
  ['Cristiano Ronaldo', 'Կրիշտիանու Ռոնալդու', '🇵🇹', 'Deportista', 'Մարզիկ', [['Nací en Portugal.', 'Ծնվել եմ Պորտուգալիայում։'], ['Mi número es el siete.', 'Իմ համարը յոթն է։'], ['Gané cinco Balones de Oro.', 'Հաղթել եմ հինգ Ոսկե գնդակ։'], ['Celebro goles gritando "¡Siuuu!".', 'Գոլերը նշում եմ «Siuuu» գոռալով։']], [['Cristiano Ronaldo', 'Կրիշտիանու Ռոնալդու'], ['Lionel Messi', 'Լիոնել Մեսսի'], ['Nadal', 'Նադալ'], ['Mbappé', 'Մբապե']]],
  ['Bailarina', 'Պարուհի', '🩰', 'Arte', 'Արվեստ', [['Me muevo con elegancia.', 'Նրբագեղ եմ շարժվում։'], ['Practico frente a espejos.', 'Պարապում եմ հայելիների առաջ։'], ['Sigo el ritmo de la música.', 'Հետևում եմ երաժշտության ռիթմին։'], ['Actúo en festivales de danza.', 'Ելույթ եմ ունենում պարի փառատոներում։']], [['Bailarina', 'Պարուհի'], ['Pianista', 'Դաշնակահարուհի'], ['Doctora', 'Բժշկուհի'], ['Pintora', 'Նկարչուհի']]],
  ['Espejo', 'Հայելի', '🪞', 'Objeto', 'Առարկա', [['Estoy colgado en casa.', 'Կախված եմ տանը։'], ['Me miras cada mañana.', 'Ամեն առավոտ ինձ ես նայում։'], ['Si sonríes, yo sonrío.', 'Եթե ժպտաս, ես էլ կժպտամ։'], ['Reflejo tu propia imagen.', 'Արտացոլում եմ քո պատկերը։']], [['Espejo', 'Հայելի'], ['Ventana', 'Պատուհան'], ['Cuadro', 'Նկար'], ['Puerta', 'Դուռ']]],
  ['Profesor', 'Ուսուցիչ', '👩‍🏫', 'Profesión', 'Մասնագիտություն', [['Enseño cosas nuevas.', 'Նոր բաներ եմ սովորեցնում։'], ['Hago preguntas cada día.', 'Ամեն օր հարցեր եմ տալիս։'], ['Trabajo con libros y juegos.', 'Աշխատում եմ գրքերով և խաղերով։'], ['Ayudo a hablar español mejor.', 'Օգնում եմ ավելի լավ իսպաներեն խոսել։']], [['Profesor', 'Ուսուցիչ'], ['Juez', 'Դատավոր'], ['Periodista', 'Լրագրող'], ['Guía', 'Զբոսավար']]],
  ['Gato', 'Կատու', '🐱', 'Animal', 'Կենդանի', [['Me encanta dormir al sol.', 'Սիրում եմ արևի տակ քնել։'], ['Caigo siempre de pie.', 'Միշտ թաթերի վրա եմ ընկնում։'], ['Tengo bigotes largos.', 'Երկար բեղեր ունեմ։'], ['Digo "miau" por comida.', 'Ուտելիքի համար «մյաու» եմ ասում։']], [['Gato', 'Կատու'], ['Perro', 'Շուն'], ['Conejo', 'Ճագար'], ['Zorro', 'Աղվես']]],
  ['Shakira', 'Շակիրա', '🎶', 'Cantante', 'Երգչուհի', [['Soy de Colombia.', 'Կոլումբիայից եմ։'], ['Canto en español e inglés.', 'Երգում եմ իսպաներեն և անգլերեն։'], ['Canté "Waka Waka".', 'Երգել եմ «Waka Waka»-ն։'], ['Soy famosa por mi voz y baile.', 'Հայտնի եմ ձայնով և պարով։']], [['Shakira', 'Շակիրա'], ['Rosalía', 'Ռոսալիա'], ['Aitana', 'Այտանա'], ['Dua Lipa', 'Դուա Լիպա']]],
  ['Llave', 'Բանալի', '🔑', 'Objeto', 'Առարկա', [['Soy pequeña y de metal.', 'Փոքր եմ և մետաղից։'], ['Tengo dientes y no muerdo.', 'Ատամներ ունեմ, բայց չեմ կծում։'], ['Si me pierdes, no entras.', 'Կորցնես՝ տուն չես մտնի։'], ['Abro puertas y candados.', 'Բացում եմ դռներ ու կողպեքներ։']], [['Llave', 'Բանալի'], ['Moneda', 'Մետաղադրամ'], ['Cuchara', 'Գդալ'], ['Anillo', 'Մատանի']]],
  ['Canguro', 'Կենգուրու', '🦘', 'Animal', 'Կենդանի', [['Vivo en Australia.', 'Ապրում եմ Ավստրալիայում։'], ['Tengo patas muy fuertes.', 'Շատ ուժեղ թաթեր ունեմ։'], ['Doy grandes saltos.', 'Մեծ ցատկեր եմ անում։'], ['Llevo a mi bebé en una bolsa.', 'Ձագիս պահում եմ գրպանումս։']], [['Canguro', 'Կենգուրու'], ['Koala', 'Կոալա'], ['Conejo', 'Ճագար'], ['Ciervo', 'Եղջերու']]],
  ['Dentista', 'Ատամնաբույժ', '🦷', 'Profesión', 'Մասնագիտություն', [['Trabajo en una clínica.', 'Աշխատում եմ կլինիկայում։'], ['Uso luz y espejo pequeño.', 'Լույս ու փոքր հայելի եմ օգտագործում։'], ['Aconsejo pocos dulces.', 'Խորհուրդ եմ տալիս քիչ քաղցր ուտել։'], ['Cuido tu sonrisa y dientes.', 'Հոգ եմ տանում ատամներիդ մասին։']], [['Dentista', 'Ատամնաբույժ'], ['Óptico', 'Ակնաբույժ'], ['Chef', 'Խոհարար'], ['Piloto', 'Օդաչու']]],
  ['Lionel Messi', 'Լիոնել Մեսսի', '🇦🇷', 'Deportista', 'Մարզիկ', [['Nací en Argentina.', 'Ծնվել եմ Արգենտինայում։'], ['Jugué años en el Barcelona.', 'Տարիներ խաղացել եմ Բարսելոնայում։'], ['Gané el Mundial 2022.', 'Հաղթել եմ 2022-ի Աշխարհի գավաթը։'], ['Llevo el número diez.', 'Կրում եմ 10 համարը։']], [['Lionel Messi', 'Լիոնել Մեսսի'], ['Neymar', 'Նեյմար'], ['Cristiano Ronaldo', 'Ռոնալդու'], ['Modric', 'Մոդրիչ']]],
  ['Libro', 'Գիրք', '📖', 'Objeto', 'Առարկա', [['Tengo muchas hojas.', 'Շատ թերթեր ունեմ։'], ['Vivo en bibliotecas.', 'Գրադարաններում եմ ապրում։'], ['Cuento aventuras en silencio.', 'Լուռ արկածներ եմ պատմում։'], ['Me abres para leer.', 'Բացում ես կարդալու համար։']], [['Libro', 'Գիրք'], ['Mapa', 'Քարտեզ'], ['Cuadro', 'Նկար'], ['Reloj', 'Ժամացույց']]],
  ['Batman', 'Բեթմեն', '🦇', 'Personaje', 'Կերպար', [['Protejo Gotham de noche.', 'Գիշերը պաշտպանում եմ Գոթեմը։'], ['Uso gran tecnología.', 'Մեծ տեխնոլոգիա եմ օգտագործում։'], ['Conduzco un coche negro.', 'Սև մեքենա եմ վարում։'], ['Mi símbolo es un murciélago.', 'Խորհրդանիշս չղջիկն է։']], [['Batman', 'Բեթմեն'], ['Superman', 'Սուպերմեն'], ['Spider-Man', 'Սարդ-մարդ'], ['Iron Man', 'Երկաթե մարդ']]],
  ['Fotógrafo', 'Լուսանկարիչ', '📸', 'Profesión', 'Մասնագիտություն', [['Busco la mejor luz.', 'Փնտրում եմ լավագույն լույսը։'], ['Digo "¡Sonríe!" siempre.', 'Միշտ ասում եմ «Ժպտա՛»։'], ['Trabajo en viajes y eventos.', 'Աշխատում եմ միջոցառումներին։'], ['Llevo una cámara profesional.', 'Պրոֆեսիոնալ տեսախցիկ ունեմ։']], [['Fotógrafo', 'Լուսանկարիչ'], ['Pintor', 'Նկարիչ'], ['Actor', 'Դերասան'], ['Músico', 'Երաժիշտ']]],
  ['Tortuga', 'Կրիա', '🐢', 'Animal', 'Կենդանի', [['Vivo muchos años.', 'Շատ երկար եմ ապրում։'], ['Camino muy despacio.', 'Շատ դանդաղ եմ քայլում։'], ['Escondo mi cabeza.', 'Թաքցնում եմ գլուխս։'], ['Llevo mi casa en la espalda.', 'Տունս մեջքիս եմ տանում։']], [['Tortuga', 'Կրիա'], ['Caracol', 'Խխունջ'], ['Rana', 'Գորտ'], ['Pez', 'Ձուկ']]],
  ['Veterinario', 'Անասնաբույժ', '🐾', 'Profesión', 'Մասնագիտություն', [['Mis pacientes tienen pelo.', 'Իմ հիվանդները մորթի ունեն։'], ['Atiendo perros y gatos.', 'Բուժում եմ շների և կատուների։'], ['Curo a las mascotas.', 'Հոգ եմ տանում կենդանիների մասին։'], ['Soy el médico de animales.', 'Կենդանիների բժիշկն եմ։']], [['Veterinario', 'Անասնաբույժ'], ['Médico', 'Բժիշկ'], ['Granjero', 'Ֆերմեր'], ['Entrenador', 'Մարզիչ']]],
  ['Elsa', 'Էլզա', '❄️', 'Personaje', 'Կերպար', [['Soy reina de una película.', 'Մուլտֆիլմի թագուհի եմ։'], ['Mi hermana es Anna.', 'Քույրս Աննան է։'], ['Canto sobre la libertad.', 'Ազատության մասին եմ երգում։'], ['Creo hielo y castillos de nieve.', 'Սառույց ու ձյունե ամրոց եմ ստեղծում։']], [['Elsa', 'Էլզա'], ['Moana', 'Մոանա'], ['Cenicienta', 'Մոխրոտիկ'], ['Ariel', 'Արիել']]],
  ['Policía', 'Ոստիկան', '👮', 'Profesión', 'Մասնագիտություն', [['Llevo uniforme azul.', 'Կապույտ համազգեստ եմ կրում։'], ['Mantengo el orden.', 'Կարգուկանոն եմ պահպանում։'], ['Dirijo el tráfico.', 'Կարգավորում եմ երթևեկությունը։'], ['Protejo a la ciudad.', 'Պաշտպանում եմ քաղաքը։']], [['Policía', 'Ոստիկան'], ['Bombero', 'Հրշեջ'], ['Cartero', 'Փոստատար'], ['Piloto', 'Օդաչու']]],
  ['Despertador', 'Զարթուցիչ', '⏰', 'Objeto', 'Առարկա', [['Estoy junto a tu cama.', 'Մահճակալիդ կողքին եմ։'], ['De noche estoy callado.', 'Գիշերը լուռ եմ։'], ['Sueno fuerte cada mañana.', 'Ամեն առավոտ բարձր զնգում եմ։'], ['Te despierto para clase.', 'Արթնացնում եմ քեզ դասի համար։']], [['Despertador', 'Զարթուցիչ'], ['Lámpara', 'Լամպ'], ['Almohada', 'Բարձ'], ['Radio', 'Ռադիո']]],
  ['León', 'Առյուծ', '🦁', 'Animal', 'Կենդանի', [['Vivo en la sabana.', 'Ապրում եմ սավաննայում։'], ['Tengo gran melena dorada.', 'Ոսկեգույն մեծ բաշ ունեմ։'], ['Rujo muy fuerte.', 'Շատ բարձր եմ մռնչում։'], ['Soy el rey de la selva.', 'Ջունգլիների արքան եմ։']], [['León', 'Առյուծ'], ['Tigre', 'Վագր'], ['Lobo', 'Գայլ'], ['Oso', 'Արջ']]],
];

export const WHO_AM_I_RIDDLES: WhoAmIRiddle[] = RAW_WHO.map((r, i) => ({
  id: `w${i + 1}`,
  answerEs: r[0],
  answerHy: r[1],
  emoji: r[2],
  categoryEs: r[3],
  categoryHy: r[4],
  clues: r[5].map(([es, hy]) => ({ es, hy })),
  options: r[6].map(([es, hy]) => ({ es, hy })),
}));

/* ============================================================================
   GAME 4: DESCIFRA LOS EMOJIS (105 UNIQUE COMBINATIONS)
   ============================================================================ */

export interface EmojiCombo {
  id: string;
  emojis: string;
  es: string;
  hy: string;
}

const RAW_EMOJIS: Array<[string, string, string]> = [
  ['👦 ⚽ 🏟️ 🏆', 'El chico juega al fútbol y gana el partido.', 'Տղան ֆուտբոլ է խաղում և հաղթում է խաղը։'],
  ['👧 🛍️ 👗 💳', 'La chica compra un vestido nuevo.', 'Աղջիկը նոր զգեստ է գնում։'],
  ['✈️ 🧳 🌴 ☀️', 'Una persona viaja de vacaciones a la playa.', 'Մարդը արձակուրդ է մեկնում լողափ։'],
  ['👩 🎤 🎸 🎶', 'La cantante canta una canción con guitarra.', 'Երգչուհին կիթառով երգ է երգում։'],
  ['🐶 🏃 🎾 🌳', 'El perro corre detrás de la pelota en el parque.', 'Շունը այգում վազում է գնդակի հետևից։'],
  ['👨‍🍳 🍅 🧀 🍕', 'El chef prepara una pizza deliciosa.', 'Խոհարարը համեղ պիցցա է պատրաստում։'],
  ['☔ 🌧️ 🚶 🏠', 'Alguien camina bajo la lluvia hacia su casa.', 'Ինչ-որ մեկը անձրևի տակ քայլում է տուն։'],
  ['📚 🎒 🚌 🏫', 'El estudiante va a la escuela en autobús.', 'Աշակերտը ավտոբուսով գնում է դպրոց։'],
  ['🎂 🕯️ 🎁 🥳', 'Todos celebran una fiesta de cumpleaños.', 'Բոլորը նշում են ծննդյան խնջույք։'],
  ['🎬 🍿 🥤 👫', 'Dos amigos ven una película en el cine.', 'Երկու ընկեր կինոյում ֆիլմ են դիտում։'],
  ['🚗 ⛽ 🛣️ ⛰️', 'La familia viaja en coche a la montaña.', 'Ընտանիքը մեքենայով գնում է լեռներ։'],
  ['🐱 🥛 😴 🛋️', 'El gato bebe leche y duerme en el sofá.', 'Կատուն կաթ է խմում և քնում է բազմոցին։'],
  ['☀️ 🏖️ 🏊 🍦', 'En verano nadamos en el mar y comemos helado.', 'Ամռանը լողում ենք ծովում և պաղպաղակ ենք ուտում։'],
  ['⏰ 🛏️ ☕ 🥐', 'Me despierto temprano y tomo el desayuno.', 'Վաղ եմ արթնանում և նախաճաշում եմ։'],
  ['🚲 🌳 🎧 😊', 'El chico monta en bicicleta escuchando música.', 'Տղան երաժշտություն լսելով հեծանիվ է քշում։'],
  ['⛷️ ❄️ 🏔️ ☕', 'Esquiamos en la nieve y bebemos algo caliente.', 'Դահուկ ենք քշում ձյան վրա և տաք խմիչք խմում։'],
  ['👩‍⚕️ 🩺 🏥 😊', 'La doctora ayuda a un paciente en el hospital.', 'Բժշկուհին հիվանդանոցում օգնում է հիվանդին։'],
  ['💃 🕺 🪩 🎵', 'Ellos bailan juntos en una fiesta.', 'Նրանք միասին պարում են խնջույքում։'],
  ['🛒 🍎 🍌 🥖', 'Compramos frutas y pan en el supermercado.', 'Սուպերմարկետում մրգեր և հաց ենք գնում։'],
  ['📱 💬 😂 👯', 'Dos amigas se envían mensajes graciosos.', 'Երկու ընկերուհի զվարճալի հաղորդագրություն են գրում։'],
  ['🚀 👨‍🚀 🌙 ⭐', 'El astronauta viaja en cohete a la Luna.', 'Տիեզերագնացը հրթիռով մեկնում է Լուսին։'],
  ['🎨 🖌️ 🖼️ 🌈', 'La artista pinta un cuadro de muchos colores.', 'Նկարչուհին շատ գույներով նկար է նկարում։'],
  ['🚆 🎫 🧳 🏙️', 'Tomamos el tren para visitar una gran ciudad.', 'Գնացքով մեկնում ենք մեծ քաղաք։'],
  ['📸 🗼 🇫🇷 🥐', 'Un turista saca fotos en París.', 'Զբոսաշրջիկը լուսանկարվում է Փարիզում։'],
  ['🏀 🏃‍♂️ ⏱️ 🎯', 'El jugador lanza el balón y encesta al final.', 'Խաղացողը նետում է գնդակը և միավոր վաստակում։'],
  ['🎸 🥁 🎹 🏟️', 'Un grupo de música da un gran concierto.', 'Երաժշտական խումբը մեծ համերգ է տալիս։'],
  ['🌙 🦉 🌲 ⛺', 'Acampamos en el bosque bajo las estrellas.', 'Անտառում աստղերի տակ վրան ենք խփում։'],
  ['🧁 🍓 🍫 👩‍🍳', 'Ella hornea pastelitos de fresa y chocolate.', 'Նա ելակով և շոկոլադով կեքսեր է թխում։'],
  ['🕵️ 🔍 🗝️ 🚪', 'El detective busca la llave secreta de la puerta.', 'Խուզարկուն փնտրում է գաղտնի բանալին։'],
  ['🚒 👨‍🚒 🔥 💧', 'El bombero apaga el fuego rápidamente.', 'Հրշեջը արագ հանգցնում է կրակը։'],
  ['🎮 👦 👧 🏆', 'Los amigos juegan videojuegos y celebran la victoria.', 'Ընկերները տեսախաղ են խաղում և նշում հաղթանակը։'],
  ['🐬 🌊 ⛵ ☀️', 'Los delfines saltan cerca del barco en el mar.', 'Դելֆինները ծովում ցատկում են նավակի մոտ։'],
  ['📦 🚚 🏠 😃', 'Llega un paquete sorpresa a nuestra casa.', 'Մեր տուն անակնկալ ծանրոց է գալիս։'],
  ['🦁 🦒 🦓 📷', 'Visitamos el zoo y sacamos fotos a los animales.', 'Կենդանաբանական այգում նկարում ենք կենդանիներին։'],
  ['🍽️ 🍝 🥗 🍷', 'La familia cena pasta y ensalada en un restaurante.', 'Ընտանիքը ռեստորանում մակարոն և աղցան է ընթրում։'],
  ['📞 🍕 🛵 🏠', 'Pedimos una pizza por teléfono y llega en moto.', 'Հեռախոսով պիցցա ենք պատվիրում։'],
  ['🧹 🧽 🛋️ ✨', 'Limpiamos el salón y todo queda brillante.', 'Մաքրում ենք հյուրասենյակը և ամեն ինչ փայլում է։'],
  ['🌻 🌱 💧 ☀️', 'Regamos las flores en el jardín con sol.', 'Արևի տակ պարտեզում ջրում ենք ծաղիկները։'],
  ['📖 💡 🌙 😴', 'Leo un libro antes de dormir por la noche.', 'Գիշերը քնելուց առաջ գիրք եմ կարդում։'],
  ['👟 🏃 🌅 💧', 'Corro por la mañana y bebo agua fresca.', 'Առավոտյան վազում եմ և սառը ջուր խմում։'],
  ['🥶 🧣 🧤 ⛄', 'Hace mucho frío y construimos un muñeco de nieve.', 'Շատ ցուրտ է, և ձնեմարդ ենք պատրաստում։'],
  ['🐕 🛁 🧼 💦', 'Bañamos al perro con agua y jabón.', 'Շանը լողացնում ենք ջրով և օճառով։'],
  ['🎹 👧 🎼 👏', 'La chica toca el piano y el público aplaude.', 'Աղջիկը դաշնամուր է նվագում, հանդիսատեսը ծափահարում է։'],
  ['🗺️ 🧭 🏝️ 💎', 'Seguimos el mapa para encontrar un tesoro.', 'Հետևում ենք քարտեզին՝ գանձ գտնելու համար։'],
  ['🥑 🍞 🍳 🍊', 'Preparo un desayuno saludable con zumo de naranja.', 'Առողջ նախաճաշ եմ պատրաստում նարնջի հյութով։'],
  ['🎭 🎟️ 🏛️ 👏', 'Vamos al teatro a ver una obra muy buena.', 'Գնում ենք թատրոն՝ լավ ներկայացում դիտելու։'],
  ['🚲 🔧 🛠️ 👍', 'Arreglo mi bicicleta antes de salir.', 'Դուրս գալուց առաջ վերանորոգում եմ հեծանիվս։'],
  ['🌦️ 🌈 📷 😍', 'Después de la lluvia sale un arcoíris precioso.', 'Անձրևից հետո գեղեցիկ ծիածան է դուրս գալիս։'],
  ['👨‍🏫 🇪🇸 💬 🌟', 'Aprendemos palabras nuevas en clase de español.', 'Իսպաներենի դասին նոր բառեր ենք սովորում։'],
  ['🏖️ 🏐 👫 ☀️', 'Jugamos al voleibol en la arena de la playa.', 'Լողափի ավազի վրա վոլեյբոլ ենք խաղում։'],
  ['🚗 🚦 🛑 🚶', 'El coche se detiene en el semáforo rojo.', 'Մեքենան կանգնում է կարմիր լուսացույցին։'],
  ['🛍️ 👟 🧥 💳', 'Compro unas zapatillas y una chaqueta.', 'Մարզակոշիկ և բաճկոն եմ գնում։'],
  ['🐻 🍯 🌲 🐝', 'El oso busca miel en el bosque.', 'Արջը անտառում մեղր է փնտրում։'],
  ['✈️ 🇪🇸 🥘 💃', 'Viajamos a España para comer paella y ver flamenco.', 'Մեկնում ենք Իսպանիա՝ պաելյա ուտելու և ֆլամենկո տեսնելու։'],
  ['🤒 🌡️ 🍵 🛏️', 'Tengo fiebre y descanso en la cama con té.', 'Ջերմություն ունեմ և թեյով հանգստանում եմ։'],
  ['🎾 🏃‍♀️ 🏆 🎉', 'La tenista gana el torneo y lo celebra.', 'Թենիսիստուհին հաղթում է մրցաշարում։'],
  ['🍰 ☕ 💬 👭', 'Dos amigas charlan en una cafetería con tarta.', 'Երկու ընկերուհի սրճարանում տորթով զրուցում են։'],
  ['🧩 👧 👦 💡', 'Resolvemos un rompecabezas difícil en equipo.', 'Թիմով լուծում ենք բարդ գլուխկոտրուկ։'],
  ['🐟 🎣 🛶 🌅', 'Un hombre pesca desde su barca al amanecer.', 'Տղամարդը լուսաբացին նավակից ձուկ է որսում։'],
  ['🎤 📺 🎥 🌍', 'El presentador cuenta las noticias en televisión.', 'Հաղորդավարը պատմում է նորությունները։'],
  ['🍔 🍟 🥤 😋', 'Almorzamos hamburguesa con patatas fritas.', 'Ճաշում ենք համբուրգեր և կարտոֆիլի ֆրի։'],
  ['🛸 👽 🌃 😲', 'Una nave espacial aparece en el cielo nocturno.', 'Գիշերային երկնքում տիեզերանավ է հայտնվում։'],
  ['🐒 🍌 🌴 😂', 'El mono come un plátano en la palmera.', 'Կապիկը արմավենու վրա բանան է ուտում։'],
  ['🎈 🎪 🤡 🍿', 'Vamos al circo y nos reímos mucho.', 'Գնում ենք կրկես և շատ ենք ծիծաղում։'],
  ['🏊‍♂️ 🏅 💦 👏', 'El nadador gana una medalla de oro.', 'Լողորդը ոսկե մեդալ է նվաճում։'],
  ['💌 🌹 😊 ❤️', 'Alguien recibe una carta bonita y una rosa.', 'Ինչ-որ մեկը գեղեցիկ նամակ և վարդ է ստանում։'],
  ['🚕 🧳 🛫 🌍', 'Vamos en taxi al aeropuerto para viajar.', 'Տաքսիով գնում ենք օդանավակայան։'],
  ['📚 🏛️ 🤫 ✍️', 'Estudiamos en silencio en la biblioteca.', 'Գրադարանում լուռ սովորում ենք։'],
  ['🎆 🎇 🕛 🥂', 'Miramos los fuegos artificiales en Año Nuevo.', 'Ամանորին հրավառություն ենք դիտում։'],
  ['🦜 🗣️ 😂 🏠', 'El loro repite todas las palabras en casa.', 'Թութակը տանը կրկնում է բոլոր բառերը։'],
  ['🛒 🍫 🍪 💸', 'Gasto mi dinero en dulces y galletas.', 'Գումարս ծախսում եմ քաղցրավենիքի վրա։'],
  ['🎻 🎺 🎷 🎼', 'La orquesta toca música clásica en el teatro.', 'Նվագախումբը դասական երաժշտություն է նվագում։'],
  ['🍉 🍓 🍍 🥣', 'Hacemos una macedonia de frutas frescas.', 'Թարմ մրգային աղցան ենք պատրաստում։'],
  ['🔑 ❌ 🚪 😅', 'Olvidé mis llaves dentro de casa.', 'Բանալիներս տան ներսում եմ մոռացել։'],
  ['🛹 🧢 🏙️ 😎', 'El chico patina por la ciudad con su monopatín.', 'Տղան սքեյթբորդով շրջում է քաղաքում։'],
  ['🐢 🏁 🐇 😮', 'La tortuga gana la carrera contra el conejo.', 'Կրիան հաղթում է նապաստակի դեմ մրցավազքում։'],
  ['⛈️ ⚡ 🐶 🛏️', 'El perro se esconde bajo la cama por la tormenta.', 'Շունը փոթորկից թաքնվում է մահճակալի տակ։'],
  ['📸 🌅 🏔️ ❤️', 'Sacamos una foto del atardecer en la montaña.', 'Լեռներում լուսանկարում ենք մայրամուտը։'],
  ['👨‍👩‍👧‍👦 🚗 🎡 🎢', 'La familia pasa el domingo en el parque de atracciones.', 'Ընտանիքը կիրակին անցկացնում է զվարճանքի այգում։'],
  ['🤖 🧹 🍳 👍', 'Un robot ayuda a cocinar y limpiar en casa.', 'Ռոբոտը տանը օգնում է եփել և մաքրել։'],
  ['🧥 🌧️ 🥾 🍂', 'En otoño paseamos por el parque pisando hojas.', 'Աշնանը տերևների վրայով զբոսնում ենք այգում։'],
  ['📱 🔋 🪫 🔌', 'Mi teléfono se queda sin batería y lo cargo.', 'Հեռախոսս լիցքաթափվում է, և լիցքավորում եմ։'],
  ['🐧 ❄️ 🐟 🌊', 'El pingüino pesca en el mar helado.', 'Պինգվինը սառցե ծովում ձուկ է որսում։'],
  ['🎤 🎶 🚿 😄', 'Canto mis canciones favoritas en la ducha.', 'Ցնցուղի տակ երգում եմ սիրելի երգերս։'],
  ['🚲 🐕 🧺 🌳', 'Vamos de picnic al parque con nuestra mascota.', 'Մեր շան հետ պիկնիկի ենք գնում այգի։'],
  ['🎁 🎀 🐕 😲', 'Abro una caja grande y sale un cachorro.', 'Մեծ տուփ եմ բացում, և շնիկ է դուրս գալիս։'],
  ['✈️ 🇺🇸 🗽 📸', 'Visitamos Nueva York y vemos la Estatua de la Libertad.', 'Այցելում ենք Նյու Յորք և տեսնում Ազատության արձանը։'],
  ['⚽ 🥅 🧤 🙌', 'El portero hace una parada increíble.', 'Դարպասապահը անհավանական սեյվ է անում։'],
  ['👗 👠 💃 ✨', 'Ella se prepara para una gran noche de baile.', 'Նա պատրաստվում է պարի մեծ երեկոյին։'],
  ['💻 ☕ 🎧 ✍️', 'Trabajo con el ordenador mientras escucho música.', 'Համակարգչով աշխատում եմ՝ երաժշտություն լսելով։'],
  ['🐘 💦 ☀️ 😄', 'El elefante juega con agua cuando hace calor.', 'Շոգին փիղը խաղում է ջրով։'],
  ['🚕 💨 ⏰ 😅', 'Tomo un taxi rápido porque llego tarde.', 'Արագ տաքսի եմ նստում, որովհետև ուշանում եմ։'],
  ['🍜 🥢 🇯🇵 😋', 'Pruebo comida japonesa con palillos.', 'Փայտիկներով փորձում եմ ճապոնական ուտելիք։'],
  ['🐉 🏰 ⚔️ 👑', 'Un dragón protege un castillo antiguo.', 'Վիշապը պահպանում է հին ամրոցը։'],
  ['🍿 🛋️ 📺 🌧️', 'En un día lluvioso vemos series en el sofá.', 'Անձրևոտ օրը բազմոցին սերիալ ենք դիտում։'],
  ['🌵 🐪 ☀️ 🏜️', 'Un camello camina despacio por el desierto.', 'Ուղտը դանդաղ քայլում է անապատում։'],
  ['🎸 🔥 🤘 🏟️', 'Un concierto de rock llena todo el estadio.', 'Ռոք համերգը լցնում է ամբողջ մարզադաշտը։'],
  ['🧴 🕶️ 👒 🏖️', 'Me pongo crema solar y sombrero en la playa.', 'Լողափում արևապաշտպան քսուք եմ քսում և գլխարկ դնում։'],
  ['🧁 🎁 👩‍🏫 💐', 'Regalamos flores y un pastel a nuestra profesora.', 'Ուսուցչուհուն ծաղիկներ և տորթ ենք նվիրում։'],
  ['🏅 ⚽ 💃 🏆', 'Razmik y Gayane celebran juntos un gran duelo.', 'Ռազմիկը և Գայանեն միասին նշում են մեծ մենամարտը։'],
  ['🚲 🥐 🥖 🇫🇷', 'Voy en bicicleta a la panadería por la mañana.', 'Առավոտյան հեծանիվով գնում եմ հացատուն։'],
  ['🦉 📚 🪄 🏰', 'Una lechuza trae una carta mágica al castillo.', 'Բուն կախարդական նամակ է բերում ամրոց։'],
  ['🚢 🌊 🏝️ 🦜', 'Un barco llega a una isla llena de loros.', 'Նավը հասնում է թութակներով լի կղզի։'],
  ['🎧 🏃‍♀️ 🌆 ⭐', 'Corro por la ciudad al atardecer con música.', 'Մայրամուտին երաժշտությամբ վազում եմ քաղաքում։'],
  ['🍎 🥪 🧃 🎒', 'Preparo mi merienda en la mochila para el viaje.', 'Ճամփորդության համար ուսապարկում նախաճաշ եմ դնում։'],
];

export const EMOJI_COMBOS: EmojiCombo[] = RAW_EMOJIS.map((r, i) => ({
  id: `e${i + 1}`,
  emojis: r[0],
  es: r[1],
  hy: r[2],
}));
