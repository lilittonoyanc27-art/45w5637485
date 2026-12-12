import { EAGLE_SCENES } from './dataA';
import { EagleSceneConfig } from './scenes';

/* ============================================================================
   GAME 5: ¿QUÉ HA DESAPARECIDO? (30 THEMED TRAYS)
   ============================================================================ */

export interface MissingItemDef {
  emoji: string;
  es: string;
  hy: string;
}

export interface MissingTray {
  id: string;
  themeEs: string;
  themeHy: string;
  items: MissingItemDef[];
  missingCount: number;
}

const ITEM_POOLS: Array<{ themeEs: string; themeHy: string; items: Array<[string, string, string]> }> = [
  { themeEs: 'Frutas deliciosas', themeHy: 'Համեղ մրգեր', items: [['🍎', 'Manzana', 'Խնձոր'], ['🍌', 'Plátano', 'Բանան'], ['🍊', 'Naranja', 'Նարինջ'], ['🍓', 'Fresa', 'Ելակ'], ['🍇', 'Uvas', 'Խաղող'], ['🍉', 'Sandía', 'Ձմերուկ'], ['🍐', 'Pera', 'Տանձ'], ['🍍', 'Piña', 'Անանաս'], ['🍒', 'Cerezas', 'Կեռաս'], ['🥝', 'Kiwi', 'Կիվի']] },
  { themeEs: 'Ropa y accesorios', themeHy: 'Հագուստ և աքսեսուարներ', items: [['👕', 'Camiseta', 'Մարզաշապիկ'], ['👖', 'Pantalones', 'Տաբատ'], ['👗', 'Vestido', 'Զգեստ'], ['👟', 'Zapatillas', 'Մարզակոշիկ'], ['🧥', 'Abrigo', 'Վերարկու'], ['🧢', 'Gorra', 'Կեպի'], ['🕶️', 'Gafas', 'Ակնոց'], ['🧣', 'Bufanda', 'Շարֆ'], ['🧦', 'Calcetines', 'Գուլպաներ'], ['🎒', 'Mochila', 'Ուսապարկ']] },
  { themeEs: 'Animales del mundo', themeHy: 'Աշխարհի կենդանիները', items: [['🐶', 'Perro', 'Շուն'], ['🐱', 'Gato', 'Կատու'], ['🦁', 'León', 'Առյուծ'], ['🐘', 'Elefante', 'Փիղ'], ['🦒', 'Jirafa', 'Ընձուղտ'], ['🐧', 'Pingüino', 'Պինգվին'], ['🐬', 'Delfín', 'Դելֆին'], ['🐢', 'Tortuga', 'Կրիա'], ['🐒', 'Mono', 'Կապիկ'], ['🦊', 'Zorro', 'Աղվես']] },
  { themeEs: 'Medios de transporte', themeHy: 'Փոխադրամիջոցներ', items: [['🚗', 'Coche', 'Մեքենա'], ['✈️', 'Avión', 'Ինքնաթիռ'], ['🚆', 'Tren', 'Գնացք'], ['🚲', 'Bicicleta', 'Հեծանիվ'], ['🚌', 'Autobús', 'Ավտոբուս'], ['⛵', 'Barco', 'Նավակ'], ['🚕', 'Taxi', 'Տաքսի'], ['🚁', 'Helicóptero', 'Ուղղաթիռ'], ['🛵', 'Moto', 'Մոտոցիկլ'], ['🚀', 'Cohete', 'Հրթիռ']] },
  { themeEs: 'Material escolar', themeHy: 'Դպրոցական պարագաներ', items: [['📚', 'Libros', 'Գրքեր'], ['✏️', 'Lápiz', 'Մատիտ'], ['✂️', 'Tijeras', 'Մկրատ'], ['📏', 'Regla', 'Քանոն'], ['🎒', 'Mochila', 'Ուսապարկ'], ['🖊️', 'Bolígrafo', 'Գրիչ'], ['📓', 'Cuaderno', 'Տետր'], ['🖍️', 'Colores', 'Մատիտներ'], ['💻', 'Ordenador', 'Համակարգիչ'], ['🗺️', 'Mapa', 'Քարտեզ']] },
  { themeEs: 'Deportes y equipo', themeHy: 'Սպորտ և մարզագույք', items: [['⚽', 'Balón de fútbol', 'Ֆուտբոլի գնդակ'], ['🏀', 'Baloncesto', 'Բասկետբոլ'], ['🎾', 'Tenis', 'Թենիս'], ['🏐', 'Voleibol', 'Վոլեյբոլ'], ['🏓', 'Ping-pong', 'Սեղանի թենիս'], ['🥊', 'Guantes', 'Ձեռնոցներ'], ['🏆', 'Trofeo', 'Գավաթ'], ['🏅', 'Medalla', 'Մեդալ'], ['⛷️', 'Esquí', 'Դահուկ'], ['🛹', 'Monopatín', 'Սքեյթբորդ']] },
  { themeEs: 'Objetos de la casa', themeHy: 'Տան առարկաներ', items: [['🛋️', 'Sofá', 'Բազմոց'], ['🛏️', 'Cama', 'Մահճակալ'], ['🪑', 'Silla', 'Աթոռ'], ['💡', 'Lámpara', 'Լամպ'], ['📺', 'Televisor', 'Հեռուստացույց'], ['⏰', 'Reloj', 'Ժամացույց'], ['🔑', 'Llave', 'Բանալի'], ['🪞', 'Espejo', 'Հայելի'], ['📱', 'Teléfono', 'Հեռախոս'], ['🪴', 'Planta', 'Բույս']] },
  { themeEs: 'Música y escenario', themeHy: 'Երաժշտություն և բեմ', items: [['🎸', 'Guitarra', 'Կիթառ'], ['🎹', 'Piano', 'Դաշնամուր'], ['🎤', 'Micrófono', 'Միկրոֆոն'], ['🎧', 'Auriculares', 'Ականջակալներ'], ['🥁', 'Tambor', 'Թմբուկ'], ['🎺', 'Trompeta', 'Շեփոր'], ['🎻', 'Violín', 'Ջութակ'], ['🎷', 'Saxofón', 'Սաքսոֆոն'], ['🎼', 'Partitura', 'Նոտաներ'], ['🪩', 'Bola disco', 'Դիսկո գունդ']] },
  { themeEs: 'Comida favorita', themeHy: 'Սիրելի ուտելիքներ', items: [['🍕', 'Pizza', 'Պիցցա'], ['🍔', 'Hamburguesa', 'Համբուրգեր'], ['🍝', 'Pasta', 'Մակարոն'], ['🥗', 'Ensalada', 'Աղցան'], ['🍦', 'Helado', 'Պաղպաղակ'], ['🍫', 'Chocolate', 'Շոկոլադ'], ['🥐', 'Cruasán', 'Կրուասան'], ['🍰', 'Tarta', 'Տորթ'], ['🍟', 'Patatas fritas', 'Կարտոֆիլի ֆրի'], ['🧀', 'Queso', 'Պանիր']] },
  { themeEs: 'Maleta de viaje', themeHy: 'Ճամփորդության ճամպրուկ', items: [['🧳', 'Maleta', 'Ճամպրուկ'], ['📷', 'Cámara', 'Ֆոտոխցիկ'], ['🗺️', 'Mapa', 'Քարտեզ'], ['🕶️', 'Gafas de sol', 'Արևային ակնոց'], ['☂️', 'Paraguas', 'Անձրևանոց'], ['🎫', 'Billete', 'Տոմս'], ['🧭', 'Brújula', 'Կողմնացույց'], ['🔦', 'Linterna', 'Լապտեր'], ['👒', 'Sombrero', 'Գլխարկ'], ['🎧', 'Auriculares', 'Ականջակալներ']] },
];

export const MISSING_TRAYS: MissingTray[] = Array.from({ length: 30 }, (_, i) => {
  const base = ITEM_POOLS[i % ITEM_POOLS.length];
  const mapped = base.items.map(([emoji, es, hy]) => ({ emoji, es, hy }));
  const rot = [...mapped.slice(i % 4), ...mapped.slice(0, i % 4)];
  return {
    id: `tray-${i + 1}`,
    themeEs: base.themeEs,
    themeHy: base.themeHy,
    items: rot.slice(0, i < 10 ? 8 : i < 20 ? 9 : 10),
    missingCount: i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 3,
  };
});

/* ============================================================================
   GAME 6: ¡DETECTA LA MENTIRA! (32 SETS)
   ============================================================================ */

export interface LieSet {
  id: string;
  statements: Array<{ es: string; hy: string; isLie: boolean }>;
  reasonEs: string;
  reasonHy: string;
}

type RawLie = [[string, string, boolean], [string, string, boolean], [string, string, boolean], string, string];

const RAW_LIES: RawLie[] = [
  [['Los elefantes son animales terrestres enormes.', 'Փղերը հսկայական ցամաքային կենդանիներ են։', false], ['Los gatos pueden hablar español por teléfono.', 'Կատուները կարող են հեռախոսով իսպաներեն խոսել։', true], ['Los delfines viven en el mar.', 'Դելֆինները ապրում են ծովում։', false], 'Los gatos maúllan, pero no hablan español.', 'Կատուները մլավում են, իսպաներեն չեն խոսում։'],
  [['Los pulpos tienen tres corazones.', 'Ութոտնուկները երեք սիրտ ունեն։', false], ['El tomate es botánicamente una fruta.', 'Լոլիկը բուսաբանորեն միրգ է։', false], ['Los pingüinos viven en el desierto del Sahara.', 'Պինգվինները ապրում են Սահարա անապատում։', true], 'Los pingüinos viven en zonas frías, no en el Sahara.', 'Պինգվիններն ապրում են սառը վայրերում, ոչ Սահարայում։'],
  [['Un partido de fútbol dura 90 minutos normales.', 'Ֆուտբոլի խաղը տևում է 90 րոպե։', false], ['En fútbol cada equipo juega con 25 personas en el campo.', 'Ֆուտբոլում ամեն թիմ խաղում է 25 հոգով։', true], ['El portero puede usar las manos en su área.', 'Դարպասապահը իր տուգանայինում կարող է ձեռքով խաղալ։', false], 'Cada equipo tiene 11 jugadores en el campo.', 'Ամեն թիմ խաղում է 11 խաղացողով։'],
  [['La capital de España es Madrid.', 'Իսպանիայի մայրաքաղաքը Մադրիդն է։', false], ['España está situada en Europa.', 'Իսպանիան գտնվում է Եվրոպայում։', false], ['En España solo existe el invierno todo el año.', 'Իսպանիայում ամբողջ տարին միայն ձմեռ է։', true], 'España tiene las cuatro estaciones y veranos cálidos.', 'Իսպանիան ունի չորս եղանակ և տաք ամառներ։'],
  [['Las abejas producen miel.', 'Մեղուները մեղր են արտադրում։', false], ['Las jirafas duermen muy poco cada día.', 'Ընձուղտները օրական շատ քիչ են քնում։', false], ['Los tiburones construyen nidos en los árboles.', 'Շնաձկները ծառերի վրա բներ են կառուցում։', true], 'Los tiburones viven siempre en el océano.', 'Շնաձկները միշտ ապրում են օվկիանոսում։'],
  [['La Tierra gira alrededor del Sol.', 'Երկիրը պտտվում է Արևի շուրջ։', false], ['La Luna está hecha de queso amarillo.', 'Լուսինը պատրաստված է դեղին պանրից։', true], ['El agua se congela a cero grados.', 'Ջուրը սառում է զրո աստիճանում։', false], 'La Luna está hecha de roca, no de queso.', 'Լուսինը ժայռից է, ոչ թե պանրից։'],
  [['El flamenco es un arte famoso de España.', 'Ֆլամենկոն Իսպանիայի հայտնի արվեստն է։', false], ['Una guitarra clásica suele tener seis cuerdas.', 'Դասական կիթառը վեց լար ունի։', false], ['El piano tiene solo cinco teclas.', 'Դաշնամուրն ունի ընդամենը հինգ ստեղն։', true], 'Un piano estándar tiene 88 teclas.', 'Ստանդարտ դաշնամուրն ունի 88 ստեղն։'],
  [['En Australia el verano ocurre en enero.', 'Ավստրալիայում ամառը հունվարին է։', false], ['Un año tiene doce meses.', 'Տարին տասներկու ամիս ունի։', false], ['Febrero siempre tiene treinta y cinco días.', 'Փետրվարը միշտ 35 օր ունի։', true], 'Febrero tiene 28 o 29 días.', 'Փետրվարն ունի 28 կամ 29 օր։'],
  [['Los murciélagos son mamíferos que vuelan.', 'Չղջիկները թռչող կաթնասուններ են։', false], ['Las avestruces vuelan hasta la Luna.', 'Ջայլամները թռչում են մինչև Լուսին։', true], ['Las ballenas son gigantes del océano.', 'Կետերը օվկիանոսի հսկաներն են։', false], 'Las avestruces corren rápido, pero no vuelan.', 'Ջայլամները արագ վազում են, բայց չեն թռչում։'],
  [['El chocolate viene del cacao.', 'Շոկոլադը ստացվում է կակաոյից։', false], ['Las patatas crecen bajo tierra.', 'Կարտոֆիլը հողի տակ է աճում։', false], ['Las pizzas crecen en árboles altos.', 'Պիցցաները բարձր ծառերի վրա են աճում։', true], 'La pizza se hornea en la cocina.', 'Պիցցան թխում են վառարանում։'],
  [['Los humanos tienen cinco sentidos principales.', 'Մարդիկ հինգ հիմնական զգայարան ունեն։', false], ['El corazón late todo el día.', 'Սիրտը ամբողջ օրը զարկում է։', false], ['Podemos respirar bajo el agua sin equipo.', 'Կարող ենք առանց սարքի ջրի տակ շնչել։', true], 'Necesitamos aire para respirar.', 'Մեզ շնչելու համար օդ է պետք։'],
  [['La paella es un plato típico de Valencia.', 'Պաելյան Վալենսիայի ավանդական ուտեստն է։', false], ['En México hay tradiciones llenas de color.', 'Մեքսիկայում կան գունեղ ավանդույթներ։', false], ['En Argentina nadie conoce el fútbol.', 'Արգենտինայում ոչ ոք ֆուտբոլ չգիտի։', true], 'El fútbol es muy querido en Argentina.', 'Արգենտինայում ֆուտբոլը շատ սիրված է։'],
  [['Los koalas comen hojas de eucalipto.', 'Կոալաները էվկալիպտի տերևներ են ուտում։', false], ['Los camellos resisten días sin agua.', 'Ուղտերը օրերով դիմանում են առանց ջրի։', false], ['Los osos polares son verdes fluorescentes.', 'Սպիտակ արջերը վառ կանաչ են։', true], 'El pelaje del oso polar se ve blanco.', 'Սպիտակ արջի մորթին սպիտակ է երևում։'],
  [['Un triángulo tiene tres lados.', 'Եռանկյունը երեք կողմ ունի։', false], ['Un cuadrado tiene diez esquinas.', 'Քառակուսին տասը անկյուն ունի։', true], ['Un minuto tiene sesenta segundos.', 'Մեկ րոպեն վաթսուն վայրկյան ունի։', false], 'Un cuadrado tiene cuatro lados y cuatro esquinas.', 'Քառակուսին ունի չորս կողմ և չորս անկյուն։'],
  [['Los aviones cruzan océanos enteros.', 'Ինքնաթիռները հատում են օվկիանոսներ։', false], ['Los submarinos viajan bajo el agua.', 'Սուզանավերը շարժվում են ջրի տակ։', false], ['Las bicicletas llevan ocho motores de cohete.', 'Հեծանիվները ութ հրթիռային շարժիչ ունեն։', true], 'Las bicicletas se mueven con pedales.', 'Հեծանիվները շարժվում են ոտնակներով։'],
  [['La nieve es blanca y fría.', 'Ձյունը սպիտակ է և սառը։', false], ['El fuego congela el agua en segundos.', 'Կրակը վայրկյանների ընթացքում սառեցնում է ջուրը։', true], ['El sol da luz y calor.', 'Արևը լույս և ջերմություն է տալիս։', false], 'El fuego calienta; el frío congela.', 'Կրակը տաքացնում է, ցուրտն է սառեցնում։'],
  [['Los perros tienen gran olfato.', 'Շները հիանալի հոտառություն ունեն։', false], ['Las tortugas viven muchos años.', 'Կրիաները շատ երկար են ապրում։', false], ['Las ranas conducen coches de carreras.', 'Գորտերը մրցարշավային մեքենա են վարում։', true], 'Las ranas saltan y nadan.', 'Գորտերը ցատկում և լողում են։'],
  [['La Torre Eiffel está en París.', 'Էյֆելյան աշտարակը Փարիզում է։', false], ['El Coliseo está en Roma.', 'Կոլիզեումը Հռոմում է։', false], ['Las pirámides de Egipto están en la Antártida.', 'Եգիպտոսի բուրգերը Անտարկտիդայում են։', true], 'Las pirámides están en Egipto, África.', 'Բուրգերը գտնվում են Եգիպտոսում։'],
  [['Las fresas tienen semillas por fuera.', 'Ելակի սերմերը դրսից են։', false], ['Los limones son ácidos.', 'Կիտրոնները թթու են։', false], ['Las sandías son más pequeñas que una uva.', 'Ձմերուկները խաղողից փոքր են։', true], 'Las sandías son frutas muy grandes.', 'Ձմերուկները շատ մեծ մրգեր են։'],
  [['Los astronautas flotan en el espacio.', 'Տիեզերագնացները լողում են տիեզերքում։', false], ['Marte es el planeta rojo.', 'Մարսը կարմիր մոլորակն է։', false], ['Puedes caminar al Sol en diez minutos.', 'Տասը րոպեում կարող ես քայլելով հասնել Արև։', true], 'El Sol está a millones de kilómetros.', 'Արևը միլիոնավոր կիլոմետր հեռու է։'],
  [['El tenis se juega con raqueta.', 'Թենիսը ռակետով են խաղում։', false], ['En baloncesto las canastas están altas.', 'Բասկետբոլում զամբյուղները բարձր են։', false], ['En natación está prohibido tocar agua.', 'Լողի ժամանակ արգելվում է ջրին դիպչել։', true], 'La natación se hace en el agua.', 'Լողով զբաղվում են ջրի մեջ։'],
  [['Mezclar azul y amarillo da verde.', 'Կապույտն ու դեղինը խառնելիս կանաչ է ստացվում։', false], ['El arcoíris tiene varios colores.', 'Ծիածանը շատ գույներ ունի։', false], ['La oscuridad ilumina mejor que una lámpara.', 'Մթությունը լամպից լավ է լուսավորում։', true], 'La oscuridad es falta de luz.', 'Մթությունը լույսի բացակայությունն է։'],
  [['Los loros imitan palabras humanas.', 'Թութակները կրկնում են մարդու բառերը։', false], ['Los peces construyen casas de ladrillo.', 'Ձկները աղյուսե տներ են կառուցում։', true], ['Los perros mueven la cola al alegrarse.', 'Շները ուրախանալիս պոչն են շարժում։', false], 'Los peces nadan y no hacen ladrillos.', 'Ձկները լողում են և տուն չեն կառուցում։'],
  [['Una brújula indica el norte.', 'Կողմնացույցը հյուսիսն է ցույց տալիս։', false], ['Un diccionario explica palabras.', 'Բառարանը բացատրում է բառերը։', false], ['Un paraguas sirve para cocinar arroz.', 'Անձրևանոցը բրինձ եփելու համար է։', true], 'El paraguas protege de la lluvia.', 'Անձրևանոցը անձրևից է պաշտպանում։'],
  [['En primavera salen muchas flores.', 'Գարնանը շատ ծաղիկներ են բացվում։', false], ['En otoño caen hojas de los árboles.', 'Աշնանը ծառերի տերևները թափվում են։', false], ['En verano siempre nieva en el desierto.', 'Ամռանը անապատում միշտ ձյուն է գալիս։', true], 'El desierto en verano es muy caluroso.', 'Ամռանը անապատը շատ շոգ է։'],
  [['El violín es un instrumento de cuerda.', 'Ջութակը լարային գործիք է։', false], ['El tambor crea ritmo.', 'Թմբուկը ռիթմ է ստեղծում։', false], ['Los auriculares se llevan en los pies.', 'Ականջակալները ոտքերին են դնում։', true], 'Los auriculares se ponen en las orejas.', 'Ականջակալները ականջներին են դնում։'],
  [['El queso se hace con leche.', 'Պանիրը կաթից է պատրաստվում։', false], ['La miel es dulce y natural.', 'Մեղրը քաղցր և բնական է։', false], ['El helado se prepara con fuego hirviendo.', 'Պաղպաղակը եռացող կրակով են սարքում։', true], 'El helado se prepara en frío.', 'Պաղպաղակը սառը վիճակում են պատրաստում։'],
  [['Los libros tienen páginas.', 'Գրքերը էջեր ունեն։', false], ['Los barcos navegan en el mar.', 'Նավերը նավարկում են ծովում։', false], ['Los relojes miden el peso de una mochila.', 'Ժամացույցները չափում են ուսապարկի քաշը։', true], 'Los relojes miden el tiempo.', 'Ժամացույցները չափում են ժամանակը։'],
  [['Las mariposas nacen como orugas.', 'Թիթեռները սկզբում թրթուր են։', false], ['Los canguros dan saltos enormes.', 'Կենգուրուները հսկա ցատկեր են անում։', false], ['Las vacas vuelan sobre las nubes.', 'Կովերը թռչում են ամպերի վերևում։', true], 'Las vacas viven en prados y granjas.', 'Կովերը ապրում են մարգագետիններում։'],
  [['Barcelona está junto al mar Mediterráneo.', 'Բարսելոնան Միջերկրական ծովի ափին է։', false], ['El río Amazonas es muy largo.', 'Ամազոն գետը շատ երկար է։', false], ['El océano Pacífico no tiene agua.', 'Խաղաղ օվկիանոսում ջուր չկա։', true], 'El Pacífico es el océano más grande.', 'Խաղաղ օվկիանոսը ամենամեծն է։'],
  [['Un día tiene veinticuatro horas.', 'Մեկ օրը 24 ժամ ունի։', false], ['Una semana tiene siete días.', 'Մեկ շաբաթը 7 օր ունի։', false], ['El lunes siempre va después del martes.', 'Երկուշաբթին միշտ երեքշաբթիից հետո է։', true], 'El lunes siempre va antes del martes.', 'Երկուշաբթին երեքշաբթիից առաջ է։'],
  [['Las llaves abren cerraduras.', 'Բանալիները բացում են կողպեքները։', false], ['Los teléfonos modernos hacen fotos.', 'Ժամանակակից հեռախոսները նկարում են։', false], ['Los guantes se usan siempre en la cabeza.', 'Ձեռնոցները միշտ գլխին են դնում։', true], 'Los guantes se ponen en las manos.', 'Ձեռնոցները ձեռքերին են հագնում։'],
];

export const LIE_SETS: LieSet[] = RAW_LIES.map((r, i) => ({
  id: `l${i + 1}`,
  statements: [
    { es: r[0][0], hy: r[0][1], isLie: r[0][2] },
    { es: r[1][0], hy: r[1][1], isLie: r[1][2] },
    { es: r[2][0], hy: r[2][1], isLie: r[2][2] },
  ],
  reasonEs: r[3],
  reasonHy: r[4],
}));

/* ============================================================================
   GAME 7: LA CAJA MISTERIOSA (32 ITEMS)
   ============================================================================ */

export interface MysteryBoxItem {
  id: string;
  answerEs: string;
  answerHy: string;
  emoji: string;
  clues: Array<{ es: string; hy: string }>;
  options: Array<{ es: string; hy: string }>;
}

type RawBox = [string, string, string, [string, string][], [string, string][]];

const RAW_BOXES: RawBox[] = [
  ['Un teléfono', 'Հեռախոս', '📱', [['Es pequeño y rectangular.', 'Փոքր և ուղղանկյուն է։'], ['Lo llevamos en el bolsillo.', 'Պահում ենք գրպանում։'], ['Tiene pantalla táctil.', 'Սենսորային էկրան ունի։'], ['Sirve para llamar y chatear.', 'Ծառայում է զանգելու և գրելու համար։']], [['Un teléfono', 'Հեռախոս'], ['Una llave', 'Բանալի'], ['Un libro', 'Գիրք'], ['Un reloj', 'Ժամացույց']]],
  ['Unas gafas de sol', 'Արևային ակնոց', '🕶️', [['Es muy ligero.', 'Շատ թեթև է։'], ['Tiene dos cristales oscuros.', 'Երկու մուգ ապակի ունի։'], ['Se usa mucho en la playa.', 'Շատ են օգտագործում լողափում։'], ['Protege los ojos del sol.', 'Պաշտպանում է աչքերը արևից։']], [['Unas gafas de sol', 'Արևային ակնոց'], ['Una gorra', 'Կեպի'], ['Un espejo', 'Հայելի'], ['Una cámara', 'Ֆոտոխցիկ']]],
  ['Una llave', 'Բանալի', '🔑', [['Es pequeña y metálica.', 'Փոքր է և մետաղից։'], ['Cabe en cualquier bolsillo.', 'Տեղավորվում է ամեն գրպանում։'], ['Cada casa tiene una única.', 'Ամեն տուն իրենն ունի։'], ['Abre la puerta.', 'Բացում է դուռը։']], [['Una llave', 'Բանալի'], ['Una moneda', 'Մետաղադրամ'], ['Un anillo', 'Մատանի'], ['Una cuchara', 'Գդալ']]],
  ['Un paraguas', 'Անձրևանոց', '☂️', [['Se puede abrir y cerrar.', 'Բացվում և փակվում է։'], ['Tiene mango.', 'Բռնակ ունի։'], ['Se lleva sobre la cabeza.', 'Պահում են գլխի վերևում։'], ['Protege de la lluvia.', 'Պաշտպանում է անձրևից։']], [['Un paraguas', 'Անձրևանոց'], ['Una bufanda', 'Շարֆ'], ['Una lámpara', 'Լամպ'], ['Una mochila', 'Ուսապարկ']]],
  ['Un balón de fútbol', 'Ֆուտբոլի գնդակ', '⚽', [['Es completamente redondo.', 'Լիովին կլոր է։'], ['Está lleno de aire.', 'Օդով լցված է։'], ['Se golpea con los pies.', 'Ոտքերով են հարվածում։'], ['Es famoso blanco y negro.', 'Հայտնի է սև ու սպիտակ գույնով։']], [['Un balón de fútbol', 'Ֆուտբոլի գնդակ'], ['Una naranja', 'Նարինջ'], ['Un globo', 'Փուչիկ'], ['Un tambor', 'Թմբուկ']]],
  ['Unos auriculares', 'Ականջակալներ', '🎧', [['Se conectan al móvil.', 'Միանում են հեռախոսին։'], ['Ideales para viajar.', 'Հիանալի են ճամփորդելիս։'], ['Se ponen en las orejas.', 'Դրվում են ականջներին։'], ['Sirven para escuchar música.', 'Երաժշտություն լսելու համար են։']], [['Unos auriculares', 'Ականջակալներ'], ['Un micrófono', 'Միկրոֆոն'], ['Un reloj', 'Ժամացույց'], ['Una radio', 'Ռադիո']]],
  ['Una cámara', 'Ֆոտոխցիկ', '📷', [['Tiene un botón arriba.', 'Վերևում կոճակ ունի։'], ['Tiene lente de cristal.', 'Ապակյա ոսպնյակ ունի։'], ['A veces hace flash.', 'Երբեմն լուսարձակում է։'], ['Guarda fotos de tus viajes.', 'Պահպանում է լուսանկարները։']], [['Una cámara', 'Ֆոտոխցիկ'], ['Una linterna', 'Լապտեր'], ['Un espejo', 'Հայելի'], ['Un libro', 'Գիրք']]],
  ['Un cepillo de dientes', 'Ատամի խոզանակ', '🪥', [['Está en el baño.', 'Լոգասենյակում է։'], ['Lo usas dos veces al día.', 'Օրը երկու անգամ ես օգտագործում։'], ['Necesita pasta y agua.', 'Մածուկ և ջուր է պետք։'], ['Limpia tu sonrisa.', 'Մաքրում է ատամներդ։']], [['Un cepillo de dientes', 'Ատամի խոզանակ'], ['Un peine', 'Սանր'], ['Un jabón', 'Օճառ'], ['Una toalla', 'Սրբիչ']]],
  ['Un reloj', 'Ժամացույց', '⌚', [['Tiene números del 1 al 12.', '1-ից 12 թվեր ունի։'], ['Nunca para de moverse.', 'Երբեք չի կանգնում։'], ['Se lleva en la muñeca.', 'Դաստակին են կրում։'], ['Muestra la hora exacta.', 'Ճշգրիտ ժամն է ցույց տալիս։']], [['Un reloj', 'Ժամացույց'], ['Una brújula', 'Կողմնացույց'], ['Una pulsera', 'Ապարանջան'], ['Un teléfono', 'Հեռախոս']]],
  ['Una linterna', 'Լապտեր', '🔦', [['Muy útil de noche.', 'Գիշերը շատ պետքական է։'], ['Usa batería.', 'Մարտկոցով է աշխատում։'], ['Se lleva de camping.', 'Արշավի են տանում։'], ['Ilumina la oscuridad.', 'Լուսավորում է մթությունը։']], [['Una linterna', 'Լապտեր'], ['Una vela', 'Մոմ'], ['Una botella', 'Շիշ'], ['Un micrófono', 'Միկրոֆոն']]],
  ['Un libro', 'Գիրք', '📖', [['Tiene muchas páginas.', 'Շատ էջեր ունի։'], ['Cuenta aventuras.', 'Արկածներ է պատմում։'], ['No necesita batería.', 'Մարտկոցի կարիք չունի։'], ['Lo lees en clase o en casa.', 'Կարդում ես տանը կամ դասին։']], [['Un libro', 'Գիրք'], ['Un mapa', 'Քարտեզ'], ['Una carta', 'Նամակ'], ['Un cuadro', 'Նկար']]],
  ['Un chocolate', 'Շոկոլադ', '🍫', [['Huele muy bien.', 'Շատ լավ հոտ ունի։'], ['Se rompe en onzas.', 'Կտորների է բաժանվում։'], ['Se derrite con calor.', 'Շոգից հալվում է։'], ['Es un dulce marrón.', 'Շագանակագույն քաղցրավենիք է։']], [['Un chocolate', 'Շոկոլադ'], ['Un queso', 'Պանիր'], ['Un pan', 'Հաց'], ['Una manzana', 'Խնձոր']]],
  ['Una guitarra', 'Կիթառ', '🎸', [['Es de madera.', 'Փայտից է։'], ['Tiene seis cuerdas.', 'Վեց լար ունի։'], ['Se toca con los dedos.', 'Մատներով են նվագում։'], ['Produce melodías.', 'Մեղեդիներ է ստեղծում։']], [['Una guitarra', 'Կիթառ'], ['Un piano', 'Դաշնամուր'], ['Un tambor', 'Թմբուկ'], ['Una raqueta', 'Ռակետ']]],
  ['Unas zapatillas', 'Մարզակոշիկներ', '👟', [['Vienen en pareja.', 'Զույգով են լինում։'], ['Tienen cordones.', 'Քուղեր ունեն։'], ['Cómodas para correr.', 'Հարմար են վազելու համար։'], ['Se llevan en los pies.', 'Ոտքերին են հագնում։']], [['Unas zapatillas', 'Մարզակոշիկներ'], ['Unos guantes', 'Ձեռնոցներ'], ['Unos calcetines', 'Գուլպաներ'], ['Una gorra', 'Կեպի']]],
  ['Un micrófono', 'Միկրոֆոն', '🎤', [['Se ve en conciertos.', 'Համերգներում է երևում։'], ['Lo sostienes en la mano.', 'Ձեռքում ես պահում։'], ['Amplifica tu voz.', 'Բարձրացնում է ձայնդ։'], ['Lo usan cantantes.', 'Երգիչներն են օգտագործում։']], [['Un micrófono', 'Միկրոֆոն'], ['Un helado', 'Պաղպաղակ'], ['Una linterna', 'Լապտեր'], ['Un lápiz', 'Մատիտ']]],
  ['Una mochila', 'Ուսապարկ', '🎒', [['Tiene bolsillos.', 'Գրպաններ ունի։'], ['Va en la espalda.', 'Մեջքին են կրում։'], ['Caben libros y agua.', 'Գրքեր ու ջուր է տեղավորվում։'], ['Ideal para escuela o viaje.', 'Հարմար է դպրոցի ու ճամփորդության համար։']], [['Una mochila', 'Ուսապարկ'], ['Una chaqueta', 'Բաճկոն'], ['Una caja', 'Տուփ'], ['Un sombrero', 'Գլխարկ']]],
  ['Una brújula', 'Կողմնացույց', '🧭', [['Cabe en tu palma.', 'Ափիդ մեջ է տեղավորվում։'], ['Tiene aguja magnética.', 'Մագնիսական սլաք ունի։'], ['Ayuda a exploradores.', 'Օգնում է հետազոտողներին։'], ['Señala el norte.', 'Հյուսիսն է ցույց տալիս։']], [['Una brújula', 'Կողմնացույց'], ['Un reloj', 'Ժամացույց'], ['Una moneda', 'Մետաղադրամ'], ['Un espejo', 'Հայելի']]],
  ['Unas tijeras', 'Մկրատ', '✂️', [['Son de metal.', 'Մետաղից են։'], ['Tienen dos aros.', 'Երկու օղակ ունեն։'], ['Se abren como una X.', 'X ձևով են բացվում։'], ['Cortan papel.', 'Թուղթ են կտրում։']], [['Unas tijeras', 'Մկրատ'], ['Una regla', 'Քանոն'], ['Un lápiz', 'Մատիտ'], ['Una cuchara', 'Գդալ']]],
  ['Una botella', 'Ջրի շիշ', '🧴', [['Tiene un tapón.', 'Կափարիչ ունի։'], ['La llevas al deporte.', 'Մարզման ես տանում։'], ['Puede ser transparente.', 'Կարող է թափանցիկ լինել։'], ['Sirve para beber agua.', 'Ջուր խմելու համար է։']], [['Una botella', 'Ջրի շիշ'], ['Una taza', 'Բաժակ'], ['Una linterna', 'Լապտեր'], ['Un paraguas', 'Անձրևանոց']]],
  ['Un pasaporte', 'Անձնագիր', '🛂', [['Es como un librito.', 'Փոքր գրքույկի է նման։'], ['Tiene tu foto.', 'Քո նկարն ունի։'], ['Se enseña en el aeropuerto.', 'Ցույց են տալիս օդանավակայանում։'], ['Sirve para viajar al extranjero.', 'Արտասահման մեկնելու համար է։']], [['Un pasaporte', 'Անձնագիր'], ['Un cuaderno', 'Տետր'], ['Una tarjeta', 'Քարտ'], ['Un mapa', 'Քարտեզ']]],
  ['Un mando', 'Խաղային վահանակ', '🎮', [['Se coge con dos manos.', 'Երկու ձեռքով են բռնում։'], ['Tiene botones de colores.', 'Գունավոր կոճակներ ունի։'], ['A veces vibra.', 'Երբեմն թրթռում է։'], ['Controla videojuegos.', 'Կառավարում է տեսախաղերը։']], [['Un mando', 'Խաղային վահանակ'], ['Un teclado', 'Ստեղնաշար'], ['Un teléfono', 'Հեռախոս'], ['Una cámara', 'Ֆոտոխցիկ']]],
  ['Una bufanda', 'Շարֆ', '🧣', [['Es larga y suave.', 'Երկար է և փափուկ։'], ['Se guarda en verano.', 'Ամռանը պահում են։'], ['Va en el cuello.', 'Վզին են փաթաթում։'], ['Abriga en invierno.', 'Ձմռանը տաք է պահում։']], [['Una bufanda', 'Շարֆ'], ['Una gorra', 'Կեպի'], ['Un cinturón', 'Գոտի'], ['Una camiseta', 'Մարզաշապիկ']]],
  ['Un trofeo', 'Գավաթ', '🏆', [['Brilla en color oro.', 'Ոսկեգույն է փայլում։'], ['Tiene dos asas.', 'Երկու բռնակ ունի։'], ['Lo levantan los campeones.', 'Չեմպիոններն են բարձրացնում։'], ['Es el premio de un torneo.', 'Մրցաշարի մրցանակն է։']], [['Un trofeo', 'Գավաթ'], ['Una taza', 'Բաժակ'], ['Una corona', 'Թագ'], ['Una campana', 'Զանգ']]],
  ['Una manzana', 'Խնձոր', '🍎', [['Crece en un árbol.', 'Ծառի վրա է աճում։'], ['Es roja o verde.', 'Կարմիր է կամ կանաչ։'], ['Es crujiente y sana.', 'Խրթխրթան է և առողջարար։'], ['Es una fruta clásica.', 'Դասական միրգ է։']], [['Una manzana', 'Խնձոր'], ['Un tomate', 'Լոլիկ'], ['Una pelota', 'Գնդակ'], ['Una fresa', 'Ելակ']]],
  ['Un mapa', 'Քարտեզ', '🗺️', [['Se puede doblar.', 'Ծալվում է։'], ['Muestra calles y países.', 'Փողոցներ ու երկրներ է ցույց տալիս։'], ['Lo usan los viajeros.', 'Ճանապարհորդներն են օգտագործում։'], ['Ayuda a orientarse.', 'Օգնում է կողմնորոշվել։']], [['Un mapa', 'Քարտեզ'], ['Un libro', 'Գիրք'], ['Un cuadro', 'Նկար'], ['Una carta', 'Նամակ']]],
  ['Una almohada', 'Բարձ', '🛏️', [['Es muy blanda.', 'Շատ փափուկ է։'], ['Está en la cama.', 'Մահճակալի վրա է։'], ['La usas cada noche.', 'Ամեն գիշեր ես օգտագործում։'], ['Apoyas la cabeza al dormir.', 'Քնելիս գլուխդ ես դնում վրան։']], [['Una almohada', 'Բարձ'], ['Una manta', 'Վերմակ'], ['Una toalla', 'Սրբիչ'], ['Una nube', 'Ամպ']]],
  ['Un lápiz', 'Մատիտ', '✏️', [['Es fino y de madera.', 'Բարակ է և փայտից։'], ['Tiene punta gris.', 'Մոխրագույն ծայր ունի։'], ['Se puede borrar.', 'Կարելի է ջնջել։'], ['Sirve para escribir y dibujar.', 'Գրելու և նկարելու համար է։']], [['Un lápiz', 'Մատիտ'], ['Un pincel', 'Վրձին'], ['Una regla', 'Քանոն'], ['Una cuchara', 'Գդալ']]],
  ['Un billete de avión', 'Ինքնաթիռի տոմս', '🎫', [['Tiene número de asiento.', 'Նստատեղի համար ունի։'], ['Muestra la hora del vuelo.', 'Թռիչքի ժամն է ցույց տալիս։'], ['Puede estar en el móvil.', 'Կարող է հեռախոսի մեջ լինել։'], ['Permite subir al avión.', 'Թույլ է տալիս նստել ինքնաթիռ։']], [['Un billete de avión', 'Ինքնաթիռի տոմս'], ['Una carta', 'Նամակ'], ['Una foto', 'Լուսանկար'], ['Un menú', 'Ճաշացանկ']]],
  ['Un espejo', 'Հայելի', '🪞', [['Es liso y brillante.', 'Հարթ և փայլուն է։'], ['Es frágil.', 'Փխրուն է։'], ['Muestra tu reflejo.', 'Ցույց է տալիս արտացոլանքդ։'], ['Lo usas para peinarte.', 'Օգտագործում ես սանրվելիս։']], [['Un espejo', 'Հայելի'], ['Un plato', 'Ափսե'], ['Un reloj', 'Ժամացույց'], ['Una foto', 'Լուսանկար']]],
  ['Unas entradas', 'Համերգի տոմսեր', '🎟️', [['Tienen fecha especial.', 'Հատուկ ամսաթիվ ունեն։'], ['Dan mucha ilusión.', 'Մեծ ուրախություն են բերում։'], ['Se enseñan en la puerta.', 'Մուտքի մոտ են ցույց տալիս։'], ['Son para ver a un cantante.', 'Երգչին տեսնելու համար են։']], [['Unas entradas', 'Համերգի տոմսեր'], ['Unas cartas', 'Նամակներ'], ['Unos libros', 'Գրքեր'], ['Unos billetes', 'Թղթադրամներ']]],
  ['Una gorra', 'Կեպի', '🧢', [['Tiene visera.', 'Հովար ունի։'], ['La llevan deportistas.', 'Մարզիկներն են կրում։'], ['Va en la cabeza.', 'Գլխին են դնում։'], ['Protege del sol.', 'Արևից է պաշտպանում։']], [['Una gorra', 'Կեպի'], ['Un casco', 'Սաղավարտ'], ['Una bufanda', 'Շարֆ'], ['Un paraguas', 'Անձրևանոց']]],
  ['Un silbato', 'Սուլիչ', '📢', [['Es muy pequeño.', 'Շատ փոքր է։'], ['Suena muy fuerte al soplar.', 'Փչելիս ուժեղ է հնչում։'], ['Se oye en cada partido.', 'Ամեն խաղում է լսվում։'], ['Lo usa el árbitro.', 'Մրցավարն է օգտագործում։']], [['Un silbato', 'Սուլիչ'], ['Una flauta', 'Ֆլեյտա'], ['Una llave', 'Բանալի'], ['Una campana', 'Զանգ']]],
];

export const MYSTERY_BOX_ITEMS: MysteryBoxItem[] = RAW_BOXES.map((r, i) => ({
  id: `mb${i + 1}`,
  answerEs: r[0],
  answerHy: r[1],
  emoji: r[2],
  clues: r[3].map(([es, hy]) => ({ es, hy })),
  options: r[4].map(([es, hy]) => ({ es, hy })),
}));

/* ============================================================================
   GAME 8: ¡ENCUENTRA AL INTRUSO! (32 SETS)
   ============================================================================ */

export interface IntruderSet {
  id: string;
  categoryEs: string;
  categoryHy: string;
  items: Array<{ emoji: string; es: string; hy: string; isIntruder?: boolean }>;
  reasonEs: string;
  reasonHy: string;
}

type RawIntruder = [string, string, Array<[string, string, string, boolean?]>, string, string];

const RAW_INTRUDERS: RawIntruder[] = [
  ['Comida', 'Ուտելիք', [['🍎', 'Manzana', 'Խնձոր'], ['🍐', 'Pera', 'Տանձ'], ['👟', 'Zapato', 'Կոշիկ', true], ['🍊', 'Naranja', 'Նարինջ'], ['🍌', 'Plátano', 'Բանան']], 'Zapato es calzado; los demás son frutas.', 'Կոշիկը կոշկեղեն է, մնացածը մրգեր են։'],
  ['Ropa', 'Հագուստ', [['👕', 'Camiseta', 'Մարզաշապիկ'], ['👖', 'Pantalones', 'Տաբատ'], ['👗', 'Vestido', 'Զգեստ'], ['🍕', 'Pizza', 'Պիցցա', true], ['🧥', 'Abrigo', 'Վերարկու']], 'Pizza es comida; los demás son ropa.', 'Պիցցան ուտելիք է, մնացածը հագուստ են։'],
  ['Deportes', 'Սպորտ', [['⚽', 'Fútbol', 'Ֆուտբոլ'], ['🏀', 'Baloncesto', 'Բասկետբոլ'], ['🎾', 'Tenis', 'Թենիս'], ['🏐', 'Voleibol', 'Վոլեյբոլ'], ['🛋️', 'Sofá', 'Բազմոց', true]], 'Sofá es un mueble; los demás son deportes.', 'Բազմոցը կահույք է, մնացածը սպորտ են։'],
  ['Transporte', 'Տրանսպորտ', [['🚗', 'Coche', 'Մեքենա'], ['🚆', 'Tren', 'Գնացք'], ['✈️', 'Avión', 'Ինքնաթիռ'], ['🎸', 'Guitarra', 'Կիթառ', true], ['🚲', 'Bicicleta', 'Հեծանիվ']], 'Guitarra es música; los demás son transportes.', 'Կիթառը երաժշտական գործիք է, մնացածը տրանսպորտ են։'],
  ['Profesiones', 'Մասնագիտություններ', [['🩺', 'Médico', 'Բժիշկ'], ['👨‍🍳', 'Chef', 'Խոհարար'], ['🚒', 'Bombero', 'Հրշեջ'], ['👩‍🏫', 'Profesora', 'Ուսուցչուհի'], ['🍉', 'Sandía', 'Ձմերուկ', true]], 'Sandía es una fruta; los demás son profesiones.', 'Ձմերուկը միրգ է, մնացածը մասնագիտություններ են։'],
  ['Música', 'Երաժշտություն', [['🎸', 'Guitarra', 'Կիթառ'], ['🎹', 'Piano', 'Դաշնամուր'], ['🥁', 'Tambor', 'Թմբուկ'], ['🎻', 'Violín', 'Ջութակ'], ['🥕', 'Zanahoria', 'Գազար', true]], 'Zanahoria es una verdura; los demás son instrumentos.', 'Գազարը բանջարեղեն է, մնացածը գործիքներ են։'],
  ['Animales', 'Կենդանիներ', [['🐶', 'Perro', 'Շուն'], ['🐱', 'Gato', 'Կատու'], ['🦁', 'León', 'Առյուծ'], ['🐘', 'Elefante', 'Փիղ'], ['⏰', 'Reloj', 'Ժամացույց', true]], 'Reloj es un objeto; los demás son animales.', 'Ժամացույցը առարկա է, մնացածը կենդանիներ են։'],
  ['Viajes', 'Ճամփորդություն', [['🧳', 'Maleta', 'Ճամպրուկ'], ['🛂', 'Pasaporte', 'Անձնագիր'], ['🗺️', 'Mapa', 'Քարտեզ'], ['🎫', 'Billete', 'Տոմս'], ['🥦', 'Brócoli', 'Բրոկոլի', true]], 'Brócoli es verdura; los demás son de viaje.', 'Բրոկոլին բանջարեղեն է, մնացածը ճամփորդության իրեր են։'],
  ['Casa', 'Տուն', [['🛏️', 'Cama', 'Մահճակալ'], ['🪑', 'Silla', 'Աթոռ'], ['🛋️', 'Sofá', 'Բազմոց'], ['🐬', 'Delfín', 'Դելֆին', true], ['💡', 'Lámpara', 'Լամպ']], 'Delfín vive en el mar; los demás están en casa.', 'Դելֆինը ծովում է ապրում, մնացածը տան իրեր են։'],
  ['Mar', 'Ծովային կենդանիներ', [['🐬', 'Delfín', 'Դելֆին'], ['🐋', 'Ballena', 'Կետ'], ['🐙', 'Pulpo', 'Ութոտնուկ'], ['🦒', 'Jirafa', 'Ընձուղտ', true], ['🦈', 'Tiburón', 'Շնաձուկ']], 'La jirafa vive en tierra; los demás en el mar.', 'Ընձուղտը ցամաքում է ապրում, մնացածը՝ ծովում։'],
  ['Bebidas', 'Խմիչքներ', [['💧', 'Agua', 'Ջուր'], ['🧃', 'Zumo', 'Հյութ'], ['🥛', 'Leche', 'Կաթ'], ['🍵', 'Té', 'Թեյ'], ['🥖', 'Pan', 'Հաց', true]], 'El pan se come; los demás se beben.', 'Հացը ուտում են, մնացածը խմում են։'],
  ['Escuela', 'Դպրոց', [['✏️', 'Lápiz', 'Մատիտ'], ['📓', 'Cuaderno', 'Տետր'], ['📏', 'Regla', 'Քանոն'], ['🎒', 'Mochila', 'Ուսապարկ'], ['🏖️', 'Playa', 'Լողափ', true]], 'Playa es un lugar; los demás son de escuela.', 'Լողափը հանգստի վայր է, մնացածը դպրոցական իրեր են։'],
  ['Invierno', 'Ձմեռ', [['❄️', 'Nieve', 'Ձյուն'], ['🧣', 'Bufanda', 'Շարֆ'], ['🧤', 'Guantes', 'Ձեռնոցներ'], ['⛷️', 'Esquí', 'Դահուկ'], ['👙', 'Bañador', 'Լողազգեստ', true]], 'El bañador es de verano.', 'Լողազգեստը ամռան համար է։'],
  ['Verduras', 'Բանջարեղեն', [['🥕', 'Zanahoria', 'Գազար'], ['🥦', 'Brócoli', 'Բրոկոլի'], ['🥒', 'Pepino', 'Վարունգ'], ['🥔', 'Patata', 'Կարտոֆիլ'], ['🍰', 'Tarta', 'Տորթ', true]], 'Tarta es un postre dulce.', 'Տորթը քաղցր աղանդեր է։'],
  ['Aves', 'Թռչուններ', [['🦅', 'Águila', 'Արծիվ'], ['🦜', 'Loro', 'Թութակ'], ['🦉', 'Búho', 'Բու'], ['🦆', 'Pato', 'Բադ'], ['🐴', 'Caballo', 'Ձի', true]], 'El caballo no es un ave.', 'Ձին թռչուն չէ։'],
  ['Tecnología', 'Տեխնոլոգիա', [['📱', 'Teléfono', 'Հեռախոս'], ['💻', 'Ordenador', 'Համակարգիչ'], ['🎧', 'Auriculares', 'Ականջակալ'], ['📷', 'Cámara', 'Ֆոտոխցիկ'], ['🌳', 'Árbol', 'Ծառ', true]], 'Árbol es naturaleza.', 'Ծառը բնություն է։'],
  ['Dulces', 'Քաղցրավենիք', [['🍫', 'Chocolate', 'Շոկոլադ'], ['🍦', 'Helado', 'Պաղպաղակ'], ['🍪', 'Galleta', 'Թխվածքաբլիթ'], ['🧁', 'Pastelito', 'Կեքս'], ['🧅', 'Cebolla', 'Սոխ', true]], 'La cebolla es una verdura.', 'Սոխը բանջարեղեն է։'],
  ['Colores', 'Գույներ', [['🔴', 'Rojo', 'Կարմիր'], ['🔵', 'Azul', 'Կապույտ'], ['🟢', 'Verde', 'Կանաչ'], ['🟡', 'Amarillo', 'Դեղին'], ['🗓️', 'Lunes', 'Երկուշաբթի', true]], 'Lunes es un día de la semana.', 'Երկուշաբթին շաբաթվա օր է։'],
  ['Aire', 'Օդային տրանսպորտ', [['✈️', 'Avión', 'Ինքնաթիռ'], ['🚁', 'Helicóptero', 'Ուղղաթիռ'], ['🚀', 'Cohete', 'Հրթիռ'], ['🎈', 'Globo', 'Օդապարիկ'], ['🚢', 'Barco', 'Նավ', true]], 'El barco navega por el agua.', 'Նավը ջրով է գնում։'],
  ['Ciudad', 'Քաղաքի շենքեր', [['🏥', 'Hospital', 'Հիվանդանոց'], ['🏫', 'Escuela', 'Դպրոց'], ['🏟️', 'Estadio', 'Մարզադաշտ'], ['🏛️', 'Museo', 'Թանգարան'], ['🥄', 'Cuchara', 'Գդալ', true]], 'Cuchara es de cocina.', 'Գդալը խոհանոցային իր է։'],
  ['Con balón', 'Գնդակով սպորտ', [['⚽', 'Fútbol', 'Ֆուտբոլ'], ['🏀', 'Baloncesto', 'Բասկետբոլ'], ['🏐', 'Voleibol', 'Վոլեյբոլ'], ['🎾', 'Tenis', 'Թենիս'], ['🏊', 'Natación', 'Լող', true]], 'La natación no usa balón.', 'Լողում գնդակ չկա։'],
  ['Cocina', 'Խոհանոց', [['🍽️', 'Plato', 'Ափսե'], ['🥄', 'Cuchara', 'Գդալ'], ['🍴', 'Tenedor', 'Պատառաքաղ'], ['☕', 'Taza', 'Բաժակ'], ['🚲', 'Bicicleta', 'Հեծանիվ', true]], 'La bicicleta no es de cocina.', 'Հեծանիվը խոհանոցի իր չէ։'],
  ['Semana', 'Շաբաթվա օրեր', [['📅', 'Lunes', 'Երկուշաբթի'], ['📅', 'Miércoles', 'Չորեքշաբթի'], ['📅', 'Viernes', 'Ուրբաթ'], ['📅', 'Domingo', 'Կիրակի'], ['❄️', 'Enero', 'Հունվար', true]], 'Enero es un mes.', 'Հունվարը ամիս է։'],
  ['Naturaleza', 'Բնություն', [['⛰️', 'Montaña', 'Լեռ'], ['🌊', 'Mar', 'Ծով'], ['🌲', 'Bosque', 'Անտառ'], ['🏜️', 'Desierto', 'Անապատ'], ['📱', 'Teléfono', 'Հեռախոս', true]], 'Teléfono no es un paisaje.', 'Հեռախոսը բնապատկեր չէ։'],
  ['Clima', 'Եղանակ', [['☀️', 'Sol', 'Արև'], ['🌧️', 'Lluvia', 'Անձրև'], ['❄️', 'Nieve', 'Ձյուն'], ['💨', 'Viento', 'Քամի'], ['🎸', 'Guitarra', 'Կիթառ', true]], 'Guitarra es música.', 'Կիթառը երաժշտություն է։'],
  ['Verano', 'Ամառ', [['🏖️', 'Playa', 'Լողափ'], ['🍦', 'Helado', 'Պաղպաղակ'], ['🕶️', 'Gafas', 'Ակնոց'], ['🏊', 'Piscina', 'Լողավազան'], ['⛄', 'Muñeco de nieve', 'Ձնեմարդ', true]], 'El muñeco de nieve es de invierno.', 'Ձնեմարդը ձմռանն է լինում։'],
  ['Mascotas', 'Ընտանի կենդանիներ', [['🐶', 'Perro', 'Շուն'], ['🐱', 'Gato', 'Կատու'], ['🐇', 'Conejo', 'Ճագար'], ['🐹', 'Hámster', 'Համստեր'], ['🐊', 'Cocodrilo', 'Կոկորդիլոս', true]], 'El cocodrilo es salvaje.', 'Կոկորդիլոսը վայրի կենդանի է։'],
  ['Frutas', 'Մրգեր', [['🍓', 'Fresa', 'Ելակ'], ['🍒', 'Cereza', 'Կեռաս'], ['🍋', 'Limón', 'Կիտրոն'], ['🍌', 'Plátano', 'Բանան'], ['🔑', 'Llave', 'Բանալի', true]], 'Llave es de metal.', 'Բանալին մետաղից է։'],
  ['Espacio', 'Տիեզերք', [['🌙', 'Luna', 'Լուսին'], ['⭐', 'Estrella', 'Աստղ'], ['🪐', 'Planeta', 'Մոլորակ'], ['🚀', 'Cohete', 'Հրթիռ'], ['🍔', 'Hamburguesa', 'Համբուրգեր', true]], 'Hamburguesa es comida.', 'Համբուրգերը ուտելիք է։'],
  ['Calzado', 'Կոշկեղեն', [['👟', 'Zapatillas', 'Մարզակոշիկ'], ['🥾', 'Botas', 'Ճտքակոշիկ'], ['🩴', 'Sandalias', 'Սանդալ'], ['👞', 'Zapatos', 'Կոշիկ'], ['🧢', 'Gorra', 'Կեպի', true]], 'La gorra va en la cabeza.', 'Կեպին գլխին են դնում։'],
  ['Arte', 'Արվեստ', [['🎨', 'Pintura', 'Նկարչություն'], ['🎵', 'Música', 'Երաժշտություն'], ['💃', 'Danza', 'Պար'], ['🎭', 'Teatro', 'Թատրոն'], ['🔨', 'Martillo', 'Մուրճ', true]], 'Martillo es una herramienta.', 'Մուրճը գործիք է։'],
  ['Estaciones', 'Եղանակներ', [['🌸', 'Primavera', 'Գարուն'], ['☀️', 'Verano', 'Ամառ'], ['🍂', 'Otoño', 'Աշուն'], ['❄️', 'Invierno', 'Ձմեռ'], ['🌙', 'Noche', 'Գիշեր', true]], 'Noche es parte del día.', 'Գիշերը օրվա մաս է։'],
];

export const INTRUDER_SETS: IntruderSet[] = RAW_INTRUDERS.map((r, i) => ({
  id: `in${i + 1}`,
  categoryEs: r[0],
  categoryHy: r[1],
  items: r[2].map(([emoji, es, hy, isIntruder]) => ({ emoji, es, hy, isIntruder: !!isIntruder })),
  reasonEs: r[3],
  reasonHy: r[4],
}));

/* ============================================================================
   GAME 9: ¿QUÉ SONIDO ES? (30 RECOGNIZABLE SYNTHESIZED SOUNDS)
   ============================================================================ */

export interface SoundQuizItem {
  id: string;
  soundKey: string;
  emoji: string;
  answerEs: string;
  answerHy: string;
  hintEs: string;
  hintHy: string;
  options: Array<{ es: string; hy: string }>;
}

type RawSound = [string, string, string, string, string, string, [string, string][]];

const RAW_SOUNDS: RawSound[] = [
  ['perro', '🐶', 'Un perro ladrando', 'Հաչող շուն', 'Es la mascota más leal.', 'Ամենահավատարիմ ընտանի կենդանին է։', [['Un perro ladrando', 'Հաչող շուն'], ['Un gato', 'Կատու'], ['Un tren', 'Գնացք'], ['Un pájaro', 'Թռչուն']]],
  ['lluvia', '🌧️', 'La lluvia', 'Անձրև', 'Necesitas un paraguas.', 'Անձրևանոց է պետք։', [['La lluvia', 'Անձրև'], ['Un teléfono', 'Հեռախոս'], ['Una guitarra', 'Կիթառ'], ['Un despertador', 'Զարթուցիչ']]],
  ['avion', '✈️', 'Un avión', 'Ինքնաթիռ', 'Despega en el aeropuerto.', 'Օդանավակայանից է թռչում։', [['Un avión', 'Ինքնաթիռ'], ['Una bicicleta', 'Հեծանիվ'], ['Un piano', 'Դաշնամուր'], ['Una puerta', 'Դուռ']]],
  ['aplausos', '👏', 'Aplausos', 'Ծափահարություններ', 'Se oyen al final de un concierto.', 'Համերգի վերջում են լսվում։', [['Aplausos', 'Ծափահարություններ'], ['El mar', 'Ծովը'], ['Un coche', 'Մեքենա'], ['Un reloj', 'Ժամացույց']]],
  ['telefono', '📞', 'Un teléfono', 'Հեռախոս', 'Alguien te llama.', 'Ինչ-որ մեկը զանգում է։', [['Un teléfono', 'Հեռախոս'], ['Un tambor', 'Թմբուկ'], ['Un tren', 'Գնացք'], ['La lluvia', 'Անձրև']]],
  ['estadio', '🏟️', 'Un estadio de fútbol', 'Ֆուտբոլի մարզադաշտ', 'Hay silbato y público.', 'Սուլիչ և հանդիսատես կա։', [['Un estadio de fútbol', 'Ֆուտբոլի մարզադաշտ'], ['Una biblioteca', 'Գրադարան'], ['Un gato', 'Կատու'], ['Una cocina', 'Խոհանոց']]],
  ['tren', '🚆', 'Un tren', 'Գնացք', 'Viaja por las vías.', 'Ռելսերով է գնում։', [['Un tren', 'Գնացք'], ['Un pájaro', 'Թռչուն'], ['Una cámara', 'Ֆոտոխցիկ'], ['Una rana', 'Գորտ']]],
  ['mar', '🌊', 'Las olas del mar', 'Ծովի ալիքները', 'Lo escuchas en la playa.', 'Լողափում ես լսում։', [['Las olas del mar', 'Ծովի ալիքները'], ['Una trompeta', 'Շեփոր'], ['Un timbre', 'Զանգ'], ['Un perro', 'Շուն']]],
  ['guitarra', '🎸', 'Una guitarra', 'Կիթառ', 'Instrumento de seis cuerdas.', 'Վեց լարով գործիք։', [['Una guitarra', 'Կիթառ'], ['Un helicóptero', 'Ուղղաթիռ'], ['Una sirena', 'Ազդանշան'], ['Un trueno', 'Որոտ']]],
  ['puerta', '🚪', 'Una puerta', 'Դուռ', 'Alguien llama antes de entrar.', 'Մտնելուց առաջ թակում են։', [['Una puerta', 'Դուռ'], ['Un avión', 'Ինքնաթիռ'], ['Un piano', 'Դաշնամուր'], ['El viento', 'Քամին']]],
  ['coche', '🚗', 'Un coche', 'Մեքենա', 'Tiene motor y claxon.', 'Շարժիչ և ազդանշան ունի։', [['Un coche', 'Մեքենա'], ['Un pájaro', 'Թռչուն'], ['Una campana', 'Զանգ'], ['La lluvia', 'Անձրև']]],
  ['despertador', '⏰', 'Un despertador', 'Զարթուցիչ', 'Suena cada mañana.', 'Ամեն առավոտ է զնգում։', [['Un despertador', 'Զարթուցիչ'], ['Un perro', 'Շուն'], ['El mar', 'Ծովը'], ['Una guitarra', 'Կիթառ']]],
  ['gato', '🐱', 'Un gato', 'Կատու', 'Le gusta la leche.', 'Կաթ է սիրում։', [['Un gato', 'Կատու'], ['Un coche', 'Մեքենա'], ['Un tambor', 'Թմբուկ'], ['Fuegos artificiales', 'Հրավառություն']]],
  ['piano', '🎹', 'Un piano', 'Դաշնամուր', 'Tiene teclas blancas y negras.', 'Սպիտակ ու սև ստեղներ ունի։', [['Un piano', 'Դաշնամուր'], ['Un tren', 'Գնացք'], ['Un policía', 'Ոստիկան'], ['El viento', 'Քամին']]],
  ['pajaro', '🐦', 'Un pájaro cantando', 'Երգող թռչուն', 'Se oye en los árboles.', 'Ծառերի վրա է լսվում։', [['Un pájaro cantando', 'Երգող թռչուն'], ['Un helicóptero', 'Ուղղաթիռ'], ['Un reloj', 'Ժամացույց'], ['Un tambor', 'Թմբուկ']]],
  ['trueno', '⛈️', 'Un trueno', 'Որոտ', 'Suena en una tormenta.', 'Ամպրոպի ժամանակ է լսվում։', [['Un trueno', 'Որոտ'], ['Una bicicleta', 'Հեծանիվ'], ['Un timbre', 'Զանգ'], ['Una cámara', 'Ֆոտոխցիկ']]],
  ['policia', '🚓', 'Una sirena de policía', 'Ոստիկանության ազդանշան', 'Suena en emergencias.', 'Արտակարգ դեպքերում է հնչում։', [['Una sirena de policía', 'Ոստիկանության ազդանշան'], ['Una guitarra', 'Կիթառ'], ['La lluvia', 'Անձրև'], ['Un corazón', 'Սիրտ']]],
  ['campana', '🔔', 'Una campana', 'Զանգ', 'Suena en torres y plazas.', 'Աշտարակներում է հնչում։', [['Una campana', 'Զանգ'], ['Un avión', 'Ինքնաթիռ'], ['Un perro', 'Շուն'], ['Un coche', 'Մեքենա']]],
  ['tambor', '🥁', 'Un tambor', 'Թմբուկ', 'Marca el ritmo.', 'Ռիթմ է տալիս։', [['Un tambor', 'Թմբուկ'], ['Un pájaro', 'Թռչուն'], ['Un teléfono', 'Հեռախոս'], ['El mar', 'Ծովը']]],
  ['corazon', '❤️', 'Latido del corazón', 'Սրտի զարկ', 'Late dentro del pecho.', 'Կրծքիդ մեջ է զարկում։', [['Latido del corazón', 'Սրտի զարկ'], ['Una trompeta', 'Շեփոր'], ['Un microondas', 'Միկրոալիքային վառարան'], ['Una puerta', 'Դուռ']]],
  ['viento', '💨', 'El viento', 'Քամին', 'Mueve las hojas.', 'Տերևներն է շարժում։', [['El viento', 'Քամին'], ['Aplausos', 'Ծափահարություններ'], ['Un gato', 'Կատու'], ['Un despertador', 'Զարթուցիչ']]],
  ['camara', '📷', 'Una cámara de fotos', 'Ֆոտոխցիկ', 'Suena clic al sonreír.', 'Ժպտալիս չխկոց է լսվում։', [['Una cámara de fotos', 'Ֆոտոխցիկ'], ['Un tren', 'Գնացք'], ['Un trueno', 'Որոտ'], ['Una campana', 'Զանգ']]],
  ['fuegos', '🎆', 'Fuegos artificiales', 'Հրավառություն', 'Brillan en fiestas.', 'Տոներին են փայլում։', [['Fuegos artificiales', 'Հրավառություն'], ['Un reloj', 'Ժամացույց'], ['Un piano', 'Դաշնամուր'], ['Una rana', 'Գորտ']]],
  ['timbre', '🚪', 'El timbre de casa', 'Տան զանգը', 'Suena ding-dong.', 'Դինգ-դոնգ է հնչում։', [['El timbre de casa', 'Տան զանգը'], ['Un estadio', 'Մարզադաշտ'], ['El viento', 'Քամին'], ['Un helicóptero', 'Ուղղաթիռ']]],
  ['bicicleta', '🚲', 'Timbre de bicicleta', 'Հեծանիվի զանգ', 'Avisa en el parque.', 'Այգում է զգուշացնում։', [['Timbre de bicicleta', 'Հեծանիվի զանգ'], ['Un trueno', 'Որոտ'], ['Un perro', 'Շուն'], ['El mar', 'Ծովը']]],
  ['microondas', '🍲', 'Un microondas', 'Միկրոալիքային վառարան', 'Avisa cuando la comida está lista.', 'Ուտելիքը պատրաստ լինելիս է հնչում։', [['Un microondas', 'Միկրոալիքային վառարան'], ['Una guitarra', 'Կիթառ'], ['Una sirena', 'Ազդանշան'], ['Un pájaro', 'Թռչուն']]],
  ['reloj', '🕰️', 'Un reloj (tic-tac)', 'Ժամացույց (տիկ-տակ)', 'Marca cada segundo.', 'Ամեն վայրկյանն է հաշվում։', [['Un reloj (tic-tac)', 'Ժամացույց (տիկ-տակ)'], ['Un avión', 'Ինքնաթիռ'], ['Aplausos', 'Ծափահարություններ'], ['Una trompeta', 'Շեփոր']]],
  ['trompeta', '🎺', 'Una trompeta', 'Շեփոր', 'Instrumento dorado de viento.', 'Ոսկեգույն փողային գործիք։', [['Una trompeta', 'Շեփոր'], ['La lluvia', 'Անձրև'], ['Un gato', 'Կատու'], ['Una cámara', 'Ֆոտոխցիկ']]],
  ['helicoptero', '🚁', 'Un helicóptero', 'Ուղղաթիռ', 'Tiene hélices grandes.', 'Մեծ պտուտակներ ունի։', [['Un helicóptero', 'Ուղղաթիռ'], ['Un timbre', 'Զանգ'], ['Un piano', 'Դաշնամուր'], ['Un corazón', 'Սիրտ']]],
  ['rana', '🐸', 'Una rana', 'Գորտ', 'Salta cerca del agua.', 'Ջրի մոտ է ցատկում։', [['Una rana', 'Գորտ'], ['Un tren', 'Գնացք'], ['Una campana', 'Զանգ'], ['Fuegos artificiales', 'Հրավառություն']]],
];

export const SOUND_QUIZ_ITEMS: SoundQuizItem[] = RAW_SOUNDS.map((r, i) => ({
  id: `s${i + 1}`,
  soundKey: r[0],
  emoji: r[1],
  answerEs: r[2],
  answerHy: r[3],
  hintEs: r[4],
  hintHy: r[5],
  options: r[6].map(([es, hy]) => ({ es, hy })),
}));

/* ============================================================================
   GAME 10: ¡DESCRIBE LA IMAGEN! (30 SCENES WITH 10 MODEL SENTENCES EACH)
   ============================================================================ */

export interface DescribeSceneItem {
  id: string;
  scene: EagleSceneConfig;
  titleEs: string;
  titleHy: string;
  sampleSentences: Array<{ es: string; hy: string }>;
}

export const DESCRIBE_SCENES: DescribeSceneItem[] = EAGLE_SCENES.map((sc, idx) => ({
  id: `desc-${idx + 1}`,
  scene: sc,
  titleEs: `Escena: ${sc.placeEs}`,
  titleHy: `Տեսարան՝ ${sc.placeHy}`,
  sampleSentences: [
    { es: `Esta escena muestra un lugar genial: ${sc.placeEs}.`, hy: `Այս տեսարանը ցույց է տալիս հրաշալի վայր՝ ${sc.placeHy}։` },
    { es: `Hay ${sc.peopleCount} personas en la imagen.`, hy: `Նկարում կա ${sc.peopleCount} մարդ։` },
    { es: `La puerta del edificio es ${sc.doorColorEs}.`, hy: `Շենքի դուռը ${sc.doorColorHy} է։` },
    { es: `El primer chico lleva ${sc.boyItemEs}.`, hy: `Առաջին տղան պահում է ${sc.boyItemHy}։` },
    { es: `Hay un teléfono ${sc.phonePlaceEs.toLowerCase()}.`, hy: `Հեռախոսը գտնվում է՝ ${sc.phonePlaceHy}։` },
    { es: sc.isSunny ? 'Hace sol y el cielo es azul.' : 'Está lloviendo y hay nubes grises.', hy: sc.isSunny ? 'Արևոտ է և երկինքը կապույտ է։' : 'Անձրև է գալիս և մոխրագույն ամպեր կան։' },
    { es: sc.hasDog ? 'Hay un perro marrón a la izquierda.' : 'No hay ningún perro en la escena.', hy: sc.hasDog ? 'Ձախ կողմում շագանակագույն շուն կա։' : 'Տեսարանում շուն չկա։' },
    { es: sc.carColorEs ? `Hay un coche ${sc.carColorEs} cerca del edificio.` : 'No hay coches aparcados hoy.', hy: sc.carColorHy ? `Շենքի մոտ ${sc.carColorHy} մեքենա կա։` : 'Այսօր կայանված մեքենա չկա։' },
    { es: 'A la derecha hay una mesa y una silla de madera.', hy: 'Աջ կողմում փայտե սեղան և աթոռ կա։' },
    { es: 'El edificio tiene una ventana grande y luminosa.', hy: 'Շենքն ունի մեծ և լուսավոր պատուհան։' },
  ],
}));
