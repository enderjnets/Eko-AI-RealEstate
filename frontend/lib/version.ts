export const CURRENT_VERSION = "0.147.2";

/** A string available in both UI languages. Rendered per the active language. */
export interface LocalizedText {
  en: string;
  es: string;
}

export interface VersionEntry {
  version: string;
  date: string;
  title: LocalizedText;
  changes: LocalizedText[];
}

export const CHANGELOG: VersionEntry[] = [
  {
    version: "0.147.2",
    date: "2026-12-30",
    title: {
      en: "The sales report waits for the city's records",
      es: "El informe de ventas espera a los registros de la ciudad",
    },
    changes: [
      {
        en: "Some owners got the email without figures because Denver's records took more than 12 seconds. It now waits up to a minute, and the person at the form does not wait.",
        es: "Algunos propietarios recibían el correo sin cifras porque los registros de Denver tardaban más de 12 segundos. Ahora espera hasta un minuto, y la persona que rellena el formulario no espera.",
      },
    ],
  },
  {
    version: "0.147.1",
    date: "2026-12-28",
    title: {
      en: "The calculator email is laid out, and an old one no longer comes back",
      es: "El correo de la calculadora tiene formato, y uno viejo ya no vuelve",
    },
    changes: [
      {
        en: "The rent-vs-buy email is designed like the sales email instead of plain text.",
        es: "El correo de alquilar o comprar tiene el mismo diseño que el de ventas, en lugar de texto plano.",
      },
      {
        en: "Someone who once used the calculator and now asks for recent sales gets the sales, not their old numbers.",
        es: "Quien usó una vez la calculadora y ahora pide ventas recientes recibe las ventas, no sus números viejos.",
      },
    ],
  },
  {
    version: "0.147.0",
    date: "2026-12-27",
    title: {
      en: "The valuation form offers recent sales",
      es: "El formulario de valoración ofrece ventas recientes",
    },
    changes: [
      {
        en: "The valuation section and the Instagram HOME message now offer what similar homes nearby sold for, by email, instead of what the home is worth.",
        es: "La sección de valoración y el mensaje de Instagram al comentar HOME ofrecen ahora por cuánto se vendieron casas parecidas cerca, por correo, en lugar de cuánto vale la casa.",
      },
    ],
  },
  {
    version: "0.146.0",
    date: "2026-12-26",
    title: {
      en: "Recent sales by email",
      es: "Ventas recientes por correo",
    },
    changes: [
      {
        en: "Homeowners who send their Denver address in the valuation form can get an email with two or three similar homes that sold nearby, from public records. It gives no price opinion. It is off until you turn it on.",
        es: "Quien manda la dirección de su casa de Denver en el formulario de valoración puede recibir un correo con dos o tres casas parecidas vendidas cerca, sacadas de los registros públicos. No da ninguna opinión de precio. Está apagado hasta que lo actives.",
      },
      {
        en: "You are told when the homeowner answers that email, with their answer and the sales they were sent.",
        es: "Te avisamos cuando el dueño contesta a ese correo, con su respuesta y las ventas que recibió.",
      },
    ],
  },
  {
    version: "0.145.0",
    date: "2026-12-25",
    title: {
      en: "Shorter valuation form, privacy page, HOME on older reels",
      es: "Formulario más corto, página de privacidad y HOME en reels antiguos",
    },
    changes: [
      {
        en: "The valuation form asks for the address and the email; name and phone are optional.",
        es: "El formulario de valoración pide la dirección y el correo; el nombre y el teléfono son opcionales.",
      },
      {
        en: "New privacy page, linked from the form and the footer.",
        es: "Nueva página de privacidad, enlazada desde el formulario y el pie de página.",
      },
      {
        en: "\"Comment HOME\" now works on the 100 most recent Instagram posts instead of 15.",
        es: "«Comment HOME» funciona ahora en las 100 publicaciones más recientes de Instagram, en lugar de 15.",
      },
      {
        en: "A caption that carries the writer's own instructions can no longer be published.",
        es: "Ya no se puede publicar un texto que lleve dentro las instrucciones internas de redacción.",
      },
    ],
  },
  {
    version: "0.144.1",
    date: "2026-12-12",
    title: {
      en: "Short link in the HOME DM",
      es: "Enlace corto en el DM de HOME",
    },
    changes: [
      {
        en: "The DM now shows https://www.denverhomestory.com/h/<piece> instead of the long tagged address. The short link opens the same valuation page and still records which video the person came from.",
        es: "El DM muestra ahora https://www.denverhomestory.com/h/<pieza> en lugar de la dirección larga con etiquetas. El enlace corto abre la misma página de valoración y sigue registrando de qué vídeo viene la persona.",
      },
    ],
  },
  {
    version: "0.144.0",
    date: "2026-12-12",
    title: {
      en: "Comment HOME, get the valuation link by DM",
      es: "Comenta HOME y recibe el enlace de valoración por DM",
    },
    changes: [
      {
        en: "Every minute the system reads new comments on @denverhomestory posts from the last 7 days whose caption says \"Comment HOME\". Whoever writes HOME gets one private message with the link to the valuation page. Limits: 60 per hour, one per person per post, no backlog from before activation, and it stops on a failure streak. Off by default.",
        es: "Cada minuto el sistema lee los comentarios nuevos en las publicaciones de @denverhomestory de los últimos 7 días cuyo texto dice «Comment HOME». Quien escribe HOME recibe un único mensaje privado con el enlace a la página de valoración. Límites: 60 por hora, uno por persona y publicación, sin atrasos anteriores a la activación, y se detiene ante una racha de fallos. Apagado por defecto.",
      },
    ],
  },
  {
    version: "0.143.60",
    date: "2026-11-05",
    title: { en: "The home page opens with its buttons", es: "La portada abre con sus botones" },
    changes: [
      {
        en: "The first screen of the home page now offers \"What's your home worth?\" and the phone, the text reads over the photo, and phones see the scroll hint. Before, the only buttons came after four screens of scrolling.",
        es: "La primera pantalla de la portada ofrece ya «¿Cuánto vale tu casa?» y el teléfono, el texto se lee sobre la foto y los móviles ven el aviso de desplazarse. Antes los únicos botones llegaban tras cuatro pantallas de scroll.",
      },
    ],
  },
  {
    version: "0.143.59",
    date: "2026-11-05",
    title: { en: "\"What's my home worth?\" now opens a valuation", es: "«¿Cuánto vale mi casa?» abre ahora una valoración" },
    changes: [
      {
        en: "Every sell button on /start, /legends and the legend pages opens the form titled \"What's your home worth today?\", with Valuing already picked and the address line showing. Before, it opened the buyer's form, \"Your search, our shortlist\".",
        es: "Cada botón de vender en /start, /legends y las páginas de leyenda abre el formulario titulado «¿Cuánto vale hoy tu casa?», con «Valorar» ya marcado y la línea de la dirección a la vista. Antes abría el formulario de compradores, «Tu búsqueda, nuestra selección».",
      },
    ],
  },
  {
    version: "0.143.58",
    date: "2026-11-02",
    title: { en: "The legends page, redesigned for phone, tablet and desktop", es: "La página de las leyendas, rediseñada para móvil, tableta y escritorio" },
    changes: [
      {
        en: "Each legend now shows its number in the series and the size of its record: sources cited and archive photographs. The series totals sit under the title.",
        es: "Cada leyenda muestra ahora su número en la serie y el tamaño de su registro: fuentes citadas y fotos de archivo. Los totales de la serie van bajo el título.",
      },
      {
        en: "The most watched legend, Sloan's Lake, opens the page; the rest can be filtered by place: downtown, mountains, off limits, parks and lakes.",
        es: "La leyenda más vista, Sloan's Lake, abre la página; el resto se puede filtrar por lugar: centro, montañas, acceso restringido, parques y lagos.",
      },
      {
        en: "On a phone the list is compact, a third of the old length. The offer to value your home is a quiet line at the top, a card in the list and the full Start-here block after it.",
        es: "En el móvil la lista es compacta, un tercio de lo que medía. La oferta de valorar tu casa es una línea discreta arriba, una tarjeta dentro de la lista y el bloque completo «Empieza aquí» al final.",
      },
    ],
  },
  {
    version: "0.143.57",
    date: "2026-11-02",
    title: { en: "The Instagram link leads to the legends, with selling first", es: "El enlace de Instagram lleva a las leyendas, con vender primero" },
    changes: [
      {
        en: "The Instagram profile link now opens the legends page instead of the autumn guide, which ended with the season. In 30 days 1,613 people visited the profile and 16 tapped the link.",
        es: "El enlace del perfil de Instagram abre ahora la página de las leyendas en vez de la guía de otoño, que terminó con la temporada. En 30 días 1.613 personas visitaron el perfil y 16 tocaron el enlace.",
      },
      {
        en: "The legends page opens with \"Start here\": sell, buy or talk to Natalia and Robbie, before the list of legends.",
        es: "La página de las leyendas empieza con «Empieza aquí»: vender, comprar o hablar con Natalia y Robbie, antes de la lista.",
      },
      {
        en: "Selling now comes first everywhere (\"What is your home worth today?\"): most of the audience the videos built already owns a home in the Denver area.",
        es: "Vender va ahora primero en todas partes («¿Cuánto vale hoy tu casa?»): la mayoría del público que han creado los vídeos ya tiene casa en el área de Denver.",
      },
    ],
  },
  {
    version: "0.143.56",
    date: "2026-10-31",
    title: { en: "TikTok in the afternoon, captions that fit, and approval from the chat", es: "TikTok por la tarde, descripciones que caben y aprobación desde el chat" },
    changes: [
      {
        en: "TikTok posts now go out at 17:30 and 19:30 instead of 08:30 and 17:30. Since October 16, twelve of thirteen morning posts were refused as \"potential spam\" while the afternoon ones went out, and the same video that failed in the morning went out in the afternoon days later.",
        es: "TikTok publica ahora a las 17:30 y 19:30 en vez de a las 08:30 y 17:30. Desde el 16 de octubre, doce de trece publicaciones de la mañana fueron rechazadas como «posible spam» mientras las de la tarde salían, y el mismo vídeo que falló por la mañana salió por la tarde días después.",
      },
      {
        en: "A caption longer than TikTok's 2,200 characters is shortened for TikTok only: sources and credits go first; the brokerage line and the AI disclosure are never cut.",
        es: "Una descripción de más de 2.200 caracteres, el límite de TikTok, se acorta solo para TikTok: primero salen las fuentes y los créditos; la línea de la correduría y el aviso de IA no se cortan nunca.",
      },
      {
        en: "A finished video can be uploaded, dated and approved from the server when the owner approves it in writing from his phone. It goes through the same checks as the panel, refuses a file different from the one he watched, and records his words as the approval.",
        es: "Un vídeo terminado se puede subir, fechar y aprobar desde el servidor cuando el dueño lo aprueba por escrito desde el móvil. Pasa por los mismos controles que el panel, rechaza un archivo distinto del que vio y guarda sus palabras como aprobación.",
      },
    ],
  },
  {
    version: "0.143.55",
    date: "2026-10-31",
    title: { en: "A legend page for the Daniels & Fisher Tower: /clocktower", es: "Página de leyenda para la Daniels & Fisher Tower: /clocktower" },
    changes: [{
      en: "The new video about the downtown clock tower modeled on Venice's bell tower ends with Clara saying denverhomestory.com/clocktower. That path now opens its own legend page: the tower, the Venice collapse of 1902, the store that was demolished around 1971, and the sources for each fact.",
      es: "El nuevo vídeo sobre la torre del reloj del centro, inspirada en el campanario de Venecia, termina con Clara diciendo denverhomestory.com/clocktower. Esa ruta abre ahora su propia página de leyenda: la torre, el derrumbe de Venecia en 1902, la tienda derribada hacia 1971 y las fuentes de cada dato.",
    }],
  },
  {
    version: "0.143.54",
    date: "2026-10-29",
    title: { en: "A legend page for Mount Falcon: /mountfalcon", es: "Página de leyenda para Mount Falcon: /mountfalcon" },
    changes: [{
      en: "The new video about the summer home for the presidents that John Brisben Walker never finished above Red Rocks ends by saying denverhomestory.com/mountfalcon. That path now opens its own legend page: the story, what the records say with a source for every line, three photographs and a link to plan the hike in Mount Falcon Park.",
      es: "El nuevo vídeo sobre la casa de verano para los presidentes que John Brisben Walker nunca terminó sobre Red Rocks termina diciendo denverhomestory.com/mountfalcon. Esa ruta abre ahora su propia página de leyenda: la historia, lo que dicen los registros con una fuente por línea, tres fotografías y un enlace para planear la excursión al parque Mount Falcon.",
    }],
  },
  {
    version: "0.143.53",
    date: "2026-10-28",
    title: { en: "The website says who answers the phone", es: "La web dice quién contesta el teléfono" },
    changes: [{
      en: "The number on the website is answered by Clara, the team's AI assistant, who takes the caller's details so Natalia can call back. The Start page promised \"a real person\" and the home page \"no assistant screening you\". Both now say it plainly: Clara, an AI assistant, answers at any hour, and Natalia or Robbie gets back to you personally within a few hours. A test keeps the old promises from coming back.",
      es: "El número de la web lo contesta Clara, la asistente con IA del equipo, que toma los datos para que Natalia devuelva la llamada. La página de inicio rápido prometía «una persona real» y la portada «sin asistente que te filtre». Ahora las dos lo dicen claro: Clara, una asistente con IA, contesta a cualquier hora, y Natalia o Robbie te responden en persona en unas horas. Una prueba impide que vuelvan las promesas antiguas.",
    }],
  },
  {
    version: "0.143.52",
    date: "2026-10-28",
    title: { en: "Three more legend pages: /sloanslake, /dia, /lookout", es: "Tres páginas de leyenda más: /sloanslake, /dia, /lookout" },
    changes: [{
      en: "The three most-watched videos had no page of their own. denverhomestory.com/sloanslake, /dia and /lookout now open theirs: Sloan's Lake and Roger the elephant, the airport and its blue horse, and Buffalo Bill's grave on Lookout Mountain, each with what the records say against its source, public-domain photographs and the links to the video. They are listed on /legends like the others.",
      es: "Los tres vídeos más vistos no tenían página propia. denverhomestory.com/sloanslake, /dia y /lookout abren ahora la suya: Sloan's Lake y el elefante Roger, el aeropuerto y su caballo azul, y la tumba de Buffalo Bill en Lookout Mountain, cada una con lo que dicen los registros frente a su fuente, fotos de dominio público y los enlaces al vídeo. Aparecen en /legends como las demás.",
    }],
  },
  {
    version: "0.143.51",
    date: "2026-10-20",
    title: { en: "A spoken path for the exploded-house video: /build", es: "Una ruta hablada para el vídeo de la casa desarmada: /build" },
    changes: [{
      en: "denverhomestory.com/build, said at the end of the video about buying a home in six pieces, now opens the Start page with the same video tags (utm_campaign=legends, utm_content=build), so the visits it brings can be counted apart from the other videos.",
      es: "denverhomestory.com/build, que se dice al final del vídeo sobre comprar una casa en seis piezas, abre ahora la página de inicio con las mismas etiquetas de vídeo (utm_campaign=legends, utm_content=build), para contar sus visitas aparte de las de los demás vídeos.",
    }],
  },
  {
    version: "0.143.50",
    date: "2026-10-17",
    title: { en: "A fifteenth legend: /brownpalace", es: "Una decimoquinta leyenda: /brownpalace" },
    changes: [{
      en: "denverhomestory.com/brownpalace opens the page of the video about the tunnel under Tremont Place: what the 1977 National Register form says it was, what historians say about the secret-passage story, and the other tunnel the newspapers reported in 1957, each against its source. It is listed on /legends like the others.",
      es: "denverhomestory.com/brownpalace abre la página del vídeo sobre el túnel bajo Tremont Place: qué dice el formulario del National Register de 1977 que era, qué dicen los historiadores de la historia del pasadizo secreto y el otro túnel que la prensa contó en 1957, cada uno frente a su fuente. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.49",
    date: "2026-10-16",
    title: { en: "A published video reaches the networks it missed", es: "Un vídeo publicado llega a las redes que le faltaron" },
    changes: [{
      en: "A video that went out on one network and never reached another it was meant for is now sent there on the next round, if it went out within the last week. Until now a video closed as published was never looked at again, so a network it lost was lost for good — the ski video reached Instagram only. Nothing already published is sent twice, a network that refused the video is not retried, and a video whose dates have passed is left alone.",
      es: "Un vídeo que salió en una red y nunca llegó a otra a la que iba se envía ahora allí en la siguiente vuelta, si salió en la última semana. Hasta ahora un vídeo cerrado como publicado no se volvía a mirar, así que una red que perdía se perdía para siempre: el vídeo de esquí solo llegó a Instagram. Nada ya publicado se envía dos veces, una red que rechazó el vídeo no se reintenta y un vídeo con las fechas pasadas se deja como está.",
    }],
  },
  {
    version: "0.143.48",
    date: "2026-10-16",
    title: { en: "A fourteenth legend: /cheyenne", es: "Una decimocuarta leyenda: /cheyenne" },
    changes: [{
      en: "denverhomestory.com/cheyenne opens the page of the video about the city inside a mountain south of Denver: the springs under its 15 buildings, the blast doors, the direct-hit claim and what it does today, each against its source. It is listed on /legends like the others.",
      es: "denverhomestory.com/cheyenne abre la página del vídeo sobre la ciudad dentro de una montaña al sur de Denver: los muelles bajo sus 15 edificios, las puertas blindadas, lo del impacto directo y lo que hace hoy, cada uno frente a su fuente. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.47",
    date: "2026-10-16",
    title: { en: "A thirteenth legend: /adx", es: "Una decimotercera leyenda: /adx" },
    changes: [{
      en: "denverhomestory.com/adx opens the page of the video about the federal supermax south of Denver: the press calls it America's highest-security prison; the records say the most restrictive in the federal system and its only supermax. Twenty-three hours a day, the window, the cell, the escape claim and Range 13, each against its source. It is listed on /legends like the others.",
      es: "denverhomestory.com/adx abre la página del vídeo sobre la supermax federal al sur de Denver: la prensa la llama la prisión de máxima seguridad de EE. UU.; los registros dicen la más restrictiva del sistema federal y su única supermax. Las 23 horas al día, la ventana, la celda, lo de las fugas y Range 13, cada uno frente a su fuente. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.46",
    date: "2026-10-16",
    title: { en: "A twelfth legend: /hotels", es: "Una duodécima leyenda: /hotels" },
    changes: [{
      en: "denverhomestory.com/hotels opens the page of the hotels video: is there a five-star hotel in Denver? Forbes Travel Guide lists none in 2026 (Colorado's two are in Aspen and Colorado Springs); AAA gives its Five Diamonds to the Ritz-Carlton and the Four Seasons; the MICHELIN Guide gives One Key to four Denver hotels; and the two oldest, The Oxford (1891) and The Brown Palace (1892), predate every rating. It is listed on /legends like the others.",
      es: "denverhomestory.com/hotels abre la página del vídeo de hoteles: ¿hay un hotel de cinco estrellas en Denver? Forbes Travel Guide no registra ninguno en 2026 (los dos de Colorado están en Aspen y Colorado Springs); AAA da sus cinco diamantes al Ritz-Carlton y al Four Seasons; la Guía MICHELIN da una Key a cuatro hoteles de Denver; y los dos más antiguos, The Oxford (1891) y The Brown Palace (1892), son anteriores a cualquier calificación. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.45",
    date: "2026-10-15",
    title: { en: "Room in the queue for today's video", es: "Hueco en la cola para el vídeo del día" },
    changes: [{
      en: "Three publishing settings, each off by default. How many days ahead a video is handed to Buffer (this install: 4 instead of 10, so a video due today is not left waiting behind posts booked a week out); which platforms the generated pieces go to (this install: Instagram only — the uploaded videos still go everywhere); and the YouTube category (this install: Travel & Events). A generated piece that was still waiting for YouTube or TikTok is released and closes on the platforms it went out on.",
      es: "Tres ajustes de publicación, cada uno apagado por defecto. Con cuántos días de antelación se entrega un vídeo a Buffer (aquí: 4 en vez de 10, para que un vídeo del día no se quede esperando detrás de publicaciones reservadas a una semana); a qué redes van las piezas generadas (aquí: solo Instagram; los vídeos que se suben siguen yendo a todas); y la categoría de YouTube (aquí: Viajes y eventos). Una pieza generada que seguía esperando YouTube o TikTok se libera y se cierra con las redes en las que salió.",
    }],
  },
  {
    version: "0.143.44",
    date: "2026-10-15",
    title: { en: "An eleventh legend: /arsenal", es: "Una undécima leyenda: /arsenal" },
    changes: [{
      en: "denverhomestory.com/arsenal opens the page of the Rocky Mountain Arsenal video: the legend that a hole the Army drilled made Denver shake, against the record. The 12,045-foot disposal well drilled in 1961, the first quake seven weeks after injection began in 1962, more than 1,500 recorded through August 1967, David Evans's link in 1965, the stop in February 1966, and the twist: the three largest quakes came in 1967, after the pumping stopped. It is listed on /legends like the others.",
      es: "denverhomestory.com/arsenal abre la página del vídeo del Rocky Mountain Arsenal: la leyenda de que un pozo del Ejército hizo temblar Denver, frente a lo que muestran los registros. El pozo de 12.045 pies perforado en 1961, el primer temblor siete semanas después de empezar la inyección en 1962, más de 1.500 registrados hasta agosto de 1967, el vínculo que señaló David Evans en 1965, la parada de febrero de 1966 y el giro: los tres mayores llegaron en 1967, con la inyección ya parada. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.43",
    date: "2026-10-15",
    title: { en: "A tenth legend: /abasin", es: "Una décima leyenda: /abasin" },
    changes: [{
      en: "denverhomestory.com/abasin (or /a-basin) opens the page of the ski video: the legend that Arapahoe Basin is the highest ski area in North America, against the record. A-Basin itself now says \u201csome of the highest terrain in North America\u201d, and its lifts top out at 12,470 feet; the highest chairlift is Breckenridge's Imperial Express at 12,840 feet; Loveland's Lift 9 held the title before it; and Silverton Mountain is the one that calls itself the highest, for its 13,487-foot peak. It is listed on /legends like the others.",
      es: "denverhomestory.com/abasin (o /a-basin) abre la página del vídeo de esquí: la leyenda de que Arapahoe Basin es la estación más alta de Norteamérica, frente a lo que muestran los registros. A-Basin dice hoy «some of the highest terrain in North America» y sus remontes llegan a 12.470 pies; el telesilla más alto es el Imperial Express de Breckenridge, a 12.840 pies; antes lo fue el Lift 9 de Loveland; y quien se llama a sí misma la más alta es Silverton Mountain, por su cima de 13.487 pies. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.42",
    date: "2026-10-14",
    title: { en: "A ninth legend, the first outside Denver: /gateway", es: "Una novena leyenda, la primera fuera de Denver: /gateway" },
    changes: [{
      en: "denverhomestory.com/gateway opens the page of the Gateway video: the legend that the best road on the planet only leads to one hotel, against the record (Highway 141 and 145 run 130 miles, 133 by BLM and CDOT, from Whitewater to Placerville; the resort was listed for $279 million in 2019 and the sale never closed; CDOT estimates about 580 vehicles a day through Unaweep Canyon), and the canyon with two mouths that geologists still argue about. It is listed on /legends like the others.",
      es: "denverhomestory.com/gateway abre la página del vídeo de Gateway: la leyenda de que la mejor carretera del planeta solo lleva a un hotel, frente a lo que muestran los registros (las carreteras 141 y 145 suman 130 millas, 133 según BLM y CDOT, de Whitewater a Placerville; el resort salió a la venta por 279 millones en 2019 y la venta nunca se cerró; CDOT calcula unos 580 vehículos al día por el cañón de Unaweep), y el cañón de las dos bocas que los geólogos aún discuten. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.41",
    date: "2026-10-14",
    title: { en: "The contact page names the brokerage", es: "La página de contacto nombra la correduría" },
    changes: [{
      en: "/contact now prints who is advertising at its foot, the same lines as the home page (brand, advisors, brokerage, office, licensed in Colorado, Equal Housing Opportunity), in the page the server sends. Until now the brokerage appeared there only in the browser tab, because the rest of the page is drawn after the form loads.",
      es: "/contact ahora imprime al pie quién se anuncia, las mismas líneas que la portada (marca, asesores, correduría, oficina, licencia en Colorado, igualdad de oportunidad en vivienda), en la página que envía el servidor. Hasta ahora la correduría solo salía en la pestaña del navegador, porque el resto de la página se dibuja cuando carga el formulario.",
    }],
  },
  {
    version: "0.143.40",
    date: "2026-10-13",
    title: { en: "Readable by search engines and AI assistants", es: "Legible para buscadores y asistentes de IA" },
    changes: [{
      en: "The site now tells search engines and AI assistants who it is and where each claim comes from: structured data for the business (name, brokerage, office address and phone, the three profiles, all read from what the pages print), an article with every source cited for each legend page, a share image for the home and the calculator, an /llms.txt map of the site, plain http sent to https, and /start (not meant for search) out of the sitemap. The legend pages and their index are now open to search engines and assistants, behind one switch.",
      es: "El sitio ahora les dice a los buscadores y a los asistentes de IA quién es y de dónde sale cada dato: datos estructurados del negocio (nombre, correduría, dirección y teléfono de la oficina, los tres perfiles, todo leído de lo que las páginas imprimen), un artículo con todas sus fuentes citadas por cada leyenda, imagen al compartir la portada y la calculadora, un mapa /llms.txt del sitio, http llevado a https, y /start (que no es para buscadores) fuera del sitemap. Las páginas de las leyendas y su índice quedan abiertas a buscadores y asistentes, tras un único interruptor.",
    }],
  },
  {
    version: "0.143.39",
    date: "2026-10-13",
    title: { en: "An eighth legend: /mint", es: "Una octava leyenda: /mint" },
    changes: [{
      en: "denverhomestory.com/mint opens the page of the Denver Mint video: the legend that a quarter of the nation's gold is in Denver, against what the records show (a third by the Mint's count in 1934, about one ounce in six in the Treasury's monthly report today, the same figure back to 2005), with the Florentine palace it is modeled on and two photographs of the old mints. It is listed on /legends like the others.",
      es: "denverhomestory.com/mint abre la página del vídeo de la Casa de la Moneda: la leyenda de que una cuarta parte del oro del país está en Denver, frente a lo que muestran los registros (un tercio según la propia Moneda en 1934, cerca de una onza de cada seis en el informe mensual del Tesoro hoy, la misma cifra desde 2005), con el palacio florentino en el que se inspira y dos fotos de las casas de la moneda antiguas. Aparece en /legends como las demás.",
    }],
  },
  {
    version: "0.143.38",
    date: "2026-10-13",
    title: { en: "The legends, linked from the home", es: "Las leyendas, enlazadas desde la portada" },
    changes: [{
      en: "A new page, denverhomestory.com/legends (\"Denver, decoded\"), lists every legend page with its photograph and its first line. The home links it from the menu, the phone menu, the guides section and the footer, and each legend page links back to it. Like the legend pages, it stays out of search results.",
      es: "Una página nueva, denverhomestory.com/legends («Denver, decoded»), reúne todas las páginas de las leyendas con su foto y su primera línea. La portada la enlaza desde el menú, el menú del móvil, la sección de guías y el pie, y cada leyenda enlaza de vuelta. Como las páginas de las leyendas, queda fuera de los buscadores.",
    }],
  },
  {
    version: "0.143.37",
    date: "2026-10-12",
    title: { en: "A seventh legend: /redrocks", es: "Una séptima leyenda: /redrocks" },
    changes: [{
      en: "denverhomestory.com/redrocks opens the page of the Red Rocks video: the legend that the Beatles couldn't sell out Red Rocks, against what the records show (about 7,000 tickets for about 9,000 seats, an Associated Press caption of nearly 10,000, fans over the rocks, and Kansas City also short), with a source for every line and three public-domain photographs.",
      es: "denverhomestory.com/redrocks abre la página del vídeo de Red Rocks: la leyenda de que los Beatles no llenaron Red Rocks, frente a lo que muestran los registros (unas 7.000 entradas para unas 9.000 butacas, un pie de foto de Associated Press de casi 10.000, fans entrando por las rocas, y Kansas City también por debajo), con una fuente para cada línea y tres fotografías de dominio público.",
    }],
  },
  {
    version: "0.143.36",
    date: "2026-10-12",
    title: { en: "A sixth legend: /confluencepark", es: "Una sexta leyenda: /confluencepark" },
    changes: [{
      en: "denverhomestory.com/confluencepark opens the page of the Confluence Park video: the legend that Denver was bought with a barrel of whiskey, against what the records show (a threat, a deal and shares in the Denver City company; the whiskey came at Christmas), with a source for every line and three photographs. The note on the 3D model now also credits the DRCOG Regional Data Catalog.",
      es: "denverhomestory.com/confluencepark abre la página del vídeo de Confluence Park: la leyenda de que Denver se compró con un barril de whisky, frente a lo que muestran los registros (una amenaza, un trato y acciones de la compañía de Denver City; el whisky llegó en Navidad), con una fuente para cada línea y tres fotografías. La nota sobre el modelo 3D acredita también al DRCOG Regional Data Catalog.",
    }],
  },
  {
    version: "0.143.35",
    date: "2026-10-12",
    title: { en: "A fifth legend: /georgetownloop", es: "Una quinta leyenda: /georgetownloop" },
    changes: [{
      en: "denverhomestory.com/georgetownloop opens the page of the Georgetown Loop video: the railroad that crosses over itself, built for silver and Leadville and remembered as a scenic ride, with a source for every line and photographs of the Loop and its bridge, then the same three ways in as the Start page.",
      es: "denverhomestory.com/georgetownloop abre la página del vídeo del Georgetown Loop: el ferrocarril que pasa por encima de sí mismo, construido para la plata y Leadville y recordado como paseo turístico, con una fuente para cada línea y fotografías del Loop y su puente, y después las mismas tres entradas que la página Start.",
    }],
  },
  {
    version: "0.143.34",
    date: "2026-10-12",
    title: { en: "A fourth legend: /unionstation", es: "Una cuarta leyenda: /unionstation" },
    changes: [{
      en: "denverhomestory.com/unionstation opens the page of the Union Station video: the station, the 1906 Welcome Arch and the word on its other side, Mizpah, with a source for every line and public-domain photographs, then the same three ways in as the Start page.",
      es: "denverhomestory.com/unionstation abre la página del vídeo de Union Station: la estación, el arco Welcome de 1906 y la palabra de su otra cara, Mizpah, con una fuente para cada línea y fotografías de dominio público, y después las mismas tres entradas que la página Start.",
    }],
  },
  {
    version: "0.143.33",
    date: "2026-10-11",
    title: { en: "A page for each 3D legend", es: "Una página para cada leyenda 3D" },
    changes: [{
      en: "The addresses the 3D videos say out loud (/colfax, /cheesman, /mollybrown) can now open a page that continues the video: the legend, what the records say with a source for every line, the public-domain photographs, and then the same three ways in as the Start page. The three addresses open their page from this version on; the pages are kept out of search for now.",
      es: "Las direcciones que dicen en voz alta los vídeos 3D (/colfax, /cheesman, /mollybrown) ya pueden abrir una página que continúa el vídeo: la leyenda, lo que dicen los registros con una fuente para cada línea, las fotografías de dominio público y, después, las mismas tres entradas que la página Start. Desde esta versión las tres direcciones abren su página; de momento quedan fuera de los buscadores.",
    }],
  },
  {
    version: "0.143.32",
    date: "2026-10-11",
    title: { en: "A third short address: /mollybrown", es: "Una tercera dirección corta: /mollybrown" },
    changes: [{
      en: "denverhomestory.com/mollybrown opens the Start page and is counted as its own source, like /colfax and /cheesman. The 3D Molly Brown House video, planned for Halloween week, will say it out loud at the end.",
      es: "denverhomestory.com/mollybrown abre la página Start y se cuenta como fuente propia, igual que /colfax y /cheesman. El vídeo 3D de la casa de Molly Brown, previsto para la semana de Halloween, la dirá en voz alta al final.",
    }],
  },
  {
    version: "0.143.31",
    date: "2026-10-11",
    title: { en: "Choose the day a video goes out", es: "Elegir el día en que sale un vídeo" },
    changes: [{
      en: "Each piece now has a publish date on its card. Approving no longer means \"tonight\": a piece dated the 29th waits until then, and changing the date keeps the approval. It also works on a piece already queued: posts in Buffer for an earlier day are moved to the new one. The Cheesman Park video, made for Halloween, was approved on the 11th and queued for that same evening because this did not exist.",
      es: "Cada pieza tiene ahora una fecha de publicación en su tarjeta. Aprobar ya no significa «esta noche»: una pieza con fecha del 29 espera hasta entonces, y cambiar la fecha no quita la aprobación. También sirve con una pieza ya en cola: los posts que estén en Buffer para un día anterior se mueven al nuevo. El vídeo de Cheesman Park, hecho para Halloween, se aprobó el día 11 y quedó programado para esa misma noche porque esto no existía.",
    }],
  },
  {
    version: "0.143.30",
    date: "2026-10-11",
    title: { en: "A second short address: /cheesman", es: "Una segunda dirección corta: /cheesman" },
    changes: [{
      en: "denverhomestory.com/cheesman opens the Start page and is counted as its own source, like /colfax. The 3D Cheesman Park video, planned for Halloween week, will say it out loud at the end, so each video can be measured on its own.",
      es: "denverhomestory.com/cheesman abre la página Start y se cuenta como fuente propia, igual que /colfax. El vídeo 3D de Cheesman Park, previsto para la semana de Halloween, la dirá en voz alta al final, para poder medir cada vídeo por separado.",
    }],
  },
  {
    version: "0.143.29",
    date: "2026-10-10",
    title: { en: "A short address you can say in a video", es: "Una dirección corta que se puede decir en un vídeo" },
    changes: [{
      en: "denverhomestory.com/colfax now opens the Start page and is counted as its own source. The 3D videos are watched thousands of times and sent nobody to the site, because their caption link cannot be tapped on Instagram, TikTok or YouTube Shorts. The Colfax video will say this address out loud at the end, so we can see whether people type it.",
      es: "denverhomestory.com/colfax abre ahora la página Start y se cuenta como fuente propia. Los vídeos 3D se ven miles de veces y no mandaban a nadie al sitio, porque el enlace del texto no se puede pulsar en Instagram, TikTok ni los Shorts de YouTube. El vídeo de Colfax dirá esta dirección en voz alta al final, para ver si la gente la teclea.",
    }],
  },
  {
    version: "0.143.28",
    date: "2026-10-10",
    title: { en: "A post fixed in Buffer shows as published", es: "Un post arreglado en Buffer sale como publicado" },
    changes: [{
      en: "When a platform fails and you reschedule or retry the post inside Buffer, the console now notices once it goes out and shows it as published, with its link, instead of failed for ever. It asks Buffer once a day about failures from the last three weeks, and changes nothing unless Buffer says the post was sent.",
      es: "Cuando una plataforma falla y reprogramas o reintentas el post dentro de Buffer, el panel ahora lo detecta cuando sale y lo muestra como publicado, con su enlace, en vez de fallido para siempre. Pregunta a Buffer una vez al día por los fallos de las últimas tres semanas y no cambia nada salvo que Buffer diga que el post se envió.",
    }],
  },
  {
    version: "0.143.27",
    date: "2026-10-10",
    title: { en: "Better hooks, captions that survive the feed", es: "Mejores ganchos y captions que se leen en el feed" },
    changes: [{
      en: "Each written draft is now asked to open with one of 13 proven hook shapes (none that needs an invented number or a personal story), the caption's first sentence has to fit before Instagram's \"more\" (about 125 characters), and phrases that sound machine-written (\"delve into\", \"game-changer\", \"it's not just X, it's Y\"…) are flagged for a rewrite, in drafts and in uploaded clips alike.",
      es: "Cada borrador se escribe ahora con una de 13 formas de gancho probadas (ninguna que pida un número inventado ni una historia personal), la primera frase del caption tiene que caber antes del «más» de Instagram (unos 125 caracteres), y las frases que suenan a IA («delve into», «game-changer», «no es solo X, es Y»…) se marcan para reescribirlas, tanto en borradores como en vídeos subidos.",
    }],
  },
  {
    version: "0.143.26",
    date: "2026-10-07",
    title: { en: "Upload a video made with AI", es: "Subir un vídeo hecho con IA" },
    changes: [{
      en: "Upload clip has a new box, Made with AI. Tick it for a finished video with a synthetic voice or AI images, like the 3D airport video: TikTok and YouTube are told it is AI-generated, and it is published as it is, with nothing added. Until now every upload went in as recorded on a phone.",
      es: "«Upload clip» tiene una casilla nueva, «Hecho con IA». Márcala para un vídeo terminado con voz sintética o imágenes de IA, como el del aeropuerto en 3D: TikTok y YouTube reciben el aviso de contenido generado con IA, y se publica tal cual, sin añadirle nada. Hasta ahora todo lo que se subía entraba como grabado con el móvil.",
    }],
  },
  {
    version: "0.143.25",
    date: "2026-10-04",
    title: { en: "Room for the new, more natural voice", es: "Espacio para la voz nueva, más natural" },
    changes: [{
      en: "You chose a new narrator for every Denver Home Story video: Upbeat Woman, at normal speed instead of 30% faster. Speaking naturally takes longer, so the same scripts now run about 25-36 seconds instead of 20-30. You preferred slightly longer videos to shorter scripts, so the scripts stay as they are and the longest a short line may run is now 38 seconds (40 for the calculator videos), so a finished video is not thrown away for running a few seconds over.",
      es: "Elegiste una narradora nueva para todos los vídeos de Denver Home Story: Upbeat Woman, a velocidad normal en vez de un 30 % más rápida. Hablar natural lleva más tiempo, así que los mismos guiones duran unos 25-36 segundos en vez de 20-30. Preferiste vídeos algo más largos a guiones más cortos, así que los guiones no cambian y el máximo de las líneas cortas pasa a 38 segundos (40 en los de la calculadora), para que un vídeo terminado no se tire por pasarse unos segundos.",
    }],
  },
  {
    version: "0.143.24",
    date: "2026-10-03",
    title: { en: "You hear about it when Buffer stops taking our key", es: "Te enteras cuando Buffer deja de aceptar nuestra clave" },
    changes: [{
      en: "From 26-sep to 3-oct Buffer refused our access key and nobody was told: the posts already queued in Buffer kept going out, so the accounts looked alive, while eight approved pieces were never sent. Now, if Buffer refuses the key for more than one pass of the publisher, you get an alert by email and Telegram with the one-line fix, again once a day while it lasts, and a second one when Buffer accepts the key again.",
      es: "Del 26-sep al 3-oct Buffer rechazó nuestra clave y nadie se enteró: lo que ya estaba en la cola de Buffer siguió saliendo, así que las cuentas parecían vivas, mientras ocho piezas aprobadas nunca se enviaron. Ahora, si Buffer rechaza la clave durante más de una pasada del publicador, te llega un aviso por correo y Telegram con el arreglo en una línea, repetido una vez al día mientras dure, y otro cuando Buffer vuelve a aceptarla.",
    }],
  },
  {
    version: "0.143.23",
    date: "2026-10-01",
    title: { en: "\"The two of us\" is your own profile", es: "«Nosotros dos» es vuestro propio perfil" },
    changes: [{
      en: "The \"The two of us\" section on the home page now carries the profile Natalia approved on 30-sep: one team at Engel & Völkers serving the Denver Metro area with the head office in Aspen, Natalia's story, languages and interests, and Robbie's years as a teacher and counselor. It replaces the two paragraphs we had written for you (\"fewer clients\" and \"in the car most weeks\"). Same text in Spanish.",
      es: "La sección «Nosotros dos» de la portada lleva ya el perfil que Natalia aprobó el 30-sep: un solo equipo en Engel & Völkers que atiende el área metropolitana de Denver con la oficina principal en Aspen, la historia de Natalia, sus idiomas y aficiones, y los años de Robbie como profesor y consejero. Sustituye a los dos párrafos que habíamos escrito nosotros («menos clientes» y «en la carretera casi todas las semanas»). El mismo texto en español.",
    }],
  },
  {
    version: "0.143.22",
    date: "2026-09-30",
    title: { en: "Real photos where the drawings got the place wrong", es: "Fotos reales donde el dibujo se equivocaba de sitio" },
    changes: [{
      en: "In the Capitol video, two drawn shots showed a dome that is not Denver's. Every shot of a Capitol video is now one of the four real photos you approved, and the caption says \"The photos are real.\" Red Rocks and Larimer videos do not change. The story of Denver's name now opens on a real photo of Larimer Street instead of a drawn street that looked like New York. The number filter no longer rejects the approved real photos (100 was refused for a \"000\" the reader \"saw\" in the Larimer Square light bulbs).",
      es: "En el vídeo del Capitolio, dos planos dibujados enseñaban una cúpula que no es la de Denver. Ahora todos los planos de un vídeo del Capitolio son una de las cuatro fotos reales que aprobaste, y el pie dice «The photos are real.». Los vídeos de Red Rocks y Larimer no cambian. La historia del nombre de Denver abre ahora con una foto real de Larimer Street en vez de una calle dibujada que parecía Nueva York. El filtro de números ya no rechaza las fotos reales aprobadas (la 100 se rechazó por un «000» que el lector «vio» en las bombillas de Larimer Square).",
    }],
  },
  {
    version: "0.143.21",
    date: "2026-09-30",
    title: { en: "The website says the languages you really speak", es: "La web dice los idiomas que habláis de verdad" },
    changes: [{
      en: "The home page said \"In English or Spanish\" and the contact form said \"Se habla español\". Natalia speaks English, Russian and German, so the home page now says \"In English, Russian or German\" and the Spanish line under the form is gone. Robbie's languages will be added when he sends them.",
      es: "La portada decía «En inglés o español» y el formulario decía «Se habla español». Natalia habla inglés, ruso y alemán, así que la portada dice ahora «En inglés, ruso o alemán» y la línea en español bajo el formulario ya no está. Los idiomas de Robbie se añadirán cuando los envíe.",
    }],
  },
  {
    version: "0.143.20",
    date: "2026-09-30",
    title: { en: "Videos about Red Rocks, the Capitol and Larimer Square show the real place", es: "Los vídeos de Red Rocks, el Capitolio y Larimer Square enseñan el sitio de verdad" },
    changes: [{
      en: "The twelve Wikimedia Commons photos you approved on 30-sep now appear in the Decoded videos about those three places: the first shot and the last are always a real photo, and two more are spread between them. The other shots are still drawn. The caption says which images are real and credits each photographer with their licence, and a render never fills a missing shot with stock footage any more.",
      es: "Las doce fotos de Wikimedia Commons que aprobaste el 30-sep salen ahora en los Decoded de esos tres sitios: el primer plano y el último son siempre una foto real, y otras dos van repartidas entre medias. El resto de planos siguen siendo dibujados. El pie dice qué imágenes son reales y acredita a cada fotógrafo con su licencia, y un render ya no rellena nunca un plano que falta con vídeo de archivo.",
    }],
  },
  {
    version: "0.143.19",
    date: "2026-09-30",
    title: { en: "Rejecting a video for its pictures now changes the shots", es: "Rechazar un vídeo por sus imágenes ahora cambia los planos" },
    changes: [{
      en: "When you reject a video because of what the pictures show (\"Red Rocks never appears\", \"the buildings should look like the real ones\"), the system now rewrites the shot list, keeping the words and the checked facts, and asks for shots that show the place as it really looks. Before, it made the same video again from the same shots. A render fault (a black frame, a stray box) still just remakes the video.",
      es: "Cuando rechazas un vídeo por lo que enseñan las imágenes («no sale Red Rocks», «los edificios deberían parecerse a los reales»), el sistema ahora reescribe los planos, conserva el texto y los datos comprobados, y pide planos que enseñen el sitio como es de verdad. Antes rehacía el mismo vídeo con los mismos planos. Un fallo de render (un fotograma en negro, una caja que sobra) sigue rehaciendo solo el vídeo.",
    }],
  },
  {
    version: "0.143.18",
    date: "2026-09-28",
    title: { en: "A rewrite after a rejection keeps to the checked facts", es: "La reescritura tras un rechazo respeta los datos comprobados" },
    changes: [{
      en: "When you reject a Denver, Decoded or market video, the automatic rewrite now gets the same checked facts the first draft was written from, and is told they win over the draft. Before, it only saw the rejected draft and could change facts nobody had questioned: two rewrites on 28 September said the governor visited \"a handful of times\" instead of twice, and replaced the engraved mile-high step with \"a small stone circle\".",
      es: "Cuando rechazas un vídeo de Denver, Decoded o de mercado, la reescritura automática recibe ahora los mismos datos comprobados con los que se escribió el primer borrador, con la orden de que mandan sobre el borrador. Antes solo veía el borrador rechazado y podía cambiar datos que nadie había cuestionado: dos reescrituras del 28 de septiembre decían que el gobernador vino «un puñado de veces» en vez de dos, y cambiaban el escalón grabado de la milla por «un pequeño círculo de piedra».",
    }],
  },
  {
    version: "0.143.17",
    date: "2026-09-28",
    title: { en: "Decoded no longer ends on \"Which one would you choose?\"", es: "Decoded ya no termina con «Which one would you choose?»" },
    changes: [{
      en: "Since Denver, Decoded became one checked Denver fact per video, there is nothing to choose between, but one of its three closing lines still asked viewers to pick one. That line is gone; videos now close with \"Follow for more Denver, decoded.\" or \"Share this Denver find.\"",
      es: "Desde que cada Denver, Decoded cuenta un solo dato comprobado de Denver, no hay nada entre lo que elegir, pero una de sus tres frases de cierre seguía pidiendo que la gente eligiera. Esa frase se ha quitado; los vídeos cierran ahora con «Follow for more Denver, decoded.» o «Share this Denver find.»",
    }],
  },
  {
    version: "0.143.16",
    date: "2026-09-27",
    title: { en: "Decoded shots no longer ask for things covered in writing", es: "Los planos de Decoded ya no piden cosas llenas de texto" },
    changes: [{
      en: "Two Denver, Decoded videos could not be made because the pictures had invented writing on them: a calendar ending on the 39th, a ticket reading \"TRAINN HTATE\", a plaque reading \"CORRTION\". Calendars, tickets, plaques, parchment and carvings come back covered in misspelt words even when asked to be blank, so the writer no longer asks for them and shows the place instead.",
      es: "Dos vídeos de Denver, Decoded no se pudieron hacer porque las imágenes traían texto inventado: un calendario que acaba en el día 39, un billete que dice «TRAINN HTATE», una placa que dice «CORRTION». Calendarios, billetes, placas, pergaminos y grabados salen llenos de palabras mal escritas aunque se pidan en blanco, así que el redactor ya no los pide y enseña el sitio en su lugar.",
    }],
  },
  {
    version: "0.143.15",
    date: "2026-09-26",
    title: { en: "The home page offers homes that fit", es: "La portada ofrece casas que encajan" },
    changes: [{
      en: "The form on the home page no longer asks visitors to book a fifteen-minute call. Buyers tell us the area, budget and what they need and get homes that fit, with the reason for each; sellers get what their home is worth today. The button changes with what they pick.",
      es: "El formulario de la portada ya no pide reservar una llamada de quince minutos. Quien compra nos dice la zona, el presupuesto y lo que necesita y recibe casas que encajan, con el porqué de cada una; quien vende recibe cuánto vale hoy su casa. El botón cambia según lo que elija.",
    }],
  },
  {
    version: "0.143.14",
    date: "2026-09-25",
    title: { en: "Denver, Decoded tells real Denver stories", es: "Denver, Decoded cuenta historias reales de Denver" },
    changes: [{
      en: "Denver, Decoded videos now come from a list of twelve checked Denver facts, from the mile-high step at the Capitol to the city's bison herd, instead of the same few \"this or that\" questions. Each video takes the next story, so none repeats until all twelve have run.",
      es: "Los vídeos de Denver, Decoded salen ahora de una lista de doce datos comprobados de Denver, desde el escalón de la milla en el Capitolio hasta la manada de bisontes de la ciudad, en vez de las mismas preguntas de «esto o aquello». Cada vídeo toma la siguiente historia, así que ninguna se repite hasta que salgan las doce.",
    }],
  },
  {
    version: "0.143.13",
    date: "2026-09-25",
    title: { en: "The approval reminder only names what you can act on", es: "El aviso de aprobación solo nombra lo que puedes resolver" },
    changes: [{
      en: "The reminder email no longer lists a video that is still being made. Each line now says what the piece needs: ready to approve, the video failed and why, or a draft that is stuck. Withdrawn pieces are never listed.",
      es: "El correo de aviso ya no lista un vídeo que todavía se está haciendo. Cada línea dice qué necesita la pieza: lista para aprobar, el vídeo falló y por qué, o un borrador atascado. Las piezas retiradas no aparecen nunca.",
    }, {
      en: "Pictures of homes are asked for without a house number, because a readable number made two videos fail after they were paid for.",
      es: "Las imágenes de casas se piden sin número, porque un número legible hizo fallar dos vídeos después de pagarlos.",
    }],
  },
  {
    version: "0.143.12",
    date: "2026-09-25",
    title: { en: "Empty-street pictures no longer block a draft", es: "Las imágenes de calles vacías ya no bloquean un borrador" },
    changes: [{
      en: "When the writer asked for a picture with \"no people\", the people filter held the whole draft, and several drafts were stuck in Drafts because of it. Those words are now removed from the picture request, so the draft goes through. A picture that asks for people is still held.",
      es: "Cuando el escritor pedía una imagen «sin gente», el filtro de personas retenía el borrador entero, y varios borradores estaban atascados por eso. Ahora esas palabras se quitan de la petición de imagen y el borrador pasa. Una imagen que pide personas sigue retenida.",
    }],
  },
  {
    version: "0.143.11",
    date: "2026-09-25",
    title: { en: "Sales videos no longer thrown away for being a second short", es: "Los vídeos de venta ya no se descartan por un segundo de menos" },
    changes: [{
      en: "Sales videos were being made and then refused for lasting 18–19 seconds when the minimum was 20. The minimum is now 18 seconds, and new scripts are a little longer so they land comfortably inside it.",
      es: "Los vídeos de venta se hacían y luego se rechazaban por durar 18–19 segundos cuando el mínimo era 20. Ahora el mínimo es 18 segundos, y los guiones nuevos son algo más largos para quedar holgadamente dentro.",
    }],
  },
  {
    version: "0.143.10",
    date: "2026-09-24",
    title: { en: "Rejecting a video for what it says gets new words", es: "Rechazar un vídeo por lo que dice trae texto nuevo" },
    changes: [{
      en: "When you reject a video because of what it says or because it does not make sense, the system now writes it again instead of remaking the same video with the same words. And if a video was already remade once and you reject it again, it gets new words too.",
      es: "Cuando rechazas un vídeo por lo que dice o porque no se entiende, el sistema ahora lo vuelve a escribir en vez de rehacer el mismo vídeo con las mismas palabras. Y si un vídeo ya se rehízo una vez y lo vuelves a rechazar, también recibe texto nuevo.",
    }],
  },
  {
    version: "0.143.9",
    date: "2026-09-24",
    title: { en: "Denver shorts long enough to make their point", es: "Shorts de Denver con tiempo para explicarse" },
    changes: [{
      en: "Denver, Decoded, Weekend and Market videos now run about 20–30 seconds instead of 8–18, with more scenes. At the old length a video ended before it said what it was about. The sales videos are unchanged.",
      es: "Los vídeos de Denver, Decoded, Weekend y Market duran ahora unos 20–30 segundos en vez de 8–18, con más escenas. Con la duración anterior el vídeo terminaba antes de decir de qué trataba. Los vídeos de venta no cambian.",
    }],
  },
  {
    version: "0.143.8",
    date: "2026-09-24",
    title: { en: "The opening film moves in every browser", es: "La película de portada se mueve en todos los navegadores" },
    changes: [{
      en: "In browsers that block videos from playing on their own, such as Opera or the browsers inside some apps, the website's opening film stood still while the words moved. It now follows your scroll there too, frame by frame. Chrome and Safari are unchanged.",
      es: "En los navegadores que no dejan reproducir vídeos solos, como Opera o los que van dentro de algunas apps, la película de portada se quedaba quieta mientras se movían las letras. Ahora también sigue el scroll allí, fotograma a fotograma. Chrome y Safari no cambian.",
    }],
  },
  {
    version: "0.143.7",
    date: "2026-09-24",
    title: { en: "“One team” instead of “one file” on the website", es: "«Un solo equipo» en lugar de «un expediente» en la web" },
    changes: [{
      en: "The website now says “Two advisors. One team.” and “Two markets, one team”. “One file” is office language, and a first-time visitor did not know what it meant.",
      es: "La web dice ahora «Dos asesores. Un solo equipo.» y «Dos mercados, un equipo». «Un expediente» es lenguaje de oficina, y una visitante nueva no entendió qué significaba.",
    }],
  },
  {
    version: "0.143.6",
    date: "2026-09-24",
    title: { en: "Upload a finished video as it is", es: "Sube un vídeo terminado tal cual" },
    changes: [{
      en: "Upload clip has a new “Finished video” box. Tick it for a video that is already edited, and it goes out exactly as you made it. Without it, the system still adds captions, the logo and music, as it does for a clip filmed on a phone.",
      es: "Upload clip tiene una casilla nueva, «Vídeo terminado». Márcala para un vídeo que ya está editado y saldrá exactamente como lo hiciste. Sin marcarla, el sistema sigue añadiendo subtítulos, el logo y música, como a un clip grabado con el móvil.",
    }],
  },
  {
    version: "0.143.5",
    date: "2026-09-23",
    title: { en: "The opening film fits a phone held upright", es: "La película de portada encaja en un móvil en vertical" },
    changes: [{
      en: "On a phone held upright, the website's opening film now plays a vertical version of the same flight, from the living room out to the house. Until now the phone showed a zoomed-in quarter of the wide film. Computers keep the wide one.",
      es: "En un móvil en vertical, la película de portada de la web reproduce ahora una versión vertical del mismo vuelo, del salón hasta la casa. Hasta ahora el móvil enseñaba una cuarta parte ampliada de la película ancha. Los ordenadores siguen con la ancha.",
    }],
  },
  {
    version: "0.143.4",
    date: "2026-09-23",
    title: { en: "The browser tab shows the Denver Home Story logo", es: "La pestaña del navegador muestra el logo de Denver Home Story" },
    changes: [{
      en: "Both the website and this panel now show the Denver Home Story mountains and sun in the browser tab, in bookmarks and on an iPhone home screen. Until now the tab showed a blank page icon.",
      es: "La web y este panel muestran ahora las montañas y el sol de Denver Home Story en la pestaña del navegador, en los marcadores y en la pantalla de inicio del iPhone. Hasta ahora la pestaña mostraba un icono de página en blanco.",
    }],
  },
  {
    version: "0.143.3",
    date: "2026-09-23",
    title: { en: "The render card says what the engine is doing", es: "La tarjeta del render dice qué hace el motor" },
    changes: [{
      en: "While the video engine works, the card now reads “Building the video — no progress shows until it ends” instead of a raw code. That step stays at 5% for several minutes on purpose. A step the console does not know yet shows the generic line instead of its code.",
      es: "Mientras el motor de vídeo trabaja, la tarjeta dice ahora «Montando el vídeo — no marca avance hasta terminar» en lugar de un código. Ese paso se queda en el 5 % varios minutos a propósito. Un paso que el panel aún no conoce muestra el texto genérico en lugar de su código.",
    }],
  },
  {
    version: "0.143.2",
    date: "2026-09-23",
    title: { en: "Short videos may run from 8 seconds", es: "Los vídeos cortos pueden durar desde 8 segundos" },
    changes: [{
      en: "Denver, Decoded, Denver Weekend and the market explainers now accept videos from 8 to 18 seconds instead of 12 to 18. The narrator speaks 2.4 to 4.2 words a second, so their scripts last 8 to 14 seconds, and the first Decoded video was refused at 11.",
      es: "Denver, Decoded, Denver Weekend y las explicaciones de mercado aceptan ahora vídeos de 8 a 18 segundos en lugar de 12 a 18. La voz dice de 2,4 a 4,2 palabras por segundo, así que sus guiones duran de 8 a 14 segundos, y el primer vídeo de Decoded se rechazó con 11.",
    }],
  },
  {
    version: "0.143.1",
    date: "2026-09-23",
    title: { en: "Every post deleted in Buffer is noticed at once", es: "Todos los posts borrados en Buffer se detectan a la vez" },
    changes: [{
      en: "The daily check for posts deleted in Buffer now finds all of them in one pass. Buffer names one missing post per answer, so the first run after 0.143.0 found one of the six deleted that day and would have needed six days for the rest.",
      es: "La comprobación diaria de posts borrados en Buffer los encuentra ahora todos en una pasada. Buffer nombra un solo post desaparecido por respuesta, así que la primera pasada de la 0.143.0 encontró uno de los seis borrados ese día y habría tardado seis días en el resto.",
    }],
  },
  {
    version: "0.143.0",
    date: "2026-09-23",
    title: { en: "New content lines fill the free days", es: "Las líneas nuevas ocupan los días libres" },
    changes: [{
      en: "The content studio now gives each new piece the first free day in the calendar, instead of waiting until after the last scheduled one. The autumn pieces keep their dates and the new lines fit around them. A post deleted in Buffer frees its day again, and Buffer is checked once a day for posts removed ahead of time.",
      es: "El estudio de contenido asigna ahora a cada pieza nueva el primer día libre del calendario, en vez de esperar al día siguiente al último programado. Las piezas de otoño conservan sus fechas y las líneas nuevas se intercalan alrededor. Un post borrado en Buffer vuelve a liberar su día, y una vez al día se comprueba en Buffer qué posts se retiraron por adelantado.",
    }, {
      en: "A new Withdraw button takes a piece off the calendar for good. Reject sends a piece to be corrected and it comes back; Withdraw does not. It also works on a piece already queued, as long as none of its posts has reached Buffer yet.",
      es: "Un botón nuevo, Retirar, saca una pieza del calendario definitivamente. Rechazar manda la pieza a corregir y vuelve; Retirar no. También sirve con una pieza ya en cola, siempre que ninguno de sus posts haya llegado todavía a Buffer.",
    }],
  },
  {
    version: "0.142.12",
    date: "2026-09-22",
    title: { en: "Distinct content lines for growth and conversion", es: "Líneas de contenido separadas para crecimiento y conversión" },
    changes: [{
      en: "The content studio now schedules Denver, Decoded, Denver Weekend, sourced market explainers, and the existing conversion videos as separate weekly lines after the current Buffer queue. Each line keeps its own duration, CTA, source, approval label, and 21-day measurement context.",
      es: "El estudio de contenido ahora programa Denver, Decoded, Denver Weekend, explicaciones del mercado con fuente y los videos de conversión existentes como líneas semanales separadas después de la cola actual de Buffer. Cada línea conserva su propia duración, llamada a la acción, fuente, etiqueta de aprobación y contexto de medición de 21 días.",
    }],
  },
  {
    version: "0.142.11",
    date: "2026-09-21",
    title: { en: "Clean line breaks on the video cards", es: "Saltos de línea limpios en las tarjetas" },
    changes: [{
      en: "Each visible line in the opening and final card is now drawn from its own text file. This removes the empty-square glyph FFmpeg placed at multiline breaks while preserving the safe-area wrapping from the previous release.",
      es: "Cada línea visible de la apertura y la tarjeta final se dibuja ahora desde su propio archivo de texto. Así desaparece el cuadro vacío que FFmpeg mostraba en los saltos de línea, manteniendo el ajuste al área segura de la versión anterior.",
    }],
  },
  {
    version: "0.142.10",
    date: "2026-09-21",
    title: { en: "Video copy stays inside the frame", es: "El texto del video queda dentro del cuadro" },
    changes: [{
      en: "The opening, calculator address and brokerage identification now wrap within the vertical safe area. The final card shows www.denverhomestory.com/calculator on two centered lines, with the legal line below it at a readable size.",
      es: "La apertura, la dirección de la calculadora y la identificación de la correduría caben ahora dentro del área segura vertical. La tarjeta final muestra www.denverhomestory.com/calculator en dos líneas centradas, con la línea legal legible debajo.",
    }],
  },
  {
    version: "0.142.9",
    date: "2026-09-21",
    title: { en: "A slow calculator cannot lose a finished video", es: "Una calculadora lenta no pierde un video terminado" },
    changes: [{
      en: "If the render machine cannot capture the live calculator within 45 seconds, it now removes any partial screenshot and completes the video with the branded fallback card. The first production-style QA render exposed the timeout before any post reached approval or Buffer.",
      es: "Si la máquina de render no puede capturar la calculadora en 45 segundos, elimina cualquier captura parcial y termina el video con la tarjeta de marca de respaldo. El primer render QA con condiciones de producción reveló el timeout antes de que una publicación llegara a aprobación o Buffer.",
    }],
  },
  {
    version: "0.142.8",
    date: "2026-09-21",
    title: { en: "Generated videos now finish as Denver Home Story", es: "Los videos generados terminan como Denver Home Story" },
    changes: [{
      en: "Generated shorts now use 45–65 written words, seven to nine distinct Denver visuals, a restrained opening, and a three-second branded final card. Calculator videos display the same seeded calculator destination used for their figures, while duration, repeated scenes and readable generated numbers are checked before approval.",
      es: "Los shorts generados usan ahora 45–65 palabras, entre siete y nueve visuales distintos de Denver, una apertura sobria y una tarjeta final de marca de tres segundos. Los videos de la calculadora muestran el mismo destino parametrizado que origina sus cifras, y antes de aprobar se revisan duración, escenas repetidas y números legibles generados.",
    }],
  },
  {
    version: "0.142.7",
    date: "2026-09-21",
    title: { en: "Private Journal review", es: "Revisión privada del Journal" },
    changes: [{
      en: "The Journal and its photographs now require review credentials. Public navigation links are hidden while image permissions are reviewed.",
      es: "El Journal y sus fotografías requieren credenciales de revisión. Sus enlaces públicos quedan ocultos mientras se revisan los permisos de las imágenes.",
    }],
  },
  {
    version: "0.142.6",
    date: "2026-09-21",
    title: { en: "The Journal follows its latest design", es: "El Journal refleja su diseño más reciente" },
    changes: [{
      en: "Restored photograph hover, skyline entrance, figure motion, carousel labels and editorial spacing from the latest design. Mobile selections stay stable, reduced motion is respected and hidden tabs pause the carousel. The contact form and publication permissions remain in place.",
      es: "Restaurados el acercamiento de fotos, la entrada del skyline, el movimiento de cifras, las etiquetas del carrusel y los espacios del último diseño. La selección móvil es estable, se respeta el movimiento reducido y el carrusel se pausa en pestañas ocultas. Se mantienen el formulario y los permisos de publicación.",
    }],
  },
  {
    version: "0.142.5",
    date: "2026-09-20",
    title: { en: "Test inquiries stay out of the agency's work", es: "Las consultas de prueba no entran en el trabajo comercial" },
    changes: [{
      en: "Explicit QA and automated leads no longer trigger new-inquiry email or Telegram alerts, or appear in Leads, Inbox, Today and the priority list. Their records remain available by direct link for diagnosis. Real inquiries and Analytics keep their existing behavior.",
      es: "Los leads identificados como QA o automáticos no generan avisos de nueva consulta por correo o Telegram ni aparecen en Leads, Inbox, Today o la lista prioritaria. Sus fichas se conservan por enlace directo para diagnóstico. Las consultas reales y Analytics mantienen su comportamiento.",
    }],
  },
  {
    version: "0.142.4",
    date: "2026-09-20",
    title: {
      en: "The Journal photographs go up as they were given to us",
      es: "Las fotografias del Journal suben como nos las dieron",
    },
    changes: [
      {
        en: "The photographs in the piece were being shrunk on the way in — the main one for each house to 1600 pixels wide and the other three to 800. On a retina screen the main photograph is drawn at 2258 real pixels, so twelve of the fifteen the page loads were soft. They now go up untouched, which is how the design handed them over.",
        es: "Las fotografias de la pieza se encogian al copiarlas: la principal de cada casa a 1600 pixeles de ancho y las otras tres a 800. En una pantalla retina la principal se dibuja a 2258 pixeles reales, asi que doce de las quince que carga la pagina salian blandas. Suben ya sin tocar, que es como nos las entrego el diseno.",
      },
      {
        en: "The saving was being counted in the wrong place. Copying without changing anything is also the right posture for photographs that belong to eight other brokerages: every transformation is one more derived work on material that already arrived with its watermark cropped off.",
        es: "El ahorro se estaba contando en el sitio equivocado. Copiar sin cambiar nada es ademas la postura correcta con fotografias que son de ocho corredurias ajenas: cada transformacion es una obra derivada mas sobre material que ya llego con la marca de agua recortada.",
      },
      {
        en: "The skyline above the piece is the exception and stays re-encoded: it belongs to the client, it is versioned in a public repository, and 2240 pixels is all it is ever drawn at — 707 KB instead of 2.0 MB for the same thing on screen.",
        es: "El skyline que va sobre la pieza es la excepcion y sigue recodificado: es del cliente, va versionado en un repositorio publico, y 2240 pixeles es todo lo que llega a dibujarse — 707 KB en vez de 2,0 MB para lo mismo en pantalla.",
      },
    ],
  },
  {
    version: "0.142.3",
    date: "2026-09-20",
    title: { en: "The calculator is visible from the Instagram bio", es: "La calculadora se ve desde la biografía de Instagram" },
    changes: [{
      en: "The fall guide now offers the rent-versus-buy calculator and advisor contact at the top. Both calculator links preserve the incoming campaign tags, so a visitor following a calculator video's bio instruction can find it without reading the whole guide.",
      es: "La guía de otoño ofrece la calculadora y el contacto al principio. Los dos enlaces a la calculadora conservan las etiquetas de campaña para medir el recorrido desde las redes.",
    }],
  },
  {
    version: "0.142.2",
    date: "2026-09-20",
    title: {
      en: "The Journal button opens the piece, not the list",
      es: "El boton del Journal abre la pieza, no la lista",
    },
    changes: [
      {
        en: "Journal on the home page now opens the twelve houses directly. It used to open the index — a page with one card on it — and the piece itself sat one more click away behind \"Read the piece\". With a single piece published, that middle step showed nothing the home page had not already said.",
        es: "\"Journal\" en la portada abre ya directamente las doce casas. Antes abria el indice — una pagina con una sola tarjeta — y la pieza quedaba un clic mas alla, detras de \"Read the piece\". Con una sola pieza publicada, ese paso intermedio no ensenaba nada que la portada no dijera ya.",
      },
      {
        en: "The index is still there and still reachable: from the Journal's own header and footer, and from the line above the piece's title. When a second piece is published this goes back to pointing at the list, and there is one line to change.",
        es: "El indice sigue existiendo y se sigue pudiendo alcanzar: desde la cabecera y el pie del propio Journal, y desde la linea que va encima del titulo de la pieza. Cuando se publique una segunda pieza esto vuelve a apuntar a la lista, y hay una sola linea que cambiar.",
      },
    ],
  },
  {
    version: "0.142.1",
    date: "2026-09-20",
    title: {
      en: "Two lines of the Journal were ours, not the design's",
      es: "Dos lineas del Journal eran mias, no del diseno",
    },
    changes: [
      {
        en: "The Journal index was missing a paragraph. \"What lands here next.\" is a heading and a paragraph side by side in the design; only the heading was built, and the gap did not look like a fault because a heading on its own also looks finished.",
        es: "Al indice del Journal le faltaba un parrafo. \"What lands here next.\" son un titular y un parrafo uno al lado del otro en el diseno; solo se habia construido el titular, y el hueco no parecia una averia porque un titular solo tambien parece terminado.",
      },
      {
        en: "The sentence under \"Fifteen minutes, no pitch.\" is the one the design wrote. There is one of it, used on both pages; there had been two different ones, written here, one per page. Rewriting a client's copy is a decision, and it was not written down anywhere.",
        es: "La frase bajo \"Fifteen minutes, no pitch.\" es la que escribio el diseno. Hay una sola y sirve para las dos paginas; habia dos distintas, escritas aqui, una por pagina. Reescribir la copia de un cliente es una decision, y no estaba anotada en ninguna parte.",
      },
      {
        en: "A link that read \"Rather ask us something directly? Start here\" is gone. It was invented to carry the click tracking and it sat loose under Latest, where the design has nothing. The tracking now rides on the design's own closing words, \"tell us on the call\", and a test fails if that sentence ever changes and leaves the link empty.",
        es: "Desaparece un enlace que decia \"Rather ask us something directly? Start here\". Estaba inventado para llevar la medicion del clic y colgaba suelto bajo Latest, donde el diseno no pone nada. La medicion viaja ahora en las propias palabras finales del diseno, \"tell us on the call\", y un test falla si esa frase cambia y deja el enlace vacio.",
      },
      {
        en: "Both came out of comparing the rendered text of the published pages against the design served side by side, not from reading the code. The article itself was already faithful: 93.6% of its lines match, and every difference is a decision recorded at the time.",
        es: "Las dos salieron de comparar el texto renderizado de las paginas publicadas contra el diseno servido al lado, no de leer el codigo. El articulo ya era fiel: el 93,6% de sus lineas coinciden, y cada diferencia es una decision anotada en su momento.",
      },
    ],
  },
  {
    version: "0.142.0",
    date: "2026-09-20",
    title: {
      en: "The Journal is reachable from the home page",
      es: "A The Journal se llega desde la portada",
    },
    changes: [
      {
        en: "The Journal now appears on the home page: in the navigation, in the phone menu and in the footer. Until today the section was live but linked from nowhere, so the only way in was to know the address by heart.",
        es: "The Journal ya aparece en la portada: en la navegacion, en el menu del telefono y en el pie. Hasta hoy la seccion estaba viva pero no la enlazaba nadie, asi que la unica forma de entrar era saberse la direccion de memoria.",
      },
      {
        en: "It is still out of every search index, and still out of the sitemap. Those were one switch with the link until now, and they should never have been: a link on our own page is taken down in a minute, while a page a crawler has already cached does not come back. Forty-eight of the photographs belong to eight other brokerages and had the copyright watermark cropped off, so the half that does not come back stays shut until their written permission exists.",
        es: "Sigue fuera de todo indice de busqueda y fuera del sitemap. Hasta ahora eso era un mismo interruptor junto con el enlace, y nunca debio serlo: un enlace en nuestra propia pagina se quita en un minuto, mientras que una pagina que el rastreador ya cacheo no vuelve atras. Cuarenta y ocho de las fotografias son de ocho corredurias ajenas y llevan la marca de agua de copyright recortada, asi que la mitad que no vuelve atras sigue cerrada hasta que exista su permiso escrito.",
      },
      {
        en: "The paper record did not move. No listing is marked as permitted because a link was opened; the twelve rows still read pending, and the test that turns red if the index is opened with one of them outstanding is still there, and was watched failing before it was trusted.",
        es: "El registro en papel no se movio. Ninguna ficha queda marcada como permitida porque se haya abierto un enlace; las doce filas siguen diciendo pendiente, y el test que se pone rojo si se abre el indice con alguna sin conceder sigue ahi, y se le vio fallar antes de darlo por bueno.",
      },
    ],
  },
  {
    version: "0.141.0",
    date: "2026-09-20",
    title: {
      en: "The Journal, built but not yet published",
      es: "The Journal, construido y aun sin publicar",
    },
    changes: [
      {
        en: "Denver Home Story has a journal: an index at /blog and its first piece, twelve Colorado houses above $11.7 million read one at a time. Twelve panels you can leaf through, forty-nine photographs, and every figure taken from the listing record rather than estimated.",
        es: "Denver Home Story tiene diario: un indice en /blog y su primera pieza, doce casas de Colorado por encima de $11,7 millones leidas una a una. Doce paneles que se hojean, cuarenta y nueve fotografias, y cada cifra sacada del registro de la ficha en vez de estimada.",
      },
      {
        en: "It is not in any search index yet, and the home page does not link to it. None of the twelve houses is ours: they belong to eight other brokerages, and Colorado requires their written permission before we may show their listing. Until that permission exists the pages are built, testable and deliberately unfindable.",
        es: "Todavia no esta en ningun indice de busqueda, y la portada no lo enlaza. Ninguna de las doce casas es nuestra: son de ocho corredurias ajenas, y Colorado exige su permiso escrito antes de que podamos ensenar su ficha. Hasta que ese permiso exista, las paginas estan construidas, se pueden probar y son deliberadamente ilocalizables.",
      },
      {
        en: "The photographs are not in the repository. The code is public; forty-eight photographs belonging to other brokerages will not be published in it, and the copies we were handed had the copyright watermark cropped off. A test fails if one is ever committed.",
        es: "Las fotografias no estan en el repositorio. El codigo es publico; cuarenta y ocho fotografias de corredurias ajenas no se publican dentro, y a las copias que nos entregaron les habian recortado la marca de agua de copyright. Un test falla si alguna llega a versionarse.",
      },
      {
        en: "The form under the piece is the same one as everywhere else — same endpoint, same consent wording, same record. A second, subtly different capture form is how a consent record ends up saying something the visitor never read.",
        es: "El formulario bajo la pieza es el mismo de siempre — mismo destino, misma frase de consentimiento, mismo registro. Un segundo formulario de captacion ligeramente distinto es como acaba existiendo un registro de consentimiento que dice algo que el visitante nunca leyo.",
      },
    ],
  },
  {
    version: "0.140.0",
    date: "2026-09-20",
    title: {
      en: "Six houses, each with its reason",
      es: "Seis casas, cada una con su porqué",
    },
    changes: [
      {
        en: "The shortlist proposes itself. When somebody asks to see property the system now ranks what is active against what they actually said — area, price, bedrooms, bathrooms, garage — and hands the agent eight already ticked, each with a line saying why it is there.",
        es: "La selección se propone sola. Cuando alguien pide ver propiedades el sistema puntúa lo activo contra lo que de verdad dijo — zona, precio, dormitorios, baños, garaje — y le entrega al agente ocho ya marcadas, cada una con una línea que dice por qué está ahí.",
      },
      {
        en: "That line is built from the comparisons and from nothing else. It never reads the other brokerage's marketing copy, which is where \"great schools\" lives — and the agent can rewrite it, after which it is screened exactly like the rest of the email.",
        es: "Esa línea se construye con las comparaciones y con nada más. Nunca lee la copia publicitaria de la otra correduría, que es donde vive «great schools» — y la agente puede reescribirla, tras lo cual se criba igual que el resto del correo.",
      },
      {
        en: "A requirement the MLS cannot answer is shown as unchecked, never as met. The export has no column for an office, so a study somebody asked for is reported honestly instead of quietly disappearing.",
        es: "Un requisito que el MLS no puede responder se enseña como no comprobado, nunca como cumplido. La exportación no tiene columna de despacho, así que un estudio que alguien pidió se informa con honestidad en vez de desaparecer en silencio.",
      },
      {
        en: "And when the local inventory cannot fill a list, the notice says how many matched of how many active, what is missing, the exact Matrix search to run and where to upload it. It never asks for an export that was not needed.",
        es: "Y cuando el inventario local no da para una lista, el aviso dice cuántas casaron de cuántas activas, qué falta, la búsqueda exacta que hay que hacer en Matrix y dónde subirla. Nunca pide una exportación que no hacía falta.",
      },
    ],
  },
  {
    version: "0.139.0",
    date: "2026-09-20",
    title: {
      en: "What they asked for is finally written down",
      es: "Lo que pidieron por fin queda escrito",
    },
    changes: [
      {
        en: "Somebody who writes \"DTC, 2 bedrooms, an office, a garage for two SUVs\" has told us five things. Until now the system kept two of them and the rest survived as a sentence nothing could compare against — so a careful description got the same shortlist as \"something in DTC\".",
        es: "Quien escribe «DTC, 2 dormitorios, un despacho, garaje para dos SUV» ha dicho cinco cosas. Hasta ahora el sistema guardaba dos y el resto sobrevivía como una frase que nada podía comparar — así que una descripción cuidadosa recibía la misma lista que «algo en DTC».",
      },
      {
        en: "A count they correct wins. \"No, three bedrooms\" has to end as three: a first guess that cannot be corrected sticks to the lead for ever and quietly matches the wrong houses.",
        es: "Una cifra que corrigen gana. «No, mejor tres dormitorios» tiene que acabar en tres: una primera suposición que no se puede corregir se queda pegada al lead para siempre y casa con las casas equivocadas.",
      },
      {
        en: "The export gives up its garage. Three columns that were in every file and thrown away at the door — garage spaces, total parking and year built — now arrive. A garage is not a driveway, so the two are stored apart.",
        es: "La exportación suelta su garaje. Tres columnas que venían en todos los ficheros y se tiraban en la puerta — plazas de garaje, aparcamiento total y año de construcción — ya llegan. Un garaje no es una plaza en la calle, así que se guardan por separado.",
      },
      {
        en: "An office is carried but never matched, and says so. The REcolorado export has no column for one, so a study somebody asked for is reported as unchecked rather than dropped quietly.",
        es: "El despacho se guarda pero nunca se casa, y se dice. La exportación de REcolorado no tiene columna para eso, así que un estudio que alguien pidió se informa como no comprobado en vez de desaparecer en silencio.",
      },
    ],
  },
  {
    version: "0.138.0",
    date: "2026-09-20",
    title: {
      en: "Today shows what is actually waiting",
      es: "Hoy enseña lo que de verdad espera",
    },
    changes: [
      {
        en: "Today has two new sections: shortlists nobody has picked, and people the assistant handed over and nobody has answered. The three it already had all need a follow-up row, and a conversation never creates one — so the page said \"nothing waiting on a person right now\" with a real lead sitting on an unanswered promise.",
        es: "Hoy tiene dos secciones nuevas: selecciones que nadie ha elegido, y personas a las que la asistente traspasó y nadie ha contestado. Las tres que ya tenía dependen de una fila de seguimiento, y una conversación nunca crea ninguna — así que la página decía «ahora mismo no hay nada esperando a una persona» con un lead real sentado sobre una promesa sin cumplir.",
      },
      {
        en: "Somebody leaves the waiting list the moment a person answers, and comes back the moment they write again. A list that keeps showing people who have already been answered stops being read.",
        es: "Alguien sale de la lista de espera en cuanto una persona le contesta, y vuelve en cuanto escribe otra vez. Una lista que sigue enseñando a quien ya fue atendido deja de leerse.",
      },
      {
        en: "The whole Inbox row opens the conversation now, not just the Reply button.",
        es: "La fila entera del Inbox abre la conversación, no sólo el botón de Responder.",
      },
      {
        en: "And \"Hot and untouched\" stops saying nobody has called them: the filter excludes on any recent message, calls included, and the old wording sent an operator looking for a phone log that was not the reason.",
        es: "Y «Calientes sin tocar» deja de decir que nadie los ha llamado: el filtro excluye por cualquier mensaje reciente, llamadas incluidas, y la frase anterior mandaba al operador a buscar un registro de llamadas que no era el motivo.",
      },
    ],
  },
  {
    version: "0.137.2",
    date: "2026-09-20",
    title: {
      en: "Nobody is left holding a promise alone",
      es: "Nadie se queda solo con una promesa",
    },
    changes: [
      {
        en: "The turn where the assistant hands over is never silent again. She ends it by saying a person will follow up, and until now nobody was told unless the classifier had read the message as asking for listings — so a real lead sat in the panel with a promise behind it and no inbox knowing.",
        es: "El turno en que la asistente cede a un humano ya nunca es silencioso. Lo termina diciendo que una persona se pondrá en contacto, y hasta ahora no se avisaba a nadie salvo que el clasificador hubiera leído el mensaje como una petición de propiedades — así que un lead real se quedó en el panel con una promesa detrás y ninguna bandeja enterada.",
      },
      {
        en: "Describing the house you want now counts as asking to see houses. Nobody lists \"DTC, two bedrooms, an office, a garage for two cars, buying in six months\" to make conversation.",
        es: "Describir la casa que buscas ya cuenta como pedir verlas. Nadie enumera «DTC, dos dormitorios, despacho, garaje para dos coches, comprar en seis meses» para dar conversación.",
      },
      {
        en: "The page behind the link no longer announces a shortlist nobody sent. It used to say \"those are the ones we picked\" above an empty space and offer a different set of a set that had never existed.",
        es: "La página del enlace ya no anuncia una selección que nadie envió. Decía «ésas son las que elegimos» sobre un espacio vacío y ofrecía otra selección de una que nunca existió.",
      },
      {
        en: "And the assistant no longer tells a buyer what we do not have. \"We don't have listings or pricing information here\" is a sentence about our systems, from a brokerage, to somebody who asked about a house.",
        es: "Y la asistente ya no le cuenta al comprador lo que no tenemos. «No tenemos información de propiedades ni de precios» es una frase sobre nuestros sistemas, dicha por una inmobiliaria, a alguien que preguntó por una casa.",
      },
    ],
  },
  {
    version: "0.137.1",
    date: "2026-09-20",
    title: {
      en: "Houses and a time, not one or the other",
      es: "Las casas y la hora, no una cosa u otra",
    },
    changes: [
      {
        en: "Asking to see property used to switch off the link that lets somebody say when they want to be called, so the last automated reply closed with \"someone will be in touch shortly\" — the vaguest sentence this product can write, and the exact one the link exists to replace. Now the reply carries both: a person is picking the shortlist, and here is where you choose your moment.",
        es: "Pedir ver propiedades apagaba el enlace para decir cuándo quieres que te llamen, así que la última respuesta automática terminaba con «alguien te contactará pronto» — la frase más vaga que este producto sabe escribir, y justo la que el enlace venía a sustituir. Ahora el correo lleva las dos cosas: una persona elige la lista, y aquí eliges tu momento.",
      },
      {
        en: "A lead may hold one open request, so the row the link points at is the row the agency works from. Filing them in the wrong order silently cost the agency its \"pick up to six\" email while the reply still looked perfect — caught by asserting the email, not the reply.",
        es: "Un lead sólo puede tener una petición abierta, así que la fila del enlace es la misma en la que trabaja la agencia. Abrirlas en el orden equivocado dejaba a la agencia sin su correo para elegir mientras la respuesta seguía pareciendo perfecta — lo cazó una aserción sobre el correo, no sobre la respuesta.",
      },
    ],
  },
  {
    version: "0.137.0",
    date: "2026-09-19",
    title: {
      en: "Two replies, then a person",
      es: "Dos respuestas, y luego una persona",
    },
    changes: [
      { en: "The assistant had no limit. Watched on a real thread it answered three times and would have kept going for as long as somebody kept writing — which is not a conversation, it is a machine holding somebody's attention. She now writes twice: the first asks what is missing, the second carries a link where the person says when they want to be called. After that the answer is a FIXED sentence, because a generated one is a reply and a reply invites another.", es: "La asistente no ten\u00eda l\u00edmite. En un hilo real contest\u00f3 tres veces y habr\u00eda seguido mientras alguien escribiera — que no es una conversaci\u00f3n, es una m\u00e1quina reteniendo la atenci\u00f3n de alguien. Ahora escribe dos veces: la primera pregunta lo que falta, la segunda lleva un enlace donde la persona dice cu\u00e1ndo quiere que la llamen. A partir de ah\u00ed la respuesta es una frase FIJA, porque una generada es una respuesta y una respuesta invita a otra." },
      { en: "The two rhythms are deliberately different. The person hears the fixed sentence at most once a day — repeating it at somebody who writes five times says a machine is answering more plainly than silence would, and hands anyone who wants one a free echo. The agency is told EVERY time: somebody who was promised a call and is still writing is the most urgent row in the panel.", es: "Los dos ritmos son distintos a prop\u00f3sito. La persona recibe la frase fija como mucho una vez al d\u00eda — repetirla a quien escribe cinco veces delata a la m\u00e1quina m\u00e1s que el silencio, y le regala un eco a cualquiera que lo quiera. A la agencia se le avisa SIEMPRE: quien tiene prometida una llamada y sigue escribiendo es la fila m\u00e1s urgente del panel." },
      { en: "The link reuses the options request rather than growing a second table — it already carries a token, a public page, a field for their own words and a notice that leaves out the picker, because when somebody asks for a call there is nothing to pick. The address is appended by code and never by the model: a model asked to reproduce a signed token reproduces it wrong.", es: "El enlace reutiliza el encargo de opciones en vez de crear otra tabla — ya lleva token, p\u00e1gina p\u00fablica, un campo para sus propias palabras y un aviso sin enlace de selecci\u00f3n, porque cuando alguien pide que le llamen no hay nada que elegir. La direcci\u00f3n la a\u00f1ade el c\u00f3digo y nunca el modelo: un modelo al que le pides reproducir un token firmado lo reproduce mal." },
    ],
  },
  {
    version: "0.136.8",
    date: "2026-09-19",
    title: {
      en: "The email that piled up its own footer",
      es: "El correo que se apilaba su propio pie",
    },
    changes: [
      { en: "Read in a real thread, third turn: one reply carried the unsubscribe footer THREE times, two of them printed mid-message as raw token URLs. The conversation history handed back to the model strips the broker credit and nothing else, and the compliance footer was added to the stored message later — so the model read its own unsubscribe sentence as part of what it said last turn, copied it into the next reply, and the real footer was appended underneath. One more every turn. Both footers come out of the history now, and every copy goes, not just the last: the ones already written into the body are exactly what feeds the next round.", es: "Le\u00eddo en un hilo real, tercer turno: una respuesta llevaba el pie de baja TRES veces, dos de ellas impresas a media p\u00e1gina como URLs con su token. El hist\u00f3rico que se le devuelve al modelo limpia el cr\u00e9dito del corredor y nada m\u00e1s, y el pie de cumplimiento se a\u00f1adi\u00f3 al mensaje guardado despu\u00e9s — as\u00ed que el modelo le\u00eda su propia frase de baja como parte de lo que dijo el turno anterior, la copiaba en el siguiente, y el pie de verdad se pegaba debajo. Uno m\u00e1s cada turno. Ahora salen los dos pies del hist\u00f3rico, y se van TODAS las copias, no s\u00f3lo la \u00faltima: las que ya est\u00e1n escritas en el cuerpo son justo las que alimentan la vuelta siguiente." },
      { en: "The order matters and a test proves it: the credit stripper only cuts when the credit is the last thing in the message, so with the compliance block sitting behind it the credit reads as mid-body and both survive.", es: "El orden importa y hay un test que lo demuestra: el limpiador del cr\u00e9dito s\u00f3lo corta cuando el cr\u00e9dito es lo \u00faltimo del mensaje, as\u00ed que con el bloque de cumplimiento detr\u00e1s el cr\u00e9dito parece cuerpo y sobreviven los dos." },
    ],
  },
  {
    version: "0.136.7",
    date: "2026-09-19",
    title: {
      en: "The assistant stops inventing the reader's name",
      es: "La asistente deja de inventarse el nombre de quien lee",
    },
    changes: [
      { en: "On the very first real send of the new website-form lane, a lead called Angel Belloso was answered with \"Thanks for reaching out, Sarah!\". The steering added hours earlier said to greet them by name if you have it, and nothing passed the name — the model sees the message history, never the lead row. An instruction to use a fact it does not hold is an instruction to make one up, and being called by a stranger's name is the fastest way to tell somebody a machine is writing. The name is passed in now, and when there is none its absence is stated as plainly as any other rule, because silence left the same hole open.", es: "En el primer env\u00edo real de la nueva v\u00eda del formulario, a un lead llamado Angel Belloso se le contest\u00f3 «Thanks for reaching out, Sarah!». La instrucci\u00f3n a\u00f1adida horas antes dec\u00eda que la saludara por su nombre si lo ten\u00eda, y nada le pasaba el nombre — el modelo ve el histOrico de mensajes, nunca la ficha del lead. Pedirle que use un dato que no tiene es pedirle que se lo invente, y que te llamen por el nombre de otro es la forma m\u00e1s r\u00e1pida de saber que te escribe una m\u00e1quina. Ahora el nombre se le pasa, y cuando no hay se le dice con todas las letras, porque callarlo dejaba el mismo agujero." },
    ],
  },
  {
    version: "0.136.6",
    date: "2026-09-19",
    title: {
      en: "Clara's replies stop printing the unsubscribe token",
      es: "Las respuestas de Clara dejan de imprimir el token de baja",
    },
    changes: [
      { en: "Read in a real inbox: a reply that was trying to sound like a person wrote it ended on seventy characters of unsubscribe token, because plain text has no other way to carry a link. Every email the dispatcher sends now goes out with an HTML half as well — Clara's answers and the messages a realtor types in the panel alike, since both leave through the same door. The link hides behind the word Unsubscribe; the brokerage line and the postal address stay visible text, which is what the law asks to be on the page.", es: "Le\u00eddo en una bandeja real: una respuesta que intentaba sonar escrita por una persona terminaba en setenta caracteres de token de baja, porque el texto plano no sabe llevar un enlace de otra forma. Ahora todo correo que sale por el despachador lleva tambi\u00e9n una mitad HTML — las respuestas de Clara y lo que escribe a mano quien usa el panel, porque salen por la misma puerta. El enlace se esconde detr\u00e1s de la palabra Unsubscribe; la corredur\u00eda y la direcci\u00f3n postal siguen siendo texto visible, que es lo que la ley pide que est\u00e9 en la p\u00e1gina." },
      { en: "The text half is untouched and still travels in the same send: it is what the message row stores, what the Fair Housing screen read, and what a client that renders no HTML receives. Both come from one set of facts, never from a second template — two templates are two places for a screen to miss something.", es: "La mitad de texto no cambia y viaja en el mismo env\u00edo: es lo que guarda la fila del mensaje, lo que ley\u00f3 la pantalla de Fair Housing, y lo que recibe un cliente que no pinta HTML. Las dos salen de un solo conjunto de hechos, nunca de una segunda plantilla — dos plantillas son dos sitios donde una pantalla puede no mirar." },
      { en: "Everything is escaped on the way in. The body is model output on one lane and whatever somebody typed on the other, and both are about to be rendered as a document; an ampersand in a brokerage name is not an attack, it is Tuesday. Only http and https become links.", es: "Todo se escapa al entrar. El cuerpo es salida del modelo por una v\u00eda y lo que alguien tecle\u00f3 por la otra, y las dos est\u00e1n a punto de pintarse como un documento; un ampersand en el nombre de una corredur\u00eda no es un ataque, es un martes. S\u00f3lo http y https se convierten en enlaces." },
    ],
  },
  {
    version: "0.136.5",
    date: "2026-09-19",
    title: {
      en: "Clara answers the website form",
      es: "Clara contesta el formulario de la web",
    },
    changes: [
      { en: "Measured, not guessed: a real person filled the form on the website. The lead was written, the agency was told by email and by Telegram, the panel showed the row — and the person who had just read \"we'll call you back within a few hours\" received nothing at all. The only mail this route ever sent a visitor was the calculator breakdown, and that needs a snapshot somebody who never opened the calculator does not have. On a funnel with zero form submissions in ninety days, the first person to bother writing got silence.", es: "Medido, no supuesto: una persona real rellen\u00f3 el formulario de la web. Se escribi\u00f3 el lead, se avis\u00f3 a la agencia por correo y por Telegram, el panel mostr\u00f3 la fila — y quien acababa de leer «te llamamos en unas horas» no recibi\u00f3 absolutamente nada. El \u00fanico correo que esta ruta mandaba a un visitante era el desglose de la calculadora, y ese necesita unos n\u00fameros que quien no abri\u00f3 la calculadora no tiene. En un embudo con cero env\u00edos en noventa d\u00edas, la primera persona que se molest\u00f3 en escribir se encontr\u00f3 con el silencio." },
      { en: "The form's own sentence now goes through the same pipeline that answers an email, so the reply is written, screened for Fair Housing, footed and threaded by code that already works — and a reply comes back into the same thread. She is still told exactly once.", es: "La frase del propio formulario pasa ahora por la misma tuber\u00eda que contesta un correo, as\u00ed que la respuesta se redacta, se filtra por Fair Housing, lleva su pie y va enhebrada por c\u00f3digo que ya funciona — y lo que la persona conteste vuelve al mismo hilo. A ella se le sigue avisando exactamente una vez." },
      { en: "Which fixes something the code had been claiming for months. `ConsultForm.tsx` says of the buttons: \"it becomes the first message in the thread, and the classifier reads it too.\" It did not — the form wrote to a conversation the pipeline never saw, so every website lead arrived with no intent at all and scored zero on it, including somebody who had just pressed BUYING.", es: "Con lo que se arregla algo que el c\u00f3digo llevaba meses afirmando. `ConsultForm.tsx` dice de los botones: «se convierte en el primer mensaje del hilo, y el clasificador tambi\u00e9n la lee». No la le\u00eda — el formulario escrib\u00eda en una conversaci\u00f3n que la tuber\u00eda nunca ve\u00eda, as\u00ed que cada lead de la web llegaba sin intenci\u00f3n ninguna y puntuaba cero por ello, incluido alguien que acababa de pulsar COMPRAR." },
      { en: "And a reply with no inbound subject — which a form always is — went out titled \"Tu consulta\" to everybody, Spanish on a message the language steering had just pushed into English.", es: "Y una respuesta sin asunto de entrada — que es siempre el caso de un formulario — sal\u00eda titulada «Tu consulta» para todo el mundo, en espa\u00f1ol sobre un mensaje que la l\u00ednea de idioma acababa de llevar al ingl\u00e9s." },
    ],
  },
  {
    version: "0.136.4",
    date: "2026-09-19",
    title: {
      en: "The consent box says what the record has to say",
      es: "La casilla dice lo que el registro tiene que decir",
    },
    changes: [
      { en: "The checkbox read \"Text me about listings and appointments\" — and the code treated that same tick as permission for texts, WhatsApp and voice. It also carried one of the six things this kind of record is expected to carry. It now reads as two lines, both on screen and both stored together: a short one a person can read, and under it the disclosure the rules ask for — who is contacting you, at which number, that the messages may be automated or AI-generated, that agreeing is not a condition of buying or selling, how often, what it may cost, and how to stop.", es: "La casilla dec\u00eda «Text me about listings and appointments» — y el c\u00f3digo le\u00eda ese mismo tic como permiso para SMS, WhatsApp y voz. Adem\u00e1s llevaba uno de los seis elementos que se esperan de un registro as\u00ed. Ahora son dos l\u00edneas, las dos en pantalla y las dos guardadas juntas: una corta que se puede leer, y debajo el aviso que piden las normas — qui\u00e9n te contacta, en qu\u00e9 n\u00famero, que los mensajes pueden ser autom\u00e1ticos o con voz de IA, que aceptar no es condici\u00f3n para comprar ni vender, con qu\u00e9 frecuencia, qu\u00e9 puede costar y c\u00f3mo pararlo." },
      { en: "Nothing guarded these strings before. They could have been edited in English and left stale in Spanish, on a page whose own footer says \"Se habla espa\u00f1ol\", and the whole suite would still have passed. A new test now reads them out of the dictionary, refuses a language left behind, and checks the stored record element by element — on meaning, so the sentence may be rewritten but not hollowed out.", es: "Nada vigilaba estas cadenas. Se pod\u00edan editar en ingl\u00e9s y dejar el espa\u00f1ol viejo, en una p\u00e1gina cuyo propio pie dice «Se habla espa\u00f1ol», y la suite entera segu\u00eda verde. Un test nuevo las lee del diccionario, rechaza que un idioma se quede atr\u00e1s, y comprueba el registro elemento por elemento — por significado, as\u00ed que la frase se puede reescribir pero no vaciar." },
      { en: "And both forms are checked for the inversion that would not look like a bug in review: rendering the disclosure but storing only the short line, or storing a sentence the page never showed.", es: "Y en las dos formas se comprueba la inversi\u00f3n que no parecer\u00eda un fallo al revisarla: pintar el aviso pero guardar s\u00f3lo la l\u00ednea corta, o guardar una frase que la p\u00e1gina nunca ense\u00f1\u00f3." },
    ],
  },
  {
    version: "0.136.3",
    date: "2026-09-19",
    title: {
      en: "The email stops printing its own links",
      es: "El correo deja de imprimir sus propios enlaces",
    },
    changes: [
      { en: "Read in a normal inbox after the first real send, the shortlist ended on two seventy-character URLs — the unsubscribe and the page with the two buttons, both printed in full because plain text has no other way to carry a link. The message now goes out with an HTML half as well, where the link hides behind one word and the postal address and the brokerage line stay visible text, which is what the law asks to be on the page. Both halves travel in the same send, so a client that renders no HTML still gets the whole message, and the Fair Housing screen now reads both — a gate on one of two bodies is a gate on half the message.", es: "Leída en una bandeja normal tras el primer envío real, la lista terminaba en dos URLs de setenta caracteres — la baja y la página de los dos botones, impresas enteras porque el texto plano no sabe llevar un enlace de otra forma. Ahora el mensaje sale también con una mitad HTML, donde el enlace se esconde detrás de una palabra y la dirección postal y la correduría siguen siendo texto visible, que es lo que la ley pide que esté en la página. Las dos mitades viajan en el mismo envío, así que un cliente que no pinte HTML recibe el mensaje completo, y la pantalla de Fair Housing lee las dos — un guardia sobre uno de dos cuerpos es un guardia sobre medio mensaje." },
      { en: "The tour link now says where it goes. The MLS field is called Virtual Tour URL Unbranded and the branded variant does not exist in the export at all, but the page on the other end is still somebody else's: measured on the first real import, one of the eight was the listing agent's own YouTube channel with a Subscribe button beside the video. We cannot see through a link at send time, so the host is printed next to it and the reader decides.", es: "El enlace del tour ahora dice adónde va. El campo del MLS se llama Virtual Tour URL Unbranded y la versión con marca no existe en el export, pero la página del otro lado sigue siendo de otro: medido en la primera importación real, uno de los ocho era el canal de YouTube de la agente que lista, con su botón de suscripción al lado del vídeo. No podemos ver a través de un enlace al enviarlo, así que se imprime el anfitrión junto a él y decide quien lee." },
      { en: "A tour URL that is not plainly http or https is now dropped from both halves. The value arrives from another firm's MLS row and lands inside an href: inert rubbish in plain text, a clickable link once it is rendered.", es: "Un enlace de tour que no sea claramente http o https se descarta ahora en las dos mitades. El valor llega de la fila del MLS de otra firma y acaba dentro de un href: basura inofensiva en texto plano, un enlace pulsable en cuanto se pinta." },
    ],
  },
  {
    version: "0.136.2",
    date: "2026-09-19",
    title: {
      en: "\"Wash Park\" is Washington Park",
      es: "«Wash Park» es Washington Park",
    },
    changes: [
      { en: "Measured in production with the eight listings already loaded: the picker returned zero for a lead who said \"Wash Park\" while eight Washington Park condos in their range sat in the table. People write the short name; REcolorado files the long one; neither string contains the other, so the substring test that had been there since Phase 7 said no. Now every word the lead used has to open a word in the listing's neighbourhood — and \"Cherry Creek\" still does not match \"Cherry Hills Village\", which is what keeps it from saying yes to everything.", es: "Medido en producción con las ocho ya cargadas: la pantalla de selección devolvía cero para un lead que escribió «Wash Park» mientras ocho condominios de Washington Park en su rango estaban en la tabla. La gente escribe el nombre corto, REcolorado archiva el largo, y ninguna cadena contiene a la otra, así que la comparación por subcadena que estaba ahí desde la Fase 7 decía que no. Ahora cada palabra del lead tiene que abrir una palabra del barrio del listing — y «Cherry Creek» sigue sin casar con «Cherry Hills Village», que es lo que impide que diga que sí a todo." },
    ],
  },
  {
    version: "0.136.1",
    date: "2026-09-19",
    title: {
      en: "The unit number, found by importing real listings",
      es: "El número de unidad, encontrado al importar propiedades reales",
    },
    changes: [
      { en: "The first import that mattered was the eight listings in Washington Park a lead with $315,000 could actually buy, and six of them were condos in two buildings. Without the unit number four of them read as two addresses — and the email would have told somebody to go and look at a building. The column is now read and printed; houses, where the export leaves it blank, are unchanged.", es: "La primera importación que importaba de verdad eran las ocho propiedades de Washington Park que un lead con $315.000 puede comprar, y seis eran condominios en dos edificios. Sin el número de unidad, cuatro de ellas salían como dos direcciones — y el correo habría mandado a alguien a mirar un edificio. Ahora se lee y se imprime; las casas, donde el export deja la columna vacía, no cambian." },
    ],
  },
  {
    version: "0.136.0",
    date: "2026-09-19",
    title: {
      en: "Someone asks to see places, and a person picks them",
      es: "Alguien pide ver propiedades, y una persona las elige",
    },
    changes: [
      { en: "The first real question the email channel ever received asked what $35,000 and $2,400 of rent would actually buy in Wash Park, and the answer was nine paragraphs of advice with not one property in it. There is no MLS API behind this product — REcolorado's data leaves Matrix by hand, under a subscription that allows 500 record exports every 30 days — so the step in the middle is now a person. Asking to see places files a task, the agency is told, she ticks up to six in the panel, and those six are emailed.", es: "La primera pregunta de verdad que recibió el canal de correo preguntaba qué compran $35.000 y $2.400 de alquiler en Wash Park, y la respuesta fueron nueve párrafos de consejos sin una sola propiedad. Este producto no tiene API del MLS — los datos de REcolorado salen de Matrix a mano, bajo una suscripción que permite 500 registros cada 30 días — así que el paso del medio ahora es una persona. Pedir opciones abre un encargo, se avisa a la agencia, ella marca hasta seis en el panel, y esas seis salen por correo." },
      { en: "The shortlist travels in the email and stops there. REcolorado's rules let a Participant distribute listing information to a prospective purchaser and forbid displaying it publicly without written consent, so the page the client opens carries two buttons — \"show me a different set\" and \"call me, here is when\" — and not one address, price or broker name.", es: "La lista corta viaja en el correo y ahí se queda. Las reglas de REcolorado permiten distribuir información de listings a un comprador potencial y prohíben exhibirla públicamente sin permiso escrito, así que la página que abre el cliente lleva dos botones — «enséñame otras» y «llámame, esta es mi hora» — y ni una dirección, ni un precio, ni el nombre de una correduría." },
      { en: "One open request per lead, enforced by the database and not by good manners, and the notice that asks for the search is capped with the other origins a stranger can reach. Four emails in an afternoon are one search, not four — the allowance being spent belongs to a real person's licence.", es: "Una sola petición abierta por lead, impuesta por la base de datos y no por buenas intenciones, y el aviso que pide la búsqueda va bajo el mismo tope que los demás orígenes que un desconocido puede disparar. Cuatro correos en una tarde son una búsqueda, no cuatro — el cupo que se gasta es el de la licencia de una persona." },
      { en: "Clara's answer gets short when a shortlist is coming: three sentences saying it is on its way and who is choosing it, with inventing an address named as forbidden rather than left to good manners.", es: "La respuesta de Clara se acorta cuando la lista viene en camino: tres frases que dicen que llega y quién la elige, y con inventarse una dirección prohibido por escrito en vez de confiado a la buena educación." },
      { en: "Listings get in by uploading a Matrix \"Full\" export in the panel. Only the named columns are read — the export carries 394, and ten of them are notes between brokers about another firm's client, populated in nearly every row. A file with more than 500 listings is refused whole rather than truncated: that is the whole 30-day allowance, so a bigger file has already spent more of it than it is allowed to hold.", es: "Los listings entran subiendo un export \"Full\" de Matrix en el panel. Sólo se leen las columnas nombradas — el export trae 394, y diez son notas entre corredores sobre el cliente de otra firma, rellenas en casi todas las filas. Un fichero con más de 500 listings se rechaza entero en vez de truncarse: eso es toda la franquicia de 30 días, así que uno mayor ya gastó más de la que puede tener." },
    ],
  },
  {
    version: "0.133.0",
    date: "2026-09-19",
    title: {
      en: "The calculator offers what its own section already promised",
      es: "La calculadora ofrece lo que su propia sección ya prometía",
    },
    changes: [
      { en: "Forty-eight sessions reached a figure on the calculator in ninety days and not one ever touched the form. Nothing was broken — the event fires, the form is wired, the button renders — the copy simply contradicted itself: the section already offered \"leave your email and she'll reach out\" while the button above it asked to book a consult and the markup demanded a first name, a surname and an address. All of it now asks for the same thing, and under the calculator only the address is required, because the address is all that was promised.", es: "Cuarenta y ocho sesiones llegaron a una cifra en la calculadora en noventa días y ninguna llegó a tocar el formulario. No había avería — el evento dispara, el formulario está cableado, el botón se pinta — el copy simplemente se contradecía: la sección ya ofrecía «deja tu correo y ella te escribe» mientras el botón de encima pedía agendar una asesoría y el marcado exigía nombre, apellido y correo. Ahora los cuatro piden lo mismo, y bajo la calculadora sólo el correo es obligatorio, porque el correo es lo único que se prometió." },
      { en: "The horizon selector moved everything except the record. Somebody comparing at twenty years had the FIVE-year figure filed against their lead, so the inbox and the dashboard showed a number that contradicted the screen they were looking at when they wrote in. The horizon now travels with the lead, and the dashboard labels the net from it instead of printing a fixed \"5-yr\".", es: "El selector de horizonte movía todo menos el registro. Quien comparaba a veinte años dejaba archivada la cifra de CINCO, así que el inbox y el panel mostraban un número que contradecía la pantalla que esa persona estaba mirando cuando nos escribió. El horizonte ahora viaja con el lead, y el panel rotula el neto desde él en vez de imprimir un «5 años» fijo." },
      { en: "Automated email had been switched off on purpose for want of three things — an unsubscribe, a physical postal address and an opt-out that email is part of. All three now exist: a signed one-click unsubscribe link, the List-Unsubscribe headers a mail client turns into its own button, and a footer that refuses to build without the address rather than sending one with a hole in it. Clicking it stops automated messages on every channel, and the first opt-out keeps its date.", es: "El correo automático estaba apagado a propósito por faltar tres cosas — una baja, una dirección postal y un opt-out del que el correo formara parte. Las tres existen ya: un enlace de baja firmado de un clic, las cabeceras List-Unsubscribe que el cliente de correo convierte en su propio botón, y un pie que se niega a construirse sin la dirección en vez de mandar uno con un agujero. Pulsarlo detiene los mensajes automáticos en todos los canales, y la primera baja conserva su fecha." },
      { en: "And the visitor can be sent the breakdown they calculated: their inputs, what it points to, the comparison broken into its parts — which add up to the net, because whoever receives it can add them — and the assumptions every one of those figures rests on. It is dormant until the agency supplies its postal address; until then it says so in the log rather than sending anything.", es: "Y se le puede mandar al visitante el desglose que calculó: lo que puso, lo que indica, la comparación partida en sus componentes — que suman el neto, porque quien lo reciba puede sumarlos — y los supuestos sobre los que se apoya cada cifra. Queda dormido hasta que la agencia ponga su dirección postal; hasta entonces lo dice en el registro en vez de mandar nada." },
    ],
  },
  {
    version: "0.132.0",
    date: "2026-09-18",
    title: {
      en: "The scorecard totals the range, not the slice of it it was sent",
      es: "El marcador suma el rango, no el trozo que le mandaron",
    },
    changes: [
      { en: "The analytics query returns the twenty newest videos, so on an agency publishing daily the card held a slice of the range while the figure above it said \"in range\". That figure is now counted on the server over every publication in the window, through the very same query the rows use — never a second copy of it, because two copies is how a total and the rows under it start disagreeing while both look plausible.", es: "La consulta de analítica devuelve los veinte vídeos más recientes, así que en una agencia que publica a diario la tarjeta tenía un trozo del rango mientras la cifra de arriba decía «del rango». Esa cifra se cuenta ahora en el servidor sobre todas las publicaciones de la ventana, con la MISMA consulta que usan las filas — nunca una segunda copia, porque dos copias es como un total y las filas de debajo empiezan a no coincidir pareciendo las dos razonables." },
      { en: "And when the range holds more videos than arrived, the card says which it has: \"the newest 20 of 25 videos in this range\". No button there can fetch the rest — the cut happened before the card existed — so saying it is the fix.", es: "Y cuando el rango tiene más vídeos de los que llegaron, la tarjeta dice cuáles tiene: «los 20 vídeos más recientes de 25 en este rango». Ningún botón puede traer el resto — el corte ocurrió antes de que la tarjeta existiera — así que decirlo es el arreglo." },
    ],
  },
  {
    version: "0.131.0",
    date: "2026-09-18",
    title: {
      en: "The content scorecard stops growing",
      es: "El marcador de contenido deja de crecer",
    },
    changes: [
      { en: "Every post printed twelve numbers and every one of the nine exact-attribution stages spelled out its own caption, so a video on three platforms cost thirty-six numbers and twenty-seven captions — and in production every one of those twenty-seven is a zero. It is now one line per video: the stage names move into a single heading that appears when the row is opened, and a funnel that is entirely zero is said in a sentence instead of nine captioned zeros. All nine are still there, under their own names, one key press away.", es: "Cada publicación pintaba doce números y cada uno de los nueve pasos de atribución exacta deletreaba su propio rótulo, así que un vídeo en tres plataformas costaba treinta y seis números y veintisiete rótulos — y en producción los veintisiete son cero. Ahora es una línea por vídeo: los nombres de los pasos pasan a una única cabecera que aparece al abrir la fila, y un embudo entero a cero se dice en una frase en vez de en nueve ceros con rótulo. Los nueve siguen ahí, con su nombre, a una pulsación." },
      { en: "The card takes the whole width and stops at five videos, with the rest one click away. It is the only section of the page with no ceiling — every other card is a fixed handful of bars — so in half a column each video published pushed the rest of the report further down and stranded the panel beside it.", es: "La tarjeta ocupa el ancho entero y se detiene en cinco vídeos, con el resto a un clic. Es la única sección de la página sin techo — las demás son un puñado fijo de barras — así que en media columna cada vídeo publicado empujaba el resto del informe hacia abajo y dejaba varado el panel de al lado." },
      { en: "Two figures the card never had: what every tagged link across the range actually produced, and how many posts have a counter nobody has read — with a way in to type the ones a person has to type, and no button where no person can help (a YouTube counter nobody has read is a tick that has not run).", es: "Dos cifras que la tarjeta no tenía: qué produjeron de verdad todos los enlaces etiquetados del rango, y cuántas publicaciones tienen un contador que nadie ha leído — con una entrada para escribir los que hay que escribir a mano, y sin botón donde una persona no puede ayudar (un contador de YouTube sin leer es un reloj que no ha corrido)." },
      { en: "Exact attribution is added across a video's platforms and the 48-hour association is not, and a test now holds that line: the server groups the exact half by piece and platform, and one session — like a lead's first touch — has exactly one source, so the platforms are disjoint and their counters add. The 48-hour figure is already counted once over the union of the video's windows; adding the rows up would put people on the page who never existed.", es: "La atribución exacta se suma entre las plataformas de un vídeo y la asociación de 48 h no, y ahora un test sostiene esa línea: el servidor agrupa la mitad exacta por pieza y plataforma, y una sesión — como el primer contacto de un lead — tiene exactamente una fuente, así que las plataformas son disjuntas y sus contadores suman. La cifra de 48 h ya está contada una vez sobre la unión de las ventanas del vídeo; sumar las filas pondría en la página gente que nunca existió." },
      { en: "The captions speak only for what the card holds: the server returns the twenty newest videos and the router does not raise it, so a thirty-day range with more than twenty arrives already cut. A total labelled \"in range\" would be a number with the wrong name. The cut predates this release and is still there; what changes is that nothing claims otherwise.", es: "Los rótulos solo hablan de lo que la tarjeta tiene: el servidor devuelve los veinte vídeos más recientes y el router no lo sube, así que un rango de treinta días con más de veinte llega ya recortado. Un total rotulado «del rango» sería un número con el nombre equivocado. El recorte es anterior a esta release y sigue ahí; lo que cambia es que ya nada afirma lo contrario." },
      { en: "And a legibility fix the redesign uncovered: several captions and the \"watch on\" links were drawn in greys at 2.6:1 and 3.4:1 against this page's black. A number nobody can read is a number with no name, which is the one thing this card exists to avoid.", es: "Y un arreglo de legibilidad que destapó el rediseño: varios rótulos y los enlaces «verlo en» se pintaban en grises a 2,6:1 y 3,4:1 sobre el negro de esta página. Un número que nadie puede leer es un número sin nombre, que es justo lo que esta tarjeta existe para evitar." },
    ],
  },
  {
    version: "0.130.0",
    date: "2026-09-18",
    title: {
      en: "The contact page is measured too",
      es: "La página de contacto también se mide",
    },
    changes: [
      { en: "It emitted nothing at all: no tracker, so its visits never became sessions and were not among the 237 the funnel counted in fourteen days. \"/contact does not convert\" and \"/contact is not measured\" read identically from outside, and that is the ambiguity this closes — 0.129.0 left it open on purpose.", es: "No emitía absolutamente nada: sin contador, sus visitas nunca llegaban a ser sesiones y no estaban entre las 237 que contó el embudo en catorce días. «/contact no convierte» y «/contact no se mide» se leen igual desde fuera, y esa es la ambigüedad que esto cierra — la 0.129.0 la dejó abierta a propósito." },
      { en: "Its lead now travels with the session that produced it, so the journey behind a form submission is visible instead of only its utm. The attribution comes from the tracker's own context rather than a second reading of the url: two attributions for one visit is how a funnel starts lying.", es: "Su lead viaja ahora con la sesión que lo produjo, así que el recorrido detrás de un envío se ve, y no solo su utm. La atribución sale del contexto del propio contador y no de una segunda lectura de la url: dos atribuciones para una misma visita es como un embudo empieza a mentir." },
      { en: "Both walls that used to return silently — no contact details, captcha not resolved — now record a form_error. A Turnstile widget that never resolves blocks every visitor and, until now, measured exactly like a quiet day.", es: "Los dos muros que devolvían en silencio —sin datos de contacto, captcha sin resolver— registran ahora un form_error. Un Turnstile que no resuelve bloquea a todo el mundo y, hasta ahora, se medía exactamente igual que un día tranquilo." },
      { en: "Under Global Privacy Control this page now behaves like the landing form: no session and no utm. The lead is never dropped — what somebody typed and sent is theirs to send.", es: "Bajo Global Privacy Control esta página se comporta ya como el formulario de la portada: sin sesión y sin utm. El lead no se descarta nunca — lo que alguien escribió y envió es suyo y se envía." },
    ],
  },
  {
    version: "0.129.0",
    date: "2026-09-18",
    title: {
      en: "The contact page can be contacted",
      es: "A la página de contacto se la puede contactar",
    },
    changes: [
      { en: "/contact had no phone of any kind — not written, not linked — so the page named after making contact offered exactly one way of doing it. It now carries the same call line as /calculator and /fall, below the form card and OUTSIDE the Suspense boundary — inside it, the number would exist only after hydration and would vanish in the same JS failure that breaks the form. It does NOT yet record the tap: /contact is the one public page with no LandingTracker, so its visits never reach the funnel. A lead from it still arrives, with its utm, but with no session behind it.", es: "/contact no tenía teléfono de ninguna clase — ni escrito ni enlazado — así que la página que se llama «contacto» ofrecía exactamente una forma de hacerlo. Ahora lleva la misma línea de llamada que /calculator y /fall, bajo la tarjeta del formulario y FUERA del Suspense — dentro, el número existiría solo tras hidratar y desaparecería en el mismo fallo de JavaScript que rompe el formulario. Lo que todavía NO hace es registrar la pulsación: /contact es la única página pública sin LandingTracker, así que sus visitas no llegan al embudo. Un lead suyo sí entra, con su utm, pero sin recorrido detrás." },
      { en: "A new tone for it, because /contact is not a landing page: it is the product's own grey card and it has a real dark mode, where the fixed warm ink of the landing palette would have been present and unreadable.", es: "Un tono nuevo para ella, porque /contact no es una página de marketing: es la tarjeta gris del producto y tiene modo oscuro de verdad, donde la tinta cálida fija de la paleta de marketing habría quedado presente e ilegible." },
      { en: "And a test that starts from PUBLIC_PATHS instead of from the files a release touched: every public page must offer a number, resolving one level of indirection because / and /start hand the whole page to a component — which is how /start slipped through twice.", es: "Y un test que parte de PUBLIC_PATHS en vez de los ficheros que tocó la release: toda página pública tiene que ofrecer un número, resolviendo un nivel de indirección porque / y /start delegan la página entera en un componente — que es por donde se escapó /start dos veces." },
    ],
  },
  {
    version: "0.128.0",
    date: "2026-09-18",
    title: {
      en: "The start page groups its number too",
      es: "La página de entrada también agrupa su número",
    },
    changes: [
      { en: "0.127.0 grouped the number on /calculator and /fall and missed /start, which is where it matters most: that page has a phone and no form, so the number is the only way out of it, and it is where the three personal share links land — the warmest traffic there is. A test now requires every page that PRINTS the number to group it, with /start named in it.", es: "La 0.127.0 agrupó el número en /calculator y /fall y se dejó /start, que es donde más importa: esa página tiene teléfono y no tiene formulario, así que el número es la única salida, y es donde aterrizan los tres enlaces personales — el tráfico más cálido que existe. Ahora un test exige que toda página que IMPRIMA el número lo agrupe, con /start nombrada en él." },
    ],
  },
  {
    version: "0.127.0",
    date: "2026-09-18",
    title: {
      en: "The number reads as a number",
      es: "El número se lee como un número",
    },
    changes: [
      { en: "0.126.0 put the phone on the two pages because 36 of the 48 high-intent sessions are on desktop, where the digits are the only usable thing — and then printed eleven unbroken characters, which is what makes a person mistype the last four. It now reads (720) 824-9313. The link keeps the E.164 form that tel: needs; a number we do not recognise as US is printed exactly as configured.", es: "0.126.0 puso el teléfono en las dos páginas porque 36 de las 48 sesiones de alta intención son de escritorio, donde los dígitos son lo único utilizable — y lo pintó como once caracteres seguidos, que es lo que hace que alguien se equivoque en los últimos cuatro. Ahora se lee (720) 824-9313. El enlace mantiene la forma E.164 que necesita tel:; un número que no reconocemos como estadounidense se imprime tal cual está configurado." },
    ],
  },
  {
    version: "0.126.0",
    date: "2026-09-18",
    title: {
      en: "A phone on the pages that had none",
      es: "Teléfono en las páginas que no lo tenían",
    },
    changes: [
      { en: "Over fourteen days, 48 sessions reached a figure on the calculator — the highest-intent event this site records. One started the form, zero clicked a CTA and zero clicked a phone. That last zero was not indifference: there was no phone on the page to click. Forty-five of the 48 landed straight on /calculator and never saw the home page, which was the only one carrying both a form and a number.", es: "En catorce días, 48 sesiones llegaron a ver una cifra en la calculadora — el evento de más intención que registra este sitio. Una empezó el formulario, cero pulsaron un CTA y cero pulsaron un teléfono. Ese último cero no era desinterés: no había teléfono en la página que pulsar. 45 de las 48 aterrizaron directamente en /calculator y nunca vieron la portada, la única con formulario y número." },
      { en: "The number is written out, not only linked, and that is the whole design: 36 of those 48 sessions were on desktop, where a tel: link does nothing usable and the digits are the only thing a person can act on. The link stays for the twelve on a phone. One shared component rather than two copies, and it carries the tracking attribute, so the click that was missing can now be counted.", es: "El número se escribe, no solo se enlaza, y ese es el diseño entero: 36 de esas 48 sesiones eran de escritorio, donde un tel: no sirve de nada y los dígitos son lo único con lo que se puede actuar. El enlace se queda para las doce que van en móvil. Un componente compartido en vez de dos copias, y lleva el atributo de seguimiento, así que el clic que faltaba ya se puede contar." },
    ],
  },
  {
    version: "0.125.0",
    date: "2026-09-18",
    title: {
      en: "TikTok and Instagram counts arrive by themselves",
      es: "Las cifras de TikTok e Instagram llegan solas",
    },
    changes: [
      { en: "Those two numbers used to arrive one way only: somebody opened the app, read the count off their phone and typed it in. That was true of the native APIs, which hand counts to nobody but a reviewed first-party app — but Buffer is such an app and its token was already configured for publishing. Fifty-six publications were being typed in every day.", es: "Esos dos números llegaban de una sola forma: alguien abría la app, leía la cifra en el móvil y la tecleaba. Era cierto de las APIs nativas, que solo dan métricas a una app propia revisada — pero Buffer es una de ellas y su token ya estaba puesto para publicar. Eran 56 publicaciones tecleadas cada día." },
      { en: "The reading is filed under the day BUFFER read it, not today. Buffer refreshes these about once a day, so its answer at noon is a count it took the evening before, and storing that under today would claim a reading nobody took. One consequence, deliberate: a number typed today survives, because Buffer's lands on an earlier day. Both are kept, each with its own date and source.", es: "El dato se guarda bajo el día en que BUFFER lo leyó, no bajo hoy. Buffer refresca del orden de una vez al día, así que su respuesta al mediodía es una cifra de la tarde anterior, y guardarla bajo hoy afirmaría una lectura que nadie hizo. Una consecuencia, buscada: lo que se teclee hoy sobrevive, porque lo de Buffer cae en un día anterior. Se conservan las dos, cada una con su fecha y su fuente." },
      { en: "It also answers something the typed numbers could not. One publication was typed as 94 on three consecutive days — either a post that did not move or somebody copying yesterday's figure, and nothing in the data told them apart. Worth saying plainly: these are views ON THE PLATFORM, not arrivals at the site. TikTok has 4,078 views and zero web sessions in fourteen days; both are true at once.", es: "También contesta algo que los números tecleados no podían. Una publicación estaba tecleada como 94 tres días seguidos — o el post no se movió, o alguien copió la cifra de ayer, y nada en los datos los distinguía. Conviene decirlo claro: esto son visualizaciones EN LA PLATAFORMA, no llegadas al sitio. TikTok tiene 4.078 visualizaciones y cero sesiones web en catorce días; las dos cosas son ciertas a la vez." },
    ],
  },
  {
    version: "0.124.0",
    date: "2026-09-18",
    title: {
      en: "A call where nobody spoke says so",
      es: "Una llamada donde nadie habló lo dice",
    },
    changes: [
      { en: "A three-second call reached the agency as a lead named after the assistant herself. With no transcript to read, the voice provider's extractor filled the caller's name with the only name in the conversation — Clara's — and its summariser described an inbound call as one the AI had placed. Both lines were the vendor's, stored faithfully, and both were false.", es: "Una llamada de tres segundos llegaba a la agencia como un lead con el nombre de la propia asistente. Sin transcripción que leer, el extractor del proveedor de voz rellenó el nombre de quien llama con el único nombre de la conversación — el de Clara — y su resumidor describió una llamada entrante como una que había hecho la IA. Las dos líneas eran del proveedor, guardadas fielmente, y las dos eran falsas." },
      { en: "The rule needs no threshold in seconds, which matters because a number chosen by eye is how this has gone wrong before. The transcript already carries roles: if it is there and holds not one turn from the caller, the caller said nothing, and any name or summary drawn from that silence is invention. The whole extraction goes with it — intent, zone, budget — because all of it was read from the same silence.", es: "La regla no necesita ningún umbral en segundos, y eso importa porque un número puesto a ojo es como esto ya ha salido mal antes. La transcripción ya trae los papeles: si está y no contiene ni un turno de quien llama, quien llama no dijo nada, y cualquier nombre o resumen sacado de ese silencio es invención. Se cae con ello la extracción entera — intento, zona, presupuesto — porque todo salió del mismo silencio." },
      { en: "What stays is what makes the call worth returning: the number, the duration and the reason it ended. And the notice still goes out even when there is nothing left to report. The webhook only tells anybody when a turn or a summary was stored: on the 18-sep call Clara's greeting is a stored turn, so that one would have survived — but when the transcript arrives EMPTY there is no turn, the summary is dropped as invention, and without this clause nobody would ever learn that the phone rang. It now says plainly that the caller hung up without speaking, and stops promising a transcript that does not exist.", es: "Se conserva lo que hace que valga la pena devolver la llamada: el número, la duración y la razón por la que terminó. Y el aviso sigue saliendo incluso cuando no queda nada que contar. El webhook solo avisa si se guardó un turno o un resumen: en la llamada del 18-sep el saludo de Clara es un turno guardado, así que ese habría sobrevivido — pero cuando la transcripción llega VACÍA no hay turno, el resumen se cae por inventado, y sin esta cláusula nadie se enteraría de que el teléfono sonó. Ahora dice claramente que quien llamaba colgó sin hablar, y deja de prometer una transcripción que no existe." },
    ],
  },
  {
    version: "0.123.0",
    date: "2026-09-18",
    title: {
      en: "The disclosure says what the pipeline does",
      es: "La declaración dice lo que el sistema hace",
    },
    changes: [
      { en: "The caption declared the synthetic narration and not the pictures, and since 10-sep the pictures are drawn. `worker/pictures.py` is \"fal.ai first, Pexels behind it\" on flux/schnell, and on the generated lane stock never runs at all — piece 74's street was drawn, not photographed, which is how it came back a British terrace.", es: "El pie declaraba la narración sintética y no las imágenes, y desde el 10-sep las imágenes se dibujan. `worker/pictures.py` es «fal.ai primero, Pexels detrás» sobre flux/schnell, y en el carril generado el stock no interviene — la calle de la pieza 74 se dibujó, no se fotografió, y por eso salió una hilera inglesa." },
      { en: "This string has now been wrong twice, in opposite directions. It once read \"Contains AI-generated visuals\" while every picture was a licensed Pexels photograph, and was cut back correctly — a disclosure that overstates is a false statement on the channel of two licensed agents. The note left behind said the visuals belong back in the sentence if anything ever draws them. Something does, and for eight days it understated.", es: "Esta frase ya ha estado mal dos veces, en direcciones opuestas. Un día decía «Contains AI-generated visuals» con todas las imágenes siendo fotos con licencia de Pexels, y se recortó con razón: una declaración que exagera es una afirmación falsa en el canal de dos agentes con licencia. La nota que quedó decía que los visuales vuelven a la frase si algo llega a dibujarlos. Algo los dibuja, y durante ocho días la frase se quedó corta." },
      { en: "The platform declaration was correct throughout — `kind=GENERATED` sends `isAiGenerated` through Buffer to all three networks. What was short is the half a person reads. Four tests now assert that both things the pipeline does are named, in both languages, and that the sentence stays short enough to be read rather than scrolled past.", es: "La declaración a las plataformas fue correcta todo el tiempo — `kind=GENERATED` manda `isAiGenerated` por Buffer a las tres redes. Lo que se quedó corto es la mitad que lee una persona. Ahora cuatro tests exigen que se nombren las dos cosas que hace el sistema, en los dos idiomas, y que la frase siga siendo corta para que se lea en vez de pasarse de largo." },
    ],
  },
  {
    version: "0.122.0",
    date: "2026-09-18",
    title: {
      en: "A street has to say where it is",
      es: "Una calle tiene que decir dónde está",
    },
    changes: [
      { en: "A shot that shows a street now has to say which city's street it is. Piece 74's third shot asked for \"a residential street lined with brick homes\" and the engine returned a British terrace — brick terraces, green railings, UK road markings — published under a Colorado brokerage's name on a channel called Denver Home Story. The sign was blank, which is what the other check asks for; nothing asked where the street was.", es: "Un plano que enseña una calle tiene que decir de qué ciudad es. El tercer plano de la pieza 74 pedía «a residential street lined with brick homes» y el motor devolvió una hilera inglesa — ladrillo, vallas verdes, marcas viales británicas — publicada bajo el nombre de una correduría de Colorado en un canal llamado Denver Home Story. El cartel estaba en blanco, que es lo que pide la otra comprobación; nadie preguntó dónde estaba la calle." },
      { en: "The rule is narrow, and the narrowness was measured over the 189 prompts in production rather than guessed. Thirty show a street, a row of homes, a neighbourhood or a skyline, and twenty-five of those already name Denver or the Front Range. Five are caught and none of them is in a live piece. A wider first attempt flagged \"a residential contract document on a kitchen counter\", which is indoors — and a porch or a lawn looks the same in Denver and in Ohio, so those are left alone.", es: "La regla es estrecha, y lo estrecho se midió sobre los 189 prompts de producción en vez de suponerlo. Treinta enseñan una calle, una hilera de casas, un barrio o un horizonte, y veinticinco ya nombran Denver o el Front Range. Se marcan cinco y ninguno está en una pieza viva. Un primer intento más ancho marcaba «a residential contract document on a kitchen counter», que es interior — y un porche o un césped se ven igual en Denver que en Ohio, así que esos se dejan en paz." },
      { en: "And a test that had been failing six hours out of every twenty-four was fixed. The analytics range \"7d\" is six calendar days back plus today, from local midnight — not a rolling 168 hours — so its window opens between 144 and 168 hours ago depending on the time of day. A fixture post placed at -150h was inside it in the evening and outside it before 06:00 local. It was green every morning and red every night, and nobody had run the suite in that window until now.", es: "Y se arregla un test que llevaba fallando seis horas de cada veinticuatro. El rango «7d» de analíticas son seis días de calendario más hoy, desde medianoche local — no 168 horas rodantes — así que su ventana abre entre 144 y 168 horas atrás según la hora del día. Un post de prueba colocado a -150h estaba dentro por la tarde y fuera antes de las 06:00 locales. Estaba verde cada mañana y rojo cada noche, y nadie había corrido la suite en esa franja hasta ahora." },
    ],
  },
  {
    version: "0.121.0",
    date: "2026-09-18",
    title: {
      en: "The Instagram link lands where people actually read",
      es: "El enlace de Instagram aterriza donde sí se lee",
    },
    changes: [
      { en: "The Instagram profile link now lands on the autumn guide instead of the sign-up page. /fall is the best-read page on the site — 63% average scroll against 31% for the home page — and it already carries the consult form under the guide, so nothing is lost on the way to a contact. The three sessions that did reach /start from Instagram left at 0% scroll.", es: "El enlace del perfil de Instagram aterriza ahora en la guía de otoño y no en la página de captación. /fall es la página mejor leída del sitio — 63% de scroll medio contra el 31% de la portada — y ya lleva el formulario de consulta debajo de la guía, así que no se pierde el camino al contacto. Las tres sesiones que sí llegaron a /start desde Instagram se fueron con 0% de scroll." },
      { en: "The tagging does not move: utm_medium=bio is what tells a profile click from a caption link, so the two stay countable apart even though they now land on the same page. Only Instagram changed; YouTube, TikTok and the three partner links still go to /start.", es: "El etiquetado no se mueve: utm_medium=bio es lo que distingue un clic del perfil de un enlace del pie, así que los dos siguen contando por separado aunque ahora aterricen en la misma página. Solo cambió Instagram; YouTube, TikTok y los tres enlaces de socio siguen yendo a /start." },
      { en: "It expires on 1 November 2026, and the expiry is a test rather than a comment. The guide is twelve places sorted by the elevation their aspens turn at; in November it describes something that already happened. A comment saying \"revert in November\" is a rule nobody executes, so the test turns red on the date with a message saying what to decide. Deliberately not automated in the config: a redirect that changes by itself is one nobody re-reads.", es: "Caduca el 1 de noviembre de 2026, y la caducidad es un test y no un comentario. La guía son doce sitios ordenados por la altitud a la que cambian sus álamos; en noviembre describe algo que ya pasó. Un comentario que dice «revertir en noviembre» es una regla que nadie ejecuta, así que el test se pone rojo en la fecha con un mensaje que dice qué decidir. A propósito no se automatiza en la configuración: una redirección que cambia sola es una que nadie vuelve a leer." },
    ],
  },
  {
    version: "0.120.0",
    date: "2026-09-17",
    title: {
      en: "The rotation knows where it lives",
      es: "La rotación sabe dónde vive",
    },
    changes: [
      { en: "Twelve topics in the writer's rotation and not one of them local. The piece that travelled furthest — 20% of every view and 68% of every like TikTok has given us, 35% of Instagram's views, and the only one that produced a conversation — was about autumn in Colorado, and it came from outside the rotation. /fall is also the best-read page on the site: 63% average scroll against 31% for the home page, on 8 visits.", es: "Doce temas en la rotación del escritor y ninguno local. La pieza que más lejos llegó — el 20% de las vistas y el 68% de los likes que TikTok nos ha dado, el 35% de las vistas de Instagram, y la única que generó conversación — hablaba del otoño en Colorado, y no salió de la rotación. /fall es además la página mejor leída del sitio: 63% de scroll medio contra el 31% de la portada, con 8 visitas." },
      { en: "Three local topics added, and all three declared BOTH rather than BUYER on purpose. The searches already bringing us people on TikTok are \"Aspen fall peak\" and \"Aspen current fall conditions\" — real traffic, wrong person. So two of the three are about the house and not the view: what 5,280 feet does to decks, shingles and window seals, and what hail, snow load and wildfire smoke mean for a roof and its insurance.", es: "Se añaden tres temas locales, y los tres declarados BOTH y no BUYER a propósito. Las búsquedas que ya nos traen gente en TikTok son «Aspen fall peak» y «Aspen current fall conditions» — tráfico real, persona equivocada. Por eso dos de los tres hablan de la casa y no del paisaje: qué le hacen 5.280 pies a terrazas, tejas y juntas de ventana, y qué significan granizo, carga de nieve y humo de incendios para un tejado y su seguro." },
      { en: "No brief in the rotation may offer to send anybody anything. Six of the nine comments on that video said \"Fall\" because the caption promised a guide by hand; answering them is work that only happens when a person remembers, and the ninth waited three hours. The guide is a public page — a brief may point at it, never promise a delivery. Guarded by a test over all fifteen topics, in both languages.", es: "Ningún brief de la rotación puede ofrecerse a mandarle nada a nadie. Seis de los nueve comentarios de ese vídeo decían «Fall» porque el pie prometía una guía a mano; contestarlos es trabajo que solo ocurre cuando alguien se acuerda, y el noveno esperó tres horas. La guía es una página pública — un brief puede apuntar a ella, nunca prometer una entrega. Vigilado por un test sobre los quince temas, en los dos idiomas." },
    ],
  },
  {
    version: "0.119.0",
    date: "2026-09-17",
    title: {
      en: "A prompt may not ask for somebody by their job",
      es: "Un plano no puede pedir a alguien por su oficio",
    },
    changes: [
      { en: "The people filter named every demographic word a model reaches for — families, couples, children, professionals, men, women — and not one job title. Piece 16 asked for \"a real estate agent reviewing documents at a kitchen table\", passed every gate, rendered a man in a suit, and was published to three platforms.", es: "El filtro de personas nombraba todas las palabras demográficas que un modelo usa — familias, parejas, niños, profesionales, hombres, mujeres — y ningún oficio. La pieza 16 pedía «a real estate agent reviewing documents at a kitchen table», pasó todas las puertas, dibujó a un hombre de traje y se publicó en tres plataformas." },
      { en: "Three words added: agent, realtor, broker, with their Spanish and plural forms. Only three, and that was measured: appraiser, inspector, contractor, buyer and seller arrive in this channel's prompts as possessives or abstractions — \"an appraiser's report\", \"fields for buyer comments\" — where nobody is in frame, and adding them would refuse four correct prompts to catch none. The change refuses 2 of the 99 stored prompts, and both are right.", es: "Se añaden tres palabras: agent, realtor y broker, con sus formas en español y en plural. Solo tres, y está medido: appraiser, inspector, contractor, buyer y seller llegan en los prompts de este canal como posesivos o abstracciones — «an appraiser's report», «fields for buyer comments» — donde no hay nadie en el encuadre, y añadirlas rechazaría cuatro prompts correctos sin cazar ninguno. El cambio rechaza 2 de los 99 prompts guardados, y los dos con razón." },
    ],
  },
  {
    version: "0.118.0",
    date: "2026-09-17",
    title: {
      en: "The sign-off is said where there is still somebody",
      es: "La despedida se dice donde todavía hay alguien",
    },
    changes: [
      { en: "The spoken sign-off used to be appended to the end of the script. YouTube's own retention curves for this channel say the end is empty: retention holds through second 4, then falls from 105% to 60.6% by second 6.1 of a 13-second Short, and 93.8% of the audience never leaves the Shorts player. 6,100 views in 28 days produced 14 visits to the channel page — 0.23% — and 4 subscribers.", es: "La despedida hablada se añadía al final del guion. Las curvas de retención de YouTube para este canal dicen que el final está vacío: aguanta hasta el segundo 4 y cae de 105% a 60,6% en el 6,1 de un short de 13 segundos, y el 93,8% del público no sale nunca del reproductor. 6.100 visitas en 28 días dieron 14 visitas a la página del canal — el 0,23% — y 4 suscriptores." },
      { en: "Now it is said in the middle, after the sentence that first carries more than 40% of the words. That is the only surface this repo controls that a viewer actually sees: the render engine ignores per-scene on-screen text entirely, and the yellow captions are transcribed from the audio — so what is spoken is what appears on screen.", es: "Ahora se dice en medio, tras la frase que primero supera el 40% de las palabras. Es la única superficie que este repo controla y que un espectador ve de verdad: el motor de render ignora por completo el texto por escena, y los subtítulos amarillos se transcriben del audio — así que lo hablado es lo que aparece en pantalla." },
      { en: "A script of fewer than three sentences is still appended to, because there is no middle to put anything in. And the line is never dropped into the middle of a list: walking forward past every continuation turned the change into a no-op on this channel's signature format (\"Three things shape what your home is worth. First… Second… Third…\"), where every later seam opens a continuation, so the seam closest to the target is used instead.", es: "Un guion de menos de tres frases se sigue añadiendo al final, porque no hay medio donde meter nada. Y la línea nunca parte una enumeración: caminar hacia delante esquivando continuaciones convertía el cambio en un no-op en el formato insignia del canal («Tres cosas deciden lo que vale tu casa. Primero… Segundo… Tercero…»), donde toda costura posterior abre una continuación, así que se usa la más cercana al objetivo." },
    ],
  },
  {
    version: "0.117.0",
    date: "2026-09-17",
    title: {
      en: "A finding the writer made is not erased by a button",
      es: "Un hallazgo del escritor no lo borra un botón",
    },
    changes: [
      { en: "The console formed its own opinion of a piece with the Fair Housing filter alone. The writer makes four more kinds of finding — writing in a shot, a narration in the wrong language, a shot list an image model cannot read, and a dollar figure the calculator cannot account for — and not one of them survived an edit or a Submit: the row was overwritten with the Fair Housing answer, which had no opinion about any of them.", es: "La consola se formaba su propia opinión de una pieza con el filtro de Fair Housing y nada más. El escritor hace cuatro clases más de hallazgo — texto dentro de un plano, una narración en otro idioma, una lista de planos que el modelo de imagen no sabe leer, y una cifra en dólares que la calculadora no respalda — y ninguno sobrevivía a una edición ni a un «Enviar»: la fila se sobrescribía con la respuesta de Fair Housing, que no tiene opinión sobre ninguno de ellos." },
      { en: "That was not a display problem. The Submit route recomputed the findings and then DECIDED with them, so pressing Submit on a refused draft cleared the refusal and advanced the piece — and a piece in the queue with no findings and no video is one the sweep buys a narration and six images for. Measured on piece 74 on 17-sep: refused for a monitor that arrives with words written on it, one button away from paying for the shot a person had already refused.", es: "No era un problema de pantalla. La ruta de «Enviar» recalculaba los hallazgos y luego DECIDÍA con ellos, así que pulsar «Enviar» en un borrador rechazado borraba el rechazo y adelantaba la pieza — y una pieza en la cola sin hallazgos y sin vídeo es de las que el barrido paga con una narración y seis imágenes. Medido en la pieza 74 el 17-sep: rechazada por un monitor que llega con letras escritas, a un botón de pagar el plano que una persona ya había rechazado." },
      { en: "One function now, reached two ways: the draft the model just returned and the row as it sits in the table go through the same checks. It is built from the columns without validating them, on purpose — a piece whose text somebody typed longer than the model's own limit has to be CHECKED, not turned into an error in the face of whoever is trying to fix it.", es: "Ahora es una sola función a la que se llega por dos caminos: el borrador que acaba de devolver el modelo y la fila tal como está en la tabla pasan por las mismas comprobaciones. Se arma desde las columnas sin validarlas, y es a propósito: una pieza cuyo texto alguien escribió más largo que el límite del propio modelo tiene que COMPROBARSE, no convertirse en un error en la cara de quien intenta arreglarla." },
    ],
  },
  {
    version: "0.116.0",
    date: "2026-09-17",
    title: {
      en: "A finished video is offered to the panel three times, not once",
      es: "Un vídeo terminado se le ofrece al panel tres veces, no una",
    },
    changes: [
      { en: "The render machine finishes a video, uploads it, and reads the panel's answer. On 17-sep that answer arrived corrupted twice in one afternoon — a TLS record with a bad MAC — and the same thing had happened once on 7-sep: three of forty-three deliveries, all lost at the same line. By then the narration and the pictures are paid for, and the worker deletes its working folder the moment the upload fails, so each of those was a paid render thrown away and a narration paid again on the retry the panel granted.", es: "La máquina de render termina un vídeo, lo sube y lee la respuesta del panel. El 17-sep esa respuesta llegó corrupta dos veces en una tarde — un registro TLS con el MAC mal — y lo mismo había pasado una vez el 7-sep: tres de cuarenta y tres entregas, todas perdidas en la misma línea. Para entonces la narración y las imágenes ya están pagadas, y el obrero borra su carpeta de trabajo en cuanto la subida falla, así que cada una fue un render pagado a la basura y una narración pagada otra vez en el reintento que el panel concedía." },
      { en: "The upload is now tried three times — as many chances as the panel gives the render itself — with the file reread on every attempt, because a handle the first attempt drained declares the whole video and sends nothing, a request that can never complete. Transport failures and gateway errors are retried; a refusal from the panel is not, because the same bytes again cannot change an answer it has already read. After the attempts the last error comes out, so the job is reported as retryable exactly as before.", es: "La subida se intenta ahora tres veces — tantas oportunidades como el panel le da al propio render — releyendo el fichero en cada intento, porque un descriptor ya consumido por el primero declara el vídeo entero y no manda nada, una petición que nunca puede completarse. Los fallos de transporte y de pasarela se reintentan; un rechazo del panel no, porque los mismos bytes otra vez no cambian una respuesta que ya leyó. Al agotar los intentos sale el último error, así que el trabajo se reporta como reintentable exactamente igual que antes." },
      { en: "Each attempt is written to the worker's log with its number and its cause. The retry does not repair the link, it measures it: a week of those lines says whether the failure is transient or structural, and that decides whether the link has to be chased.", es: "Cada intento queda en el registro del obrero con su número y su causa. El reintento no repara el enlace, lo mide: una semana de esas líneas dice si el fallo es pasajero o estructural, y eso decide si hay que perseguir el enlace." },
    ],
  },
  {
    version: "0.115.0",
    date: "2026-09-17",
    title: {
      en: "Nothing in the frame carries readable writing",
      es: "Nada en el encuadre lleva texto legible",
    },
    changes: [
      { en: "A published short showed a RE/MAX sign — the balloon logo, a named agent of that firm, two telephone numbers, \"Independent member broker\". It was not an invented image: it was real stock footage, sharp and legible, standing in an advertisement that has to identify itself as a different brokerage. Colorado asks that advertising be accurate and not misleading to consumers, and a competitor's sign with somebody else's phone number is neither.", es: "Un short publicado enseñaba un cartel de RE/MAX — el logo del globo, el nombre de un agente de esa correduría, dos teléfonos, «Independent member broker». No era una imagen inventada: era un clip de archivo real, nítido y legible, dentro de un anuncio que tiene que identificarse como otra correduría. Colorado exige que la publicidad no induzca a error, y el cartel de una competidora con el teléfono de otro no cumple." },
      { en: "The other half is smaller and constant: the image model invents lettering and gets it wrong. \"FOIR SALE\". A \"SOLD\" sticker printed over an \"...ALE\". An illegible agency logo above a name that does not exist. Three more of the eleven published pieces whose shot list asks for a sign.", es: "La otra mitad es menor y constante: el modelo de imagen se inventa las letras y las escribe mal. «FOIR SALE». Un «SOLD» impreso encima de un «...ALE». Un logotipo ilegible sobre un nombre que no existe. Tres más de las once piezas publicadas cuyo plano pide un cartel." },
      { en: "The root cause was in our own instructions, which offered \"a document, a for-sale sign\" as examples of a good shot. Now the instructions forbid readable writing in the frame and say how to ask instead — a blank, unbranded sign — and a check reads the answer, because the instructions have always said \"never write a phone number in any field\" and the model wrote them anyway.", es: "La causa estaba en nuestras propias instrucciones, que ofrecían «a document, a for-sale sign» como ejemplos de buen plano. Ahora prohíben el texto legible en el encuadre y dicen cómo pedirlo — un cartel en blanco y sin marca — y una comprobación lee la respuesta, porque las instrucciones siempre dijeron «nunca escribas un teléfono» y el modelo los escribía igual." },
      { en: "The object is allowed and the writing on it is not, and that distinction is deliberate: refusing signs outright would have refused 82 of the 180 shots in production, and a for-sale sign is what a real estate short looks like.", es: "El objeto se permite y el texto encima no, y la distinción es deliberada: prohibir los carteles habría rechazado 82 de los 180 planos en producción, y un cartel de se vende es a lo que se parece un short inmobiliario." },
    ],
  },
  {
    version: "0.114.0",
    date: "2026-09-17",
    title: {
      en: "Every advert names the brokerage, because the code puts it there",
      es: "Todo anuncio nombra la correduría, porque la pone el código",
    },
    changes: [
      { en: "Colorado asks that real estate advertising identify the brokerage firm clearly and conspicuously. This installation had a setting for it, a publish gate that read the setting, an end card the renderer burned into the last seconds, and a prompt that asked the model to sign off — and on 17-sep, of the twenty-four pieces then alive, four had it in no caption and three of those named it nowhere at all. The gate was checking that the SETTING was filled in, which is a different fact from the advertisement carrying it.", es: "Colorado exige que la publicidad inmobiliaria identifique a la correduría de forma clara y visible. Esta instalación tenía un ajuste para ello, una puerta de publicación que leía el ajuste, una tarjeta final que el montador quemaba en los últimos segundos, y un prompt que le pedía al modelo que firmara — y el 17-sep, de las veinticuatro piezas vivas, cuatro no la llevaban en el caption y tres de ellas no la nombraban en ningún sitio. La puerta comprobaba que el AJUSTE estuviera relleno, que es un hecho distinto de que el anuncio la lleve." },
      { en: "The end card was the part that really worked, and it stopped working on 10-sep when the videos began to be built by an external engine that is never sent the line. That left the caption, where it appeared when the model happened to write it. Now the code puts it there: below the link and above the synthetic-voice notice, because a caption is cut off after a couple of lines and an identification nobody scrolls to is not conspicuous.", es: "La tarjeta final era la parte que de verdad funcionaba, y dejó de funcionar el 10-sep, cuando los vídeos pasaron a montarse con un motor externo al que nunca se le manda la línea. Quedaba el caption, donde salía cuando al modelo le daba por escribirla. Ahora la pone el código: debajo del enlace y encima del aviso de voz sintética, porque un caption se corta a las dos líneas y una identificación a la que nadie baja no está a la vista." },
      { en: "The publish gate now reads the advertisement instead of the settings row, and refuses a piece that names nobody however full the Settings page is. One firm is written three ways by three different hands — the Commission's register says \"Voelkers\", this installation says \"Völkers\", captions have carried both — and all three count as naming it. Folding the diaeresis alone was not enough and would have refused the registered spelling; a test caught that before it shipped.", es: "La puerta de publicación lee ahora el anuncio en vez de la fila de ajustes, y rechaza una pieza que no nombra a nadie por muy llena que esté la página de Ajustes. Una misma correduría se escribe de tres formas según la mano — el registro de la Comisión dice «Voelkers», esta instalación dice «Völkers», y los captions han llevado las dos — y las tres cuentan como nombrarla. Plegar solo la diéresis no bastaba y habría rechazado la grafía registrada; lo cazó un test antes de salir." },
      { en: "And with no line on record the writer no longer spends a model call: the gate would refuse whatever came back, so the reason is in the log before the bill instead of after it.", es: "Y sin línea en el registro el escritor ya no gasta una llamada al modelo: la puerta rechazaría lo que volviera, así que el motivo queda en el registro antes de la factura y no después." },
    ],
  },
  {
    version: "0.113.0",
    date: "2026-09-17",
    title: {
      en: "A rejection with a reason becomes a work order",
      es: "Un rechazo con motivo se convierte en una orden de trabajo",
    },
    changes: [
      { en: "Rejecting a piece used to write one sentence into a column nothing ever read. Four pieces were rejected for the same missing call to action over three days — 66, 70, 71 and 73, \"There is not call to action at the end\", \"NO esta cerrando con un CTA\", \"CTA missing\" — and the fifth came out with it missing too. Every rejection is now recorded with a snapshot of exactly what was rejected, read back by a sweep that runs before any new draft is written, and closed with what was done about it.", es: "Rechazar una pieza escrib\u00eda una frase en una columna que nadie le\u00eda nunca. Cuatro piezas se rechazaron por la misma llamada a la acci\u00f3n ausente en tres d\u00edas — 66, 70, 71 y 73, \"There is not call to action at the end\", \"NO esta cerrando con un CTA\", \"CTA missing\" — y la quinta sali\u00f3 igual. Ahora cada rechazo se registra con una instant\u00e1nea de lo que se rechaz\u00f3, lo relee un barrido que corre antes de escribir ning\u00fan borrador nuevo, y se cierra diciendo qu\u00e9 se hizo." },
      { en: "The sweep takes the cheapest action that could answer the complaint. If the narration already says the address, the text was right and only the video was old: it is made again, and no model is asked. If the narration lost its sign-off, the sign-off is put back first. If the problem is the words — a figure, the language, Fair Housing, or a reason nobody could place — the model is asked to correct its own draft rather than write a new one, so everything the reviewer did not object to survives. A filmed clip, or a calculated piece whose inputs cannot be recovered, goes to a person and says so.", es: "El barrido toma la acci\u00f3n m\u00e1s barata que pueda responder a la queja. Si la narraci\u00f3n ya dice la direcci\u00f3n, el texto estaba bien y solo el v\u00eddeo era viejo: se vuelve a montar y no se consulta a ning\u00fan modelo. Si la narraci\u00f3n perdi\u00f3 su despedida, se le devuelve primero. Si el problema son las palabras — una cifra, el idioma, Fair Housing, o un motivo que nadie pudo colocar — se le pide al modelo que corrija su propio borrador en vez de escribir otro, para que sobreviva todo aquello a lo que el revisor no puso pegas. Un clip filmado, o una pieza calculada cuyos datos no se pueden recuperar, va a una persona y lo dice." },
      { en: "It has ceilings, and they are small because every lap is a real charge: one automatic correction per rejection, two per piece for its whole life, three per agency per day. Past that it stops, leaves the piece rejected, and emails the operator with the reason and everything already tried. The piece that proved the ceiling was needed is 70, where \"no tiene CTA\" was the tail of a sentence whose real complaint was the opening.", es: "Tiene topes, y son peque\u00f1os porque cada vuelta es un cargo real: una correcci\u00f3n autom\u00e1tica por rechazo, dos por pieza en toda su vida, tres por agencia y d\u00eda. Pasado eso para, deja la pieza rechazada y escribe al operador con el motivo y todo lo ya intentado. La pieza que demostr\u00f3 que el tope hac\u00eda falta es la 70, donde \"no tiene CTA\" era la cola de una frase cuya queja real era el arranque." },
      { en: "The reviewer's words are data, never an instruction. They travel quoted, capped, under the same system prompt that governs a first draft, and everything that comes back goes through the Fair Housing filter again. If the model writes a web address or a phone number it is asked once more with them named, and if it insists the draft is dropped: one of the real rejections carries the domain inside it, and copying that into a caption would replace our tracked, seeded link with one an LLM typed.", es: "Las palabras del revisor son dato, nunca instrucci\u00f3n. Viajan entre comillas, recortadas, bajo el mismo sistema que gobierna un primer borrador, y todo lo que vuelve pasa otra vez por el filtro de Fair Housing. Si el modelo escribe una direcci\u00f3n web o un tel\u00e9fono se le pide una correcci\u00f3n m\u00e1s nombr\u00e1ndolos, y si insiste el borrador se descarta: uno de los rechazos reales lleva el dominio dentro, y copiarlo a un caption sustituir\u00eda nuestro enlace con seguimiento y semilla por uno tecleado por un modelo." },
      { en: "A reason nobody could place, that the model then acted on cleanly, becomes standing guidance: the writer carries it into every future draft until somebody revokes it. Five at most, and only from a reason with no mechanical gate of its own — where a gate exists, the gate IS the lesson. The console shows them, says that each one enters every new draft, names the piece each came from, and has a Forget button, because a complaint about one piece must not steer the channel for ever.", es: "Un motivo que nadie pudo colocar, sobre el que el modelo luego actu\u00f3 limpiamente, se convierte en gu\u00eda permanente: el escritor la lleva a todos los borradores futuros hasta que alguien la revoque. Cinco como m\u00e1ximo, y solo desde un motivo sin puerta mec\u00e1nica propia — donde hay puerta, la puerta ES la lecci\u00f3n. La consola las muestra, dice que cada una entra en todos los borradores nuevos, nombra la pieza de la que sali\u00f3 cada una, y tiene un bot\u00f3n de Olvidar, porque una queja sobre una pieza no debe dirigir el canal para siempre." },
      { en: "A piece that comes back into the queue after a rejection now says why, and says it per action: three of the six outcomes regenerate nothing, and \"regenerated after your rejection\" over a piece nobody could fix is worse than silence. And editing a script now asks for a new video — the narration is materialised once and is not shown anywhere, so correcting a figure and pressing rebuild used to give back a video still saying the old one, captions included, because they are transcribed from the audio.", es: "Una pieza que vuelve a la cola tras un rechazo dice ahora por qu\u00e9, y lo dice por acci\u00f3n: tres de los seis desenlaces no regeneran nada, y \"regenerado tras tu rechazo\" sobre una pieza que nadie pudo arreglar es peor que el silencio. Y editar un guion pide ahora un v\u00eddeo nuevo — la narraci\u00f3n se materializa una sola vez y no se muestra en ning\u00fan sitio, as\u00ed que corregir una cifra y pulsar rehacer devolv\u00eda un v\u00eddeo diciendo todav\u00eda la vieja, subt\u00edtulos incluidos, porque se transcriben del audio." },
    ],
  },
  {
    version: "0.110.0",
    date: "2026-09-17",
    title: {
      en: "The videos say the address out loud again",
      es: "Los vídeos vuelven a decir la dirección en voz alta",
    },
    changes: [
      {
        en:
          "The narrator is given the text that carries the sign-off. It was " +
          "written into the shot list and the engine was reading the script, " +
          "so for a week every video ended on the last words of the script " +
          "and nobody was asked to visit the site.",
        es:
          "El narrador recibe el texto que lleva la despedida. Se escribía en " +
          "el plan de escenas y el motor leía el guion, así que durante una " +
          "semana los vídeos terminaban en las últimas palabras del guion y a " +
          "nadie se le invitaba a visitar la web.",
      },
      {
        en:
          "Editing a script now changes what the video says. It did not: the " +
          "narration was written once and rebuilding used the stored plan, so " +
          "a corrected figure came back spoken exactly as it was.",
        es:
          "Editar un guion ya cambia lo que dice el vídeo. Antes no: la " +
          "narración se escribía una sola vez y rehacer usaba el plan " +
          "guardado, así que una cifra corregida volvía dicha igual que antes.",
      },
      {
        en:
          "Two visits following the same link from two cities within a " +
          "minute, neither of which scrolled or touched anything, are " +
          "counted as the link checkers they are and not as readers.",
        es:
          "Dos visitas que siguen el mismo enlace desde dos ciudades en menos " +
          "de un minuto, sin desplazarse ni tocar nada, se cuentan como los " +
          "comprobadores de enlace que son y no como lectores.",
      },
    ],
  },
  {
    version: "0.109.0",
    date: "2026-09-16",
    title: {
      en: "The visit that came from a machine room, and the neighbour who did not",
      es: "La visita que vino de una sala de m\u00e1quinas, y el vecino que no",
    },
    changes: [
      { en: "A second traffic classifier, for the visits that come from a machine room. Seven of the eight sessions that ever started the contact form were infrastructure: Clonee, Boardman, Prineville, Forest City, Lule\u00e5 and Springfield, 38 to 41 events each and zero scroll, plus Council Bluffs and Ashburn arriving with one event and no referrer. The eighth was our own Playwright and says so in its traffic_class, which is the trap: querying form_started_at without reading traffic_class produced a confident report of a real person, and that mistake was made and published here before being caught. No real visitor has ever started the form. The rule needs a data-centre city AND zero scroll, and it only ever writes over unknown.", es: "Un segundo clasificador de tr\u00e1fico, para las visitas que vienen de una sala de m\u00e1quinas. Siete de las ocho sesiones que han empezado alguna vez el formulario de contacto eran infraestructura: Clonee, Boardman, Prineville, Forest City, Lule\u00e5 y Springfield, con 38 a 41 eventos cada una y cero scroll, m\u00e1s Council Bluffs y Ashburn llegando con un solo evento y sin referente. La octava era nuestro propio Playwright y lo dice en su traffic_class, que es la trampa: consultar form_started_at sin leer traffic_class produjo un informe confiado sobre una persona real, y ese error se cometi\u00f3 y se public\u00f3 aqu\u00ed antes de detectarse. Nadie de fuera ha empezado nunca el formulario. La regla exige ciudad de centro de datos Y cero scroll, y solo escribe encima de unknown." },
      { en: "The list of cities is deliberately short and keeps evidence apart from expectation. Dublin, San Jose, Chicago, New York and Mountain View are NOT on it: all host enormous cloud capacity and all are places hundreds of thousands of people live, some of whom move to Denver. Boydton is left off although it is a Microsoft region, because its four visits here scrolled to 100%. The asymmetry decides every one of these calls: with zero leads, a false automated throws away the only kind of row that matters, while a false unknown only makes a denominator noisier.", es: "La lista de ciudades es deliberadamente corta y separa la evidencia de la expectativa. Dubl\u00edn, San Jos\u00e9, Chicago, Nueva York y Mountain View NO est\u00e1n: todas alojan cantidades enormes de nube y todas son sitios donde viven cientos de miles de personas, algunas de las cuales se mudan a Denver. Boydton se queda fuera aunque sea una regi\u00f3n de Microsoft, porque sus cuatro visitas aqu\u00ed llegaron al 100% de scroll. La asimetr\u00eda decide todos estos casos: con cero leads, un automated falso tira la \u00fanica clase de fila que importa, mientras que un unknown falso solo ensucia un denominador." },
      { en: "Lule\u00e5 is stored in our own database as the mojibake Lule\u00c3\u00a5 — the bytes are 4c756c65c383c2a5, which is the \u00e5 read as Latin-1 and written back as UTF-8. That is a real defect in how the Cloudflare city header is decoded and it affects every non-ASCII city name. Both spellings are matched on purpose: only the correct one would give a list that looks right and catches nothing, and only the broken one would stop working the day the header is fixed.", es: "Lule\u00e5 est\u00e1 guardada en nuestra propia base como el mojibake Lule\u00c3\u00a5 — los bytes son 4c756c65c383c2a5, que es la \u00e5 le\u00edda como Latin-1 y reescrita como UTF-8. Es un defecto real en c\u00f3mo se decodifica la cabecera de ciudad de Cloudflare y afecta a toda ciudad con nombre no ASCII. Se emparejan las dos graf\u00edas a prop\u00f3sito: solo la correcta dar\u00eda una lista que parece bien y no captura nada, y solo la rota dejar\u00eda de funcionar el d\u00eda que se arregle la cabecera." },
      { en: "One rule that was asked for was measured and then NOT implemented: filing any one-event, zero-scroll session as automated. Of the sessions it would have caught, about thirty-six are Denver-area — Aurora, Denver, Parker, The Pinery, Wheat Ridge — including eight that arrived inside the Facebook app from the 11-sep share, the best day this site has had. Those are people who landed and left without scrolling, which until v0.108.0 was the reasonable response to a calculator that opened on two empty fields. The metric that matters already excludes them by requiring 50% scroll, so the rule would have cost the diagnosis and bought nothing.", es: "Una regla que se pidi\u00f3 se midi\u00f3 y NO se implement\u00f3: marcar como automated cualquier sesi\u00f3n de un evento y cero scroll. De las sesiones que habr\u00eda capturado, unas treinta y seis son del \u00e1rea de Denver — Aurora, Denver, Parker, The Pinery, Wheat Ridge — incluidas ocho que llegaron dentro de la app de Facebook desde el compartido del 11-sep, el mejor d\u00eda que ha tenido esta p\u00e1gina. Son personas que entraron y se fueron sin deslizar, que hasta v0.108.0 era la respuesta razonable a una calculadora que abr\u00eda con dos campos vac\u00edos. La m\u00e9trica que importa ya las excluye al exigir 50% de scroll, as\u00ed que la regla habr\u00eda costado el diagn\u00f3stico sin comprar nada." },
    ],
  },
  {
    version: "0.108.0",
    date: "2026-09-16",
    title: {
      en: "The number the video promised, on the page it lands on",
      es: "El n\u00famero que promet\u00eda el v\u00eddeo, en la p\u00e1gina donde aterriza",
    },
    changes: [
      { en: "The videos promise a number and the page asked for it back. Eleven Shorts point at /calculator and five of them say \"$2,600 a month, $40,000 saved\" out loud, but both money fields started empty, so the figure only appeared once the visitor typed. YouTube had sent 28 sessions and 23 of them were a single event with 0% scroll: promised an answer, met a form. /calculator now reads rent, savings and credit from the link, using the same rules its own fields use, and opens on the answer. Verified end to end against the real caption: ?rent=2600&savings=40000 shows $343,000, the exact figure the caption names. A link with no parameters behaves exactly as before, and a link carrying only rent seeds only rent — a savings figure is never invented, because an untouched savings field means \"not yet\" and zero would produce a floor price nobody asked for.", es: "Los v\u00eddeos prometen un n\u00famero y la p\u00e1gina lo volv\u00eda a pedir. Once Shorts apuntan a /calculator y cinco dicen en voz alta «$2.600 al mes, $40.000 ahorrados», pero los dos campos de dinero empezaban vac\u00edos, as\u00ed que la cifra solo aparec\u00eda si el visitante escrib\u00eda. YouTube hab\u00eda mandado 28 sesiones y 23 fueron de un solo evento y 0% de scroll: les prometieron una respuesta y encontraron un formulario. Ahora /calculator lee rent, savings y credit del enlace, con las mismas reglas que usan sus propios campos, y abre directamente en la respuesta. Verificado de punta a punta contra la caption real: ?rent=2600&savings=40000 muestra $343.000, exactamente la cifra que nombra la caption. Un enlace sin par\u00e1metros se comporta igual que antes, y uno que solo lleva rent rellena solo rent — nunca se inventa una cifra de ahorros, porque un campo de ahorros sin tocar significa «todav\u00eda no» y un cero dar\u00eda un precio suelo que nadie pidi\u00f3." },
      { en: "The fix that brings the answer onto the screen was doing nothing in a browser with smooth scrolling switched off. Measured on production on 16-sep, Chrome 152 on macOS with prefers-reduced-motion reporting false: scrollIntoView({behavior:\"smooth\"}) left scrollY at 0, while the same call with \"auto\" moved it 954px. In that browser the whole of v0.102.8 was inert — the figure rendered 271px below the bottom of the window and the page never moved, which is the exact failure v0.102.8 existed to end. It is not most visitors, but it is everyone who has turned the setting off, and it is the browser this gets verified in, which is how a working fix gets reported broken. The page now asks for the smooth scroll and then checks, 150ms later, whether anything actually moved; if nothing did, it jumps. Any movement counts as the person having taken over.", es: "El arreglo que trae la respuesta a la pantalla no hac\u00eda nada en un navegador con el desplazamiento suave desactivado. Medido en producci\u00f3n el 16-sep, Chrome 152 en macOS y con prefers-reduced-motion en falso: scrollIntoView({behavior:\"smooth\"}) dejaba scrollY en 0, mientras la misma llamada con \"auto\" lo mov\u00eda 954px. En ese navegador todo v0.102.8 era inerte — la cifra se dibujaba 271px por debajo del borde de la ventana y la p\u00e1gina no se mov\u00eda, que es exactamente el fallo que v0.102.8 exist\u00eda para terminar. No es la mayor\u00eda de visitantes, pero s\u00ed todo el que tenga la opci\u00f3n apagada, y es el navegador desde el que esto se verifica, que es como un arreglo que funciona se reporta roto. Ahora la p\u00e1gina pide el desplazamiento suave y comprueba, 150ms despu\u00e9s, si algo se movi\u00f3 de verdad; si no, salta. Cualquier movimiento cuenta como que la persona ha tomado el control." },
      { en: "Three short links so a share can be thanked. On 11-sep somebody posted the site on Facebook and it brought 26 real sessions from Denver suburbs, the best day the site has had — and nobody knows who, so it cannot be repeated or asked for again. /n, /r and /e now carry utm_source=partner and name the person who shared, the same way /tt and /ig name the network. The tag is the first name rather than the initial, because the point is that somebody reads the breakdown weeks later without a decoder ring.", es: "Tres enlaces cortos para poder agradecer a quien comparte. El 11-sep alguien public\u00f3 el sitio en Facebook y trajo 26 sesiones reales de los suburbios de Denver, el mejor d\u00eda que ha tenido la p\u00e1gina — y nadie sabe qui\u00e9n fue, as\u00ed que no se puede repetir ni volver a pedir. /n, /r y /e llevan ahora utm_source=partner y nombran a quien comparti\u00f3, igual que /tt e /ig nombran a la red. La etiqueta es el nombre de pila y no la inicial, porque el objetivo es que alguien lea el desglose semanas despu\u00e9s sin necesitar una tabla de equivalencias." },
      { en: "/sitemap.xml answered 404, so the page the whole funnel points at was not in Google's index. It now lists the five public pages as absolute URLs on the brand domain, derived from PUBLIC_PATHS — the same constant the middleware uses — rather than a hand-kept second list, which is how a /brief/<token> URL ends up published to every crawler. A robots.txt naming the sitemap comes with it; whether Cloudflare's own robots.txt lets that line through has to be read from the served file after deploying. With no brand domain configured both produce nothing, the rule lib/hosts.ts sets for every value in it: unset means do nothing, never guess.", es: "/sitemap.xml daba 404, as\u00ed que la p\u00e1gina a la que apunta todo el embudo no estaba en el \u00edndice de Google. Ahora lista las cinco p\u00e1ginas p\u00fablicas como URLs absolutas del dominio de marca, derivadas de PUBLIC_PATHS — la misma constante que usa el middleware — y no de una segunda lista escrita a mano, que es como una URL /brief/<token> acaba publicada a todos los rastreadores. Viene con un robots.txt que nombra el sitemap; si Cloudflare deja pasar esa l\u00ednea hay que leerlo del fichero servido tras desplegar, nunca del fuente. Sin dominio de marca configurado los dos no producen nada, la norma que lib/hosts.ts fija para todos sus valores: sin configurar significa no hacer nada, nunca adivinar." },
    ],
  },
  {
    version: "0.107.2",
    date: "2026-09-16",
    title: {
      en: "A doorbell nobody had connected to a rope",
      es: "Un timbre que nadie había conectado a la cuerda",
    },
    changes: [
      { en: "The partner brief's Telegram doorbell was never wired. `brief_activity.py` defined notify_opened, notify_progress and notify_finished, documented them, and nobody called any of them: measured across the whole backend on 16-sep, the only references outside that module were two tests of its pure helpers and two allow-lists naming its sending function. It had shipped three days earlier and the release notes said it rang. Testing the helper does not test that anyone pulls the rope — the same mailbox-with-no-postman shape as the alerts file nothing ever read. Now the route rings it: once on the first open and never again, a coalesced checkpoint while somebody is working, and finished only on a deliberate press. An autosave can never say finished — that is the one message worth interrupting a day for, and sending it about a person who is still typing would empty it of meaning. The email notice that carries the answers was always wired and is unchanged; Telegram is the doorbell, the email is the letter.", es: "El timbre de Telegram de la hoja de socios nunca se cableó. `brief_activity.py` definía notify_opened, notify_progress y notify_finished, las documentaba, y no las llamaba nadie: medido sobre todo el backend el 16-sep, las únicas referencias fuera de ese módulo eran dos tests de sus ayudantes puros y dos listas de exención que nombran su función de envío. Se había desplegado tres días antes y las notas de versión decían que sonaba. Probar el ayudante no prueba que alguien tire de la cuerda — la misma forma del buzón sin cartero que el fichero de alertas que no leía nadie. Ahora lo toca la ruta: una vez en la primera apertura y nunca más, un punto de control coalescido mientras alguien trabaja, y «terminado» solo con una pulsación deliberada. Un autoguardado no puede decir nunca que alguien terminó — es el único mensaje por el que merece la pena interrumpir un día, y mandarlo sobre quien todavía está escribiendo lo vaciaría de sentido. El aviso por correo que lleva las respuestas siempre estuvo cableado y no cambia; Telegram es el timbre, el correo es la carta." },
    ],
  },
  {
    version: "0.107.1",
    date: "2026-09-16",
    title: {
      en: "The button that said I am done could not be pressed",
      es: "El botón que decía he terminado no se podía pulsar",
    },
    changes: [
      { en: "The brief's Send answers button could not be pressed. It was disabled whenever there was nothing pending to write, and the page autosaves 1,200ms after the last tap — so it was dead on a freshly loaded page and alive for about a second after each edit. Measured on 16-sep: between the container starting and the partner writing \"I did send it press / It only did save\" there was one GET on her brief and zero POSTs. Her answers were never at risk, because the autosave had them; what never arrived was the one thing the button exists to say. The guard is right for a button that means save my changes, and this one means I am done — which a person can say about answers they wrote yesterday, or about a brief they read and had nothing to add to. A deliberate press now also answers with its own word, Sent, instead of the Saved the autosave had been showing for a second: a press that looks ignored gets pressed again.", es: "El botón Enviar respuestas de la hoja no se podía pulsar. Se desactivaba en cuanto no había nada pendiente de escribir, y la página autoguarda 1.200 ms después del último toque — así que nacía muerto en una página recién cargada y vivía alrededor de un segundo tras cada edición. Medido el 16-sep: entre el arranque del contenedor y el mensaje de la socia «I did send it press / It only did save» hubo un GET sobre su hoja y cero POST. Sus respuestas nunca estuvieron en peligro, porque las tenía el autoguardado; lo que no llegó nunca fue lo único que ese botón existe para decir. La condición es correcta para un botón que significa guarda mis cambios, y este significa he terminado — algo que una persona puede decir de respuestas que escribió ayer, o de una hoja que leyó y a la que no tenía nada que añadir. Una pulsación deliberada responde además con su propia palabra, Enviado, en vez del Guardado que el autoguardado llevaba un segundo mostrando: una pulsación que parece ignorada se vuelve a pulsar." },
    ],
  },
  {
    version: "0.107.0",
    date: "2026-09-16",
    title: {
      en: "The window a post was queued under can change",
      es: "La ventana bajo la que se encoló un post puede cambiar",
    },
    changes: [
      { en: "A queued post is now moved back inside its piece's publish window when it no longer falls in it. The date was decided once, when the post was handed to Buffer, and nothing ever looked again — so pieces 42 and 44 held the 18th and the 19th of September on all three channels, ten and sixteen days before their own windows opened, while the fall-colour piece whose window opened on the 19th could only get a slot on Instagram. The pieces that carry windows are the ones that perish; the ones sitting in their week were the ones that never expire.", es: "Un post ya encolado se devuelve ahora a la ventana de publicación de su pieza cuando deja de caer dentro. La fecha se decidía una sola vez, al entregarlo a Buffer, y nadie volvía a mirar — así que las piezas 42 y 44 ocupaban el 18 y el 19 de septiembre en los tres canales, diez y dieciséis días antes de que abriera su propia ventana, mientras la pieza de colores de otoño cuya ventana abría el 19 solo conseguía hueco en Instagram. Las piezas con ventana son las que caducan; las sentadas en su semana eran las que no caducan nunca." },
      { en: "A window that has already closed is left alone: there is nowhere inside it to move to, and the next free slot would be a date the piece never asked for. Whether it should go out at all is a judgement for a person.", es: "Una ventana ya cerrada se deja en paz: no hay dónde moverla dentro, y el siguiente hueco libre sería una fecha que la pieza nunca pidió. Si debe salir o no es un juicio de una persona." },
      { en: "The post is read from Buffer before it is moved, so a caption corrected by hand is not overwritten by a change that was only ever about a date.", es: "El post se lee de Buffer antes de moverlo, para que un pie corregido a mano no lo pise un cambio que solo iba de una fecha." },
      { en: "TikTok and Instagram view counts are recorded manually and nothing ever had: TikTok had 3,751 views across 24 videos and not one reading, so every measure of reach this channel has produced was YouTube's alone.", es: "Las vistas de TikTok e Instagram se registran a mano y nunca se había hecho: TikTok tenía 3.751 vistas en 24 vídeos y ni una sola lectura, así que toda medida de alcance de este canal era solo la de YouTube." },
    ],
  },
  {
    version: "0.106.0",
    date: "2026-09-16",
    title: {
      en: "The calculator answers first",
      es: "La calculadora responde primero",
    },
    changes: [
      { en: "The figure in a video is now computed before a word of it is written. Until today nothing in content generation had ever called the calculator, so the numbers arrived as prose and the first thing that checked them was a person clicking approve — which meant the one format this channel has ever been watched for could only ship if somebody typed its record in by hand.", es: "La cifra de un vídeo se calcula ahora antes de escribir una sola palabra. Hasta hoy nada de la generación de contenido había llamado jamás a la calculadora, así que los números llegaban como prosa y lo primero que los comprobaba era una persona pulsando aprobar — lo que dejaba el único formato que este canal ha visto funcionar fuera de circulación salvo que alguien escribiera su registro a mano." },
      { en: "The number never passes through the model. It is put on screen by the same code that asked the calculator for it, exactly as the link in every caption has always been kept out of the model's hands — for a stronger reason: a dropped character in a link is a dead click, and a wrong digit in a figure is a promise the page refuses to repeat.", es: "El número no pasa por el modelo. Lo pone en pantalla el mismo código que se lo pidió a la calculadora, igual que el enlace de cada caption lleva siempre fuera de sus manos — y por una razón más fuerte: un carácter perdido en un enlace es un clic muerto, y un dígito equivocado en una cifra es una promesa que la página se niega a repetir." },
      { en: "And the check now reads everything a figure reaches a person through: what is written, what is on screen, and what the narrator says. The five videos that were pulled said their wrong number on screen — a caption edit away from a check that read only the caption.", es: "Y la comprobación lee ahora todo por donde una cifra llega a una persona: lo escrito, lo que sale en pantalla y lo que dice la voz. Los cinco vídeos que se retiraron decían su cifra equivocada en pantalla — a una edición de caption de distancia de una comprobación que solo leía el caption." },
    ],
  },
  {
    version: "0.105.0",
    date: "2026-09-15",
    title: {
      en: "The video nobody can open",
      es: "El v\u00eddeo que nadie puede abrir",
    },
    changes: [
      { en: "A post that went out and is no longer visible now says so. Five videos were set to private because their figures did not reproduce, and the rows kept reading “published” with a live link — so the count said twenty-three where five could not be opened by anybody.", es: "Una publicaci\u00f3n que sali\u00f3 y ya no se ve ahora lo dice. Cinco v\u00eddeos se pusieron en privado porque sus cifras no cuadraban, y las filas segu\u00edan diciendo «publicada» con el enlace vivo: el recuento dec\u00eda veintitr\u00e9s donde cinco no las pod\u00eda abrir nadie." },
      { en: "It is detected, not typed in. The metrics loop already visited every published video every six hours and already received the answer — a private video comes back as an empty result — and was recording it as “no data” instead of as the fact it is. A video made public again stops being marked.", es: "Se detecta, no se teclea. El lector de m\u00e9tricas ya visitaba cada v\u00eddeo publicado cada seis horas y ya recib\u00eda la respuesta —un v\u00eddeo privado vuelve como resultado vac\u00edo— y la registraba como «sin datos» en vez de como el hecho que es. Un v\u00eddeo que vuelve a ser p\u00fablico deja de estar marcado." },
      { en: "And the two exits in the consult form that returned without recording anything now record why. That gap is why “zero submits, zero errors” could not be told apart from “nobody pressed send”: a captcha that never resolves would have measured as a quiet day.", es: "Y las dos salidas del formulario que volv\u00edan sin registrar nada ahora registran por qu\u00e9. Ese hueco es la raz\u00f3n de que «cero env\u00edos, cero errores» no pudiera distinguirse de «nadie lo puls\u00f3»: un captcha que no resolviera se habr\u00eda medido como un d\u00eda tranquilo." },
    ],
  },
  {
    version: "0.104.0",
    date: "2026-09-15",
    title: {
      en: "A figure the calculator never saw",
      es: "Una cifra que la calculadora nunca vio",
    },
    changes: [
      { en: "A piece that states a dollar figure can no longer be approved unless the calculator can account for it. Five videos went out saying “Buying is ~$21,000 ahead in five years” where the calculator their own caption links to answers $52,210 — real at a flat 2% appreciation, against the 3.75% the page uses, and nothing recorded which was meant.", es: "Una pieza que dice una cifra en d\u00f3lares ya no puede aprobarse si la calculadora no sabe explicarla. Cinco v\u00eddeos salieron diciendo «comprar va ~$21.000 por delante en cinco a\u00f1os» donde la calculadora que enlaza su propio caption responde $52.210: cierto con una apreciaci\u00f3n del 2 %, frente al 3,75 % que usa la p\u00e1gina, y nada registr\u00f3 cu\u00e1l se quiso decir." },
      { en: "The wording is what gets checked, not the paperwork. Every figure in the approved text must be an input we recorded, something the calculator computed from it, or the difference between two recorded scenarios — so a tidy record that disagrees with the hook above it fails, which is exactly the shape the old bug had.", es: "Lo que se comprueba es el texto, no el papeleo. Cada cifra del texto aprobado tiene que ser un dato que registramos, algo que la calculadora calcul\u00f3 con \u00e9l, o la diferencia entre dos escenarios registrados — as\u00ed que un registro impecable que contradiga al gancho de encima falla, que es justo la forma que ten\u00eda el fallo." },
    ],
  },
  {
    version: "0.103.0",
    date: "2026-09-15",
    title: {
      en: "The visitors who were never people",
      es: "Los visitantes que nunca fueron personas",
    },
    changes: [
      { en: "The landing page's traffic is now classified after the fact, not only on arrival. When a post goes out, the network fetches the link in a real browser to build its preview card — it runs our JavaScript and writes a visit like anybody else. Nine of those were counted as visitors; they had landed between one and thirty-one seconds after the very publication they were tagged with.", es: "El tr\u00e1fico de la p\u00e1gina se clasifica ahora tambi\u00e9n despu\u00e9s, no solo al llegar. Cuando sale una publicaci\u00f3n, la red abre el enlace en un navegador de verdad para montar su tarjeta de vista previa: ejecuta nuestro JavaScript y escribe una visita como cualquiera. Nueve de esas se contaban como visitantes, y hab\u00edan llegado entre uno y treinta y un segundos despu\u00e9s de publicarse la pieza que las etiquetaba." },
      { en: "A browser can now be marked as ours once and stay marked, with ?eko_qa=1 — and unmarked with ?eko_qa=0. Of 193 sessions, 104 came from the four towns we and the agents sit in; the honest way to exclude them is for the device to say so, never for the report to drop a city, because that city is also where the customers are.", es: "Un navegador puede marcarse como nuestro una sola vez y seguir marcado, con ?eko_qa=1, y desmarcarse con ?eko_qa=0. De 193 sesiones, 104 ven\u00edan de los cuatro pueblos donde estamos nosotros y los agentes; la forma honesta de excluirlas es que el aparato lo diga, nunca que el informe descarte una ciudad — porque en esa ciudad est\u00e1n tambi\u00e9n los clientes." },
      { en: "The traffic card now reports, separately, the visits that left no trace of a person at all: one page view, no scroll, no touch. There were 88 of 193, and not one of them had clicked anything. They are counted apart rather than deleted, because the row does not prove who was there — only that the total above it was never a count of people.", es: "La tarjeta de tr\u00e1fico informa ahora aparte de las visitas que no dejaron rastro de nadie: un solo page view, cero scroll, cero toques. Eran 88 de 193 y ninguna hab\u00eda tocado nada. Se cuentan aparte en vez de borrarse, porque la fila no demuestra qui\u00e9n estuvo — solo que el total de arriba nunca fue un recuento de personas." },
    ],
  },
  {
    version: "0.102.9",
    date: "2026-09-15",
    title: {
      en: "The comment goes where the caption goes",
      es: "El comentario va donde va el caption",
    },
    changes: [
      { en: "The follow-up comment now links to the page the approved caption itself names — a calculator piece to the calculator, an autumn piece to its own guide. Every comment used to point at the three-way menu instead, so a video about a mortgage figure sent people somewhere that asked them to choose a path rather than giving them the number.", es: "El comentario de seguimiento enlaza ahora a la p\u00e1gina que nombra el propio caption aprobado: una pieza de calculadora a la calculadora, una de oto\u00f1o a su gu\u00eda. Antes todos apuntaban al men\u00fa de tres caminos, as\u00ed que un v\u00eddeo sobre una cifra mandaba a la gente a elegir camino en vez de darles el n\u00famero." },
      { en: "When Buffer's queue for a channel is full, the owner is told once — on the way in, not on every fifteen-minute retry. Nothing is lost and it recovers on its own; this is only so the wait is not silent, which is exactly what let three approved pieces stop dead unnoticed.", es: "Cuando la cola de Buffer de un canal est\u00e1 llena, se avisa una vez, al entrar en la espera y no en cada reintento de quince minutos. No se pierde nada y se recupera solo; esto es para que la espera no sea muda, que es justo lo que dej\u00f3 pararse a tres piezas aprobadas sin que nadie lo viera." },
    ],
  },
  {
    version: "0.102.8",
    date: "2026-09-15",
    title: {
      en: "The calculator's answer comes to the screen",
      es: "La respuesta de la calculadora viene a la pantalla",
    },
    changes: [
      { en: "On a phone, tapping the two presets left the page exactly where it was while the figure appeared 229 pixels below the bottom of the screen — so nothing visibly happened. The result now comes into view the first time it appears, and only when it is actually off screen.", es: "En un m\u00f3vil, tocar los dos botones dejaba la p\u00e1gina donde estaba mientras la cifra aparec\u00eda 229 p\u00edxeles por debajo del borde: no pasaba nada visible. El resultado viene ahora a la pantalla la primera vez que aparece, y solo si estaba fuera de ella." },
      { en: "It never pulls the page while somebody is typing in a field, and it does not spend its one turn then either — the savings field sits above the result, so scrolling would take what they are typing off the screen.", es: "Nunca tira de la p\u00e1gina mientras alguien escribe en un campo, y tampoco gasta su \u00fanico turno ah\u00ed: el campo de ahorro est\u00e1 encima del resultado, as\u00ed que desplazar se llevar\u00eda fuera lo que est\u00e1n escribiendo." },
      { en: "The site now identifies the brokerage the same way the videos do.", es: "El sitio identifica ya la correduria igual que los videos." },
    ],
  },
  {
    version: "0.102.7",
    date: "2026-09-15",
    title: {
      en: "The queue stops outrunning Buffer",
      es: "La cola deja de adelantarse a Buffer",
    },
    changes: [
      { en: "A piece is no longer handed to Buffer weeks before its window opens. Buffer holds ten scheduled posts per channel and refuses the eleventh, and the publisher had booked Instagram out to 26 October — so everything behind it was turned away.", es: "Una pieza ya no se entrega a Buffer semanas antes de que abra su ventana. Buffer guarda diez posts programados por canal y rechaza el once, y el publicador ten\u00eda Instagram reservado hasta el 26 de octubre, as\u00ed que todo lo que ven\u00eda detr\u00e1s era rechazado." },
      { en: "A full Buffer queue now leaves the platform pending instead of failed. Failed is terminal — nothing retries it unless a person approves the whole piece again — and three approved pieces had died that way, with two more going out on fewer channels than they were approved for.", es: "Una cola llena en Buffer deja ahora la plataforma pendiente en vez de fallida. Fallida es terminal — nada la reintenta si una persona no vuelve a aprobar la pieza entera — y as\u00ed hab\u00edan muerto tres piezas aprobadas, con otras dos saliendo en menos canales de los aprobados." },
      { en: "The request quota is read from the header Buffer already sends on every response, so the publisher stops two requests short of the ceiling instead of discovering it with a real post.", es: "La cuota de peticiones se lee de la cabecera que Buffer ya manda en cada respuesta, as\u00ed que el publicador se para dos peticiones antes del techo en vez de descubrirlo con un post real." },
    ],
  },
  {
    version: "0.102.6",
    date: "2026-09-15",
    title: {
      en: "Correcting a queued post without stripping its video",
      es: "Corregir un post en cola sin dejarlo sin video",
    },
    changes: [
      { en: "The publisher can now change the words of a post Buffer is still holding, for a brokerage line that changed or a figure that went stale, without cancelling it and losing its slot.", es: "El publicador puede cambiar ahora el texto de un post que Buffer todavia tiene en cola — una linea de correduria que cambio, una cifra que quedo vieja — sin cancelarlo y perder su hueco." },
      { en: "Buffer's editPost replaces a post rather than patching it: sending only the new text drops the video, and the platform refuses it. The edit rebuilds the whole input with the same function that created the post.", es: "El editPost de Buffer reemplaza el post en vez de parchearlo: mandar solo el texto nuevo pierde el video y la plataforma lo rechaza. La edicion reconstruye la entrada entera con la misma funcion que creo el post." },
    ],
  },
  {
    version: "0.102.5",
    date: "2026-09-15",
    title: {
      en: "The comment lands where the description lands",
      es: "El comentario cae donde cae la descripcion",
    },
    changes: [
      { en: "The follow-up comment is now built by the publisher's own link router instead of assembling its own. The configured address is the bare root, which the publisher sends to the social hub before posting; a hand-made link would have pointed the comment at the homepage while the description above it went to /start.", es: "El comentario de seguimiento lo construye ahora el mismo enrutador de enlaces del publisher, en vez de armar el suyo. La direccion configurada es la raiz, que el publisher manda al hub social antes de publicar; un enlace hecho a mano habria llevado el comentario a la portada mientras la descripcion iba a /start." },
    ],
  },
  {
    version: "0.102.4",
    date: "2026-09-15",
    title: {
      en: "A video with no link does not go out",
      es: "Un video sin enlace no sale",
    },
    changes: [
      { en: "Publishing now refuses a piece whose caption carries no link to the site. Seven cards took 3,833 views between them and the page recorded one visit: the videos worked, the way out of them did not.", es: "Publicar ahora rechaza una pieza cuya descripcion no lleve enlace al sitio. Siete tarjetas sumaron 3.833 visualizaciones y la pagina registro una visita: los videos funcionaban, la salida no." },
      { en: "A piece held for that reason rings the operator's Telegram instead of only writing a log line nobody reads.", es: "Una pieza retenida por eso avisa por Telegram, en vez de solo dejar una linea de registro que nadie lee." },
      { en: "A published piece arrives with the comment to paste under it, already tagged with its own piece number so the comment can be measured apart from the description and the channel bio.", es: "Una pieza publicada llega con el comentario listo para pegar, ya etiquetado con su propio numero de pieza para poder medirlo aparte de la descripcion y de la bio del canal." },
    ],
  },
  {
    version: "0.102.3",
    date: "2026-09-14",
    title: { en: "Clearer fall planning", es: "Guía de otoño más precisa" },
    changes: [{ en: "Replaced videos refresh correctly before approval.", es: "Los videos sustituidos se actualizan correctamente antes de aprobar." }, { en: "Fall outing windows and route descriptions now emphasize current conditions and preserve all maps and photo credits.", es: "Las ventanas y rutas de otoño ahora priorizan las condiciones actuales y conservan mapas y créditos fotográficos." }],
  },
  {
    version: "0.102.2",
    date: "2026-09-14",
    title: {
      en: "Scheduled content no longer blocks approved pieces",
      es: "El contenido programado ya no bloquea las piezas aprobadas",
    },
    changes: [{
      en: "The publishing queue selects pieces with pending platform deliveries. Posts already held by Buffer keep their schedules and are not sent again.",
      es: "La cola selecciona piezas con envíos pendientes por plataforma. Las publicaciones que Buffer ya tiene conservan su horario y no se vuelven a enviar.",
    }],
  },
  {
    version: "0.102.1",
    date: "2026-09-14",
    title: {
      en: "The rent-versus-buy calculator starts with 3.75% home value growth",
      es: "La calculadora de alquilar o comprar comienza con 3.75% de crecimiento del valor",
    },
    changes: [
      {
        en: "Home value growth now opens at 3.75% per year in the public calculator. The assumption remains editable, and the browser and server use the same default when calculating and saving an inquiry.",
        es: "El crecimiento del valor de la vivienda abre ahora en 3.75% anual en la calculadora publica. El supuesto sigue siendo editable, y el navegador y el servidor usan el mismo valor al calcular y guardar una consulta.",
      },
    ],
  },
  {
    version: "0.102.0",
    date: "2026-09-13",
    title: {
      en: "Social content can now be followed from a visit to an appointment",
      es: "El contenido social ya se puede seguir desde la visita hasta la cita",
    },
    changes: [
      {
        en: "The Instagram, TikTok and YouTube profile links now open a compact start page where a visitor can buy, sell or value a home, or talk to an advisor. The original social source stays attached when the visitor continues.",
        es: "Los enlaces de perfil de Instagram, TikTok y YouTube abren ahora una pagina compacta donde la persona puede comprar, vender o valorar una casa, o hablar con un asesor. La red de origen se conserva cuando continua.",
      },
      {
        en: "Each published piece carries its own platform tag. Analytics connects that exact tag to measured visitors, next steps, leads and appointments, while reporting automated and QA sessions separately.",
        es: "Cada contenido publicado lleva su propia etiqueta por plataforma. Estadisticas conecta esa etiqueta exacta con visitantes medidos, siguientes pasos, leads y citas, y muestra aparte las sesiones automatizadas y de prueba.",
      },
      {
        en: "Content cards show views, likes and comments without turning a missing reading into zero. YouTube is read automatically; Instagram and TikTok readings can be entered by hand with a visible source and date.",
        es: "Las tarjetas de contenido muestran vistas, likes y comentarios sin convertir una lectura ausente en cero. YouTube se lee automaticamente; las lecturas de Instagram y TikTok se pueden escribir a mano con origen y fecha visibles.",
      },
    ],
  },
  {
    version: "0.101.3",
    date: "2026-09-13",
    title: {
      en: "Email replies for contacts with a phone and email",
      es: "Respuestas por correo a contactos con teléfono y email",
    },
    changes: [
      {
        en: "The dashboard can now reply by email when a website inquiry includes both a phone number and an email address. It uses the saved email address to select the conversation and send the reply.",
        es: "El dashboard permite responder por correo cuando una solicitud de la web incluye teléfono y email. Usa el correo guardado para seleccionar la conversación y enviar la respuesta.",
      },
    ],
  },
  {
    version: "0.101.2",
    date: "2026-09-12",
    title: {
      en: "A doorbell for the brief, so nobody has to ask how it is going",
      es: "Un timbre para la hoja, para que nadie tenga que preguntar como van",
    },
    changes: [
      { en: "A private brief went out to two partners and then went quiet: the only way to know whether anybody had opened it was to ask them, which is the question that makes a favour feel like a deadline. Telegram now says three things — somebody opened it, where they had got to at a checkpoint, and somebody finished.", es: "Una hoja privada salio hacia dos socios y despues se quedo muda: la unica forma de saber si alguien la habia abierto era preguntarles, que es justo la pregunta que convierte un favor en un plazo. Telegram avisa ahora de tres cosas — que la abrieron, por donde iban en un punto de control, y que terminaron." },
      { en: "It reports how much, never what. The notice carries counts — seven to write to, two of four questions answered — and never a word anybody typed. What they wrote goes by email, which is a place you read on purpose, rather than a phone alert that puts a past client\u2019s name on a lock screen. A test fails if any typed text reaches the notice.", es: "Dice cuanto, nunca que. El aviso lleva cuentas — siete a los que escribir, dos de cuatro preguntas contestadas — y ni una palabra de lo que alguien tecleo. Lo que escriben va por correo, que es un sitio que se lee a proposito, en vez de una alerta de movil que pone el nombre de un cliente en la pantalla de bloqueo. Un test falla si algun texto tecleado llega al aviso." },
      { en: "There is no live feed, on purpose. The page saves itself a second after the last keystroke, and the email notice already learned what that costs — ninety seconds of typing once produced eight of them. Progress here waits twenty minutes of quiet before it speaks again, because twelve messages do not tell you how somebody is doing; they tell you to stop reading Telegram.", es: "No hay seguimiento en vivo, a proposito. La pagina se guarda sola un segundo despues de la ultima tecla, y el aviso por correo ya aprendio lo que eso cuesta — noventa segundos de escritura dieron ocho. El progreso aqui espera veinte minutos de silencio antes de volver a hablar, porque doce mensajes no te dicen como va alguien; te dicen que dejes de mirar Telegram." },
      { en: "The first brief will not ring its “opened” bell. That one was opened during testing before the notice existed, and the page records a first open only once. Every brief written from here on rings it; this is stated rather than faked by resetting the timestamp, which would leave a row claiming something that did not happen.", es: "La primera hoja no hara sonar su aviso de «la abrieron». Esa se abrio en las pruebas, antes de que el aviso existiera, y la pagina anota la primera apertura una sola vez. Toda hoja escrita a partir de ahora si lo hace; se dice en vez de fingirlo devolviendo la fecha atras, que dejaria una fila afirmando algo que no paso." },
    ],
  },
  {
    version: "0.101.1",
    date: "2026-09-12",
    title: {
      en: "The rebuild button said the pictures were free, and under the current renderer they are not",
      es: "El boton de rehacer decia que las imagenes salian gratis, y con el fabricante actual no salen",
    },
    changes: [
      { en: "“Rebuild the video” promised that it cost one narration and the pictures were reused. That was true of our own maker, which keeps every picture it pays for and hands the same one back. Since 10-sep-2026 the videos are built by a different maker, and that one draws them again — measured on 12-sep: four new clips for one video. The hint now says the pictures usually cost too.", es: "«Rehacer el video» prometia que costaba una narracion y que las imagenes se reutilizaban. Eso era cierto de nuestro propio fabricante, que guarda cada imagen que paga y devuelve la misma. Desde el 10-sep-2026 los videos los monta otro fabricante, y ese las vuelve a dibujar — medido el 12-sep: cuatro clips nuevos para un video. El aviso ahora dice que las imagenes normalmente tambien cuestan." },
      { en: "Also inside this version, written by another session and left without a number of its own: the note that goes out when a partner answers their brief used to print the machine\u2019s own words — “p1: state: out” — where it now prints the person\u2019s name and what was decided about them.", es: "Tambien dentro de esta version, escrito por otra sesion y dejado sin numero propio: el aviso que sale cuando un socio contesta su hoja imprimia las palabras de la maquina — «p1: state: out» — donde ahora imprime el nombre de la persona y que se decidio sobre ella." },
      { en: "This side cannot tell which maker will run: it is a setting on the render machine, and all it tells us is its own name. So the wording errs towards the expensive answer, which is the one that cannot surprise somebody with a charge. A test now fails if that promise comes back.", es: "Este lado no puede saber que fabricante va a trabajar: es un ajuste de la maquina que renderiza, y lo unico que nos dice es su propio nombre. Asi que el texto se inclina hacia la respuesta cara, que es la que no puede sorprender a nadie con un cargo. Un test falla ahora si esa promesa vuelve." },
    ],
  },
  {
    version: "0.101.0",
    date: "2026-09-12",
    title: {
      en: "The people we work with answer by tapping a page, instead of writing an email back",
      es: "Con quien trabajamos responde tocando una pagina, en vez de escribir un correo de vuelta",
    },
    changes: [
      { en: "Every request that went out to the two agents used to be an email ending in “reply with these three lines”, and the reply we needed was somebody retyping nine client names into a mail app on a phone. That reply does not come, and expecting it was our mistake. There is now a page instead: a private link opens a brief they can read on the phone, and everything we need back is a tap.", es: "Cada peticion que salia a los dos agentes era un correo que acababa en «contesta con estas tres lineas», y la respuesta que haciamos falta era alguien reescribiendo nueve nombres de clientes en el correo del movil. Esa respuesta no llega, y esperarla era error nuestro. Ahora hay una pagina: un enlace privado abre una hoja que pueden leer en el movil, y todo lo que necesitamos de vuelta es un toque." },
      { en: "Nothing on it is pre-selected against them. A list of clients arrives with every one already marked to receive the letter, so agreeing with all of it costs nothing and only the exceptions are tapped. A running count at the top says what they have decided so far without them having to scroll back.", es: "Nada en ella viene marcado en su contra. Una lista de clientes llega con todos marcados ya para recibir la carta, asi que estar de acuerdo con todo no cuesta nada y solo se tocan las excepciones. Un contador arriba dice lo que llevan decidido sin tener que subir a mirar." },
      { en: "It saves as they go. They are reading it on a phone between other things, and the outcome we could not have was twenty minutes of answers lost to a tab that got closed — so the page writes on its own a second after the last keystroke, and again if the phone is put down mid-sentence. The button is still there, because finishing something on purpose matters.", es: "Se guarda sola. La leen en el movil entre otras cosas, y lo que no podia pasar era perder veinte minutos de respuestas por cerrar una pestana; asi que la pagina escribe sola un segundo despues de la ultima tecla, y otra vez si dejan el movil a media frase. El boton sigue ahi, porque terminar algo a proposito importa." },
      { en: "The answers arrive as an email the moment they save, so reading them needs nobody to open anything either. The page itself is never published: it is not on the public site, it asks search engines not to index or keep a copy, and it is reachable only through a link nobody can guess — which matters, because a brief carries real clients\u2019 names and addresses.", es: "Las respuestas llegan por correo en cuanto guardan, asi que leerlas tampoco obliga a nadie a abrir nada. La pagina en si no se publica nunca: no esta en el sitio publico, pide a los buscadores que no la indexen ni guarden copia, y solo se llega por un enlace que nadie puede adivinar — lo que importa, porque una hoja lleva nombres y direcciones de clientes reales." },
    ],
  },
  {
    version: "0.100.0",
    date: "2026-09-12",
    title: {
      en: "The funnel was counting taps and bots instead of people, and the form could quietly eat a lead",
      es: "El embudo contaba toques y bots en vez de personas, y el formulario podia comerse un lead en silencio",
    },
    changes: [
      { en: "The step that read “Tapped call or started the form” was three different things added together, and two of them were not that. It counted taps, not people, so one visitor tapping three times counted as three; and it fired on any link that jumps to the contact section, so clicking “Buying” in the top menu counted the same as tapping call. Over the 30 days measured on 12-sep-2026 every one of those clicks was the menu, and the real button had none. It is now two steps: who went looking for the form or the phone, and who actually tapped call or the form itself.", es: "El paso que decia «Tapped call or started the form» eran tres cosas distintas sumadas, y dos de ellas no eran eso. Contaba toques y no personas, asi que un visitante que pulsaba tres veces valia tres; y saltaba con cualquier enlace que baja a la seccion de contacto, asi que pulsar «Buying» en el menu de arriba contaba igual que tocar llamar. En los 30 dias medidos el 12-sep-2026 todos esos clics fueron el menu, y el boton de verdad no tuvo ninguno. Ahora son dos pasos: quien fue a buscar el formulario o el telefono, y quien de verdad toco llamar o el formulario." },
      { en: "A burst of taps inside the form could spend the visitor\u2019s whole allowance of messages to the server — and when that allowance runs out, the send that follows is thrown away without telling anybody. Six visits on 11-sep-2026 sent 37 notices each where one was meant. Both places that were supposed to stop that now do.", es: "Una rafaga de toques dentro del formulario podia gastar el cupo entero de avisos al servidor de ese visitante — y cuando ese cupo se agota, el envio que viene detras se tira sin decirselo a nadie. Seis visitas del 11-sep-2026 mandaron 37 avisos cada una donde tocaba uno. Los dos sitios que debian impedirlo ya lo impiden." },
      { en: "Two failures the panel never showed now appear under the funnel, and only when they are not zero: submissions that came back with an error, and people who pressed send and produced no lead at all. Both were being recorded and nothing was reading them.", es: "Dos fallos que el panel no ensenaba nunca aparecen ahora bajo el embudo, y solo cuando no son cero: los envios que volvieron con error, y la gente que le dio a enviar y no produjo ningun lead. Los dos se estaban guardando y no los leia nadie." },
      { en: "The incoming-calls card no longer depends on new leads existing. It used to count only calls from leads created inside the same date range, so a month with no new leads showed zero calls however many people had phoned.", es: "La tarjeta de llamadas entrantes ya no depende de que haya leads nuevos. Antes solo contaba llamadas de leads creados dentro del mismo rango de fechas, asi que un mes sin leads nuevos ensenaba cero llamadas por mucha gente que hubiera telefoneado." },
    ],
  },
  {
    version: "0.99.0",
    date: "2026-09-10",
    title: {
      en: "The render worker can hand the video to the BitTrader engine, and nothing else changes",
      es: "El obrero de render puede encargar el video al motor de BitTrader, y nada mas cambia",
    },
    changes: [
      { en: "The worker on the shared machine now has a second way to build a video. With RENDER_ENGINE=bittrader it hands the approved script to the BitTrader engine installed next to it, with a Denver Home Story profile of its own (English voice, real-estate photography prompts, the DHS mark, no people in the pictures), and delivers what comes back. Writing, the Fair Housing filter, approval and publishing stay exactly where they were; only the making moves. Unset, the worker builds as before.", es: "El obrero de la maquina compartida tiene ahora una segunda forma de fabricar el video. Con RENDER_ENGINE=bittrader encarga el guion aprobado al motor de BitTrader instalado al lado, con un perfil propio de Denver Home Story (voz en ingles, prompts de fotografia inmobiliaria, la marca DHS, sin personas en las imagenes), y entrega lo que vuelve. Escribir, el filtro de Fair Housing, aprobar y publicar siguen exactamente donde estaban; solo se mueve la fabricacion. Sin la variable, el obrero fabrica como antes." },
      { en: "The engine refuses to run for a channel that publishes on its own, so a wrong channel name cannot put a Denver video in another channel's upload queue; and a video whose DHS mark the engine could not confirm is refused, not delivered.", es: "El motor se niega a trabajar para un canal que publica por su cuenta, asi que un nombre de canal equivocado no puede meter un video de Denver en la cola de subida de otro canal; y un video cuya marca DHS el motor no pudo confirmar se rechaza, no se entrega." },
      { en: "Known limit, stated rather than hidden: the engine's stock-footage fallback has no people filter of its own. The scene prompts are screened with the same person-descriptor list before any image is requested, and the approval in the Content Studio remains the last gate.", es: "Limite conocido, dicho en vez de escondido: el respaldo de metraje de archivo del motor no tiene filtro de personas propio. Los prompts de escena se criban con la misma lista de descriptores de personas antes de pedir imagen alguna, y la aprobacion en el Content Studio sigue siendo la ultima puerta." },
    ],
  },
  {
    version: "0.98.0",
    date: "2026-09-09",
    title: {
      en: "Videos come out in the languages the agency chooses, and the card counts each video once",
      es: "Los videos salen en los idiomas que la agencia elige, y la tarjeta cuenta cada video una vez",
    },
    changes: [
      { en: "The daily video was taking turns between English and Spanish because it read the list of languages the chat agent answers in — and that list rightly holds Spanish, so Spanish-speaking clients are answered in Spanish. Every other draft came out in Spanish and had to be refused by hand. Videos now follow their own list, under Settings, Video languages: English only by default, and an agency that wants Spanish videos too turns it on there and the two take turns.", es: "El video diario alternaba entre ingles y espanol porque leia la lista de idiomas en la que responde el agente de chat, y esa lista lleva espanol con razon: a quien escribe en espanol se le contesta en espanol. Uno de cada dos borradores salia en espanol y habia que rechazarlo a mano. Los videos siguen ahora su propia lista, en Ajustes, Idiomas de los videos: solo ingles por defecto, y una agencia que tambien quiera videos en espanol lo marca ahi y los dos se turnan." },
      { en: "The 48-hour figure on the analytics card is now one per video rather than one per platform. The three platforms post the same video half a day apart, so their windows overlap almost entirely and a visit in the overlap was counted on two lines; adding the lines up gave people who never existed. Each visit now counts once per video, over the 48 hours after any of its posts.", es: "La cifra de 48 horas de la tarjeta de estadisticas es ahora una por video y no una por plataforma. Las tres plataformas publican el mismo video con medio dia de diferencia, asi que sus ventanas se solapan casi enteras y una visita en el solape se contaba en dos lineas; sumar las lineas daba personas que nunca existieron. Cada visita cuenta ahora una vez por video, en las 48 horas siguientes a cualquiera de sus publicaciones." },
      { en: "On a phone, each platform line reads on two rows — platform and hour, then the link — instead of breaking wherever it happened to wrap.", es: "En el movil, cada linea de plataforma se lee en dos renglones —plataforma y hora, y debajo el enlace— en vez de partirse donde cayera." },
    ],
  },
  {
    version: "0.97.0",
    date: "2026-09-09",
    title: {
      en: "Every video on the analytics card now has its name, its hour and its link",
      es: "Cada video de la tarjeta de estadisticas lleva ya su nombre, su hora y su enlace",
    },
    changes: [
      { en: "The card after each video used to say \"#14 \u00b7 TikTok\" and a bare date, which names nothing anybody recognises. Each video is now one card headed by its own title, with a line per platform underneath. This card exists to decide what to make more of, and a decision cannot be made about a number.", es: "La tarjeta de despues de cada video decia \"#14 \u00b7 TikTok\" y una fecha suelta, que no nombra nada que nadie reconozca. Ahora cada video es una tarjeta encabezada por su propio titulo, con una linea por plataforma debajo. Esta tarjeta existe para decidir de que hacer mas, y sobre un numero no se decide." },
      { en: "Each platform line carries the exact hour in the agency\u2019s timezone, not the reader\u2019s, and links to the post itself in a new tab. The hour is not decoration: the same video goes out to the three platforms up to half a day apart, and every figure on that line is counted from the moment shown beside it.", es: "Cada linea de plataforma lleva la hora exacta en la zona de la agencia, no en la del lector, y enlaza al post en una pestana nueva. La hora no es adorno: el mismo video sale a las tres plataformas hasta con medio dia de diferencia, y cada cifra de esa linea se cuenta desde el momento que tiene al lado." },
      { en: "Fifteen posts that went out before the queue existed were published without their link ever being saved, and nothing ever went back for them. The publisher now asks Buffer for those links once per round and writes only the link — never the status, never the hour. Recovering a YouTube link also lets the automatic view counter start reading that video, which it was skipping for as long as there was no link.", es: "Quince publicaciones que salieron antes de que existiera la cola se enviaron sin que se guardara su enlace, y nadie volvia luego a por ellas. El publicador pide ahora esos enlaces a Buffer una vez por ronda y escribe solo el enlace: nunca el estado, nunca la hora. Recuperar un enlace de YouTube deja ademas que el contador automatico de visitas empiece a leer ese video, que se saltaba mientras no hubiera enlace." },
      { en: "The two 48-hour figures used to render as a bare \"1 \u00b7 0\", which needs the caption read and then remembered in the right order; they are now labelled where they are shown. They remain association and not attribution: those visits happened after the video, and that is all anyone can prove.", es: "Las dos cifras de 48 horas se pintaban como un \"1 \u00b7 0\" pelado, que exige leer el pie y luego recordar el orden; ahora van etiquetadas donde se muestran. Siguen siendo asociacion y no atribucion: esas visitas ocurrieron despues del video, y eso es todo lo que se puede demostrar." },
    ],
  },
  {
    version: "0.96.0",
    date: "2026-09-09",
    title: {
      en: "A piece that reaches the week it was written for no longer waits in silence",
      es: "Una pieza que llega a la semana para la que se escribio ya no espera en silencio",
    },
    changes: [
      { en: "Pieces can now carry the window they were written for, and the system says something when one reaches that window still unapproved. This matters because the order pieces publish in is the order they are approved in — the scheduler looks for the next free day and knows nothing about calendars — so approving on time is the only lever there is, and a lever you have to remember to pull is not a lever. The fall guide is four altitude bands over six weeks: the passes above 9,500 ft turn in late September and Denver itself turns in November, and a piece about bare aspens arriving in October is worse than no piece.", es: "Una pieza puede llevar ahora la ventana para la que se escribio, y el sistema avisa cuando llega a esa ventana sin aprobar. Importa porque el orden en que se publica es el orden en que se aprueba —el repartidor busca el siguiente dia libre y no sabe nada de calendarios—, asi que aprobar a tiempo es la unica palanca que hay, y una palanca que hay que acordarse de usar no es una palanca. La guia de otono son cuatro franjas de altitud en seis semanas: los puertos de mas de 9.500 ft cambian a finales de septiembre y Denver en noviembre, y una pieza sobre alamos pelados que llega en octubre es peor que ninguna pieza." },
      { en: "The warning arrives once per piece, not once per hour. Six pieces entering their window on the same day are one message, not six: an alarm that repeats on a schedule stops being read, and then it looks like coverage without being it. It is also only marked as sent once a channel has actually accepted it — if the message could not be delivered, the next round tries again rather than recording a warning nobody received.", es: "El aviso llega una vez por pieza, no una vez por hora. Seis piezas que entran en su ventana el mismo dia son un mensaje, no seis: una alarma que se repite en bucle deja de leerse, y entonces parece cobertura sin serlo. Y solo se da por dicho cuando un canal lo ha aceptado de verdad: si no se pudo entregar, la siguiente ronda lo reintenta en vez de anotar un aviso que nadie recibio." },
      { en: "Nothing about publishing changed. The scheduler still picks the next free day and still publishes in approval order; a piece with no window set behaves exactly as it always has and is never mentioned.", es: "Nada del reparto cambia. El repartidor sigue cogiendo el siguiente dia libre y sigue publicando en orden de aprobacion; una pieza sin ventana se comporta exactamente como siempre y no se menciona nunca." },
    ],
  },
  {
    version: "0.95.0",
    date: "2026-09-08",
    title: {
      en: "Spanish videos stop illustrating themselves with the wrong pictures",
      es: "Los videos en espanol dejan de ilustrarse con la imagen equivocada",
    },
    changes: [
      { en: "A Spanish piece asked the image service for its pictures in Spanish, and that service only reads English. It never refused: it returned a picture of something else, and the video was built around it. One asked for a closed envelope and got a door with a CERRADO sign; another asked for real estate contract documents and got a French chateau. Every prompt is now written in English whatever language the video is in, and a piece whose shot list is not in English waits with the reason on it instead of being made.", es: "Una pieza en espanol le pedia las imagenes al servicio en espanol, y ese servicio solo lee ingles. Nunca decia que no: devolvia una imagen de otra cosa, y el video se montaba encima. Una pedia un sobre cerrado y salio una puerta con un cartel de CERRADO; otra pedia documentos de contrato inmobiliario y salio un castillo frances. Ahora todo prompt se escribe en ingles sea cual sea el idioma del video, y una pieza cuyo plan de planos no este en ingles espera con el motivo escrito en vez de fabricarse." },
      { en: "The check runs where the pictures are bought, not only where the text is written. Pressing \"Rebuild the video\" on an older piece skips the writer entirely, so a rule enforced only at writing time would have been enforced on nothing.", es: "La comprobacion corre donde se compran las imagenes, no solo donde se escribe el texto. Pulsar \"Rehacer el video\" en una pieza vieja se salta al escritor por completo, asi que una regla aplicada solo al escribir no habria protegido nada." },
    ],
  },
  {
    version: "0.94.0",
    date: "2026-09-08",
    title: {
      en: "The calculator now offers a way to talk about your number",
      es: "La calculadora ya ofrece como hablar de tu cifra",
    },
    changes: [
      { en: "Once the calculator shows a price, a button under it takes you straight to the form. The page had the form and no way to reach it from the result: someone who had just been shown what their rent could buy had to scroll and find it. It only appears when there is a figure to talk about.", es: "En cuanto la calculadora ensena un precio, un boton debajo lleva directo al formulario. La pagina tenia el formulario y ninguna forma de llegar desde el resultado: quien acababa de ver lo que su renta podia comprar tenia que buscarlo desplazandose. Solo aparece cuando hay una cifra de la que hablar." },
      { en: "That tap is now counted, and it could not be before. The funnel could tell that somebody reached the form and never that they asked to go there, so the calculator looked like a page nobody wanted to act on.", es: "Ese toque ya se cuenta, y antes no podia contarse. El embudo sabia que alguien llegaba al formulario y nunca que hubiera pedido ir, asi que la calculadora parecia una pagina en la que nadie queria dar el paso." },
    ],
  },
  {
    version: "0.93.0",
    date: "2026-09-08",
    title: {
      en: "Two posting slots a day, honest pictures, and the fall guide can be contacted",
      es: "Dos huecos de publicacion al dia, imagenes honestas, y la guia de otono se puede contestar",
    },
    changes: [
      { en: "Each channel can now publish twice a day instead of once, at two hours set hours apart. Seven educational pieces a week plus the autumn campaign did not fit in seven evenings. Nothing already scheduled moves: a booked hour stays booked, and the second slot is simply the other hour of the same day.", es: "Cada canal puede publicar dos veces al dia en vez de una, a dos horas separadas entre si. Siete piezas educativas por semana mas la campana de otono no caben en siete tardes. Nada de lo ya programado se mueve: una hora reservada sigue reservada, y el segundo hueco es simplemente la otra hora del mismo dia." },
      { en: "The render worker stops falling back to stock photographs on its own. Stock is chosen from the first four words of a prompt and nothing checks that the photograph matches the script, which is how published videos ended up showing an insurance form under a script about earnest money and an October 2021 calendar. When the image supplier has no balance the worker now stops and says so, instead of publishing the wrong picture.", es: "El obrero de render deja de recurrir a fotos de stock por su cuenta. El stock se elige con las cuatro primeras palabras del prompt y nada comprueba que la foto corresponda al guion, que es como salieron publicados un formulario de seguros bajo un guion sobre el deposito y un calendario de octubre de 2021. Cuando el proveedor de imagenes no tiene saldo, el obrero para y lo dice, en vez de publicar la foto equivocada." },
      { en: "The fall guide gets a way to reach the advisors, and each Instagram piece its own short link. The page already carried the enquiry form, but nothing linked to it and no click could be counted; now a line under the opening points at it, a link mid-page offers the calculator, and denverhomestory.com/fall/1 to /4 tell the four pieces apart in the report.", es: "La guia de otono gana una forma de contactar con los asesores, y cada pieza de Instagram su propio enlace corto. La pagina ya llevaba el formulario, pero nada enlazaba a el y ningun clic se podia contar; ahora una linea bajo la entradilla apunta a el, un enlace a media pagina ofrece la calculadora, y denverhomestory.com/fall/1 a /4 distinguen las cuatro piezas en el informe." },
      { en: "A finished video made outside the system can be filed as what it is. Videos assembled elsewhere are declared as generated, which is what tells TikTok and YouTube the material is synthetic, and they are no longer re-rendered with a second watermark on top.", es: "Un video terminado fuera del sistema se puede dar de alta por lo que es. Los videos montados aparte se declaran como generados, que es lo que le dice a TikTok y a YouTube que el material es sintetico, y ya no se vuelven a renderizar con una segunda marca de agua encima." },
    ],
  },
  {
    version: "0.92.0",
    date: "2026-09-08",
    title: {
      en: "Last name on every public form, and one address per public page",
      es: "Apellido en todos los formularios publicos, y una sola direccion por pagina publica",
    },
    changes: [
      { en: "The four public forms now ask for a last name as well as a first, and both are required. Until now they asked for one field, \"First name\", so a seller arrived in the Inbox as \"Ana\" and there was nothing to look them up by. The two halves are stored in the name field that already exists, the way a name arriving from WhatsApp always has.", es: "Los cuatro formularios publicos piden ya apellido ademas de nombre, y los dos son obligatorios. Hasta ahora pedian un solo campo, \"Nombre\", asi que un vendedor llegaba al Inbox como \"Ana\" y no habia por donde buscarlo. Las dos mitades se guardan en el campo de nombre que ya existia, igual que un nombre que llega por WhatsApp." },
      { en: "A submission with no name at all is still captured. The requirement lives in the browser, not in the API, because the same entry point serves other forms; a bot or a browser with scripting off files a lead as it always did, and a name longer than the server accepts is shortened instead of losing the whole submission.", es: "Un envio sin nombre se sigue capturando. La obligacion vive en el navegador, no en la API, porque la misma entrada atiende a otros formularios; un bot o un navegador sin scripts registra el lead como siempre, y un nombre mas largo de lo que el servidor acepta se acorta en vez de perderse el envio entero." },
      { en: "The panel's hostname stops serving the public pages. The fall guide, the calculator and the contact form answered on both addresses with identical pages, which left the domain the campaigns point at competing against a copy of itself; they now send visitors to the brand domain, carrying the campaign tags so attribution survives the hop. The panel keeps opening on the work.", es: "El nombre del panel deja de servir las paginas publicas. La guia de otono, la calculadora y el formulario de contacto respondian en las dos direcciones con paginas identicas, lo que dejaba al dominio al que apuntan las campanas compitiendo contra una copia de si mismo; ahora mandan al visitante al dominio de la marca, con las etiquetas de campana intactas. El panel sigue abriendo en el trabajo." },
    ],
  },
  {
    version: "0.91.0",
    date: "2026-09-07",
    title: {
      en: "The home page now leads to the guides and the calculator",
      es: "La pagina principal ahora lleva a las guias y a la calculadora",
    },
    changes: [
      { en: "A \"Guides\" section on the brand's home page, between the markets and the form, listing the fall-color guide and the rent-vs-buy calculator with their real titles. Until now neither page was linked from anywhere on the site: only whoever had the link from a reel could reach them.", es: "Una seccion \"Guias\" en la pagina principal de la marca, entre los mercados y el formulario, con la guia de los colores del otono y la calculadora de renta frente a compra con sus titulos reales. Hasta ahora ninguna de las dos estaba enlazada desde el sitio: solo llegaba quien tenia el enlace de un reel." },
      { en: "\"Guides\" in the desktop navigation and in the phone menu, and both pieces in the footer. One list drives the section, the footer and the tests, and a piece whose route is not public cannot be added to it.", es: "\"Guias\" en el menu de escritorio y en el menu del telefono, y las dos piezas en el pie. Una sola lista alimenta la seccion, el pie y los tests, y no se puede anadir una pieza cuya ruta no sea publica." },
      { en: "Reaching the new section is recorded like the other four, and the panel's \"How far they read\" card lists it. Taps on the two links are not separate events: a visit to the guide or the calculator shows up as that page's own view under the same session.", es: "Llegar a la seccion nueva se registra como las otras cuatro, y la tarjeta \"Hasta donde leyeron\" del panel la muestra. Los toques en los dos enlaces no son eventos aparte: una visita a la guia o a la calculadora aparece como la vista de esa pagina en la misma sesion." },
    ],
  },
  {
    version: "0.90.0",
    date: "2026-09-06",
    title: {
      en: "Only the address you published can write to the Inbox",
      es: "Solo la direccion que publicaste puede escribir al Inbox",
    },
    changes: [
      { en: "The brand domain receives mail on its root, so until now ANY address at it — a typo, a scraper's probe, admin@ — became a lead with a thread the assistant then answered. From now on a domain that has a mapped mailbox is a closed domain: only the addresses you mapped get in, sub-domains included. A domain nobody has mapped is untouched, so a fresh install is unaffected.", es: "El dominio de la marca recibe correo en su raiz, asi que hasta ahora CUALQUIER direccion suya —una errata, el sondeo de un rastreador, admin@— se convertia en un lead con un hilo que el asistente contestaba. A partir de ahora, un dominio con un buzon mapeado es un dominio cerrado: solo entran las direcciones que mapeaste, subdominios incluidos. Un dominio que nadie ha mapeado no cambia, asi que una instalacion nueva no se ve afectada." },
      { en: "Mail that does not become a lead is no longer invisible. Each refusal is one line in the log and one message on the operator's own phone — who sent it, which mailbox it named, its subject, never its body. Deduplicated per sender per day and capped, with its own budget: the alarm that watches the LLM safety net cannot be spent by a stranger emailing the domain.", es: "El correo que no se convierte en lead ya no es invisible. Cada rechazo es una linea en el log y un mensaje en el telefono del operador: quien lo mando, a que buzon, su asunto, nunca su cuerpo. Deduplicado por remitente y dia, con tope y con presupuesto propio: la alarma que vigila la red de seguridad del LLM no la puede gastar un desconocido escribiendo al dominio." },
      { en: "The operator can now receive their own copy of every new-lead notice (OWNER_NOTICE_EMAIL). It goes out as its own message, never as a second recipient, so the agency never sees that address in the header of their mail — and it still arrives when the agency has no contact address set, which is exactly when a safety net is worth having.", es: "El operador puede recibir ahora su propia copia de cada aviso de lead nuevo (OWNER_NOTICE_EMAIL). Sale como mensaje aparte, nunca como segundo destinatario, asi que la agencia no ve esa direccion en la cabecera de su correo; y sigue llegando cuando la agencia no tiene direccion de contacto puesta, que es justo cuando una red de seguridad sirve para algo." },
      { en: "The agency replying from their own inbox is no longer a new lead. Since the notice started arriving from an address the product itself receives, pressing Reply in a mail client filed the realtor as a stranger — a lead named after her, carrying her brokerage address, which the assistant then answered. It is dropped now, and the operator is told, because a forwarded inquiry lands on the same path and a lead dropped in silence is a lead lost.", es: "Que la agencia conteste desde su propio buzon ya no crea un lead. Desde que el aviso llega de una direccion que el producto recibe, darle a Responder en el cliente de correo archivaba a la agente como una desconocida: un lead con su nombre y la direccion de su corredora, que el asistente contestaba. Ahora se descarta y se avisa al operador, porque una consulta reenviada cae por el mismo camino y un lead descartado en silencio es un lead perdido." },
    ],
  },
  {
    version: "0.89.0",
    date: "2026-09-06",
    title: {
      en: "Nobody was told when Clara answered the phone",
      es: "Nadie se enteraba cuando Clara contestaba el telefono",
    },
    changes: [
      { en: "A finished call now sends the agency an email — caller, name, how long they spoke and what the call was about — the same way the website form has since 0.79. Until now the transcript and the summary landed in the panel and nobody was informed.", es: "Una llamada terminada manda ahora un correo a la agencia: quien llamo, su nombre, cuanto hablaron y de que iba la llamada, igual que hace el formulario de la web desde la 0.79. Hasta ahora la transcripcion y el resumen entraban en el panel y no se avisaba a nadie." },
      { en: "Every notice carries a link that opens the lead in the panel, and that link now survives the sign-in: opening it without a session takes you to the login and then back to the lead, not to the list. Password, account and Google sign-in all land in the right place.", es: "Todo aviso lleva un enlace que abre el lead en el panel, y ese enlace sobrevive ahora al inicio de sesion: abrirlo sin sesion te lleva al login y de vuelta al lead, no a la lista. Contrasena, cuenta y Google aterrizan los tres donde toca." },
    ],
  },
  {
    version: "0.88.0",
    date: "2026-09-06",
    title: {
      en: "/calculator: what happens if you stay longer",
      es: "/calculator: qué pasa si te quedas más tiempo",
    },
    changes: [
      { en: "The comparison can now be read at 5, 10, 15, 20 or 30 years, with a chart of what owning nets you year by year and the year buying pulls ahead marked on it. Five years was the only horizon and it is the hardest case: the median US owner stays twelve years.", es: "La comparación se puede leer ahora a 5, 10, 15, 20 o 30 años, con un gráfico de lo que te deja comprar año a año y el año en que adelanta al alquiler marcado. Cinco años era el único horizonte y es el caso más duro: la tenencia mediana en EE. UU. son doce años." },
      { en: "Past ten years the figure is also given in today's money — $580,971 thirty years out is about $320,737 today. Fixed along the way: the mortgage payment was still being charged after the loan was paid off, and the crossing year was only ever searched for in the first ten years.", es: "A partir de diez años la cifra se da también en dinero de hoy: $580,971 dentro de treinta años son unos $320,737 actuales. Corregido de paso: la cuota del préstamo se seguía cobrando después de pagarlo, y el año de cruce solo se buscaba en los diez primeros." },
    ],
  },
  {
    version: "0.87.0",
    date: "2026-09-06",
    title: {
      en: "The fall guide uses the width of a desktop screen",
      es: "La guía de otoño usa el ancho de una pantalla de escritorio",
    },
    changes: [
      { en: "On a wide screen the page was a 672px column in a 1830px window. From 1024px up it is now two columns: the elevation ladder becomes a rail on the left that stays with you through all four bands, and the guide reads on the right. The reading column keeps exactly the measure it had — widening the prose instead would have pushed lines past 100 characters and made it harder to read, not easier. Below 1024px nothing changed at all.", es: "En pantalla ancha la página era una columna de 672 px dentro de una ventana de 1830. Desde 1024 px son ahora dos columnas: la escalera de altitud pasa a ser un rail a la izquierda que te acompaña por las cuatro franjas, y la guía se lee a la derecha. La columna de lectura conserva exactamente la medida que tenía — ensanchar el texto habría llevado las líneas por encima de 100 caracteres y se leería peor, no mejor. Por debajo de 1024 px no cambia nada." },
      { en: "Every one of the twelve places now carries a link that opens it in Google Maps — a small gold line under the description, with a drawn pin. The three entries that cover several places carry one link each, named for where it goes: a single \"Open in Maps\" under a heading that lists three parks would be a promise the link does not keep. They are searches, not coordinates, and every query names Colorado — \"Central City\" on its own finds Kentucky.", es: "Cada uno de los doce sitios lleva ya un enlace que lo abre en Google Maps: una línea dorada pequeña bajo la descripción, con un alfiler dibujado. Las tres entradas que cubren varios sitios llevan un enlace por cada uno, con el nombre de su destino: un solo «Open in Maps» bajo un título que nombra tres parques sería una promesa que el enlace no cumple. Son búsquedas, no coordenadas, y toda consulta nombra Colorado — «Central City» a secas encuentra Kentucky." },
      { en: "Photo credits are two deliberate lines — who took it, then under what terms and from where — instead of one line that broke after a dangling separator in the narrow photo column.", es: "Los créditos de las fotos son dos líneas deliberadas —quién la hizo, y luego bajo qué términos y de dónde— en vez de una línea que se partía tras un separador colgando en la columna estrecha de la foto." },
    ],
  },
  {
    version: "0.86.0",
    date: "2026-09-06",
    title: {
      en: "/calculator: numbers anchored to what Denver actually sells",
      es: "/calculator: números anclados a lo que Denver vende de verdad",
    },
    changes: [
      { en: "The one-tap amounts now come from the market instead of a guess: rents from $1,500 (a one-bedroom) to $4,000 (a four-bedroom house), and savings from $20,000 up. $10,000 was below the market — it pinned the answer at $222,222 for every rent from $2,000 up, and nothing in Denver sells at that price.", es: "Los importes de un toque salen ahora del mercado y no de una suposición: rentas de $1,500 (un habitación) a $4,000 (una casa de cuatro), y ahorros desde $20,000. Con $10,000 la cifra se clavaba en $222,222 para toda renta de $2,000 en adelante, y a ese precio en Denver no se vende nada." },
      { en: "The price floor rises from $150,000 to $250,000, the edge below which Denver has almost nothing to buy (the median condo sells for $310,000). The page already had the honest line for that case and never showed it; now it does, instead of a figure nothing can be bought with.", es: "El suelo sube de $150,000 a $250,000, el borde por debajo del cual Denver casi no tiene nada que comprar (el condo mediano vale $310,000). La página ya tenía la frase honesta para ese caso y nunca la enseñaba; ahora sí, en vez de una cifra con la que no se compra nada." },
      { en: "And a line beside the form for whoever does not arrive through rent at all: buying above a million is their market too.", es: "Y una línea junto al formulario para quien no llega por la vía de la renta: comprar por encima del millón también es su mercado." },
    ],
  },
  {
    version: "0.85.0",
    date: "2026-09-06",
    title: {
      en: "The fall guide leads with the season, and shows the places",
      es: "La guía de otoño abre con la temporada, y enseña los sitios",
    },
    changes: [
      { en: "The page a reel's caption promises used to open with a paragraph. Somebody arriving from Instagram, mid-scroll, on a phone, had to read 250 words before the page proved it knew anything about Denver. The whole season is now an instrument in the first screen — four elevation bands running downhill, each one a link into its own section — and the reading is underneath it, unchanged.", es: "La página que promete el pie de un reel abría con un párrafo. Quien llegaba desde Instagram, a mitad de scroll y en el móvil, tenía que leer 250 palabras antes de que la página demostrara saber algo de Denver. Ahora la temporada entera es un instrumento en la primera pantalla —cuatro franjas de altitud que bajan, cada una enlazada a su sección— y la lectura va debajo, igual que antes." },
      { en: "Five of the twelve places now carry a photograph OF THAT PLACE, taken in autumn, credited under the image with its author, its licence and a link to the original. The other seven carry none, and that is deliberate: a stock photo of generic aspens under the words \"Kenosha Pass\" is a false statement about a real place on a page advertising a licensed brokerage. The files are served uncropped and framed in CSS, so no saved crop inherits a share-alike clause.", es: "Cinco de los doce sitios llevan ya una fotografía DE ESE SITIO, tomada en otoño, con su autor, su licencia y el enlace al original bajo la imagen. Los otros siete no llevan ninguna, y es a propósito: una foto de banco de álamos genéricos bajo las palabras «Kenosha Pass» es una afirmación falsa sobre un sitio real, en una página que anuncia una correduría con licencia. Los ficheros se sirven sin recortar y se encuadran por CSS, para que ningún recorte guardado herede la cláusula de «compartir igual»." },
      { en: "The guide is signed. A stranger who has just read two thousand words of local knowledge sees who wrote them before being asked anything — and, like the footer's brokerage line, the signature renders only where the operator has actually named the advisors.", es: "La guía va firmada. Quien acaba de leer dos mil palabras de conocimiento local ve quién las escribió antes de que se le pida nada — y, como la línea de la correduría en el pie, la firma solo aparece donde el operador ha nombrado de verdad a los asesores." },
    ],
  },
  {
    version: "0.84.0",
    date: "2026-09-06",
    title: {
      en: "/calculator, redesigned around the figure",
      es: "/calculator, rediseñada alrededor de la cifra",
    },
    changes: [
      { en: "On a wide screen the page is now two columns: the inputs stay put on the left while the answer scrolls beside them, so changing the rent never means losing sight of the figure. On a phone it is one column, as before.", es: "En pantalla ancha la página es de dos columnas: las entradas se quedan quietas a la izquierda mientras la respuesta hace scroll al lado, así que cambiar la renta nunca implica perder de vista la cifra. En móvil sigue siendo una columna." },
      { en: "The answer gets a card of its own with the price as the largest thing on it, the monthly total beside it, and the seven-row breakdown folded away. The five-year cascade is now proportional bars, so which part weighs is readable before the numbers are. The empty state wears the same chrome, so you can see what typing buys you.", es: "La respuesta tiene tarjeta propia con el precio como lo más grande, el total mensual al lado y el desglose de siete filas plegado. La cascada a cinco años son ahora barras proporcionales, así que se ve qué pesa antes de leer las cifras. El estado vacío lleva el mismo chasis, para que se vea qué se gana al teclear." },
      { en: "The money fields have a ground of their own, group thousands and offer one-tap amounts, which on a phone saves the keyboard entirely. The consult panel carries the advisors' portrait and the figure you just saw.", es: "Los campos tienen suelo propio, agrupan los miles y ofrecen importes de un toque, que en un móvil ahorran el teclado entero. El panel de consulta lleva el retrato de los asesores y la cifra que acabas de ver." },
      { en: "Fixed: where a 20% down payment puts the price exactly at the mortgage-insurance threshold, the page claimed \"the same monthly cost as your rent\" while the payment sat up to $578 a month below it. It now names the gap and the reason.", es: "Corregido: donde un enganche del 20% deja el precio justo en el umbral del seguro hipotecario, la página decía «el mismo coste mensual que tu renta» mientras la cuota quedaba hasta 578 $/mes por debajo. Ahora nombra el hueco y la razón." },
    ],
  },
  {
    version: "0.83.0",
    date: "2026-09-06",
    title: {
      en: "/calculator: what your rent could buy",
      es: "/calculator: qué casa podría comprar tu renta",
    },
    changes: [
      { en: "A public page on the brand domain: type your rent, your savings and your credit range and see the price you could buy at, what it costs per month, and five years of owning against renting — every assumption shown with its source and date, and the result given before anything is asked. English and Spanish.", es: "Una página pública en el dominio de la marca: escribe tu renta, tu ahorro y tu rango de crédito y ve hasta qué precio podrías comprar, lo que cuesta al mes y cinco años de comprar frente a alquilar — cada supuesto con su fuente y fecha, y el resultado antes de pedir nada. Inglés y español." },
      { en: "The calculation travels with the lead. The server recomputes it, stores it beside the lead, puts one line in the Inbox message and in the new-lead notice, and the lead's screen shows what the visitor saw. A malformed calculation is dropped with a warning; the lead is captured anyway.", es: "El cálculo viaja con el lead. El servidor lo recalcula, lo guarda junto al lead, pone una línea en el mensaje del Inbox y en el aviso de lead nuevo, y la ficha muestra lo que el visitante vio. Un cálculo malformado se descarta con aviso; el lead se captura igual." },
      { en: "Not a loan page: no APR, no lender language, no tax benefit. Appreciation is a slider with a conservative default, not a printed fact.", es: "No es una página de préstamos: sin APR, sin lenguaje de prestamista, sin beneficio fiscal. La apreciación es un deslizador con un valor conservador, no un hecho impreso." },
    ],
  },
  {
    version: "0.82.0",
    date: "2026-09-05",
    title: {
      en: "The new-lead notice now has two transports",
      es: "El aviso de lead nuevo sale ahora por dos caminos",
    },
    changes: [
      { en: "A real submission proved one channel is not enough: the mail provider reported the message delivered, this product recorded it sent with an id and no error, and it never reached the mailbox. The notice now also goes to the operator's Telegram, and the record states whether a human was reachable at all — not whether the mail worked.", es: "Un envío real demostró que un solo canal no basta: el proveedor de correo dijo entregado, el producto lo guardó como enviado con id y sin error, y nunca llegó al buzón. El aviso sale ahora también por Telegram, y el registro dice si se pudo avisar a alguien — no si funcionó el correo." },
      { en: "\"Phone:\" no longer prints an email address. `leads.phone` holds the identifier — the number when there is one, the address otherwise — and every lead from /fall arrives address-only, so the notice was telling the advisor to dial an email.", es: "«Phone:» ya no imprime una dirección de correo. `leads.phone` guarda el identificador —el número si lo hay, la dirección si no— y todos los leads de /fall llegan solo con dirección, así que el aviso decía que se marcara un email." },
    ],
  },
  {
    version: "0.80.0",
    date: "2026-09-05",
    title: {
      en: "Fall color guide at /fall",
      es: "Guía de colores de otoño en /fall",
    },
    changes: [
      {
        en: "A season-long guide to Colorado's aspens, sorted by elevation rather than by place — the landing page a reel's caption promises. The guide is not gated: it is given away in full, and the consult form sits underneath it.",
        es: "Una guía de los álamos de Colorado para toda la temporada, ordenada por altitud y no por sitio — la página que promete el pie de un reel. La guía no está detrás de un muro: se regala entera, y el formulario va debajo.",
      },
      {
        en: "The page renders the landing's own consult form with its own attribution tag, so a lead from the guide is distinguishable in the Inbox from one off the landing. One form, one consent string, one endpoint.",
        es: "La página usa el mismo formulario de la landing con su propia etiqueta de atribución, así un lead de la guía se distingue en el Inbox de uno de la landing. Un formulario, un consentimiento, un endpoint.",
      },
      {
        en: "/fall is registered as a public route. Left out, the brand domain answers it with a 308 to the internal panel and every visitor who taps the link lands on a login screen.",
        es: "/fall queda registrada como ruta pública. Sin eso, el dominio de marca la contesta con un 308 al panel interno y quien toca el enlace acaba en una pantalla de login.",
      },
    ],
  },
  {
    version: "0.79.0",
    date: "2026-09-05",
    title: {
      en: "A safety net that is not a laptop",
      es: "Una red de seguridad que no es un port\u00e1til",
    },
    changes: [
      {
        en: "**Groq is the LLM safety net now.** When Kimi and MiniMax both fail at the same time — a 429 on a subscription plan is routine — the chain no longer depends on a laptop at home. It is a free tier, so this costs nothing.",
        es: "**Groq es ahora la red de seguridad del LLM.** Cuando Kimi y MiniMax fallan a la vez —un 429 en un plan de suscripci\u00f3n es rutina— la cadena ya no depende de un port\u00e1til de casa. Es capa gratuita, as\u00ed que no cuesta nada.",
      },
      {
        en: "The chain is now Kimi \u2192 MiniMax \u2192 Groq \u2192 Ollama. The local model on the ROG is a free extra when that machine is awake, and is no longer what holds the net up: on 5 September it froze for seven hours.",
        es: "La cadena es ahora Kimi \u2192 MiniMax \u2192 Groq \u2192 Ollama. El modelo local del ROG es un extra gratis cuando esa m\u00e1quina est\u00e1 despierta, y ha dejado de ser lo que sostiene la red: el 5 de septiembre se colg\u00f3 siete horas.",
      },
      {
        en: "**The health check measures the net, not one machine.** It reports healthy when either link can answer, so the status page stops going red — and stops sending an alert — merely because the laptop is asleep.",
        es: "**La comprobaci\u00f3n de salud mide la red, no una m\u00e1quina.** Dice que est\u00e1 sana si cualquiera de los dos eslabones puede responder, as\u00ed que la p\u00e1gina de estado deja de ponerse en rojo —y de mandar un aviso— solo porque el port\u00e1til est\u00e9 durmiendo.",
      },
      {
        en: "An empty answer from a provider is now treated as a failure and falls through to the next link. Before, a reply with no text was returned as a success and could reach a lead as a blank message.",
        es: "Una respuesta vac\u00eda de un proveedor cuenta ahora como fallo y pasa al eslab\u00f3n siguiente. Antes se devolv\u00eda como \u00e9xito y pod\u00eda llegarle a un lead como un mensaje en blanco.",
      },
    ],
  },
  {
    version: "0.78.0",
    date: "2026-09-05",
    title: {
      en: "How many people watched",
      es: "Cu\u00e1nta gente lo vio",
    },
    changes: [
      {
        en: "Each published video now carries how many people actually watched it. Until now everything the funnel knew started at the landing page, so a video that reached four people and a video that reached four thousand and persuaded nobody looked identical from inside the product - opposite problems needing opposite fixes. YouTube's counters are read automatically every six hours; TikTok's and Instagram's are typed in from the content console, because neither platform gives view counts to anything short of a reviewed first-party app. Each number says which of the two it is, so a hand-read count is never mistaken for a measured one, and a video nobody has read yet says so instead of showing a zero.",
        es: "Cada v\u00eddeo publicado lleva ahora cu\u00e1nta gente lo vio de verdad. Hasta hoy todo lo que el embudo sab\u00eda empezaba en la landing, as\u00ed que un v\u00eddeo que lleg\u00f3 a cuatro personas y uno que lleg\u00f3 a cuatro mil y no convenci\u00f3 a nadie se ve\u00edan id\u00e9nticos desde dentro del producto - problemas opuestos que piden arreglos opuestos. Las cifras de YouTube se leen solas cada seis horas; las de TikTok e Instagram se teclean desde la consola de contenido, porque ninguna de las dos da las vistas a nada que no sea una app propia con revisi\u00f3n de la plataforma. Cada n\u00famero dice cu\u00e1l de las dos cosas es, para que una cifra le\u00edda a mano no se confunda con una medida, y un v\u00eddeo que nadie ha le\u00eddo a\u00fan lo dice en vez de ense\u00f1ar un cero.",
      },
    ],
  },
  {
    version: "0.77.0",
    date: "2026-09-04",
    title: {
      en: "The page that shows the whole funnel",
      es: "La p\u00e1gina que ense\u00f1a el embudo entero",
    },
    changes: [
      {
        en: "The analytics page now shows the whole funnel instead of five numbers with no date range: where visits came from, how far people read, which sections they reached, who replied and how fast, calls in and calls logged, appointments set and appointments that actually happened, and what kind of business closed - over 7, 30 or 90 days, cut at the office's own midnight rather than UTC. Every lead's page also grows a timeline of what happened to it. Two things are said in words rather than implied: what follows a video is called association and never attribution, because a Shorts link is not clickable and Instagram strips the referrer; and the canned reply sent when no model answers is named as such instead of counted as the agent.",
        es: "La p\u00e1gina de anal\u00edtica muestra ahora el embudo entero en vez de cinco cifras sin rango de fechas: de d\u00f3nde vienen las visitas, hasta d\u00f3nde leen, qu\u00e9 secciones alcanzan, qui\u00e9n responde y cu\u00e1n r\u00e1pido, llamadas recibidas y registradas, citas puestas y citas que de verdad se hicieron, y qu\u00e9 tipo de negocio se cerr\u00f3 - sobre 7, 30 o 90 d\u00edas, cortados a la medianoche de la oficina y no a la de UTC. La ficha de cada lead gana adem\u00e1s una l\u00ednea de tiempo de lo que le ha pasado. Dos cosas se dicen con palabras en vez de insinuarse: lo que sigue a un v\u00eddeo se llama asociaci\u00f3n y nunca atribuci\u00f3n, porque el enlace de un Short no se puede pulsar e Instagram borra el referente; y la respuesta enlatada que sale cuando ning\u00fan modelo contesta se nombra como tal en vez de contarse como el agente.",
      },
    ],
  },
  {
    version: "0.76.0",
    date: "2026-09-04",
    title: {
      en: "The whole funnel, in the agency\u2019s own days",
      es: "El embudo entero, en los d\u00edas de la agencia",
    },
    changes: [
      {
        en: "The analytics endpoint now answers the whole chain instead of five numbers with no date range. Where visits came from, how far people read, which sections they reached, whether the phone was picked up and for how long, whether an appointment was set and whether it happened, what kind of business closed, and how long each of those took. Every day is the agency's day, not UTC: a lead that arrived at half eleven at night in Denver used to be filed under the following morning, which quietly moved the two busiest hours of every evening to the wrong date. And an internal note is no longer counted as a reply - a lead nobody ever answered used to show a two-minute response time because an advisor had typed \"called, no answer\" into the thread. The page that draws all this is the next release; this one is the data behind it.",
        es: "El endpoint de analitica responde ahora la cadena entera en vez de cinco cifras sin rango de fechas. De donde vienen las visitas, cuanto se lee, que secciones se alcanzan, si se descolgo el telefono y cuanto duro, si se puso una cita y si se hizo, que tipo de negocio se cerro, y cuanto tardo cada cosa. Cada dia es el dia de la agencia, no UTC: un lead que entraba a las once y media de la noche en Denver se archivaba en la manana siguiente, lo que movia en silencio las dos horas mas activas de cada tarde a la fecha equivocada. Y una nota interna ya no cuenta como respuesta: un lead al que nadie contesto nunca mostraba un tiempo de respuesta de dos minutos porque un asesor habia escrito \"llamado, no contesta\" en el hilo. La pagina que dibuja todo esto es la siguiente entrega; esta es el dato de debajo.",
      },
    ],
  },
  {
    version: "0.75.2",
    date: "2026-09-04",
    title: {
      en: "Short links for each profile",
      es: "Enlaces cortos para cada perfil",
    },
    changes: [
      {
        en: "Short links for the profile of each network: /yt, /tt and /ig. The long tagged URL could not be pasted where it had to go - TikTok only offers a website field on a business account, Instagram refused the edit, and several apps silently drop everything after the \"?\" when saving. A short path has no query string to lose, the profile shows something readable, and the tagging happens on the server where it is versioned and tested instead of typed into someone's phone.",
        es: "Enlaces cortos para el perfil de cada red: /yt, /tt e /ig. La URL larga con etiquetas no se podia pegar donde tenia que ir: TikTok solo ofrece el campo de sitio web en una cuenta de empresa, Instagram rechazo la edicion, y varias apps recortan en silencio todo lo que va detras del \"?\" al guardar. Una ruta corta no tiene query que perder, el perfil muestra algo legible, y la etiqueta se pone en el servidor, donde esta versionada y probada en vez de escrita en el movil de alguien.",
      },
    ],
  },
  {
    version: "0.75.1",
    date: "2026-09-04",
    title: {
      en: "The link says which network it came from",
      es: "El enlace dice de que red viene",
    },
    changes: [
      {
        en: "The link at the foot of every video now says which network it was posted on, and which video it was. Until today the same bare address went into all three captions, so every visit it produced arrived as \"direct\" and the report could not tell TikTok from YouTube - which was exactly what the first real visitors looked like. A query string is the only part of a link that survives all four things working against it: a Shorts description link is not clickable, Instagram strips the referrer, in-app browsers strip it too, and TikTok shortens the link but keeps the query. Nothing to configure: the tagging happens as each post is written. The profile links still have to be pasted by hand once - the exact three are in docs/enlaces-de-bio.md.",
        es: "El enlace del pie de cada video dice ahora en que red se publico, y que video era. Hasta hoy la misma direccion pelada iba en los tres pies, asi que toda visita que producia llegaba como \"directa\" y el informe no podia distinguir TikTok de YouTube - que es exactamente lo que se vio con los primeros visitantes reales. Una query es la unica parte de un enlace que sobrevive a las cuatro cosas que juegan en contra: el enlace de la descripcion de un Short no se puede pulsar, Instagram borra el referente, los navegadores dentro de las apps tambien, y TikTok acorta el enlace pero conserva la query. No hay nada que configurar: la etiqueta se pone al escribir cada publicacion. Los enlaces del perfil si hay que pegarlos a mano una vez - los tres exactos estan en docs/enlaces-de-bio.md.",
      },
    ],
  },
  {
    version: "0.75.0",
    date: "2026-09-04",
    title: {
      en: "What kind of deal, and did the appointment happen",
      es: "Que tipo de negocio, y si la cita se hizo",
    },
    changes: [
      {
        en: "A closed deal now says what kind of business it was, and an appointment says whether it happened. Marking a lead as won opens a short dialog: which deal it was - a listing that sold, a buyer who bought, a rental, a referral - and the commission if it is already known. The kind is required and the amount is not, on purpose: the kind is known the day it closes and nobody remembers it three months later, while the commission often is not settled yet and demanding it would fill the column with guesses. On a visit whose time has passed, two buttons record whether it happened or nobody came. Until today no code in this product had ever written those two states, so every appointment ever booked sat as scheduled for ever and \"we set 40 appointments\" had no honest second half. The commission is visible to admins only; everything else about the close is not a secret.",
        es: "Un negocio cerrado dice ahora que tipo de negocio fue, y una cita dice si se hizo. Marcar un lead como ganado abre un dialogo corto: que negocio fue - una captacion vendida, una compra de un cliente, un alquiler, un referido - y la comision si ya se sabe. El tipo es obligatorio y el importe no, a proposito: el tipo se sabe el dia que se cierra y nadie lo recuerda tres meses despues, mientras que la comision muchas veces aun no esta cerrada y exigirla llenaria la columna de suposiciones. En una cita cuya hora ya paso, dos botones registran si se hizo o si no vino nadie. Hasta hoy ningun codigo de este producto habia escrito nunca esos dos estados, asi que toda cita reservada se quedaba en programada para siempre y \"pusimos 40 citas\" no tenia segunda mitad honesta. La comision solo la ven los administradores; el resto del cierre no es un secreto.",
      },
    ],
  },
  {
    version: "0.74.0",
    date: "2026-09-04",
    title: {
      en: "A lead now remembers what happened to it",
      es: "Un lead ahora recuerda lo que le paso",
    },
    changes: [
      {
        en: "A lead now keeps a history. Until today it had a status and nothing else: whether it moved from new to qualified in an hour or in three weeks, whether a person moved it or a phone call did, whether anybody ever rang back - none of it was recorded anywhere. Every status change is now stored with who made it and when, every inbound call with how long it lasted, why it ended and what it cost, and every appointment with whether the voice agent booked it live or an advisor typed it in afterwards. The lead's page will show it as a timeline; the recording of a call stays admin-only.",
        es: "Un lead ahora guarda su historia. Hasta hoy tenia un estado y nada mas: si paso de nuevo a cualificado en una hora o en tres semanas, si lo movio una persona o una llamada, si alguien devolvio el telefono alguna vez, no quedaba en ninguna parte. Ahora cada cambio de estado se guarda con quien lo hizo y cuando, cada llamada entrante con lo que duro, por que termino y lo que costo, y cada cita con si la reservo el agente de voz en directo o la escribio despues un asesor. La ficha del lead lo mostrara como una linea de tiempo; la grabacion de una llamada sigue siendo solo para administradores.",
      },
    ],
  },
  {
    version: "0.73.1",
    date: "2026-09-04",
    title: {
      en: "Two sections were read and never counted",
      es: "Dos secciones se leian y no se contaban",
    },
    changes: [
      {
        en: "Two of the four sections of the page were never counted as read on a phone. The check asked whether a section filled half of ITSELF, and the About and How-it-works blocks are nearly twice the height of an iPhone screen: the most they could ever reach was 0.53, so they only counted when left almost perfectly centred. Measured on the live page with the Safari engine, a full read reported two sections instead of four. It now asks whether the section filled half the SCREEN, or half of itself when it is shorter than the screen, so both ends stay reachable. The funnel was saying people left early when they had read straight through.",
        es: "Dos de las cuatro secciones de la pagina no se contaban nunca como leidas en un movil. La comprobacion preguntaba si una seccion llenaba la mitad de SI MISMA, y los bloques de «Quienes somos» y «Como funciona» miden casi el doble que la pantalla de un iPhone: lo maximo que podian alcanzar era 0,53, asi que solo contaban si quedaban casi perfectamente centradas. Medido en la pagina viva con el motor de Safari, una lectura completa reportaba dos secciones en vez de cuatro. Ahora pregunta si la seccion lleno la mitad de la PANTALLA, o la mitad de si misma cuando es mas baja que la pantalla, para que ninguno de los dos extremos quede fuera de alcance. El embudo decia que la gente se iba antes cuando habia leido de principio a fin.",
      },
    ],
  },
  {
    version: "0.73.0",
    date: "2026-09-04",
    title: {
      en: "The landing page reports on itself",
      es: "La pagina publica informa de si misma",
    },
    changes: [
      {
        en:
          "Until now the only thing we knew about a visitor was the form they " +
          "sent. Everyone who read the page and left was invisible, so \"the " +
          "video brought a hundred people and two wrote\" and \"it brought two " +
          "and both wrote\" looked identical — and they call for opposite " +
          "decisions.",
        es:
          "Hasta ahora lo unico que sabiamos de una visita era el formulario " +
          "que enviaba. Quien leia la pagina y se iba era invisible, asi que " +
          "\"el video trajo cien personas y escribieron dos\" y \"trajo dos y " +
          "escribieron las dos\" se veian igual — y piden decisiones opuestas.",
      },
      {
        en:
          "The page now records which network sent each visit, the device, how " +
          "far people read, which sections they reached, taps on \"call\", and " +
          "whether the form was started and sent. A submission is joined to the " +
          "visit that produced it, so a lead can be traced back to where it " +
          "came from.",
        es:
          "La pagina registra ahora de que red viene cada visita, el " +
          "dispositivo, cuanto se lee, que secciones se alcanzan, los toques en " +
          "«llamar» y si el formulario se empezo y se envio. Un envio se une a " +
          "la visita que lo produjo, asi que un lead se puede rastrear hasta su " +
          "origen.",
      },
      {
        en:
          "No cookie, no identifier that outlives the tab, no stored IP address " +
          "and no raw browser fingerprint — the browser is reduced to a family " +
          "before anything is written. A visitor whose browser sends the Global " +
          "Privacy Control signal is not measured at all.",
        es:
          "Sin cookies, sin identificador que sobreviva a la pestana, sin " +
          "guardar direcciones IP y sin huella del navegador — se reduce a una " +
          "familia antes de escribir nada. A quien envia la senal de Global " +
          "Privacy Control no se le mide en absoluto.",
      },
    ],
  },
  {
    version: "0.72.0",
    date: "2026-09-04",
    title: {
      en: "The watermark check was reading the photograph",
      es: "La comprobación de la marca leía la fotografía",
    },
    changes: [
      {
        en: "A finished video was refused three times for \"the brand mark is not in the frame\" — and the mark was there. The check compared the corner of the frame against the whole logo file, half of which is transparent, so what it really measured was whether the photograph behind the logo happened to be dark. A dark picture scored 0.892 and a pale one 0.014, with the mark identically present in both. It now compares only the pixels the logo actually draws: the six videos this account has produced score between 0.981 and 0.994.",
        es: "Un vídeo terminado fue rechazado tres veces por «la marca no está en el cuadro» — y la marca estaba. La comprobación comparaba la esquina del cuadro con el fichero entero del logo, que es transparente por la mitad, así que lo que medía en realidad era si la fotografía de detrás era oscura. Una foto oscura puntuaba 0,892 y una clara 0,014, con la marca igual de presente en las dos. Ahora compara solo los píxeles que el logo dibuja de verdad: los seis vídeos que ha hecho esta cuenta puntúan entre 0,981 y 0,994.",
      },
      {
        en: "The queue no longer animates a render that is over. A piece whose video failed showed a spinner at \"Adding captions and the end card, 88%\" for hours with nothing running anywhere — the last thing the worker managed to report before it died. It now says the video could not be made, and offers to make it again.",
        es: "La cola ya no anima un montaje que ha terminado. Una pieza cuyo vídeo falló mostraba un indicador girando en «Añadiendo subtítulos y cierre, 88 %» durante horas sin que se estuviera haciendo nada — lo último que el obrero alcanzó a reportar antes de morir. Ahora dice que el vídeo no se pudo hacer, y ofrece rehacerlo.",
      },
      {
        en: "A piece whose render failed can be rebuilt. Until now the only button offered was Reject, so the only way out of a failed video was to throw away a script that was fine.",
        es: "Una pieza cuyo montaje falló se puede rehacer. Hasta ahora el único botón ofrecido era Rechazar, así que la única salida a un vídeo fallido era tirar un guion que estaba bien.",
      },
      {
        en: "A render that fails its own output check is no longer retried twice more. That failure gives the same answer every time, and each attempt pays for a new narration: the piece above spent three of them in seventy-one seconds. A provider outage is still retried, because that one can genuinely change.",
        es: "Un montaje que suspende su propia comprobación ya no se reintenta dos veces más. Ese fallo da la misma respuesta siempre, y cada intento paga una narración nueva: la pieza de arriba gastó tres en setenta y un segundos. Una caída de proveedor sí se sigue reintentando, porque esa sí puede cambiar.",
      },
    ],
  },
  {
    version: "0.71.1",
    date: "2026-09-03",
    title: {
      en: "The brokerage reads the same everywhere",
      es: "La brokerage se lee igual en todas partes",
    },
    changes: [
      {
        en: "The site and the videos identified the brokerage differently — the videos burn in \"Engel & Völkers Aspen\" and the page said \"Engel & Völkers\". Someone who watched a video and then opened the site read two different identifications. They match now.",
        es: "El sitio y los vídeos identificaban la brokerage de forma distinta — los vídeos llevan quemado «Engel & Völkers Aspen» y la página decía «Engel & Völkers». Quien veía un vídeo y luego abría el sitio leía dos identificaciones diferentes. Ahora coinciden.",
      },
      {
        en: "The staff link in the footer goes straight to the panel. It used to be prefetched and redirected across hostnames, which the browser blocks: the link worked by falling back, and left two errors in every visitor's console.",
        es: "El enlace de acceso del equipo en el pie va directo al panel. Antes se precargaba y se redirigía a otro dominio, cosa que el navegador bloquea: el enlace funcionaba de rebote y dejaba dos errores en la consola de cada visitante.",
      },
    ],
  },
  {
    version: "0.71.0",
    date: "2026-09-03",
    title: {
      en: "The site says whose it is",
      es: "El sitio dice de quién es",
    },
    changes: [
      {
        en: "The brand now leads the page: the header and the menu carry it above the advisors' names, the browser tab and the card people see when the link is shared open with it, the footer names it, and the first line of the hero introduces the advisors as part of it. Visitors arrive from the brand's own videos, and the page never said the brand's name.",
        es: "La marca encabeza la página: la cabecera y el menú la llevan encima de los nombres de los asesores, la pestaña del navegador y la tarjeta que se ve al compartir el enlace abren con ella, el pie la nombra y la primera frase del héroe presenta a los asesores como parte de ella. Los visitantes llegan desde los vídeos de la marca, y la página no decía su nombre en ningún sitio.",
      },
      {
        en: "Someone browsing with Reduce Motion switched on gets the hero film back. It follows their own scrolling rather than animating by itself, and it carries the page's opening copy; the decorative parallax and drifting headings stay off, which is what that setting is for.",
        es: "Quien navega con «Reducir movimiento» activado recupera la película del héroe: sigue a su propio scroll en vez de animarse sola, y es el texto de apertura de la página. El parallax decorativo y las derivas de los títulos siguen apagados, que es para lo que sirve ese ajuste.",
      },
    ],
  },
  {
    version: "0.70.0",
    date: "2026-09-03",
    title: {
      en: "The landing finishes becoming the v6 design",
      es: "La landing termina de ser el diseño v6",
    },
    changes: [
      {
        en: "On a phone the site has navigation again: a full-screen menu with the four destinations and a call button. Below 768px the header's links were hidden, so there was no way to reach Markets or About from a phone at all.",
        es: "En el teléfono el sitio vuelve a tener navegación: un menú a pantalla completa con los cuatro destinos y un botón de llamar. Por debajo de 768 px los enlaces de la cabecera estaban ocultos, así que desde un móvil no había forma de llegar a Mercados ni a Nosotros.",
      },
      {
        en: "The footer links the brand's own Instagram, YouTube and TikTok. Each icon appears only where that channel has been configured.",
        es: "El pie enlaza el Instagram, YouTube y TikTok de la marca. Cada icono aparece solo donde ese canal esté configurado.",
      },
      {
        en: "The hero film runs the design's own engine again. The playhead follows the scroll at two speeds instead of a rate recomputed every frame, sections appear as they enter the screen rather than a screen early, and the reveal blur is skipped on touch, where it costs the most and shows the least.",
        es: "La película del héroe vuelve a usar el motor del propio diseño. La cabeza lectora sigue al scroll a dos velocidades en vez de una tasa recalculada cada fotograma, las secciones aparecen al entrar en pantalla y no una pantalla antes, y el desenfoque se salta en pantallas táctiles, donde más cuesta y menos se nota.",
      },
      {
        en: "The film recovers its frame within the first pixels of scroll even where the browser refuses to pin it, and no longer resizes under the reader when a phone's toolbar folds mid-scroll.",
        es: "La película recupera su encuadre en los primeros píxeles de scroll incluso donde el navegador se niega a fijarla, y ya no se redimensiona bajo el lector cuando la barra del móvil se pliega a mitad de scroll.",
      },
    ],
  },
  {
    version: "0.69.0",
    date: "2026-09-03",
    title: {
      en: "The landing's hero becomes a scroll-driven film",
      es: "El héroe de la landing pasa a ser una película guiada por el scroll",
    },
    changes: [
      {
        en: "The house clip now stays pinned to the screen for several scrolls: scrolling down plays it, scrolling back rewinds it, and four captions take turns over it — the opening, who we are, how we work, and the consult with its two buttons — above a thin progress line. The header sits on the film. Nothing that carries weight moved: the real consult form, both languages and the staff login are as they were.",
        es: "El clip de la casa se queda fijo en pantalla durante varios desplazamientos: bajar lo reproduce, subir lo rebobina, y cuatro textos se turnan encima — la apertura, quiénes somos, cómo trabajamos y la consulta con sus dos botones — sobre una línea fina de progreso. La cabecera va sobre la película. Nada de lo que pesa se movió: el formulario real, los dos idiomas y el acceso del equipo siguen igual.",
      },
    ],
  },
  {
    version: "0.68.0",
    date: "2026-09-03",
    title: {
      en: "Every approved video now has a date",
      es: "Cada v\u00eddeo aprobado tiene ya una fecha",
    },
    changes: [
      {
        en: "Approved videos used to leave in the next few minutes, all at once — six posts went out in under two minutes. Now each one is handed to the platforms with a date: ONE PER DAY PER CHANNEL, at that channel's own best hour, so two videos never land on the same channel on the same day and the same video goes out at three different times of day. The Approved tab shows the date and a live countdown for each channel, in the agency's own timezone.",
        es: "Los v\u00eddeos aprobados sal\u00edan en los minutos siguientes, todos a la vez — seis publicaciones en menos de dos minutos. Ahora cada uno se entrega con fecha: UNO AL D\u00cdA POR CANAL, a la mejor hora de ese canal, as\u00ed que nunca caen dos v\u00eddeos el mismo d\u00eda en un canal y el mismo v\u00eddeo sale a tres horas distintas. La pesta\u00f1a de Aprobados ense\u00f1a la fecha y una cuenta atr\u00e1s por canal, en la zona horaria de la agencia.",
      },
      {
        en: "A new Published tab, with a link that opens the real post on YouTube, TikTok or Instagram. Until now a video vanished from the console the moment it succeeded, which is what happened to the first two that went live.",
        es: "Una pesta\u00f1a nueva, Publicados, con un enlace que abre la publicaci\u00f3n real en YouTube, TikTok o Instagram. Hasta ahora un v\u00eddeo desaparec\u00eda de la consola justo al publicarse, que es lo que pas\u00f3 con los dos primeros.",
      },
      {
        en: "A video waiting in the queue can no longer be edited or rejected: the platform is already holding a copy, and changing the text here would only make this screen disagree with what people will see.",
        es: "Un v\u00eddeo que espera en la cola ya no se puede editar ni rechazar: la plataforma tiene una copia, y cambiar el texto aqu\u00ed solo har\u00eda que esta pantalla dijera algo distinto de lo que la gente va a ver.",
      },
    ],
  },
  {
    version: "0.67.11",
    date: "2026-09-03",
    title: {
      en: "The bot token stops reaching the log",
      es: "El token del bot deja de llegar al registro",
    },
    changes: [
      {
        en: "The HTTP client writes the full request URL for every call it makes, and Telegram carries the bot token inside that URL, so the notice added in the previous version wrote the live credential into the server log the first time it worked. Those lines are now redacted as they are written — and auditing that fix turned up a second key travelling the same way, in the query string of the lead-discovery search, which was live. Both are covered. They are redacted, not dropped: the request line is how we know a request actually went out.",
        es: "El cliente HTTP escribe la URL completa de cada petici\u00f3n que hace, y Telegram lleva el token del bot dentro de esa URL, as\u00ed que el aviso de la versi\u00f3n anterior escribi\u00f3 la credencial viva en el registro del servidor la primera vez que funcion\u00f3. Esas l\u00edneas salen ya tachadas — y al auditar ese arreglo apareci\u00f3 una segunda clave viajando igual, en la query de la b\u00fasqueda de captaci\u00f3n, y estaba viva. Las dos quedan cubiertas. Tachadas, no borradas: la l\u00ednea de la petici\u00f3n es c\u00f3mo sabemos que una petici\u00f3n sali\u00f3 de verdad.",
      },
    ],
  },
  {
    version: "0.67.10",
    date: "2026-09-03",
    title: {
      en: "A doorbell for the approval queue",
      es: "Un timbre para la cola de aprobaci\u00f3n",
    },
    changes: [
      {
        en: "A Telegram message arrives the moment a video becomes approvable. The machine produces on its own and the human gate had no bell — four pieces had piled up waiting while everything depended on somebody remembering to open the console. The message carries a link, never the script: it should send you to watch the video, not let you approve it from a phone without having seen it.",
        es: "Llega un mensaje de Telegram en cuanto un v\u00eddeo puede aprobarse. La m\u00e1quina produce sola y la puerta humana no ten\u00eda timbre — se hab\u00edan apilado cuatro piezas esperando mientras todo depend\u00eda de que alguien se acordara de entrar. El mensaje lleva un enlace, nunca el guion: debe mandarte a ver el v\u00eddeo, no dejarte aprobarlo desde el m\u00f3vil sin haberlo visto.",
      },
    ],
  },
  {
    version: "0.67.9",
    date: "2026-09-03",
    title: {
      en: "The video invites you to the site out loud",
      es: "El v\u00eddeo invita a la web en voz alta",
    },
    changes: [
      {
        en: "Generated videos now end with the narrator inviting the viewer to the site, at the same moment the address appears on screen. Three sign-offs rotate so the channel does not end identically every day, and they are written by hand rather than by the model — a closing line invented daily is one that eventually promises more than we deliver.",
        es: "Los v\u00eddeos generados terminan ahora con el locutor invitando a visitar la web, en el mismo momento en que la direcci\u00f3n aparece en pantalla. Rotan tres cierres para que el canal no acabe igual todos los d\u00edas, y est\u00e1n escritos a mano y no por el modelo — un cierre inventado cada d\u00eda acaba prometiendo m\u00e1s de lo que cumplimos.",
      },
    ],
  },
  {
    version: "0.67.8",
    date: "2026-09-03",
    title: {
      en: "The queue says what is actually happening",
      es: "La cola dice lo que est\u00e1 pasando de verdad",
    },
    changes: [
      {
        en: "“The video is still being made” was shown whether the job was queued, being worked on, or waiting for the render machine's working hours — three different situations behind one spinner. The queue now names which one it is, with a progress bar the worker actually fills in as it narrates, finds pictures and assembles.",
        es: "«El v\u00eddeo se est\u00e1 haciendo» sal\u00eda igual si el trabajo estaba en cola, en marcha, o esperando al horario de la m\u00e1quina de montaje — tres situaciones distintas tras el mismo giro. Ahora la cola dice cu\u00e1l es, con una barra que el obrero rellena de verdad mientras narra, busca im\u00e1genes y monta.",
      },
    ],
  },
  {
    version: "0.67.7",
    date: "2026-09-03",
    title: {
      en: "Make the video again",
      es: "Rehacer el v\u00eddeo",
    },
    changes: [
      {
        en: "A generated piece can be rebuilt from its own script, so a video made before a change to the design can be made again with it. It costs one narration; the pictures are reused from the cache. Filmed clips are never rebuilt — their file is the only copy of what was filmed.",
        es: "Una pieza generada se puede volver a montar desde su propio guion, as\u00ed que un v\u00eddeo hecho antes de un cambio de dise\u00f1o puede rehacerse con \u00e9l. Cuesta una narraci\u00f3n; las im\u00e1genes se reutilizan de la cach\u00e9. Los clips grabados nunca se rehacen — su fichero es la \u00fanica copia de lo que se film\u00f3.",
      },
    ],
  },
  {
    version: "0.67.6",
    date: "2026-09-02",
    title: {
      en: "You cannot approve a video that does not exist yet",
      es: "No se puede aprobar un v\u00eddeo que a\u00fan no existe",
    },
    changes: [
      {
        en: "A generated piece appeared in the queue as soon as its text was clean — with an Approve button beside a script whose video was still rendering. Approving there left the piece approved and permanently empty: the render could no longer attach the file. The queue now says the video is still being made, and offers the button when there is something to watch.",
        es: "Una pieza generada aparec\u00eda en la cola en cuanto su texto estaba limpio — con el bot\u00f3n de aprobar al lado de un guion cuyo v\u00eddeo a\u00fan se montaba. Aprobar ah\u00ed dejaba la pieza aprobada y vac\u00eda para siempre: el montaje ya no pod\u00eda adjuntar el fichero. Ahora la cola avisa de que el v\u00eddeo se est\u00e1 haciendo y ofrece el bot\u00f3n cuando hay algo que ver.",
      },
    ],
  },
  {
    version: "0.67.5",
    date: "2026-09-02",
    title: {
      en: "A post that waits in someone else's queue is not published",
      es: "Un post esperando en la cola de otro no est\u00e1 publicado",
    },
    changes: [
      {
        en: "Posts now state explicitly that they need no approval inside Buffer. The field is required by Buffer's schema and we were relying on its default — had that default been \"yes\", a post would have sat in Buffer's own queue while this system recorded it as published.",
        es: "Los posts declaran expl\u00edcitamente que no necesitan aprobaci\u00f3n dentro de Buffer. El campo es obligatorio en su esquema y depend\u00edamos de su valor por defecto — si ese defecto hubiera sido «sí», el post se habr\u00eda quedado en la cola de Buffer mientras este sistema lo daba por publicado.",
      },
    ],
  },
  {
    version: "0.67.4",
    date: "2026-08-31",
    title: {
      en: "What the first real post taught us",
      es: "Lo que ense\u00f1\u00f3 la primera publicaci\u00f3n real",
    },
    changes: [
      {
        en: "The video link now answers a HEAD request. Buffer checks the media that way before downloading it, got a 405, and refused the post saying the video could not be read — pointing at everything except the cause.",
        es: "El enlace del v\u00eddeo ya responde a una petici\u00f3n HEAD. Buffer comprueba as\u00ed el medio antes de descargarlo, recib\u00eda un 405 y rechazaba el post diciendo que no pod\u00eda leer el v\u00eddeo — se\u00f1alando a todo menos a la causa.",
      },
      {
        en: "YouTube posts carry a title and a category, and Instagram posts are published as reels. Both platforms refuse a post without them.",
        es: "Los posts de YouTube llevan t\u00edtulo y categor\u00eda, y los de Instagram se publican como reels. Las dos plataformas rechazan un post sin eso.",
      },
      {
        en: "The AI disclosure in the caption names the synthetic narration instead of claiming AI-generated visuals — every picture in these videos is a licensed photograph.",
        es: "El aviso de IA en el pie nombra la narraci\u00f3n sint\u00e9tica en vez de afirmar que hay im\u00e1genes generadas — cada foto de estos v\u00eddeos es una fotograf\u00eda con licencia.",
      },
    ],
  },
  {
    version: "0.67.3",
    date: "2026-08-30",
    title: {
      en: "Captions that read, and an ending that arrives",
      es: "Subt\u00edtulos que se leen, y un final que llega",
    },
    changes: [
      {
        en: "Captions are yellow with a heavy outline, and the word being spoken grows as it is said — white text disappears over a bright photograph, which is most of them.",
        es: "Los subt\u00edtulos van en amarillo con borde grueso, y la palabra que se pronuncia crece al decirse — el texto blanco desaparece sobre una foto clara, que son casi todas.",
      },
      {
        en: "Generated videos no longer stop before the script does. The pauses between scenes belonged to no scene, so the picture track came out shorter than the voice and the ending was cut off mid-sentence.",
        es: "Los v\u00eddeos generados ya no se paran antes que el guion. Las pausas entre escenas no pertenec\u00edan a ninguna, as\u00ed que la imagen sal\u00eda m\u00e1s corta que la voz y el final se cortaba a mitad de frase.",
      },
      {
        en: "A render whose picture track is shorter than its narration now fails with the reason, instead of shipping a video with the last words missing.",
        es: "Un montaje cuya imagen dure menos que la narraci\u00f3n ahora falla diciendo por qu\u00e9, en vez de entregar un v\u00eddeo sin las \u00faltimas palabras.",
      },
    ],
  },
  {
    version: "0.67.2",
    date: "2026-08-30",
    title: {
      en: "The first real script, and what it found",
      es: "El primer guion real, y lo que destap\u00f3",
    },
    changes: [
      {
        en: "“Single-family home” is a kind of house, not a description of people — the Fair Housing filter was holding drafts over the industry's own word for a detached home.",
        es: "«Single-family home» es un tipo de casa, no una descripci\u00f3n de personas — el filtro reten\u00eda borradores por la palabra que el sector usa para una vivienda unifamiliar.",
      },
      {
        en: "Content is made for your agency only. A second, unused organization on the installation was quietly getting a draft of its own every day.",
        es: "El contenido se hace solo para tu agencia. Una segunda organizaci\u00f3n sin uso estaba recibiendo su propio borrador cada d\u00eda.",
      },
    ],
  },
  {
    version: "0.67.1",
    date: "2026-08-30",
    title: {
      en: "The filter reads what the video says out loud",
      es: "El filtro lee lo que el v\u00eddeo dice en voz alta",
    },
    changes: [
      {
        en: "Fair Housing now covers the narration and the words burned on screen, not just the written text — and a finding against an image can no longer be cleared by editing a caption.",
        es: "Fair Housing cubre ahora la narraci\u00f3n y los r\u00f3tulos del v\u00eddeo, no solo el texto escrito — y un hallazgo contra una imagen ya no se borra editando un pie de foto.",
      },
      {
        en: "Prices written as “$1.2 million” are spoken correctly; before, they came out as “one point two dollars million”.",
        es: "Los precios escritos como «$1.2 million» se leen bien; antes sal\u00edan como «one point two dollars million».",
      },
    ],
  },
  {
    version: "0.67.0",
    date: "2026-08-30",
    title: {
      en: "Videos the system writes and narrates",
      es: "V\u00eddeos que el sistema escribe y narra",
    },
    changes: [
      {
        en: "A generated draft now comes with a shot list and a narration, and the video is built BEFORE it reaches you — so what you approve is the video itself, not a description of one.",
        es: "Un borrador generado trae ahora una lista de planos y una narraci\u00f3n, y el v\u00eddeo se construye ANTES de llegarte — as\u00ed lo que apruebas es el v\u00eddeo, no una descripci\u00f3n de uno.",
      },
      {
        en: "Fair Housing now applies to the pictures as well as the words: a prompt that would draw people is refused and the draft waits for an edit.",
        es: "Fair Housing se aplica ahora a las im\u00e1genes adem\u00e1s de a las palabras: una instrucci\u00f3n que dibujar\u00eda personas se rechaza y el borrador espera una correcci\u00f3n.",
      },
      {
        en: "Prices are spoken as words rather than spelled out digit by digit, and captions for a generated video are timed to the voice.",
        es: "Los precios se leen en palabras en vez de deletrearse cifra a cifra, y los subt\u00edtulos de un v\u00eddeo generado van sincronizados con la voz.",
      },
    ],
  },
  {
    version: "0.66.0",
    date: "2026-08-30",
    title: {
      en: "Clips come back with subtitles",
      es: "Los clips vuelven con subt\u00edtulos",
    },
    changes: [
      {
        en: "A clip you upload is now rendered on the machine with the video stack: captions timed to the voice, the brand mark, and the brokerage line burned into the last seconds. It comes back into the approval queue, where you still decide.",
        es: "Un clip que subes se procesa ahora en la m\u00e1quina que tiene el equipo de v\u00eddeo: subt\u00edtulos sincronizados con la voz, la marca, y la l\u00ednea de brokerage quemada en los \u00faltimos segundos. Vuelve a la cola de aprobaci\u00f3n, donde sigues decidiendo t\u00fa.",
      },
      {
        en: "If that machine stops answering while clips are waiting, we are told. A queue nobody is working looks exactly like a quiet queue, which is why it used to go unnoticed.",
        es: "Si esa m\u00e1quina deja de responder mientras hay clips esperando, nos avisa. Una cola que nadie trabaja se ve igual que una cola tranquila, y por eso antes pasaba desapercibido.",
      },
    ],
  },
  {
    version: "0.65.0",
    date: "2026-08-30",
    title: {
      en: "Approved videos can reach the channels",
      es: "Los v\u00eddeos aprobados ya pueden llegar a los canales",
    },
    changes: [
      {
        en: "A piece you approve can now be posted to YouTube, TikTok and Instagram through Buffer — one post per platform, recorded with the platform's own id so nothing is ever posted twice.",
        es: "Una pieza que apruebes ya puede publicarse en YouTube, TikTok e Instagram v\u00eda Buffer — una publicaci\u00f3n por plataforma, registrada con el id de la propia plataforma para que nada se publique dos veces.",
      },
      {
        en: "Approval is re-checked at the moment of publishing, never at the moment of approving: a piece edited afterwards goes back to the queue instead of going out.",
        es: "La aprobaci\u00f3n se vuelve a comprobar en el momento de publicar, nunca en el de aprobar: una pieza editada despu\u00e9s vuelve a la cola en vez de salir.",
      },
      {
        en: "The console now says whether publishing is switched on for this installation, instead of saying it does not exist.",
        es: "La consola ahora dice si la publicaci\u00f3n est\u00e1 activada en esta instalaci\u00f3n, en vez de decir que no existe.",
      },
    ],
  },
  {
    version: "0.64.2",
    date: "2026-08-28",
    title: {
      en: "The portrait, properly framed",
      es: "El retrato, bien encuadrado",
    },
    changes: [
      {
        en: "The parallax zoom was cropping the top of the team portrait; the crop now anchors near the top of the frame and the zoom is gentler.",
        es: "El zoom del parallax recortaba la parte alta del retrato del equipo; el encuadre ancla ahora cerca del borde superior y el zoom es m\u00e1s suave.",
      },
    ],
  },
  {
    version: "0.64.1",
    date: "2026-08-28",
    title: {
      en: "The landing moves",
      es: "La landing se mueve",
    },
    changes: [
      {
        en: "The public page gained the design's scroll choreography: the house rises and its film scrubs as you scroll, sections reveal as they enter, and the three markets became a draggable rail.",
        es: "La p\u00e1gina p\u00fablica gan\u00f3 la coreograf\u00eda del dise\u00f1o: la casa sube y su v\u00eddeo avanza con el scroll, las secciones aparecen al entrar, y los tres mercados son un carril arrastrable.",
      },
    ],
  },
  {
    version: "0.64.0",
    date: "2026-08-28",
    title: {
      en: "The Denver Home Story landing",
      es: "La landing de Denver Home Story",
    },
    changes: [
      {
        en: "The public page moved to its final design: cinematic hero, the two of you, how we work, three markets, and the consult form on a dark panel.",
        es: "La p\u00e1gina p\u00fablica pasa a su dise\u00f1o final: h\u00e9roe cinematogr\u00e1fico, nosotros dos, c\u00f3mo trabajamos, tres mercados y el formulario en panel oscuro.",
      },
      {
        en: "Every form submission now emails the booking contact with the lead's details, so the call-back promise has somebody behind it.",
        es: "Cada env\u00edo del formulario manda un correo al contacto de reservas con los datos del lead: la promesa de llamada tiene ya a alguien detr\u00e1s.",
      },
      {
        en: "While appointments are arranged personally, the assistant no longer offers times by chat or phone — it promises a call back within a few hours instead.",
        es: "Mientras las citas se cuadran en persona, la asistente ya no ofrece horas por chat ni por tel\u00e9fono: promete una llamada en las pr\u00f3ximas horas.",
      },
    ],
  },
  {
    version: "0.63.1",
    date: "2026-08-28",
    title: {
      en: "Real calendar mode, safely",
      es: "Calendario real, sin minas",
    },
    changes: [
      {
        en: "Booking confirmations from the calendar now reach clients in English. They were set to Spanish.",
        es: "Las confirmaciones del calendario llegan ya al cliente en ingl\u00e9s. Estaban en espa\u00f1ol.",
      },
      {
        en: "Opening My availability no longer affects what callers are offered: a calendar only starts deciding hours after you actually save some. Clearing all your hours turns it back off.",
        es: "Abrir Mi disponibilidad ya no afecta a lo que se ofrece: un calendario solo decide horas despu\u00e9s de que guardes alguna. Vaciar todas tus horas lo apaga de nuevo.",
      },
    ],
  },
  {
    version: "0.63.0",
    date: "2026-08-28",
    title: {
      en: "Your own hours decide what clients are offered",
      es: "Tu horario decide lo que se ofrece a los clientes",
    },
    changes: [
      {
        en: "New page, Availability: each of you sets when you can be booked, day by day, for each kind of appointment — property showing, home valuation, consultation call, open house. It is yours: nobody else can change your hours, and the page never asks who you are because it takes that from your sign-in.",
        es: "Nueva p\u00e1gina, Disponibilidad: cada uno fija cu\u00e1ndo se le puede reservar, d\u00eda a d\u00eda, para cada tipo de cita — visita a propiedad, valoraci\u00f3n de vivienda, llamada de consulta y jornada de puertas abiertas. Es tuya: nadie m\u00e1s puede cambiar tus horas, y la p\u00e1gina no te pregunta qui\u00e9n eres porque lo toma de tu sesi\u00f3n.",
      },
      {
        en: "The assistant now quotes those hours, by phone and by message alike, instead of a single agency-wide timetable. Before this, the hours it offered came from a fixed list that nobody had chosen.",
        es: "El asistente cita ya ese horario, tanto por tel\u00e9fono como por mensaje, en vez de un \u00fanico horario para toda la agencia. Antes, las horas que ofrec\u00eda sal\u00edan de una lista fija que nadie hab\u00eda elegido.",
      },
      {
        en: "Someone asking what their house is worth now books a home valuation, not a buyer\u2019s showing. It is a different meeting, of a different length, and until now it went into the diary as the wrong one.",
        es: "Quien pregunta cu\u00e1nto vale su casa reserva ya una valoraci\u00f3n, no una visita de comprador. Es otra reuni\u00f3n, de otra duraci\u00f3n, y hasta ahora entraba en la agenda como la equivocada.",
      },
      {
        en: "Each appointment now records what kind it is and whose it is. With one agent working that changes nothing you can see; it is what lets a second agent join without the two of you being offered each other\u2019s hours.",
        es: "Cada cita registra ya de qu\u00e9 tipo es y de qui\u00e9n es. Con un solo agente no se nota; es lo que permite que entre un segundo sin que se os ofrezcan las horas del otro.",
      },
    ],
  },
  {
    version: "0.62.0",
    date: "2026-08-27",
    title: {
      en: "Cancelling an appointment now tells the people",
      es: "Cancelar una cita ahora avisa a las personas",
    },
    changes: [
      {
        en: "Cancelling a visit now emails the client and you, with a calendar file that REMOVES the appointment from your calendar instead of leaving it standing. Until now the cancellation was recorded here and nobody was told — both of you would still have shown up.",
        es: "Cancelar una visita env\u00eda ya un correo al cliente y a usted, con un fichero de calendario que RETIRA la cita de su calendario en vez de dejarla en pie. Hasta ahora la cancelaci\u00f3n se anotaba aqu\u00ed y no se enteraba nadie — los dos se habr\u00edan presentado.",
      },
      {
        en: "A phone call now reads in the order it happened. The whole transcript is written when the caller hangs up, so every turn shared one timestamp and the file could show the answer above the question.",
        es: "Una llamada se lee ya en el orden en que ocurri\u00f3. La transcripci\u00f3n entera se escribe al colgar, as\u00ed que todos los turnos compart\u00edan una marca de tiempo y el expediente pod\u00eda mostrar la respuesta encima de la pregunta.",
      },
      {
        en: "An appointment booked by phone now carries the name the caller gave for it, so the calendar stops showing an older name kept on that phone number. Their file is left as it is: a name you corrected by hand is not overwritten by a transcription.",
        es: "Una cita reservada por tel\u00e9fono lleva ya el nombre que dio quien llam\u00f3, as\u00ed que el calendario deja de mostrar un nombre antiguo guardado para ese tel\u00e9fono. Su ficha se respeta: un nombre que usted corrigi\u00f3 a mano no lo pisa una transcripci\u00f3n.",
      },
    ],
  },
  {
    version: "0.61.0",
    date: "2026-08-27",
    title: {
      en: "Your clients see your brand, not ours",
      es: "Sus clientes ven su marca, no la nuestra",
    },
    changes: [
      {
        en: "The phone assistant now introduces herself as Clara, Natalia and Robbie\u2019s assistant at Denver Home Story. If a caller asks whether she is a person, she says plainly that she is an AI assistant — she will never deny it or dodge the question, and she will tell them who they will actually meet.",
        es: "La asistente telef\u00f3nica se presenta ya como Clara, la asistente de Natalia y Robbie en Denver Home Story. Si quien llama pregunta si es una persona, responde con claridad que es una asistente de IA — nunca lo niega ni esquiva la pregunta, y dice qui\u00e9n le atender\u00e1 en persona.",
      },
      {
        en: "Your public website and your working panel are now separated by address, ready for the day your own domain goes live: the brand site will answer only the pages your clients should see, and the internal pages — including the one that describes the software behind this service — stay on the working address. Nothing changes until the domain moves.",
        es: "Su web p\u00fablica y su panel de trabajo quedan separados por direcci\u00f3n, listos para el d\u00eda que su dominio propio entre en servicio: la web de marca responder\u00e1 solo las p\u00e1ginas que sus clientes deben ver, y las internas — incluida la que describe el software que hay detr\u00e1s — se quedan en la direcci\u00f3n de trabajo. Nada cambia hasta que el dominio se mueva.",
      },
    ],
  },
  {
    version: "0.60.0",
    date: "2026-08-27",
    title: {
      en: "Nothing about an appointment goes unrecorded",
      es: "De una cita no se pierde ya ning\u00fan paso",
    },
    changes: [
      {
        en: "The appointment invitation now appears in the client\u2019s conversation, and so does the copy you receive — marked as an internal note, so you can see at a glance that you were told and when, without mistaking it for something the client read.",
        es: "La invitaci\u00f3n de la cita aparece ya en la conversaci\u00f3n del cliente, y tambi\u00e9n la copia que recibe usted — marcada como nota interna, para que vea de un vistazo que se le avis\u00f3 y cu\u00e1ndo, sin confundirla con algo que el cliente haya le\u00eddo.",
      },
      {
        en: "Each lead\u2019s card now shows where they came from — the campaign, video or page that first brought them. That was being recorded already and could not be read anywhere.",
        es: "La ficha de cada lead muestra ya de d\u00f3nde vino: la campa\u00f1a, el v\u00eddeo o la p\u00e1gina que lo trajo la PRIMERA vez. Eso ya se guardaba y no pod\u00eda leerse en ning\u00fan sitio.",
      },
    ],
  },
  {
    version: "0.59.0",
    date: "2026-08-27",
    title: {
      en: "The videos now talk to sellers",
      es: "Los v\u00eddeos hablan ya a quien vende",
    },
    changes: [
      {
        en: "The topics the studio writes about now speak to people thinking of selling their home. The rotation was 6 buyer topics against 1 seller one, so the videos would have built the wrong audience: five seller topics were added — what decides a home\u2019s value today, what is worth fixing before listing, what selling really costs, why pricing high backfires, and selling and buying at the same time — and three existing ones were rewritten to speak from both sides.",
        es: "Los temas sobre los que escribe el estudio hablan ya a quien est\u00e1 pensando en vender su casa. La rotaci\u00f3n era de 6 temas de comprador contra 1 de vendedor, as\u00ed que los v\u00eddeos habr\u00edan construido el p\u00fablico equivocado: se a\u00f1adieron cinco temas de vendedor — qu\u00e9 decide el valor de una casa hoy, qu\u00e9 merece la pena arreglar antes de listar, lo que cuesta vender de verdad, por qu\u00e9 poner un precio alto sale caro, y vender y comprar a la vez — y tres existentes se reescribieron para hablar desde los dos lados.",
      },
      {
        en: "Each video\u2019s caption can now end with a link to your website. It stays off until the address is configured: a link to a site that is not live yet is worse than no link.",
        es: "El pie de cada v\u00eddeo puede terminar ya con un enlace a su web. Queda apagado hasta que la direcci\u00f3n est\u00e9 configurada: un enlace a un sitio que a\u00fan no est\u00e1 vivo es peor que ninguno.",
      },
    ],
  },
  {
    version: "0.58.1",
    date: "2026-08-27",
    title: {
      en: "A new agency now starts in English",
      es: "Una agencia nueva empieza ya en ingl\u00e9s",
    },
    changes: [
      {
        en: "An agency created from now on writes to its clients in English by default, and still switches to Spanish for a client who writes in Spanish. The default was the wrong way round — it did not affect this agency, whose languages were set by hand, but any agency added later would have introduced itself in Spanish to English-speaking clients.",
        es: "Una agencia creada a partir de ahora escribe a sus clientes en ingl\u00e9s por defecto, y sigue cambiando a espa\u00f1ol con quien escriba en espa\u00f1ol. El valor por defecto estaba al rev\u00e9s — no afectaba a esta agencia, cuyos idiomas se pusieron a mano, pero cualquier agencia dada de alta despu\u00e9s se habr\u00eda presentado en espa\u00f1ol a clientes de habla inglesa.",
      },
    ],
  },
  {
    version: "0.58.0",
    date: "2026-08-27",
    title: {
      en: "Appointments that reach a real calendar",
      es: "Citas que llegan a un calendario de verdad",
    },
    changes: [
      {
        en: "Appointments now reach a real calendar. Booking a visit — from the website, from the dashboard, or by phone with the assistant — sends a calendar invitation by email to the client and to you, with the file that adds it to your calendar in one click. Until now a booking existed only inside this dashboard: the assistant told callers out loud that their visit was confirmed and no calendar anywhere was told.",
        es: "Las citas llegan ya a un calendario de verdad. Al agendar una visita — desde la web, desde el panel, o por tel\u00e9fono con el asistente — se env\u00eda una invitaci\u00f3n por correo al cliente y a usted, con el archivo que la a\u00f1ade a su calendario en un clic. Hasta ahora la cita exist\u00eda solo dentro de este panel: el asistente le dec\u00eda al que llamaba, en voz alta, que su visita quedaba confirmada, y ning\u00fan calendario se enteraba.",
      },
      {
        en: "Your copy of the invitation carries who you are about to meet: name, phone, email and what they asked for, so you walk into the visit informed without opening the dashboard.",
        es: "Su copia de la invitaci\u00f3n lleva a qui\u00e9n va a ver: nombre, tel\u00e9fono, correo y qu\u00e9 pidi\u00f3, para que llegue a la visita informada sin abrir el panel.",
      },
      {
        en: "The public form now asks for an email address. Text messages are not being delivered by the US carriers until the number completes its A2P registration, so a lead who left only a phone number could not be answered by any automatic channel. Asking for the address while the person is still on the page is better than accepting the enquiry and going quiet.",
        es: "El formulario p\u00fablico pide ahora una direcci\u00f3n de correo. Los mensajes de texto no los est\u00e1n entregando las operadoras de EE.UU. hasta que el n\u00famero complete su registro A2P, as\u00ed que un lead que dejaba solo el tel\u00e9fono no pod\u00eda ser atendido por ning\u00fan canal autom\u00e1tico. Pedir la direcci\u00f3n mientras la persona sigue en la p\u00e1gina es mejor que aceptar la consulta y quedarse callados.",
      },
    ],
  },
  {
    version: "0.57.0",
    date: "2026-08-27",
    title: {
      en: "Your markets on the public page, and backups that were never there",
      es: "Sus mercados en la p\u00e1gina p\u00fablica, y copias de seguridad que no exist\u00edan",
    },
    changes: [
      {
        en: "Your public page now shows the three markets you actually work — Aspen & Snowmass, the Roaring Fork Valley and the Denver metro — each with a photograph. It was the one part of the design that had never been built, and it is the part that answers the question someone arriving from a video is asking: do these people work where I am?",
        es: "Su p\u00e1gina p\u00fablica muestra ya los tres mercados en los que trabajan — Aspen y Snowmass, el Roaring Fork Valley y el \u00e1rea metropolitana de Denver — cada uno con su fotograf\u00eda. Era la \u00fanica parte del dise\u00f1o que nunca se hab\u00eda construido, y es la que responde a lo que se pregunta quien llega desde un v\u00eddeo: \u00bfestas personas trabajan donde yo estoy?",
      },
      {
        en: "Your database is backed up every night, and the backup is copied to a second machine. Until today there was none of any kind — not one copy of your leads or your conversations anywhere. Each backup is checked by actually restoring it and counting what comes back, because a file that has never been read back is a hope, not a backup.",
        es: "Su base de datos se respalda cada noche, y la copia se lleva a una segunda m\u00e1quina. Hasta hoy no hab\u00eda ninguna — ni una sola copia de sus leads ni de sus conversaciones en ning\u00fan sitio. Cada copia se comprueba restaur\u00e1ndola de verdad y contando lo que vuelve, porque un fichero que nadie ha le\u00eddo nunca es una esperanza, no un respaldo.",
      },
      {
        en: "Sending text messages can now use a dedicated key instead of your master Twilio password. They used to be the same value, so one leak would have handed over both the ability to send messages at your expense and the ability to forge incoming ones. They are separate now, and either can be replaced without disturbing the other.",
        es: "El env\u00edo de mensajes de texto puede usar ya una clave dedicada en vez de la contrase\u00f1a maestra de su cuenta de Twilio. Antes eran el mismo valor, as\u00ed que una sola filtraci\u00f3n entregaba a la vez la capacidad de enviar mensajes a su costa y la de falsificar los entrantes. Ahora est\u00e1n separados, y cualquiera de los dos se puede sustituir sin tocar el otro.",
      },
    ],
  },
  {
    version: "0.56.0",
    date: "2026-08-26",
    title: {
      en: "Fair Housing on every reply, and a menu that fits your tablet",
      es: "Fair Housing en cada respuesta, y un men\u00fa que cabe en su tableta",
    },
    changes: [
      {
        en: "Every message we generate for a lead — the AI replies and the automatic follow-ups, including your agency name where it appears in them — is now screened for Fair Housing language on its way out, and anything flagged is recorded beside the message and raised with us. It does not delay or block anything. Two limits, said plainly: it catches specific prohibited phrases rather than every possible way of implying one, and what YOU type yourself in a conversation is your own words and is not screened. It is a floor, not a ceiling — your judgement still matters most.",
        es: "Cada mensaje que generamos para un lead — las respuestas de la IA y los seguimientos autom\u00e1ticos, incluido el nombre de su agencia donde aparece en ellos — se revisa ahora en busca de lenguaje contrario a Fair Housing antes de salir, y lo se\u00f1alado queda registrado junto al mensaje y nos llega. No retrasa ni bloquea nada. Dos l\u00edmites, dichos claro: detecta frases prohibidas concretas, no toda forma posible de insinuarlas, y lo que usted escribe de su pu\u00f1o y letra en una conversaci\u00f3n son sus palabras y no se revisa. Es un suelo, no un techo — su criterio sigue siendo lo que m\u00e1s cuenta.",
      },
      {
        en: "A pasted timezone no longer files an appointment six hours early. A space copied along with \"America/Denver\" used to store a 10 AM showing at 4 AM, answer \"created\", and say nothing. The same fault was fixed on the phone assistant, on the availability list and in the times we quote by text.",
        es: "Una zona horaria pegada ya no registra una cita seis horas antes. Un espacio copiado junto a \"America/Denver\" guardaba una visita de las 10:00 a las 04:00, respond\u00eda \"creada\" y no dec\u00eda nada. El mismo fallo estaba en el asistente telef\u00f3nico, en la lista de horas libres y en las horas que ofrecemos por mensaje.",
      },
      {
        en: "The dashboard tells you a clip is too big BEFORE it uploads it, instead of after several minutes of mobile data. The limit is now 95 MB and it is shown next to the upload button. Filming in 1080p instead of 4K keeps a clip well under it.",
        es: "El panel le avisa de que un clip es demasiado grande ANTES de subirlo, en vez de despu\u00e9s de varios minutos de datos m\u00f3viles. El l\u00edmite es ahora de 95 MB y se muestra junto al bot\u00f3n de subir. Grabar en 1080p en vez de 4K deja el clip holgadamente por debajo.",
      },
      {
        en: "The menu works on a tablet. Between a phone and a wide screen the links used to run off the edge; the ones that do not fit now sit behind a \"More\" button. The call console is finally reachable from a phone — it was in no phone menu at all.",
        es: "El men\u00fa funciona en tableta. Entre un tel\u00e9fono y una pantalla ancha los enlaces se sal\u00edan del borde; los que no caben est\u00e1n ahora tras un bot\u00f3n «M\u00e1s». La consola de llamadas por fin se alcanza desde el m\u00f3vil — no estaba en ning\u00fan men\u00fa de tel\u00e9fono.",
      },
      {
        en: "Text you type into settings, events and drafts is trimmed of stray spaces, so an agency name saved as \"Ashly \" stops greeting leads as \"assistant at Ashly .\"",
        es: "El texto que escribe en ajustes, eventos y borradores se limpia de espacios sueltos, para que un nombre guardado como \"Ashly \" deje de saludar a los leads como \"asistente de Ashly .\"",
      },
    ],
  },
  {
    version: "0.55.1",
    date: "2026-08-26",
    title: {
      en: "A correction: the real upload size",
      es: "Una correcci\u00f3n: el tama\u00f1o real de subida",
    },
    changes: [
      {
        en: "We said clips could be up to 500 MB. The real limit is about 100 MB: our own setting allowed 500, but the connection that serves this dashboard stops a larger upload before it ever reaches us. We measured it rather than assumed it, and corrected the earlier notes that carried the wrong figure. Filming in 1080p instead of 4K keeps a clip well under it.",
        es: "Dec\u00edamos que un clip pod\u00eda pesar hasta 500 MB. El l\u00edmite real es de unos 100 MB: nuestro propio ajuste permit\u00eda 500, pero la conexi\u00f3n que sirve este panel detiene una subida mayor antes de que nos llegue. Lo medimos en vez de suponerlo, y corregimos las notas anteriores que llevaban la cifra equivocada. Grabar en 1080p en vez de 4K deja el clip holgadamente por debajo.",
      },
    ],
  },
  {
    version: "0.55.0",
    date: "2026-08-26",
    title: {
      en: "The Content Studio, where you can find it",
      es: "El Estudio de Contenido, donde se encuentra",
    },
    changes: [
      {
        en: "Content has its own page and its own place in the menu — on the phone too, which is where a clip is filmed. It used to sit at the bottom of “Today” under the call console, so the queue that decides what gets published was built, working, and effectively invisible.",
        es: "Contenido tiene p\u00e1gina propia y sitio propio en el men\u00fa — tambi\u00e9n en el m\u00f3vil, que es donde se graba un clip. Antes viv\u00eda al fondo de «Hoy» bajo la consola de llamadas, as\u00ed que la cola que decide qu\u00e9 se publica estaba construida, funcionando, y era invisible en la pr\u00e1ctica.",
      },
      {
        en: "Upload a clip straight from your phone, with a progress bar — a video takes minutes on mobile data, and a page with no progress looks frozen. Up to about 100 MB per clip, streamed to disk rather than held in memory, and the clip lands in Drafts ready for you to submit it. 4K video reaches that size quickly, so film in 1080p.",
        es: "Sube un clip directamente desde el m\u00f3vil, con barra de progreso — un v\u00eddeo tarda minutos con datos m\u00f3viles, y una p\u00e1gina sin progreso parece colgada. Hasta unos 100 MB por clip, en streaming a disco en vez de en memoria, y el clip aparece en Borradores listo para enviarlo. El v\u00eddeo en 4K llega a ese tama\u00f1o enseguida, as\u00ed que grabe en 1080p.",
      },
      {
        en: "Your brokerage identification now has a field in Settings. It is required by Colorado on real-estate advertising and both the render and the publish gate refuse while it is empty — and until now the only way to set it was by hand in the database. It also survives an apostrophe: a brokerage called O\u2019Brien Realty would previously have stopped every queued clip from ever rendering.",
        es: "La identificaci\u00f3n de su brokerage tiene por fin un campo en Ajustes. Colorado la exige en publicidad inmobiliaria y tanto el render como la publicaci\u00f3n se niegan mientras est\u00e9 vac\u00eda — y hasta ahora la \u00fanica forma de ponerla era a mano en la base de datos. Adem\u00e1s ya sobrevive a un ap\u00f3strofo: una brokerage llamada O\u2019Brien Realty habr\u00eda impedido para siempre que se renderizara ning\u00fan clip en cola.",
      },
      {
        en: "An empty queue now says WHY it is empty, and an empty tab in a busy studio tells you where the work is instead of blaming the setup. Clips that could not be rendered show the reason on the card — the render had been recording it since v0.52 and nothing ever displayed it.",
        es: "Una cola vac\u00eda dice ahora POR QU\u00c9 est\u00e1 vac\u00eda, y una pesta\u00f1a vac\u00eda en un estudio con trabajo le dice d\u00f3nde est\u00e1 ese trabajo en vez de culpar a la configuraci\u00f3n. Los clips que no se pudieron renderizar muestran el motivo en la tarjeta — el render lo ven\u00eda anotando desde la v0.52 y no lo ense\u00f1aba nadie.",
      },
      {
        en: "Fixed: the booking confirmation address in Settings was editable and never saved. You typed it, the page said “Saved”, and the value silently disappeared — which meant a lead who left only a phone number could not be booked at all.",
        es: "Corregido: la direcci\u00f3n de confirmaci\u00f3n de reservas en Ajustes se pod\u00eda escribir y no se guardaba nunca. Usted la escrib\u00eda, la p\u00e1gina dec\u00eda «Guardado», y el valor desaparec\u00eda en silencio — lo que significaba que un lead que solo dej\u00f3 tel\u00e9fono no se pod\u00eda agendar.",
      },
    ],
  },
  {
    version: "0.54.4",
    date: "2026-08-25",
    title: {
      en: "An alert that never arrived does not count as told",
      es: "Un aviso que no llegó no cuenta como avisado",
    },
    changes: [
      {
        en: "An outside review found the same flaw in both watchmen: if the email failed to go out — a provider blip, a bad configuration — the system still marked the problem as reported. The next check saw nothing new and never mentioned it again. A fault could be spotted and then silently forgotten, which is the exact thing a watchman exists to prevent. Now nothing counts as told until the mail provider confirms it, and anything unconfirmed is tried again — with one deliberate exception: if no sender is configured at all, there is nobody a retry could reach, so it is recorded and said plainly in the log instead of looping.",
        es: "Una revisión externa encontró el mismo fallo en los dos vigilantes: si el correo no llegaba a salir —un tropiezo del proveedor, una configuración incompleta— el sistema daba el problema por comunicado igualmente. La comprobación siguiente no veía nada nuevo y no volvía a mencionarlo. Una avería podía detectarse y luego olvidarse en silencio, que es justo lo que un vigilante existe para impedir. Ahora nada cuenta como avisado hasta que el proveedor de correo lo confirma, y lo no confirmado se reintenta — con una excepci\u00f3n deliberada: si no hay remitente configurado, ning\u00fan reintento llegar\u00eda a nadie, as\u00ed que se registra y se dice claro en el log en vez de dar vueltas.",
      },
      {
        en: "That retry is deliberately capped. Left uncapped it would try every few minutes forever — and because a message that timed out has often already been delivered, those retries would be real duplicates spending the same email allowance your clients' replies use. A watchman is not allowed to take down what it watches.",
        es: "Ese reintento tiene tope a propósito. Sin él lo intentaría cada pocos minutos indefinidamente — y como un mensaje que expiró a menudo ya se entregó, esos reintentos serían duplicados reales gastando el mismo cupo de correo que usan las respuestas a tus clientes. Un vigilante no puede tumbar aquello que vigila.",
      },
      {
        en: "Also hardened along the way: the alert key no longer appears on the machine's process list, and the outside watchman — which had no automated tests at all — now has twelve — eleven of which run it for real, as a subprocess.",
        es: "Endurecido de paso: la clave de los avisos ya no aparece en la lista de procesos de la máquina, y el vigilante externo —que no tenía ninguna prueba automática— ahora tiene doce, once de ellas ejecutándolo de verdad como subproceso.",
      },
    ],
  },
  {
    version: "0.54.3",
    date: "2026-08-25",
    title: {
      en: "Now something is actually watching",
      es: "Ahora hay algo mirando de verdad",
    },
    changes: [
      {
        en: "The last release could tell you the backup AI was broken — but only when it started up, and only if you went looking. Now it re-checks every five minutes and emails you when the answer changes: one message when it breaks, naming the command that fixes it, and one when it recovers. It fires on a change, never on a schedule, because an alarm that repeats every five minutes is one you learn to ignore.",
        es: "La versión anterior podía decirte que la IA de respaldo estaba rota, pero solo al arrancar y solo si ibas a mirarlo. Ahora lo vuelve a comprobar cada cinco minutos y te escribe cuando la respuesta cambia: un correo al romperse, con el comando exacto que lo arregla, y otro al recuperarse. Avisa por cambio, nunca por reloj, porque una alarma que suena cada cinco minutos es una que se aprende a ignorar.",
      },
      {
        en: "It also watches the thing that actually costs you money: if a real client ever receives the canned \"someone will get back to you shortly\" instead of an answer, you hear about it. That is the difference between knowing you are at risk and knowing you were hit.",
        es: "También vigila lo que de verdad te cuesta dinero: si un cliente real llega a recibir el \"alguien te responderá en breve\" en vez de una respuesta, te enteras. Esa es la diferencia entre saber que estás en riesgo y saber que ya te pasó.",
      },
      {
        en: "And a second watchman lives on a different machine entirely, because a program cannot report its own death. If the server stops answering at all, that one tells you — after two failed checks, not one, so a routine deployment does not wake you up.",
        es: "Y un segundo vigía vive en otra máquina distinta, porque un programa no puede avisar de su propia muerte. Si el servidor deja de responder del todo, ese te avisa — tras dos comprobaciones fallidas, no una, para que un despliegue rutinario no te despierte.",
      },
    ],
  },
  {
    version: "0.54.2",
    date: "2026-08-24",
    title: {
      en: "The safety net that was not there",
      es: "La red de seguridad que no estaba",
    },
    changes: [
      {
        en: "When both paid AI providers fail at the same time, a third one runs on our own machine so your leads still get a real answer. It had been unreachable for twelve weeks, and the model it needs was not even downloaded — two separate faults, either one enough to kill it. Both are fixed. This is not hypothetical: on June 1st both paid providers hit their limits within the same minute, and that local model answered ten real conversations.",
        es: "Cuando los dos proveedores de IA de pago fallan a la vez, un tercero corre en nuestra propia máquina para que tus clientes reciban igualmente una respuesta de verdad. Llevaba doce semanas inalcanzable, y el modelo que necesita ni siquiera estaba descargado — dos averías distintas, cualquiera de ellas bastaba para matarlo. Las dos están arregladas. No es hipotético: el 1 de junio los dos de pago agotaron su límite en el mismo minuto, y ese modelo local respondió diez conversaciones reales.",
      },
      {
        en: "And so it cannot fail silently again: at startup the system now verifies that the safety net can actually answer — not just that the machine responds, but that the model it needs is really there — and publishes the result on the health endpoint. Declaring something enabled used to be taken as proof it worked. That is what let this hide for three months.",
        es: "Y para que no vuelva a fallar en silencio: al arrancar, el sistema comprueba que la red de seguridad puede responder de verdad — no solo que la máquina contesta, sino que el modelo que necesita está realmente ahí — y publica el resultado en el endpoint de salud. Antes, declarar algo activado se tomaba como prueba de que funcionaba. Eso es lo que dejó esto escondido tres meses.",
      },
    ],
  },
  {
    version: "0.54.1",
    date: "2026-08-20",
    title: {
      en: "Two gaps closed before they could open",
      es: "Dos huecos cerrados antes de poder abrirse",
    },
    changes: [
      {
        en: "First full audit of the Content Studio. Both findings were latent — the publisher does not exist yet, so neither was visible today — and closing them before it exists is what auditing is for. The watchdog over the future publisher trusted names (a publisher called anything but publish_* would have skipped the approval gate with everything green); it now classifies by what a function does, and everything that touches the wire must be declared or exempted with a reason.",
        es: "Primera auditor\u00eda completa del Estudio de Contenido. Los dos hallazgos eran latentes — el publicador a\u00fan no existe, as\u00ed que ninguno era visible hoy — y cerrarlos antes de que exista es para lo que se audita. La vigilancia del futuro publicador se fiaba de los nombres (un publicador llamado de otra forma habr\u00eda saltado la puerta de aprobaci\u00f3n con todo en verde); ahora clasifica por lo que la funci\u00f3n hace, y todo lo que toca la red debe estar declarado o exento con motivo.",
      },
      {
        en: "One agency could reference another's piece: the database's existence check does not pass through tenant isolation, so agency B could plant a publication record on a piece of agency A it cannot even read — blocking A from ever recording its own. The database itself now requires publication and piece to belong to the same agency. Plus: the Fair Housing filter learns \"kid-free\"/\"child-free\", and the counter repair pins its exact edges in tests.",
        es: "Una agencia pod\u00eda referenciar la pieza de otra: la comprobaci\u00f3n de existencia de la base de datos no pasa por el aislamiento entre agencias, as\u00ed que la agencia B pod\u00eda plantar un registro de publicaci\u00f3n sobre una pieza de la agencia A que ni siquiera puede leer — bloqueando que A registrara la suya. Ahora la base de datos misma exige que publicaci\u00f3n y pieza pertenezcan a la misma agencia. Adem\u00e1s: el filtro de vivienda justa aprende \"kid-free\"/\"child-free\", y la reparaci\u00f3n de contadores fija sus bordes exactos en pruebas.",
      },
    ],
  },
  {
    version: "0.54.0",
    date: "2026-08-20",
    title: {
      en: "Phone clips come out ready to publish",
      es: "El clip del móvil sale listo para publicar",
    },
    changes: [
      {
        en: "The Content Studio's first render lane: a clip filmed on the phone becomes a vertical 1080\u00d71920 video on its own — scaled over a blurred copy of itself, never cropped, because the agent framed the shot. And your brokerage identification is BURNED into the final seconds of the video itself: Colorado requires advertising to identify the brokerage, and burned pixels survive every platform's crops, mutes and re-encodes where a caption does not. Without a brokerage line in Settings, clips wait with the reason visible and render themselves the moment it is filled in.",
        es: "El primer carril de render del Estudio de Contenido: un clip grabado con el tel\u00e9fono se convierte solo en un v\u00eddeo vertical 1080\u00d71920 — escalado sobre una copia desenfocada de s\u00ed mismo, nunca recortado, porque el encuadre lo eligi\u00f3 el agente. Y la identificaci\u00f3n de su brokerage va QUEMADA en los segundos finales del propio v\u00eddeo: Colorado exige que la publicidad identifique la brokerage, y unos p\u00edxeles grabados sobreviven a los recortes, silencios y re-codificaciones de cada plataforma donde un pie de texto no. Sin l\u00ednea de brokerage en Ajustes, los clips esperan con el motivo visible y se renderizan solos en cuanto se rellena.",
      },
      {
        en: "The quality gate measures structure, never looks: there is a video stream, the duration is workable, the original's audio survived. The output is verified against the file that exists, not the command that ran — a render that claimed success but produced something else is a failed render. A corrupt clip fails visibly on its own row and never blocks the rest.",
        es: "La puerta de calidad mide estructura, nunca est\u00e9tica: que haya v\u00eddeo, que la duraci\u00f3n sea trabajable, que el audio del original siga en el resultado. La salida se verifica contra el archivo que existe, no contra el comando que corri\u00f3 — un render que dijo \u00e9xito pero produjo otra cosa es un render fallido. Un clip corrupto falla visible en su propia fila y nunca bloquea a los dem\u00e1s.",
      },
    ],
  },
  {
    version: "0.53.1",
    date: "2026-08-20",
    title: {
      en: "The repair of the counter our own fix poisoned",
      es: "La reparación del contador que nuestra propia corrección envenenó",
    },
    changes: [
      {
        en: "0.51.2 gave the consent fortnight its own counter, and its data migration copied the error-inflated total: a client held ONCE who sat through an outage arrived with the counter at 14, their second real hold became give-up number fifteen, and the whole sequence died two days after the viewing — the very defect that release fixed, resurrected by its own migration. The repair caps the counter at the days actually elapsed (holds happen at most once a day), so an honestly-held row keeps its exact count and a poisoned one gets its fortnight back. And this time the migration has tests that run it against data — which is precisely what was missing the first time.",
        es: "La 0.51.2 le dio contador propio a la quincena de permiso, y su migraci\u00f3n de datos copi\u00f3 el total inflado por errores: un cliente retenido UNA vez que atraves\u00f3 una aver\u00eda llegaba con el contador en 14, su segunda retenci\u00f3n real se convert\u00eda en la rendici\u00f3n n\u00famero quince, y la secuencia entera mor\u00eda dos d\u00edas despu\u00e9s de la visita — el mismo defecto que esa versi\u00f3n arreglaba, resucitado por su propia migraci\u00f3n. La reparaci\u00f3n acota el contador a los d\u00edas realmente transcurridos (las retenciones son como mucho una al d\u00eda): una fila retenida con honestidad conserva su cuenta exacta y una envenenada recupera su quincena. Y esta vez la migraci\u00f3n tiene pruebas que la ejecutan contra datos — justo lo que falt\u00f3 la primera vez.",
      },
      {
        en: "A transient error no longer pardons a stale message: its retry mark used to count as \"somebody decided to defer this\", so after a long outage the twin that had erred days ago went out 30 hours late while the clean one was cancelled. An error's mark buys its retry hour and nothing more. The error counter also measures one episode now, not a lifetime.",
        es: "Un error pasajero ya no indulta un mensaje rancio: su marca de reintento contaba como \"alguien decidi\u00f3 aplazar esto\", as\u00ed que tras una ca\u00edda larga el gemelo que err\u00f3 hace d\u00edas sal\u00eda 30 horas tarde mientras el limpio se cancelaba. La marca de un error compra su hora de reintento y nada m\u00e1s. El contador de errores adem\u00e1s mide ahora un episodio, no una vida.",
      },
      {
        en: "The watchdog over sending channels no longer trusts names: it only examined functions called send_*, so a new channel named anything else shipped with zero opt-out enforcement and everything green. It now classifies by what a function DOES, and all three escape shapes found across three audit rounds are caught.",
        es: "La vigilancia de canales de env\u00edo ya no se f\u00eda de los nombres: solo examinaba funciones llamadas send_*, as\u00ed que un canal nuevo con otro nombre entraba con cero control de bajas y todo en verde. Ahora clasifica por lo que la funci\u00f3n HACE, y las tres formas de fuga halladas en tres rondas de auditor\u00eda quedan cazadas.",
      },
    ],
  },
  {
    version: "0.53.0",
    date: "2026-08-20",
    title: {
      en: "The Content Studio writes drafts on its own",
      es: "El Estudio de Contenido escribe borradores solo",
    },
    changes: [
      {
        en: "Daily generated drafts — off by default, capped at 3 per day, and still publishing nothing: generated work lands, at most, in the console's approval queue. Topics rotate through the Denver questions every buyer and seller asks (inspections, offer to close, earnest money, pre-approval, reading the market), the language alternates between the ones your agency works in, and property listings are deliberately out until the MLS feed and image rights exist.",
        es: "Borradores generados a diario — apagado de f\u00e1brica, tope de 3 al d\u00eda, y sigue sin publicar nada: lo generado termina, como mucho, en la cola de aprobaci\u00f3n de la consola. Los temas rotan por las preguntas de Denver que todo comprador y vendedor hace (inspecci\u00f3n, de la oferta al cierre, dep\u00f3sito de seriedad, preaprobaci\u00f3n, leer el mercado), el idioma alterna entre los que trabaje su agencia, y las fichas de propiedades quedan fuera a prop\u00f3sito hasta tener feed MLS y derechos de imagen.",
      },
      {
        en: "The Fair Housing filter corrects the machine before it corrects anyone: a draft that comes out with forbidden phrasing gets exactly one rewrite with the phrases named, and if it comes back dirty it stays in Drafts wearing the findings for a person to edit. A flagged draft never walks itself into the queue.",
        es: "El filtro de vivienda justa corrige a la m\u00e1quina antes que a nadie: un borrador con frases prohibidas recibe exactamente una reescritura con las frases nombradas, y si reincide se queda en Borradores con los hallazgos puestos para que una persona lo edite. Un borrador marcado nunca entra solo en la cola.",
      },
    ],
  },
  {
    version: "0.52.0",
    date: "2026-08-20",
    title: {
      en: "Content Studio: the rail and the gate",
      es: "Estudio de Contenido: el carril y la puerta",
    },
    changes: [
      {
        en: "A new Content tab in the console: drafts, pieces awaiting approval, approved and rejected, with an inline editor and a player for clips. Nothing generates or publishes yet — this release deliberately builds the gate first: nothing can ever be published without a person approving it here, and the approval records who and when. Editing an approved piece sends it back to the queue, because the approval was of the old text.",
        es: "Nueva pesta\u00f1a Contenido en la consola: borradores, piezas por aprobar, aprobadas y rechazadas, con editor en l\u00ednea y reproductor para clips. Todav\u00eda no genera ni publica nada — esta versi\u00f3n construye primero la puerta, a prop\u00f3sito: nada puede publicarse sin que una persona lo apruebe aqu\u00ed, y la aprobaci\u00f3n registra qui\u00e9n y cu\u00e1ndo. Editar una pieza aprobada la devuelve a la cola: lo aprobado era el texto anterior.",
      },
      {
        en: "A deterministic Fair Housing filter, in English and Spanish. Over 90 phrases that cannot appear in housing advertising — \"perfect for families\", \"safe neighborhood\", \"good schools\" — are flagged as you write, on submit, and AGAIN at publish time. A draft with flagged phrases stays a draft, with the phrases named, until a person fixes them.",
        es: "Filtro de vivienda justa determinista, en ingl\u00e9s y espa\u00f1ol. M\u00e1s de 90 frases que no pueden aparecer en publicidad de vivienda — \"perfect for families\", \"barrio seguro\", \"good schools\" — se marcan al escribir, al enviar y OTRA VEZ al publicar. Un borrador con frases marcadas se queda en borrador, con las frases se\u00f1aladas, hasta que una persona las corrige.",
      },
      {
        en: "The gate that blocks publishing without a brokerage identification is live: Colorado requires advertising to identify the brokerage, and render + publish both refuse while it is empty. The upload endpoint for phone clips exists too (streamed, served only behind sign-in). This release is the enforcement rather than the door — reaching either one from the dashboard came later.",
        es: "La puerta que bloquea publicar sin identificaci\u00f3n de la brokerage ya funciona: Colorado exige que la publicidad la identifique, y tanto el render como la publicaci\u00f3n se niegan mientras est\u00e9 vac\u00eda. Tambi\u00e9n existe el endpoint para subir clips desde el m\u00f3vil (en streaming, solo tras iniciar sesi\u00f3n). Esta versi\u00f3n es la puerta, no la entrada: llegar a cualquiera de las dos desde el panel vino despu\u00e9s.",
      },
    ],
  },
  {
    version: "0.51.2",
    date: "2026-08-19",
    title: {
      en: "An hour of errors no longer kills a whole sequence",
      es: "Una hora de errores ya no mata una secuencia entera",
    },
    changes: [
      {
        en: "One counter was doing three jobs: the days we have waited for permission to write to a client, failures picking a channel, and delivery attempts. Only the first should ever exhaust the fortnight of retries — but any of the three spent it, and the error path left no \"try again later\" mark, so the message fell due again five minutes on. Thirteen passes of a one-hour outage burned thirteen days of grace; two ordinary passes later the sequence closed, and since 0.51.0 it closes entirely. A client who viewed a property on the 3rd received none of the three messages and the sequence was dead on the 5th. The fortnight now has its own counter and only a wait for permission can spend it.",
        es: "Un contador hac\u00eda tres trabajos: los d\u00edas esperando permiso para escribir a un cliente, los fallos al elegir canal, y los intentos de env\u00edo. Solo el primero debe agotar la quincena de reintentos — pero cualquiera la gastaba, y la rama de error no dejaba marca de \"reintentar luego\", as\u00ed que el mensaje volv\u00eda a vencer a los cinco minutos. Trece pasadas de una aver\u00eda de una hora agotaban trece d\u00edas de margen; dos pasadas despu\u00e9s la secuencia se cerraba, y desde la 0.51.0 se cierra entera. Un cliente que visit\u00f3 una propiedad el d\u00eda 3 no recib\u00eda ninguno de los tres mensajes y la secuencia mor\u00eda el d\u00eda 5. Ahora la quincena tiene contador propio y solo una espera de permiso puede gastarla.",
      },
      {
        en: "A follow-up with no viewing attached no longer reaches your other clients. The cascade looked for \"the rest of the messages about this viewing\"; on a call reminder, which has no viewing, that meant every call reminder in the account.",
        es: "Un seguimiento sin visita ya no alcanza a sus dem\u00e1s clientes. El cierre en cadena buscaba \"los dem\u00e1s mensajes de esta visita\"; en un recordatorio de llamada, que no tiene visita, eso significaba todos los recordatorios de llamada de la cuenta.",
      },
      {
        en: "Two ways of sending could slip past the opt-out safeguard — one common form of HTTP request it did not recognise, and anything outside one folder, which is exactly where the voice channel is going to live. Both are covered now.",
        es: "Dos formas de enviar pod\u00edan escaparse del control de bajas: una manera habitual de hacer una petici\u00f3n HTTP que no reconoc\u00eda, y cualquier cosa fuera de una carpeta concreta — justo donde va a vivir el canal de voz. Las dos quedan cubiertas.",
      },
    ],
  },
  {
    version: "0.51.1",
    date: "2026-08-19",
    title: {
      en: "Three guards that were not guarding",
      es: "Tres salvaguardas que no salvaguardaban",
    },
    changes: [
      {
        en: "Found by deleting each of yesterday's fixes and checking whether anything went red. None of these changes what you receive; all three change what we can promise you about what is already running.",
        es: "Encontrados borrando cada arreglo de ayer y comprobando si algo se pon\u00eda en rojo. Ninguno cambia lo que usted recibe; los tres cambian lo que podemos garantizarle sobre lo que ya est\u00e1 en marcha.",
      },
      {
        en: "A message already given up on could keep taking retries. When a whole sequence was closed, the messages that fell with it went back through the sending rules in the same pass and ended up marked \"retry tomorrow\" despite being closed — a record that contradicts itself, and the one the console reads.",
        es: "Un mensaje ya descartado pod\u00eda seguir acumulando reintentos. Al cerrar una secuencia entera, los mensajes que ca\u00edan con ella volv\u00edan a pasar por las reglas de env\u00edo en la misma pasada y quedaban marcados como \"reintentar ma\u00f1ana\" pese a estar cerrados — un registro que se contradice a s\u00ed mismo, y es el que lee la consola.",
      },
      {
        en: "The 30-day limit was anchored to nothing: it could be changed without any check noticing. We verified that by setting it to 114 days and watching everything stay green. It is now pinned to the number we publish here.",
        es: "El plazo de 30 d\u00edas no estaba anclado a nada: se pod\u00eda cambiar sin que ninguna comprobaci\u00f3n se enterara. Lo verificamos poni\u00e9ndolo en 114 d\u00edas y viendo que todo segu\u00eda en verde. Ahora est\u00e1 fijado al n\u00famero que publicamos aqu\u00ed.",
      },
    ],
  },
  {
    version: "0.51.0",
    date: "2026-08-19",
    title: {
      en: "A follow-up sequence now ends all at once",
      es: "Una secuencia de seguimiento ahora termina de una vez",
    },
    changes: [
      {
        en: "When a fortnight goes by with no channel permitted to write to a client, we stop trying. Until now we stopped trying with that one message only: the next in the sequence was released and began its own fortnight, and the third began a third. Strung end to end those outlast our staleness limit, so the 7-day message was cancelled unsent — and if permission did arrive late, the client received a single \"how did the viewing go?\" a month after the viewing, with the two earlier messages never sent. A sequence has one fate and now closes as one.",
        es: "Cuando pasan quince d\u00edas sin que ning\u00fan canal tenga permiso para escribir a un cliente, dejamos de intentarlo. Hasta ahora dej\u00e1bamos de intentarlo solo con ese mensaje: el siguiente de la secuencia quedaba liberado y empezaba su propia quincena, y el tercero la suya. Encadenadas superan nuestro l\u00edmite de antig\u00fcedad, as\u00ed que el mensaje de los 7 d\u00edas se cancelaba sin enviarse — y si el permiso llegaba tarde, al cliente le llegaba un \u00fanico \"\u00bfqu\u00e9 tal la visita?\" un mes despu\u00e9s de la visita, con los dos anteriores nunca enviados. Una secuencia tiene un solo destino y ahora se cierra entera.",
      },
      {
        en: "The limit that stops us sending something too late is now worked out from the retry window it has to clear, instead of being a number somebody picked. The window itself does not change — it is still 30 days — but it can no longer end up shorter than the work still in progress underneath it.",
        es: "El l\u00edmite que impide enviar algo demasiado tarde se calcula ahora a partir del plazo de reintentos que tiene que dejar pasar, en vez de ser un n\u00famero elegido. El plazo no cambia — siguen siendo 30 d\u00edas — pero ya no puede quedarse por debajo del trabajo que todav\u00eda est\u00e1 en curso.",
      },
      {
        en: "Correcting our own record: the ordering rule we announced in 0.50.0 was real, but nothing tested it — it could be deleted outright and every check stayed green. It is covered now, and we verified the cover by deleting the rule and watching the check fail. The same applies to the safeguard that keeps any sending channel from escaping opt-out control, which was written in a way that accepted anything.",
        es: "Corrigiendo nuestro propio registro: la regla de orden que anunciamos en la 0.50.0 era real, pero nada la probaba — se pod\u00eda borrar entera y todas las comprobaciones segu\u00edan en verde. Ya est\u00e1 cubierta, y lo verificamos borr\u00e1ndola y viendo fallar la comprobaci\u00f3n. Lo mismo con la salvaguarda que impide que un canal de env\u00edo se escape del control de bajas, que estaba escrita de forma que aceptaba cualquier cosa.",
      },
    ],
  },
  {
    version: "0.50.0",
    date: "2026-08-16",
    title: {
      en: "Follow-ups really do arrive in order now",
      es: "Los seguimientos sí llegan ahora en orden",
    },
    changes: [
      {
        en: "Correcting the previous entry: the fix that claimed follow-ups would arrive in the right order did not actually take effect. A client could still be asked \"just checking in on the property you saw\" before \"how did the viewing go?\". A later message now waits for the earlier one about the same viewing, which no timing quirk can get around.",
        es: "Corrigiendo la entrada anterior: el arreglo que decía que los seguimientos llegarían en el orden correcto no llegaba a aplicarse. A un cliente aún podía llegarle \"solo por saber cómo va lo del piso que viste\" antes que \"¿qué tal fue la visita?\". Ahora un mensaje posterior espera al anterior de la misma visita, y eso no depende de la hora exacta de nada.",
      },
      {
        en: "A postponed follow-up shows on the calendar at the date it will actually go out, instead of weeks in the past.",
        es: "Un seguimiento aplazado aparece en el calendario en la fecha en que va a salir de verdad, y no semanas atrás.",
      },
      {
        en: "Nothing reaches a client absurdly late any more: a message more than a month past its moment is dropped rather than sent. A buyer with many viewings was getting \"new listings similar to what you saw\" six weeks afterwards.",
        es: "Ya no llega nada absurdamente tarde: un mensaje con más de un mes de retraso se descarta en vez de enviarse. Un comprador con muchas visitas recibía \"hay pisos nuevos como el que viste\" seis semanas después.",
      },
    ],
  },
  {
    version: "0.49.0",
    date: "2026-08-16",
    title: {
      en: "Follow-ups keep their place, however long they wait",
      es: "Los seguimientos mantienen su sitio, esperen lo que esperen",
    },
    changes: [
      {
        en: "A client with several viewings on the same day now gets asked about every one of them. Before, the third \"how did the viewing go?\" could be dropped without a trace.",
        es: "Un cliente con varias visitas el mismo día ahora recibe la pregunta por todas. Antes, el tercer \"¿qué tal fue la visita?\" podía perderse sin dejar rastro.",
      },
      {
        en: "Follow-up messages arrive in the right order again. After a long wait for a client's permission, they could come out backwards — \"new listings similar to what you saw\" before \"how did the viewing go?\".",
        es: "Los seguimientos vuelven a llegar en el orden correcto. Tras una espera larga por el permiso del cliente, podían salir al revés: \"hay pisos nuevos como el que viste\" antes que \"¿qué tal fue la visita?\".",
      },
      {
        en: "The \"not getting through\" list shows only the people the system genuinely could not reach. It had started listing every upcoming booking, which buried the ones that needed you.",
        es: "La lista de \"no consigo contactar\" muestra solo a quien de verdad no se ha podido alcanzar. Había empezado a listar toda reserva futura, y eso enterraba las que te necesitaban.",
      },
      {
        en: "A call follow-up left over from months ago is no longer sent as if the conversation were yesterday.",
        es: "Un seguimiento de llamada que quedó de hace meses ya no se envía como si la conversación hubiera sido ayer.",
      },
      {
        en: "A momentary database hiccup no longer cancels a client's follow-up for good.",
        es: "Un fallo momentáneo de base de datos ya no cancela para siempre el seguimiento de un cliente.",
      },
    ],
  },
  {
    version: "0.48.0",
    date: "2026-08-16",
    title: {
      en: "The Inbox stays fast as your list grows",
      es: "La bandeja sigue rápida según crece tu lista",
    },
    changes: [
      {
        en: "The Inbox and its unread badge no longer slow down as leads pile up. Measured on ten thousand leads: what took ten seconds now takes under a fifth of a second.",
        es: "La bandeja y su contador ya no se ralentizan según se acumulan los leads. Medido con diez mil: lo que tardaba diez segundos ahora tarda menos de dos décimas.",
      },
      {
        en: "A client is never sent more than one follow-up message in the same run, whatever happened to the schedule beforehand — including after the system has been paused, or after a long wait for their permission to write to them.",
        es: "A un cliente nunca le llega más de un seguimiento en la misma pasada, pase lo que pase antes con el calendario — incluso tras una parada del sistema o una espera larga por su permiso para escribirle.",
      },
      {
        en: "Booking by phone now refuses the hour that does not exist on the night the clocks move forward, the same as booking through the dashboard did already.",
        es: "Reservar por teléfono ahora rechaza la hora que no existe en la noche en que los relojes se adelantan, igual que ya hacía reservar desde el panel.",
      },
    ],
  },
  {
    version: "0.47.8",
    date: "2026-08-16",
    title: {
      en: "An hour that does not exist, and a pause that is not a cancellation",
      es: "Una hora que no existe, y una pausa que no es una cancelación",
    },
    changes: [
      {
        en: "Booking 2:30am on the night the clocks move forward is now refused instead of quietly becoming 3:30am — which could also collide with a real 3:30 appointment.",
        es: "Reservar a las 2:30 de la madrugada en que los relojes se adelantan ahora se rechaza, en vez de convertirse calladamente en las 3:30 — que además podía chocar con una cita real de las 3:30.",
      },
      {
        en: "Follow-ups waiting for a client's permission are no longer cancelled if the system pauses for a day. They keep the two weeks of grace they are meant to have.",
        es: "Los seguimientos que esperan el permiso de un cliente ya no se cancelan si el sistema se para un día. Conservan las dos semanas de margen que les corresponden.",
      },
      {
        en: "If a follow-up fails to send in a way that also breaks the record of it, it is now marked failed rather than being silently re-sent to the client on the next run.",
        es: "Si un seguimiento falla al enviarse de una forma que además rompe su registro, ahora queda marcado como fallido en vez de reenviarse al cliente en la siguiente pasada.",
      },
    ],
  },
  {
    version: "0.47.7",
    date: "2026-08-16",
    title: {
      en: "A send that just failed is visible again",
      es: "Un envío recién fallido vuelve a verse",
    },
    changes: [
      {
        en: "When a message fails to send, the Inbox now shows that attempt as the latest thing that happened, at the time it happened. Last version it was hidden and the conversation looked a day older than it was, so the failure fell out of the recent activity list.",
        es: "Cuando un mensaje falla al enviarse, la bandeja muestra ese intento como lo último ocurrido, a su hora. En la versión anterior quedaba oculto y la conversación parecía un día más vieja de lo que era, así que el fallo se caía de la lista de actividad reciente.",
      },
      {
        en: "The Leads list now agrees with the Inbox about leads you have already marked as handled.",
        es: "La lista de leads ya coincide con la bandeja en los leads que has marcado como atendidos.",
      },
      {
        en: "If the follow-up worker is stopped for days, the messages that piled up are no longer all sent at once when it starts again — the client gets at most the one that is still timely.",
        es: "Si el worker de seguimientos se para varios días, los mensajes acumulados ya no salen todos de golpe al arrancar de nuevo: al cliente le llega como mucho el que sigue teniendo sentido.",
      },
    ],
  },
  {
    version: "0.47.6",
    date: "2026-08-16",
    title: {
      en: "A time without a timezone is not a time",
      es: "Una hora sin zona horaria no es una hora",
    },
    changes: [
      {
        en: "Booking a showing by typing a plain time — 10:00, with no timezone — no longer slips past the double-booking check. It was being compared against a diary kept in a different format, which never matched, so two clients could be confirmed for the same half-hour.",
        es: "Reservar una visita escribiendo una hora a secas —10:00, sin zona horaria— ya no se cuela por delante de la comprobación de solapamiento. Se comparaba contra una agenda guardada en otro formato, que nunca coincidía, así que dos clientes podían quedar confirmados en la misma media hora.",
      },
      {
        en: "A lead you could not reach no longer disappears from the Inbox. Last version's fix hid them from Pending as intended, but a lead whose only message was a failed first outreach dropped out of every tab. They are back, with the failed attempt shown.",
        es: "Un lead al que no pudiste llegar ya no desaparece de la bandeja. El arreglo de la versión anterior lo sacaba de Pendientes como debía, pero un lead cuyo único mensaje era un primer contacto fallido se caía de todas las pestañas. Vuelve a estar, con el intento fallido a la vista.",
      },
      {
        en: "The Inbox and the Leads list no longer disagree about who is waiting for an answer.",
        es: "La bandeja y la lista de leads ya no se contradicen sobre quién está esperando respuesta.",
      },
      {
        en: "Replying START now gets its confirmation even if the first attempt fails, so nobody is left thinking they resubscribed to silence.",
        es: "Responder ALTA ahora recibe su confirmación aunque falle el primer intento, para que nadie se quede creyendo que se resuscribió al silencio.",
      },
      {
        en: "Recording a visit that already happened no longer sends the client three follow-up messages at once. A visit entered with a past date queued \"how did it go?\", the reminder and \"new listings just came up\" all overdue, and they went out seconds apart. A visit logged the morning after still gets its check-in, on time.",
        es: "Registrar una visita que ya ocurrió ya no le manda al cliente tres seguimientos de golpe. Una visita con fecha pasada encolaba \"¿qué tal fue?\", el recordatorio y \"hay pisos nuevos\" los tres vencidos, y salían con segundos de diferencia. Una visita registrada a la mañana siguiente sigue recibiendo su mensaje, a su hora.",
      },
    ],
  },
  {
    version: "0.47.5",
    date: "2026-08-16",
    title: {
      en: "A message that did not send no longer looks like one that did",
      es: "Un mensaje que no salió ya no parece uno que sí salió",
    },
    changes: [
      {
        en: "When your reply cannot be handed to the phone or email provider, you are told so and it is queued and retried automatically. Before, the box cleared and nothing was said — the reply sat in the database forever and you had no way of knowing the client never heard from you.",
        es: "Cuando tu respuesta no se puede entregar al proveedor de SMS o correo, ahora se te dice y queda en cola para reintentarla sola. Antes se vaciaba la caja y no se decía nada: la respuesta se quedaba parada para siempre y no había forma de saber que el cliente nunca la recibió.",
      },
      {
        en: "A lead you tried to answer but could not reach stays in Pending. Writing a reply used to be enough to clear them from the list, so the person still waiting disappeared from the one screen where you would have noticed.",
        es: "Un lead al que intentaste contestar sin conseguirlo sigue en Pendientes. Antes bastaba con escribir la respuesta para que saliera de la lista, así que la persona que seguía esperando desaparecía de la única pantalla donde lo habrías visto.",
      },
      {
        en: "Follow-up messages are no longer sent twice. One lead with unreadable data could abort the whole batch before it recorded what it had already sent, and the next run sent those messages again to people who had received them.",
        es: "Los seguimientos ya no se envían dos veces. Un lead con datos ilegibles podía abortar toda la tanda antes de anotar lo que ya había enviado, y la siguiente pasada volvía a mandar esos mensajes a quien ya los tenía.",
      },
      {
        en: "Someone who replied STOP can no longer receive a message that was queued before they said it. The check that protects them was being skipped for anything a person had typed.",
        es: "Quien responde STOP ya no puede recibir un mensaje que estuviera en cola de antes. La comprobación que le protege se estaba saltando para todo lo que hubiera escrito una persona.",
      },
    ],
  },
  {
    version: "0.46.14",
    date: "2026-08-14",
    title: {
      en: "Nothing a machine writes can lose what you said",
      es: "Nada que escriba una máquina puede perder lo que dijiste",
    },
    changes: [
      {
        en: "A long or oddly-shaped value coming from a message, a phone call or the property feed used to be able to take down the write that was saving it — and on the inbound paths that write was the one storing what the customer actually said, so the message itself was lost and every retry lost it again. Those values are now fitted before they land, and what cannot be read is dropped rather than guessed at.",
        es: "Un valor largo o con forma rara —llegado de un mensaje, de una llamada o del feed de propiedades— podía tumbar la escritura que lo estaba guardando. En las rutas de entrada esa escritura era justo la que guardaba lo que dijo el cliente, así que se perdía el mensaje, y cada reintento lo volvía a perder. Ahora esos valores se ajustan antes de llegar, y lo que no se puede leer se descarta en vez de adivinarse.",
      },
      {
        en: "Two different people can no longer end up as the same contact. Where an identifier was too long to store, it used to be cut — and two addresses that matched for the first part became one lead, with one person's messages in another person's conversation.",
        es: "Dos personas distintas ya no pueden acabar siendo el mismo contacto. Cuando un identificador era demasiado largo se recortaba, y dos direcciones que coincidían al principio se convertían en un solo contacto, con los mensajes de una persona en la conversación de otra.",
      },
      {
        en: "Booking a showing can no longer leave an appointment on your calendar that the app cannot see. The invitation is created at the calendar first, so a failure while recording it left something real that nothing here could list or cancel.",
        es: "Agendar una visita ya no puede dejarte una cita en el calendario que la aplicación no ve. La invitación se crea antes en el calendario, así que un fallo al registrarla dejaba algo real que aquí no se podía ni listar ni cancelar.",
      },
    ],
  },
  {
    version: "0.45.0",
    date: "2026-08-14",
    title: {
      en: "What you learn on a call now does something",
      es: "Lo que aprendes en una llamada ya hace algo",
    },
    changes: [
      {
        en: "Every lead page now has a panel to log a call. It is taps, not typing, and it is meant to take under a minute: pick how the call went, correct anything that changed, and save. What you record goes onto the lead itself, so the property matcher and the lead score immediately reflect the conversation you just had.",
        es: "Cada ficha de contacto tiene ahora un panel para registrar la llamada. Son toques, no escritura, y está pensado para tardar menos de un minuto: eliges cómo fue, corriges lo que haya cambiado y guardas. Lo que anotas va al contacto, así que el buscador de propiedades y la puntuación reflejan al instante la conversación que acabas de tener.",
      },
      {
        en: "Saving is not filing. Each outcome does one thing: a follow-up gets scheduled, or everything pending gets cancelled when someone says they already have an agent or asks you to stop. Nothing further is sent to them after that.",
        es: "Guardar no es archivar. Cada resultado hace una cosa: se programa un seguimiento, o se cancela todo lo pendiente cuando alguien dice que ya tiene agente o pide que no le contacten. A partir de ahí no se le envía nada más.",
      },
      {
        en: "You can record that someone asked, on the call, to be sent options by text. That writes down their permission with the date and who logged it — which is what makes texting them lawful, and what you would need if it were ever questioned.",
        es: "Puedes registrar que alguien pidió en la llamada que le mandes opciones por mensaje. Eso deja escrito su permiso con la fecha y quién lo marcó — que es lo que hace lícito escribirle, y lo que haría falta si algún día se cuestiona.",
      },
      {
        en: "A new Today page lists what needs a person: the leads who asked to be called or emailed (nothing sends those automatically), the follow-ups we are holding because we have no record of permission to write to them, and the highly-ranked leads nobody has spoken to lately. The middle one used to be invisible — you could not tell being patient apart from being stuck.",
        es: "Una página nueva, Hoy, lista lo que necesita a una persona: los contactos que pidieron llamada o correo (eso no sale solo), los seguimientos que estamos reteniendo porque no consta su permiso para escribirles, y los bien puntuados con los que nadie habla hace tiempo. El del medio antes era invisible: no se distinguía tener paciencia de estar atascado.",
      },
    ],
  },
  {
    version: "0.44.0",
    date: "2026-08-13",
    title: {
      en: "Your public page",
      es: "Tu página pública",
    },
    changes: [
      {
        en: "Your agency now has a public page at the root of your address, in English and Spanish. Someone who arrives from an ad or a video can read what you do and book a fifteen-minute consult without signing in to anything.",
        es: "Tu agencia ya tiene una página pública en la raíz de tu dirección, en inglés y español. Quien llega desde un anuncio o un vídeo puede leer a qué te dedicas y agendar una asesoría de quince minutos sin registrarse en nada.",
      },
      {
        en: "The consult form arrives in your inbox exactly like the contact form does, with the same spam protection and the same written record of the visitor's permission to text them.",
        es: "El formulario de la asesoría te llega a la bandeja igual que el de contacto, con la misma protección antispam y el mismo registro escrito del permiso del visitante para escribirle por SMS.",
      },
      {
        en: "The page only shows what you have actually given it. Phone numbers, years in business, the office address and client testimonials each appear once you fill them in, and their section is simply absent until then — nothing is invented to fill a gap on a page advertising a licensed brokerage.",
        es: "La página solo muestra lo que le has dado de verdad. Teléfonos, años de oficio, la dirección de la oficina y los testimonios de clientes aparecen cuando los rellenas, y hasta entonces su sección sencillamente no está: no se inventa nada para tapar un hueco en el anuncio de una inmobiliaria con licencia.",
      },
      {
        en: "Because the address now opens the public page, you sign in at /login. There is a discreet link at the bottom of the page too.",
        es: "Como la dirección ahora abre la página pública, entras por /login. También hay un enlace discreto al pie de la página.",
      },
    ],
  },
  {
    version: "0.43.0",
    date: "2026-08-12",
    title: {
      en: "Settings that were being ignored",
      es: "Ajustes que se estaban ignorando",
    },
    changes: [
      {
        en: "Eighteen settings in your configuration file were never reaching the application — including your calendar connection, your office timezone and the contact form's spam protection. Changing them appeared to do nothing, because it did nothing. They work now.",
        es: "Dieciocho ajustes de tu fichero de configuración no llegaban a la aplicación — entre ellos la conexión del calendario, la zona horaria de la oficina y la protección antispam del formulario. Cambiarlos parecía no hacer nada, porque no hacía nada. Ya funcionan.",
      },
      {
        en: "The contact form's captcha can now actually be switched on, and the system tells you whether it is really verifying — before, an unconfigured captcha accepted everything while looking perfectly normal.",
        es: "El captcha del formulario ya se puede activar de verdad, y el sistema te dice si está verificando realmente — antes, sin configurar, aceptaba todo con aspecto de estar funcionando.",
      },
      {
        en: "WhatsApp is now explicitly switched off rather than \"simulated\". This is a US brokerage: text, call and email. The old setting was a trap — turning it off would have silently blocked every incoming message.",
        es: "WhatsApp queda explícitamente desactivado en vez de \"simulado\". Esto es una inmobiliaria de EE. UU.: SMS, llamada y email. El ajuste anterior era una trampa: desactivarlo habría bloqueado en silencio todos los mensajes entrantes.",
      },
    ],
  },
  {
    version: "0.42.4",
    date: "2026-08-11",
    title: {
      en: "A way in for people who found you online",
      es: "Una puerta de entrada para quien te encuentra online",
    },
    changes: [
      {
        en: "There is now a contact form anyone can fill in, at /contact. Put the link in your social media bio: someone who watches a video can reach you without already having your number, and they arrive in your Inbox like any other lead.",
        es: "Ya hay un formulario de contacto que puede rellenar cualquiera, en /contact. Pon el enlace en la bio de tus redes: quien vea un vídeo puede escribirte sin tener ya tu número, y llega a tu bandeja como cualquier otro lead.",
      },
      {
        en: "Each lead now records which video or link brought them, so you can tell which content actually produces appointments instead of only counting views.",
        es: "Cada lead guarda ahora qué vídeo o enlace lo trajo, así puedes saber qué contenido produce citas de verdad en vez de contar solo visitas.",
      },
      {
        en: "When someone ticks the box agreeing to receive texts, we store the exact wording they saw along with the date. Automatic texts are held back for anyone who did not agree and never wrote to you first.",
        es: "Cuando alguien marca la casilla aceptando recibir mensajes, guardamos el texto exacto que vio junto con la fecha. Los mensajes automáticos se retienen para quien no aceptó y nunca te escribió primero.",
      },
      {
        en: "Fixed: replying to a lead who came through the form failed, and their scheduled follow-ups were marked as failed too.",
        es: "Corregido: responder a un lead llegado por el formulario fallaba, y sus seguimientos programados también se marcaban como fallidos.",
      },
      {
        en: "Fixed: the Inbox labelled form submissions as SMS, and left them at the bottom of the priority list.",
        es: "Corregido: la bandeja etiquetaba los envíos del formulario como SMS y los dejaba al fondo de la lista de prioridad.",
      },
      {
        en: "\"Baja\" and \"alta\" are no longer treated as opt-out and opt-in — in this business they are the answer to \"ground floor or upper floor?\", and treating them as unsubscribe requests silenced live buyers.",
        es: "\"Baja\" y \"alta\" ya no se interpretan como baja y alta del servicio: en este negocio son la respuesta a \"¿planta baja o alta?\", y tomarlas por bajas silenciaba a compradores activos.",
      },
      {
        en: "Fixed: a single blank contact name could stop the whole follow-up worker, which then re-sent the same message on every tick without recording any of them.",
        es: "Corregido: un nombre de contacto en blanco podía parar todo el worker de seguimientos, que reenviaba el mismo mensaje en cada ciclo sin registrar ninguno.",
      },
      {
        en: "Answering \"yes\" or \"sí\" no longer switches automated messages back on for someone who had opted out — only replying START does.",
        es: "Responder \"sí\" ya no vuelve a activar los mensajes automáticos de quien se dio de baja: solo lo hace responder ALTA.",
      },
      {
        en: "Fixed: a \"your viewing is tomorrow\" reminder could arrive days after the viewing.",
        es: "Corregido: un recordatorio de \"tu visita es mañana\" podía llegar días después de la visita.",
      },
      {
        en: "If someone replies STOP, that now sticks: no message reaches them again on that channel — not the next day, not one that was already queued when they said it, and not one you write yourself, which the composer will refuse. Their messages still arrive in your Inbox and the lead is clearly marked. Calling them is a separate consent and your decision.",
        es: "Si alguien responde STOP, ahora se mantiene: no le llega ningún mensaje más por ese canal, ni al día siguiente, ni uno que ya estuviera en cola cuando lo dijo, ni uno que escribas tú — el compositor lo rechaza. Sus mensajes siguen llegando a tu bandeja y el lead queda marcado. Llamarla es otro consentimiento y una decisión tuya.",
      },
      {
        en: "Replying STOP now works, in English and Spanish. The person gets one confirmation, no automated messages after that, and START brings them back. Before this it did nothing at all, even though the form promised it.",
        es: "Responder STOP ya funciona, en inglés y en español. La persona recibe una confirmación, ningún mensaje automático después, y ALTA la reactiva. Antes no hacía nada, aunque el formulario lo prometía.",
      },
    ],
  },
  {
    version: "0.41.2",
    date: "2026-08-09",
    title: {
      en: "The installer now installs what the release says",
      es: "El instalador instala lo que dice la versión",
    },
    changes: [
      {
        en: "A fresh installation reported an old version number, because the version was written down in four places and three of them were never updated. It now comes from one place.",
        es: "Una instalación nueva reportaba un número de versión antiguo, porque la versión estaba escrita en cuatro sitios y tres no se actualizaban nunca. Ahora sale de uno solo.",
      },
      {
        en: "The technical API description was still being served when the developer documentation was switched off.",
        es: "La descripción técnica de la API se seguía sirviendo con la documentación de desarrollo apagada.",
      },
    ],
  },
  {
    version: "0.41.1",
    date: "2026-08-09",
    title: {
      en: "Sign in tells you where it works",
      es: "El acceso te dice dónde funciona",
    },
    changes: [
      {
        en: "Opening the dashboard on its local network address showed a Google button that could only ever fail — Google does not accept sign-ins from a bare IP address. It now tells you the web address to use instead. The same applies to Apple.",
        es: "Abrir el panel en su dirección de red local mostraba un botón de Google que solo podía fallar — Google no acepta accesos desde una IP a secas. Ahora te dice qué dirección web usar. Lo mismo con Apple.",
      },
      {
        en: "Your session is now protected in transit whenever the dashboard is served over a secure connection, and still works when it is reached on the local network.",
        es: "Tu sesión viaja protegida siempre que el panel se sirva por conexión segura, y sigue funcionando cuando se entra por la red local.",
      },
    ],
  },
  {
    version: "0.41.0",
    date: "2026-08-09",
    title: {
      en: "Your replies get through, and every listing is credited",
      es: "Tus respuestas llegan, y cada propiedad va acreditada",
    },
    changes: [
      {
        en: "A reply that hit a provider outage used to be lost silently. Failed messages are now retried automatically, backing off over about an hour and a half before giving up.",
        es: "Una respuesta que topaba con una caída del proveedor se perdía en silencio. Ahora los mensajes fallidos se reintentan solos, espaciándose durante hora y media antes de darse por vencidos.",
      },
      {
        en: "When every AI provider is unreachable, the lead now gets a short note in their own language instead of silence.",
        es: "Cuando ningún proveedor de IA responde, el lead recibe una nota breve en su idioma en vez de silencio.",
      },
      {
        en: "Listings shown to a lead now carry the listing broker's credit automatically, on the message itself — a Colorado requirement that rested on the AI choosing to repeat it.",
        es: "Las propiedades que se enseñan a un lead llevan ahora el crédito del corredor listante automáticamente, en el propio mensaje — un requisito de Colorado que dependía de que la IA decidiera repetirlo.",
      },
      {
        en: "One city-filtered property import used to hide every listing outside that city from the automatic sync, permanently — including ones that had just sold.",
        es: "Una importación filtrada por ciudad ocultaba para siempre del sync automático todas las propiedades de fuera de esa ciudad — incluidas las que acababan de venderse.",
      },
      {
        en: "The properties list now shows active listings by default instead of mixing in sold and pending ones.",
        es: "La lista de propiedades muestra ahora las activas por defecto, en vez de mezclar vendidas y pendientes.",
      },
      {
        en: "The same person writing from WhatsApp and then from email is now one lead instead of two.",
        es: "La misma persona escribiendo por WhatsApp y luego por email es ahora un solo lead en vez de dos.",
      },
    ],
  },
  {
    version: "0.40.0",
    date: "2026-08-08",
    title: {
      en: "Each agency books on its own calendar",
      es: "Cada agencia reserva en su propio calendario",
    },
    changes: [
      {
        en: "Every agency now books on its own Cal.com. Before this, a booking wrote your client's name, email and phone onto the operator's calendar, where another agency's realtors could see it — and your bookings blocked out their availability.",
        es: "Cada agencia reserva ahora en su propio Cal.com. Antes, una reserva escribía el nombre, email y teléfono de tu cliente en el calendario del operador, donde lo veían los realtors de otra agencia — y tus reservas tapaban su disponibilidad.",
      },
      {
        en: "Two different leads could be offered the same half-hour and both bookings went through, sending one realtor to two houses at once. Availability is now de-conflicted across the whole agency.",
        es: "A dos leads distintos se les podía ofrecer la misma media hora y ambas reservas prosperaban, mandando a un realtor a dos casas a la vez. La disponibilidad ahora se resuelve para toda la agencia.",
      },
      {
        en: "An email could name another agency inside a group address and route your lead to them. Any grouped address now makes the whole header untrusted, and the delivery envelope wins over what the sender wrote.",
        es: "Un email podía nombrar a otra agencia dentro de una dirección de grupo y desviarle tu lead. Ahora cualquier dirección agrupada invalida la cabecera entera, y el sobre de entrega manda sobre lo que escribió quien envía.",
      },
      {
        en: "Cancelling a visit returned an error and left it scheduled when the calendar was not set up. It now says the calendar is unavailable and leaves the visit untouched, so retrying means something.",
        es: "Cancelar una visita devolvía un error y la dejaba agendada si el calendario no estaba configurado. Ahora avisa de que el calendario no está disponible y deja la visita intacta, así reintentar sirve de algo.",
      },
      {
        en: "Lead phone numbers, inbound message payloads and uploaded contact lists are no longer written to the logs in full.",
        es: "Los teléfonos de los leads, los mensajes entrantes y las listas de contactos subidas ya no se escriben enteros en los logs.",
      },
    ],
  },
  {
    version: "0.39.2",
    date: "2026-08-08",
    title: {
      en: "Each phone line verifies with its own key",
      es: "Cada línea verifica con su propia clave",
    },
    changes: [
      {
        en: "An agency with two numbers on one channel now has each one checked against its own signing key. Messages to the second number were being checked against the first one's, so they failed and the lead was lost with nothing to explain it.",
        es: "Una agencia con dos números en un mismo canal comprueba ahora cada uno con su propia clave de firma. Los mensajes al segundo número se comprobaban con la del primero, así que fallaban y el lead se perdía sin explicación.",
      },
      {
        en: "The database role that enforces separation between agencies gets its password rotated on upgrade instead of keeping the one it was created with.",
        es: "El rol de base de datos que separa a las agencias rota su contraseña al actualizar, en vez de conservar la que se le puso al crearlo.",
      },
      {
        en: "A call whose line is not mapped now hears a hand-off message instead of the assistant going quiet.",
        es: "Una llamada cuya línea no está mapeada oye ahora un mensaje de traspaso en vez de que el asistente se quede callado.",
      },
    ],
  },
  {
    version: "0.39.1",
    date: "2026-08-08",
    title: {
      en: "Hardening found by four more independent audits",
      es: "Refuerzos encontrados por cuatro auditorías independientes más",
    },
    changes: [
      {
        en: "Only named operators can create or enter agencies. The shared office password no longer grants that, and it can no longer be used to derive the key that would forge it.",
        es: "Solo los operadores con nombre pueden crear agencias o entrar en ellas. La contraseña compartida de la oficina ya no lo concede, ni sirve para derivar la clave que lo falsificaría.",
      },
      {
        en: "A message that arrives at an unmapped number is held back rather than filed under whichever agency happens to be the only active one, unless that agency's own provider account authenticated it.",
        es: "Un mensaje que llega a un número sin mapear se retiene en vez de archivarse en la única agencia activa, salvo que lo haya autenticado la cuenta de proveedor de esa misma agencia.",
      },
      {
        en: "Two agencies can no longer be pointed at the same provider credential, which would have let one of them sign messages into the other's inbox.",
        es: "Dos agencias ya no pueden apuntar a la misma credencial de proveedor, lo que habría permitido a una firmar mensajes dentro del buzón de la otra.",
      },
      {
        en: "A duplicate message no longer discards the lead that arrived with it — the safeguard for that was opening after the write it was meant to protect.",
        es: "Un mensaje duplicado ya no descarta el lead que llegó con él: la protección se abría después de la escritura que debía proteger.",
      },
      {
        en: "An email whose body could not be retrieved is retried instead of answered blind.",
        es: "Un correo cuyo cuerpo no se pudo recuperar se reintenta en vez de responderse a ciegas.",
      },
    ],
  },
  {
    version: "0.39.0",
    date: "2026-08-08",
    title: {
      en: "Each agency now replies from its own number",
      es: "Cada agencia responde ahora desde su propio número",
    },
    changes: [
      {
        en: "Replies to a lead now go out from the number, WhatsApp line or email address of the agency they wrote to. Previously every reply left from the first agency's number, so the lead answered the wrong agency and the rest of the conversation ended up in the wrong dashboard.",
        es: "Las respuestas a un lead salen ahora desde el número, la línea de WhatsApp o el correo de la agencia a la que escribieron. Antes toda respuesta salía desde el número de la primera agencia, así que el lead contestaba a la agencia equivocada y el resto de la conversación acababa en el panel que no era.",
      },
      {
        en: "Two messages arriving at the same instant no longer lose leads. Four simultaneous first contacts used to leave one lead out of four, with every delivery reported as successful.",
        es: "Dos mensajes que llegan a la vez ya no pierden leads. Cuatro primeros contactos simultáneos dejaban un lead de cuatro, y cada entrega se reportaba como correcta.",
      },
      {
        en: "An email that copies two agencies is held back instead of being filed under whichever address happened to come first.",
        es: "Un correo con copia a dos agencias se retiene en vez de archivarse en la dirección que viniera primero.",
      },
      {
        en: "The voice assistant can book visits again on lines mapped by phone number — it used to fail mid-call while the transcript still saved correctly.",
        es: "El asistente de voz vuelve a poder agendar visitas en las líneas mapeadas por número — antes fallaba a mitad de llamada mientras el transcript sí se guardaba bien.",
      },
      {
        en: "Platform operators are named by email instead of sharing one password, so entering an agency records who did it.",
        es: "Los operadores de la plataforma se identifican por correo en vez de compartir una contraseña, así que entrar en una agencia registra quién lo hizo.",
      },
    ],
  },
  {
    version: "0.38.0",
    date: "2026-08-07",
    title: {
      en: "Each agency's messages now reach only that agency",
      es: "Los mensajes de cada agencia llegan solo a esa agencia",
    },
    changes: [
      {
        en: "Incoming texts, WhatsApp messages and emails are matched to an agency by the number or mailbox they were sent to, so a second agency's leads can never land in another's dashboard.",
        es: "Los mensajes de texto, WhatsApp y correos entrantes se asignan a una agencia por el número o buzón al que se enviaron, así que los leads de una agencia nunca aparecen en el panel de otra.",
      },
      {
        en: "A message sent to an address nobody has claimed is refused and retried rather than filed under the wrong agency.",
        es: "Un mensaje enviado a una dirección que nadie ha reclamado se rechaza y se reintenta, en vez de archivarse en la agencia equivocada.",
      },
      {
        en: "Platform operators can create and suspend agencies, and enter one when support is needed — every entry is recorded.",
        es: "Los operadores de la plataforma pueden crear y suspender agencias, y entrar en una cuando hace falta dar soporte — cada entrada queda registrada.",
      },
      {
        en: "A suspended agency now loses access immediately instead of keeping it.",
        es: "Una agencia suspendida ahora pierde el acceso de inmediato en vez de conservarlo.",
      },
    ],
  },
  {
    version: "0.37.0",
    date: "2026-08-06",
    title: {
      en: "Each agency now has its own separate workspace",
      es: "Cada agencia tiene ahora su propio espacio separado",
    },
    changes: [
      {
        en: "Eko AI Realtors now hosts multiple agencies in one installation. Every agency is a separate organization: its leads, conversations, visits and settings are visible only to its own members.",
        es: "Eko AI Realtors aloja ahora varias agencias en una sola instalación. Cada agencia es una organización aparte: sus leads, conversaciones, visitas y ajustes solo los ven sus propios miembros.",
      },
      {
        en: "Separation is enforced by the database itself, not by the application. A query that forgets to filter returns nothing rather than another agency's data.",
        es: "La separación la impone la propia base de datos, no la aplicación. Una consulta que olvide filtrar devuelve nada, no los datos de otra agencia.",
      },
      {
        en: "Fixed an error handler in the WhatsApp webhook that crashed while reporting a failure, hiding the original cause.",
        es: "Corregido un manejador de errores del webhook de WhatsApp que fallaba al reportar un fallo y ocultaba la causa original.",
      },
    ],
  },
  {
    version: "0.36.0",
    date: "2026-07-31",
    title: {
      en: "REcolorado feed aligned with MLS Grid's real rules",
      es: "El feed de REcolorado, alineado con las reglas reales de MLS Grid",
    },
    changes: [
      {
        en: "Now that we have MLS Grid access, the integration was checked against the official documentation. Three things it was doing would have failed on the very first call: filtering by city (MLS Grid only allows a fixed set of searchable fields, and City is not one), sorting the results, and firing requests with no pacing — MLS Grid caps at 2 per second and suspends tokens that go over.",
        es: "Ahora que tenemos acceso a MLS Grid, la integración se contrastó con la documentación oficial. Tres cosas que hacía habrían fallado en la primera llamada: filtrar por ciudad (MLS Grid solo permite un conjunto fijo de campos buscables, y City no es uno), ordenar los resultados, y lanzar peticiones sin pausa — MLS Grid limita a 2 por segundo y suspende los tokens que se pasan.",
      },
      {
        en: "Rentals were being classified as sales. The lease signal lives in PropertyType (“Residential Lease”), not in the subtype we were reading — so rental leads were being shown homes for sale, and buyers were being shown rentals.",
        es: "Los alquileres se clasificaban como ventas. La señal de alquiler está en PropertyType (“Residential Lease”), no en el subtipo que leíamos — así que a los leads de alquiler se les enseñaban casas en venta, y a los compradores, alquileres.",
      },
      {
        en: "New sync-status endpoint so a failing background sync is visible instead of buried in the logs, and the replication cursor now keeps millisecond precision.",
        es: "Nuevo endpoint sync-status para que un sync en segundo plano que falla se vea, en vez de quedar enterrado en los logs, y el cursor de replicación ahora conserva la precisión de milisegundos.",
      },
    ],
  },
  {
    version: "0.35.0",
    date: "2026-07-21",
    title: {
      en: "REcolorado (MLS Grid) listings integration — ready to switch on",
      es: "Integración de listings de REcolorado (MLS Grid) — lista para activar",
    },
    changes: [
      {
        en: "The listings engine can now replicate real MLS data from REcolorado via MLS Grid's RESO Web API — incremental sync by ModificationTimestamp, @odata.nextLink pagination, status reconciliation (sold/pending homes drop out of buyer matches), and IDX broker attribution (“Cortesía de …”) when a home is shown to a lead.",
        es: "El motor de listings ya puede replicar datos MLS reales de REcolorado vía el RESO Web API de MLS Grid — sync incremental por ModificationTimestamp, paginación @odata.nextLink, reconciliación de estatus (las casas vendidas/pendientes salen de las coincidencias del comprador) y atribución de broker IDX (“Cortesía de …”) cuando se le muestra una casa a un lead.",
      },
      {
        en: "A background worker (off by default) keeps the feed fresh on an interval and resumes crash-safely from the last synced page. Switch to real data by setting the RESO credentials and flipping LISTINGS_SIMULATED=false — no code change.",
        es: "Un worker en segundo plano (apagado por defecto) mantiene el feed actualizado en intervalos y reanuda de forma segura ante fallos desde la última página sincronizada. Se cambia a datos reales configurando las credenciales RESO y poniendo LISTINGS_SIMULATED=false — sin cambios de código.",
      },
      {
        en: "Backend: sync_state table (Alembic 014), a RESO/MLS Grid adapter with retry/backoff, and 24 new tests. No behavior change until a feed is provisioned.",
        es: "Backend: tabla sync_state (Alembic 014), un adaptador RESO/MLS Grid con reintentos/backoff, y 24 tests nuevos. Sin cambios de comportamiento hasta que se aprovisione un feed.",
      },
    ],
  },
  {
    version: "0.34.1",
    date: "2026-06-05",
    title: {
      en: "Version history now follows the selected language",
      es: "El historial de versiones ahora sigue el idioma seleccionado",
    },
    changes: [
      {
        en: "The version history was always shown in Spanish, even with English selected. Now every changelog entry is bilingual and the modal renders in the active UI language (EN/ES).",
        es: "El historial de versiones se mostraba siempre en español, incluso con inglés seleccionado. Ahora cada entrada del changelog es bilingüe y el modal se muestra en el idioma activo de la interfaz (EN/ES).",
      },
    ],
  },
  {
    version: "0.34.0",
    date: "2026-06-04",
    title: {
      en: "Admin: change access to Member + per-user usage stats",
      es: "Admin: cambiar acceso a Member + estadísticas de uso por usuario",
    },
    changes: [
      {
        en: "Admins can switch a demo registration from 'View-only' to 'Member' (it stops being read-only and can operate the dashboard). Changed from the dropdown on each registration in Settings.",
        es: "El admin puede cambiar el acceso de un registro demo de 'Solo lectura' a 'Member' (deja de ser read-only y puede operar el dashboard). Se cambia desde el selector en cada registro de Settings.",
      },
      {
        en: "Per-user engagement stats (Google/Apple and demos): every row in Settings has a 📊 button showing logins, total actions, active days, last seen, most-used sections, device/browser and IP.",
        es: "Estadísticas de engagement por usuario (Google/Apple y demos): cada fila en Settings tiene un botón 📊 que muestra inicios de sesión, acciones totales, días activos, última vez visto, secciones más usadas, dispositivo/navegador e IP.",
      },
      {
        en: "Activity is captured lightly (one row per user, via middleware) attributed to the session email. The office password (owner) is not tracked. Admin-only.",
        es: "La actividad se captura de forma liviana (1 fila por usuario, vía middleware) atribuida al email de la sesión. La contraseña de oficina (dueño) no se rastrea. Solo visible para admins.",
      },
      {
        en: "Backend: `user_activity` table (Alembic 013), tracking middleware, `PATCH /api/v1/team/accounts/{id}` (role) and `GET /api/v1/team/activity`.",
        es: "Backend: tabla `user_activity` (Alembic 013), middleware de tracking, `PATCH /api/v1/team/accounts/{id}` (rol) y `GET /api/v1/team/activity`.",
      },
    ],
  },
  {
    version: "0.33.0",
    date: "2026-06-04",
    title: {
      en: "Admin: registered-users view (Google/Apple + view-only demos)",
      es: "Admin: panel de usuarios registrados (Google/Apple + demos view-only)",
    },
    changes: [
      {
        en: "Settings now shows a 'Demo registrations (view-only)' panel with every account that signed up via the public form: name, email, phone, company, location and date — for sales follow-up.",
        es: "Settings ahora muestra un panel 'Registros de demostración (solo lectura)' con todas las cuentas que se registraron por el formulario público: nombre, email, teléfono, empresa, ubicación y fecha — para seguimiento comercial.",
      },
      {
        en: "Admins can delete registrations (e.g. test accounts) from there.",
        es: "El admin puede eliminar registros (ej. cuentas de prueba) desde ahí.",
      },
      {
        en: "Google/Apple access is still managed in the 'Team & access (Google/Apple)' panel (the allow-list). Both sit together in Settings, admin-only.",
        es: "El acceso por Google/Apple se sigue gestionando en el panel 'Equipo y acceso (Google/Apple)' (la allow-list). Ambos quedan juntos en Settings, admin-only.",
      },
      {
        en: "Backend: admin endpoints `GET /api/v1/team/accounts` and `DELETE /api/v1/team/accounts/{id}`.",
        es: "Backend: endpoints admin `GET /api/v1/team/accounts` y `DELETE /api/v1/team/accounts/{id}`.",
      },
    ],
  },
  {
    version: "0.32.1",
    date: "2026-06-04",
    title: {
      en: "Fix: the 'Create account' (register) link did nothing",
      es: "Fix: el botón 'Crear cuenta' (registro) no hacía nada",
    },
    changes: [
      {
        en: "AuthGuard only exempted /login, so going to /register bounced you back to /login (the link seemed to do nothing). Now /register is also a public route → the registration page opens correctly.",
        es: "El AuthGuard solo eximía /login, así que al ir a /register te rebotaba de vuelta a /login (parecía que el botón no hacía nada). Ahora /register también es ruta pública → la página de registro abre correctamente.",
      },
    ],
  },
  {
    version: "0.32.0",
    date: "2026-06-04",
    title: {
      en: "Self-registration with email + password → read-only demo accounts",
      es: "Auto-registro con email + contraseña → cuentas de demostración (solo lectura)",
    },
    changes: [
      {
        en: "New registration page (/register): anyone can create an account with name, email, phone, company, address, state, country and password. Registration signs them in automatically.",
        es: "Nueva página de registro (/register): cualquiera puede crear una cuenta con nombre, email, teléfono, empresa, dirección, estado, país y contraseña. Al registrarse entra automáticamente.",
      },
      {
        en: "These accounts are READ-ONLY (role 'viewer'): they can see the whole dashboard but CANNOT change anything. Meant to showcase the system to prospective clients.",
        es: "Estas cuentas son SOLO LECTURA (rol 'viewer'): pueden ver todo el dashboard pero NO pueden modificar nada. Pensadas para mostrar el sistema a futuros clientes.",
      },
      {
        en: "The write block is enforced server-side (any POST/PUT/PATCH/DELETE from a viewer → 403) and in the UI: a 'read-only' banner + create/edit buttons hidden (Add lead, reply, book/create events, mark won…).",
        es: "El bloqueo de escritura se aplica en el servidor (cualquier POST/PUT/PATCH/DELETE de un viewer → 403) y en la interfaz: banner 'solo lectura' + se ocultan los botones de crear/editar (Agregar lead, responder, agendar/crear eventos, marcar ganado…).",
      },
      {
        en: "Email + password sign-in for these accounts was added to /login, alongside the office password and Google/Apple.",
        es: "En /login se agregó el ingreso con email + contraseña para estas cuentas, además de la contraseña de oficina y Google/Apple.",
      },
    ],
  },
  {
    version: "0.31.1",
    date: "2026-06-03",
    title: {
      en: "Calendar: clicking an appointment opens the lead",
      es: "Calendario: clic en una cita abre el lead",
    },
    changes: [
      {
        en: "Clicking a calendar appointment/follow-up (in both the Agenda and Month views) now opens the lead's page directly. Lead-less manual events are not clickable.",
        es: "Al hacer clic en una cita/seguimiento del calendario (tanto en la vista Agenda como en la grilla Mes) ahora se abre directamente la ficha del lead. Los eventos manuales sin lead no son clickeables.",
      },
    ],
  },
  {
    version: "0.31.0",
    date: "2026-06-02",
    title: {
      en: "New Calendar tab: agenda + month grid + manual events",
      es: "Nuevo tab Calendario: agenda + grilla mensual + eventos manuales",
    },
    changes: [
      {
        en: "New Calendar tab in the nav that brings together, in one place, all lead visits, manual events and pending system tasks (follow-ups), in the office timezone.",
        es: "Nuevo tab Calendario en el nav que reúne en un solo lugar todas las visitas de leads, los eventos manuales y los pendientes del sistema (follow-ups), en la zona horaria de la oficina.",
      },
      {
        en: "Two toggleable views: Agenda (list grouped by day — Today/Tomorrow/date) and Month (month grid with the events per day).",
        es: "Dos vistas con toggle: Agenda (lista agrupada por día — Hoy/Mañana/fecha) y Mes (grilla mensual con los eventos por día).",
      },
      {
        en: "'Add event' button to create manual events (title, date/time, duration, notes) — they don't need to be tied to a lead. Interpreted in the office timezone.",
        es: "Botón 'Agregar evento' para crear eventos manuales (título, fecha/hora, duración, notas) — no necesitan estar ligados a un lead. Se interpretan en la zona horaria de la oficina.",
      },
      {
        en: "Backend: visit `lead_id` is now optional (+ `title`), endpoints `GET /visits` (all), `POST /visits` (manual event) and `GET /visits/agenda` (visits + pending).",
        es: "Backend: `lead_id` de las visitas ahora es opcional (+ `title`), endpoints `GET /visits` (todas), `POST /visits` (evento manual) y `GET /visits/agenda` (visitas + pendientes).",
      },
    ],
  },
  {
    version: "0.30.0",
    date: "2026-06-02",
    title: {
      en: "Office timezone: appointments booked in local time (not UTC)",
      es: "Zona horaria de la oficina: las citas se agendan en hora local (no UTC)",
    },
    changes: [
      {
        en: "Bug: the voice agent read \"2 PM\" as 2 PM UTC → the appointment landed at 8 AM. Now the spoken time is interpreted in the office TIMEZONE and stored correctly (2 PM Denver = 20:00 UTC).",
        es: "Bug: la agente de voz interpretaba \"2 PM\" como 2 PM UTC → la cita quedaba a las 8 AM. Ahora la hora hablada se interpreta en la ZONA HORARIA de la oficina y se guarda correctamente (2 PM Denver = 20:00 UTC).",
      },
      {
        en: "New Timezone preference in Settings: auto-detected from the browser the first time and changeable anytime. Defines how the agent interprets times and how all visits are shown.",
        es: "Nueva preferencia de Zona Horaria en Settings: se auto-detecta del navegador la primera vez y podés cambiarla cuando quieras. Define cómo el agente interpreta las horas y cómo se muestran todas las visitas.",
      },
      {
        en: "Visits now show in the office timezone with its abbreviation (e.g. \"2:00 PM MDT\"), no matter where you view the dashboard from.",
        es: "Las visitas se muestran ahora en la zona horaria de la oficina con su abreviatura (ej. \"2:00 PM MDT\"), sin importar desde dónde mires el dashboard.",
      },
    ],
  },
  {
    version: "0.29.1",
    date: "2026-06-02",
    title: {
      en: "Missing lead: friendly 'not found' state (no more raw red error)",
      es: "Lead inexistente: estado 'no encontrado' amigable (no más error rojo crudo)",
    },
    changes: [
      {
        en: "Opening a lead that no longer exists (e.g. an old link to a merged/deleted record) showed a raw red 'API 404: Lead not found' box. Now it shows a clean 'Lead not found' state with a hint that it may have been merged/removed and a button back to the leads list.",
        es: "Abrir un lead que ya no existe (ej. un link viejo a una ficha que se fusionó o se borró) mostraba un cuadro rojo crudo 'API 404: Lead not found'. Ahora muestra un estado limpio 'Lead no encontrado' con la pista de que pudo fusionarse/eliminarse y un botón para volver a la lista de leads.",
      },
    ],
  },
  {
    version: "0.29.0",
    date: "2026-06-02",
    title: {
      en: "Inbox: 'new + pending' counter and quick-access dropdown",
      es: "Inbox: contador 'nuevo + pendiente' y menú desplegable de acceso rápido",
    },
    changes: [
      {
        en: "The Inbox number in the nav now also counts NEW unreviewed communications (e.g. a voice call that just ended), not only those awaiting your reply. So a new call shows up instantly.",
        es: "El número del Inbox en el nav ahora cuenta también las comunicaciones NUEVAS sin revisar (ej. una llamada de voz recién terminada), no solo las que esperan tu respuesta. Así una llamada nueva se refleja al instante.",
      },
      {
        en: "Clicking the Inbox opens a menu: 'Go to inbox' (general section) on top and, below, direct access to each new/pending communication (with its channel icon 🗣️✉️💬 and preview) that jumps straight to the lead.",
        es: "Clic en el Inbox abre un menú: arriba 'Ir a la bandeja' (sección general) y debajo acceso directo a cada comunicación nueva/pendiente (con su ícono de canal 🗣️✉️💬 y vista previa) que lleva directo a la ficha del lead.",
      },
      {
        en: "Opening a lead marks it reviewed and removes it from the counter — unless it's still awaiting your reply (that clears on reply or with 'Handled').",
        es: "Abrir un lead lo marca como revisado y lo saca del contador — salvo que todavía esté esperando tu respuesta (ese se limpia al responder o con 'Atendido').",
      },
      {
        en: "Backend: new `needs_attention` (= awaiting reply OR new unhandled activity in the last 24h) + `attention` filter in `GET /inbox` and `attention` field in the counter.",
        es: "Backend: nuevo `needs_attention` (= esperando respuesta O actividad nueva sin atender en las últimas 24h) + filtro `attention` en `GET /inbox` y campo `attention` en el contador.",
      },
    ],
  },
  {
    version: "0.28.1",
    date: "2026-06-02",
    title: {
      en: "Voice fix: the call stays on ONE lead (transcript + visit + data)",
      es: "Fix voz: la llamada queda en UNA sola ficha (transcript + visita + datos)",
    },
    changes: [
      {
        en: "Bug: a call split into two leads — the VISIT landed on the number the caller dictated and the TRANSCRIPT on the real caller id. Fix: `book_visit` now anchors the lead to the caller id (the same one the end-of-call ingest uses) and keeps the dictated number as a callback note. So visit and transcript stay on the same lead.",
        es: "Bug: una llamada se partía en dos leads — la VISITA caía en el número que el cliente dictaba y la TRANSCRIPCIÓN en el caller id real. Fix: `book_visit` ahora ancla el lead al caller id (el mismo que usa el ingest del end-of-call), y guarda el número dictado como nota de callback. Así visita y transcripción quedan en la misma ficha.",
      },
      {
        en: "Bug: VAPI returned `structuredData` in a nested shape (`customer_info`/`property_inquiry`) that wasn't mapped → the lead ended up with no intent/zone/budget. Fix: `_flatten_voice_structured` normalizes both flat and nested shapes; plus an EXPLICIT schema is set on the assistant so future calls are deterministic.",
        es: "Bug: VAPI devolvía el `structuredData` en un shape anidado (`customer_info`/`property_inquiry`) que no se mapeaba → el lead quedaba sin intención/zona/presupuesto. Fix: `_flatten_voice_structured` normaliza el shape plano Y el anidado; además se define un schema EXPLÍCITO en el assistant para que las llamadas futuras vengan deterministas.",
      },
    ],
  },
  {
    version: "0.28.0",
    date: "2026-06-02",
    title: {
      en: "Phase 13 · Voice agent (VAPI) — calls that qualify and book visits",
      es: "Phase 13 · Agente de voz (VAPI) — llamadas que cualifican y agendan visitas",
    },
    changes: [
      {
        en: "New VOICE channel: the agent answers calls via VAPI (11labs female English voice + Claude Sonnet 4.5 as the realtime brain). It qualifies the client (buy/rent/valuation, zone, budget, timeline) and can BOOK A VISIT during the same call.",
        es: "Nuevo canal de VOZ: el agente atiende llamadas vía VAPI (voz femenina en inglés 11labs + Claude Sonnet 4.5 como cerebro en tiempo real). Cualifica al cliente (compra/renta/tasación, zona, presupuesto, timeline) y puede AGENDAR UNA VISITA durante la misma llamada.",
      },
      {
        en: "On hang-up, the call is ingested into the lead timeline (channel=\"voice\") with the full transcript, extracted fields and recomputed score — same as SMS/email. It shows in `/leads/{id}` with voice bubbles 🗣️.",
        es: "Al colgar, la llamada se ingiere al timeline del lead (channel=\"voice\") con la transcripción completa, los campos extraídos y el score recalculado — igual que SMS/email. Aparece en `/leads/{id}` con las burbujas de voz 🗣️.",
      },
      {
        en: "Backend: `services/voice.py` (VAPI secret verification, end-of-call-report parsing, `check_availability`/`book_visit` tool-calls reusing Phase 5 Cal.com) + `POST /api/v1/webhooks/voice` (answers tool-calls live and, with no LLM, ingests the finished call). Idempotent per call_id.",
        es: "Backend: `services/voice.py` (verificación del secret de VAPI, parseo del end-of-call-report, tool-calls `check_availability`/`book_visit` que reutilizan Cal.com de Phase 5) + `POST /api/v1/webhooks/voice` (responde los tool-calls en vivo y, sin LLM, ingiere la llamada terminada). Idempotente por call_id.",
      },
      {
        en: "`VOICE_SIMULATED=true` by default (dev + demo need no VAPI account). Outbound (the agent CALLING leads) is left for a future phase. Doc: `docs/setup-vapi.md`.",
        es: "`VOICE_SIMULATED=true` por defecto (dev + demo no necesitan cuenta VAPI). Outbound (que el agente LLAME a leads) queda para una fase futura. Doc: `docs/setup-vapi.md`.",
      },
    ],
  },
  {
    version: "0.27.1",
    date: "2026-06-01",
    title: {
      en: "More robust email threading: full References chain",
      es: "Threading de email más robusto: References con la cadena completa del hilo",
    },
    changes: [
      {
        en: "Threading hardening: the agent's reply now sets the `References` header to the FULL CHAIN (thread root … lead's message), not just `In-Reply-To` to the parent. This makes Gmail/Outlook reliably nest the reply inside the conversation instead of opening a new thread.",
        es: "Refuerzo del threading: la respuesta del agente ahora setea el header `References` con la CADENA COMPLETA (raíz del hilo … mensaje del lead), no solo el `In-Reply-To` al padre. Esto hace que Gmail/Outlook aniden la respuesta dentro de la conversación de forma confiable en vez de abrir un hilo nuevo.",
      },
      {
        en: "`services/email.py::send_email` accepts `references`; `conversation.py` builds the chain from `thread_id` (root) + `external_id` (inbound message) and passes it to the send.",
        es: "`services/email.py::send_email` acepta `references`; `conversation.py` arma la cadena desde `thread_id` (raíz) + `external_id` (mensaje entrante) y la pasa al envío.",
      },
    ],
  },
  {
    version: "0.27.0",
    date: "2026-06-01",
    title: {
      en: "Inbound email: fetch real body + Message-ID (Received Emails API) → correct threading",
      es: "Inbound email: traer cuerpo + Message-ID reales (Received Emails API) → threading correcto",
    },
    changes: [
      {
        en: "Cause of 'replies as a new email instead of nesting into the thread': Resend's `email.received` webhook is METADATA-ONLY (no body or headers), so the inbound arrived with empty content and without the real Message-ID → the reply couldn't be threaded.",
        es: "Causa del 'responde con correo nuevo en vez de enganchar al hilo': el webhook `email.received` de Resend es SOLO-METADATA (sin cuerpo ni headers), así que el inbound entraba con contenido vacío y sin el Message-ID real → la respuesta no podía threadearse.",
      },
      {
        en: "Fix: the webhook handler now calls `GET /emails/inbound/{id}` (Received Emails API) to fetch the FULL email — `text`, RFC822 `message_id` and `references`/`in_reply_to` — and passes it to the orchestrator. So the agent reads the real message and the reply goes out with correct `In-Reply-To`/`References` → Gmail nests it into the thread.",
        es: "Fix: el handler del webhook ahora hace `GET /emails/inbound/{id}` (Received Emails API) para traer el correo COMPLETO — `text`, `message_id` RFC822 y `references`/`in_reply_to` — y se lo pasa al orquestador. Así el agente lee el mensaje real y la respuesta sale con `In-Reply-To`/`References` correctos → Gmail la engancha al hilo.",
      },
      {
        en: "`services/email.py`: new `fetch_inbound_email(id)` + `_strip_quoted_reply()` (drops the quoted history like 'On … wrote:' / '>' so the agent sees only the new message). The SIMULATED path (tests) skips the fetch (it already carries the body).",
        es: "`services/email.py`: nuevo `fetch_inbound_email(id)` + `_strip_quoted_reply()` (quita el historial citado tipo 'On … wrote:' / '>' para que el agente vea solo el mensaje nuevo). El path SIMULADO (tests) no hace fetch (ya trae el cuerpo).",
      },
      {
        en: "Note: external delivery (Gmail→Resend) WAS working — the emails were in the Received Emails API; what was missing was pulling their content into the backend.",
        es: "Nota: la entrega externa (Gmail→Resend) SÍ funcionaba — los correos estaban en la Received Emails API; lo que faltaba era traer su contenido al backend.",
      },
    ],
  },
  {
    version: "0.26.1",
    date: "2026-06-01",
    title: {
      en: "Email anti-loop guard: the agent never replies to itself",
      es: "Guard anti-loop de email: el agente nunca se responde a sí mismo",
    },
    changes: [
      {
        en: "Security fix: an inbound email whose sender is OUR OWN sending address (`noreply@<domain>`) is now ignored. Without this, a reply/bounce addressed to noreply@ re-entered through the inbound webhook and the agent answered itself in an infinite loop (burning LLM + sending emails). Found during inbound testing.",
        es: "Fix de seguridad: un email entrante cuyo remitente es NUESTRA propia dirección de envío (`noreply@<dominio>`) ahora se ignora. Sin esto, una respuesta/bounce dirigida a noreply@ volvía a entrar por el webhook inbound y el agente se respondía a sí mismo en un loop infinito (gastando LLM + enviando emails). Detectado en pruebas de inbound.",
      },
      {
        en: "`services/conversation.py`: guard at the start of `handle_inbound_message` — if `channel=email` and the sender == the `RESEND_FROM` address, it returns `ignored_self_loop` without creating a lead or replying. +1 test.",
        es: "`services/conversation.py`: guard al inicio de `handle_inbound_message` — si `channel=email` y el remitente == la dirección de `RESEND_FROM`, retorna `ignored_self_loop` sin crear lead ni responder. +1 test.",
      },
    ],
  },
  {
    version: "0.26.0",
    date: "2026-06-01",
    title: {
      en: "Agent language: English by default, mirroring the lead's language (or the one they ask for)",
      es: "Idioma del agente: inglés por defecto, espejando el idioma del lead (o el que pida)",
    },
    changes: [
      {
        en: "The agent's communications are now in ENGLISH by default. If the lead writes in another supported language (es/en) it replies in that language (mirroring), and if they explicitly ask for another language, the agent switches to it.",
        es: "Las comunicaciones del agente ahora son en INGLÉS por defecto. Si el lead escribe en otro idioma soportado (es/en) se le responde en ese idioma (mirroring), y si pide explícitamente otro idioma, el agente cambia a ese.",
      },
      {
        en: "`services/i18n.py`: `DEFAULT_LANGUAGE` changed from `es` to `en` (default when the language can't be detected / text is ambiguous). The steering line now allows an explicit override ('UNLESS the client asks for another language').",
        es: "`services/i18n.py`: `DEFAULT_LANGUAGE` pasó de `es` a `en` (default cuando no se detecta idioma / texto ambiguo). La línea de steering ahora permite override explícito ('UNLESS the client asks for another language' / 'SALVO que pida otro idioma').",
      },
      {
        en: "`services/conversation.py`: the default supported-language order is now `['en','es']` (in the reply and the suggestions) → an unsupported language falls back to English. Before, the default was Spanish.",
        es: "`services/conversation.py`: el orden de idiomas soportados por defecto pasó a `['en','es']` (en el reply y en las sugerencias) → un idioma no soportado cae a inglés. Antes el default era español.",
      },
      {
        en: "i18n tests: +3 (English default, en-first mirroring, override on explicit request).",
        es: "Tests i18n: +3 (default inglés, mirroring con orden en-first, override por solicitud explícita).",
      },
    ],
  },
  {
    version: "0.25.0",
    date: "2026-06-01",
    title: {
      en: "Local LLM fallback with Gemma (Google) via Ollama — the agent replies even when paid quotas are exhausted",
      es: "Fallback LLM local con Gemma (Google) vía Ollama — el agente responde aunque las cuotas de pago estén agotadas",
    },
    changes: [
      {
        en: "Detected cause: the agent stopped replying to leads because BOTH paid LLM providers ran out of quota (Kimi: 'usage limit for this billing cycle'; MiniMax: 'usage limit exceeded'). It wasn't email or code.",
        es: "Causa detectada: el agente dejó de responder a los leads porque los DOS proveedores LLM de pago quedaron sin cuota (Kimi: 'usage limit for this billing cycle'; MiniMax: 'usage limit exceeded'). No era el email ni el código.",
      },
      {
        en: "Solution: a third LLM provider was added — Gemma (Google's open model) running LOCALLY on Ollama on the ROG — as a free final fallback. Order: Kimi → MiniMax → local Gemma. The paid ones stay first for quality; when both fail, local Gemma guarantees the lead gets a reply at no cost or quota.",
        es: "Solución: se agregó un tercer proveedor LLM — Gemma (modelo open de Google) corriendo LOCAL en Ollama en el ROG — como fallback final gratuito. Orden: Kimi → MiniMax → Gemma local. Los de pago siguen primero por calidad; cuando ambos fallan, Gemma local garantiza que el lead reciba respuesta sin costo ni cuota.",
      },
      {
        en: "`services/llm.py`: new `ollama` provider speaking Ollama's native API (`/api/chat`, with `format=json` for the classifier), separate from Kimi/MiniMax's Anthropic protocol. Enabled with `OLLAMA_ENABLED=true`. +1 test.",
        es: "`services/llm.py`: nuevo provider `ollama` que habla la API nativa de Ollama (`/api/chat`, con `format=json` para el clasificador), separado del protocolo Anthropic de Kimi/MiniMax. Se activa con `OLLAMA_ENABLED=true`. +1 test.",
      },
      {
        en: "Config: `OLLAMA_ENABLED`/`OLLAMA_BASE_URL`/`OLLAMA_MODEL`/`OLLAMA_TIMEOUT_SECONDS` in config.py + docker-compose. On the ROG the demo uses `gemma3:4b` (fits the RTX 3070 8GB).",
        es: "Config: `OLLAMA_ENABLED`/`OLLAMA_BASE_URL`/`OLLAMA_MODEL`/`OLLAMA_TIMEOUT_SECONDS` en config.py + docker-compose. En el ROG el demo usa `gemma3:4b` (entra en la RTX 3070 8GB).",
      },
    ],
  },
  {
    version: "0.24.1",
    date: "2026-05-31",
    title: {
      en: "Fix Add Lead: budget accepts '600k'/'1.2M' and readable validation errors",
      es: "Fix Add Lead: presupuesto acepta '600k'/'1.2M' y errores de validación legibles",
    },
    changes: [
      {
        en: "Bug: in Add Lead, typing the budget as '600k'/'800k' sent the raw string to the backend → 422 'Input should be a valid decimal', and the error showed as raw JSON in the modal.",
        es: "Bug: en Add Lead, escribir el presupuesto como '600k'/'800k' mandaba el string crudo al backend → 422 'Input should be a valid decimal', y el error se mostraba como JSON crudo en el modal.",
      },
      {
        en: "Fix: the budget is now normalized on the client — it accepts '600k', '1.2M', '600,000', '$850000' and converts them to a number before sending (k=×1,000, M=×1,000,000). If something stays non-numeric, it shows a clear notice instead of sending garbage to the backend.",
        es: "Fix: el presupuesto ahora se normaliza en el cliente — acepta '600k', '1.2M', '600,000', '$850000' y los convierte a número antes de enviar (k=×1.000, M=×1.000.000). Si queda algo no numérico, muestra un aviso claro en vez de mandar basura al backend.",
      },
      {
        en: "Fix: `errorDetail` (lib/api.ts) now formats FastAPI validation errors (when `detail` is an array) as readable 'field: message' text instead of dumping raw JSON (which could also break React if rendered as an object).",
        es: "Fix: `errorDetail` (lib/api.ts) ahora formatea los errores de validación de FastAPI (cuando `detail` es un array) como texto legible 'campo: mensaje' en vez de volcar el JSON crudo (que además podía romper React si se renderizaba como objeto).",
      },
    ],
  },
  {
    version: "0.24.0",
    date: "2026-05-31",
    title: {
      en: "Power layer in Properties (search + type chips + sort) and Analytics (weekly trend)",
      es: "Capa de potencia en Properties (buscador + chips de tipo + orden) y Analytics (tendencia semanal)",
    },
    changes: [
      {
        en: "Continues the Claude Design desktop work: the same 'intuitive but powerful' layer, now in Properties and Analytics. Frontend only, no backend changes.",
        es: "Continúa el diseño de escritorio de Claude Design: misma capa 'intuitivo pero potente' ahora en Properties y Analytics. Solo frontend, sin cambios de backend.",
      },
      {
        en: "Properties = CRM-style explorer: live search (zone/address/title/type) with `/` shortcut, filter chips by property type (derived from loaded listings), max-price filter, toggleable Recent↔Price sort, 'N of M active' counter, empty state with clear. The Sync MLS button stays.",
        es: "Properties = explorador estilo CRM: buscador en vivo (zona/dirección/título/tipo) con atajo `/`, chips de filtro por tipo de propiedad (derivados de los listings cargados), filtro de precio máximo, orden conmutable Recientes↔Precio, contador 'N de M activas', estado vacío con limpiar. Se mantiene el botón Sincronizar MLS.",
      },
      {
        en: "Analytics: ▲/▼ trend indicators computed for real from `leads_per_day` — a new 'New this week' card (sum of the last 7 days) with a % delta vs the previous 7 days, and the per-day chart highlights the current week (live bars) vs the previous one (dimmed). No invented metrics: the trend only shows where there's real time series.",
        es: "Analytics: indicadores de tendencia ▲/▼ calculados de verdad desde `leads_per_day` — nueva tarjeta 'Nuevos esta semana' (suma de los últimos 7 días) con delta % vs. los 7 días previos, y la gráfica por día resalta la semana actual (barras vivas) vs la anterior (atenuadas). Sin métricas inventadas: la tendencia solo se muestra donde hay serie temporal real.",
      },
      {
        en: "i18n EN+ES for everything new. All responsive; doesn't touch mobile or the rest of the dashboard.",
        es: "i18n EN+ES para todo lo nuevo. Todo responsive; no toca móvil ni el resto del dashboard.",
      },
    ],
  },
  {
    version: "0.23.0",
    date: "2026-05-29",
    title: {
      en: "More powerful desktop: CRM-style Leads (search + filters + sort) and detail with quick actions + 'Why this score'",
      es: "Escritorio más potente: Leads tipo CRM (buscador + filtros + orden) y detalle con acciones rápidas + 'Why this score'",
    },
    changes: [
      {
        en: "Implements the Claude Design desktop design: make the realtor feel the system is intuitive yet powerful. (Mobile shipped in v0.22.0; this is the desktop layer.)",
        es: "Implementa el diseño de escritorio de Claude Design: que el realtor sienta el sistema intuitivo pero potente. (El móvil quedó en v0.22.0; esto es la capa de escritorio.)",
      },
      {
        en: "Leads is now a CRM-style explorer (`LeadsExplorer`, replaces FilterBar+LeadsTable): live search (name/zone/contact/intent/type) with `/` keyboard shortcut, smart filter chips (All · 🔥 Hot · To reply · New · Qualified · Visiting · Won), toggleable Priority↔Recent sort (server-side) with 'N of M' counter, richer rows (red→amber accent bar on hot, amber 'to reply' dot, hover chevron) and an empty state with clear filters.",
        es: "Leads ahora es un explorador tipo CRM (`LeadsExplorer`, reemplaza FilterBar+LeadsTable): buscador en vivo (nombre/zona/contacto/intención/tipo) con atajo de teclado `/`, chips de filtro inteligentes (Todos · 🔥 Hot · Por responder · New · Qualified · Visiting · Won), orden conmutable Prioridad↔Reciente (server-side vía sort) con contador 'N de M', filas más ricas (barra de acento rojo→ámbar en hot, punto ámbar de 'por responder', chevron al hover) y estado vacío con limpiar filtros.",
      },
      {
        en: "Backend: `GET /leads` now returns `needs_response` per lead (last inbound message = awaiting reply), with a grouped query scoped to the page (no N+1, same pattern as the inbox). Feeds the 'To reply' chip and the row dot. +1 test.",
        es: "Backend: `GET /leads` ahora devuelve `needs_response` por lead (último mensaje entrante = espera respuesta), con una query agrupada scoped a la página (sin N+1, mismo patrón que el buzón). Alimenta el chip 'Por responder' y el punto de la fila. +1 test.",
      },
      {
        en: "Lead detail: a quick-actions bar (Reply → focuses the composer · Call → tel: on phone leads · Book visit → scroll to visits · Mark won → PATCH status=won) + a 'Why this score' card visualizing the real `score_breakdown` (Intent/Budget/Engagement/Urgency/Zone/Type/Recency/Visit) with gradient bars.",
        es: "Detalle del lead: barra de acciones rápidas (Responder → enfoca el composer · Llamar → tel: en leads con teléfono · Agendar visita → scroll a visitas · Marcar ganado → PATCH status=won) + tarjeta 'Why this score' que visualiza el `score_breakdown` real (Intención/Presupuesto/Interacción/Urgencia/Zona/Tipo/Recencia/Visita) con barras degradadas.",
      },
      {
        en: "Global polish: accessible focus ring (`:focus-visible`) + dark scrollbar matching the noir.",
        es: "Pulido global: anillo de foco accesible (`:focus-visible`) + scrollbar oscuro a juego con el noir.",
      },
      {
        en: "i18n EN+ES for everything new. The desktop gains power without breaking the mobile version (all responsive).",
        es: "i18n EN+ES para todo lo nuevo. El escritorio gana potencia sin romper la versión móvil (todo responsive).",
      },
    ],
  },
  {
    version: "0.22.1",
    date: "2026-05-29",
    title: {
      en: "Fix: 'Sign in with Google' works on mobile (popup → redirect)",
      es: "Fix: 'Sign in with Google' funciona en móvil (popup → redirect)",
    },
    changes: [
      {
        en: "Bug: on the phone, tapping 'Sign in with Google' opened a new tab at `accounts.google.com/gsi/transform` that stayed BLANK and wouldn't continue. Cause: the button used popup mode by default; mobile browsers open the popup as a separate tab and the credential never returns to the original tab. (On desktop the popup did work.) The v0.22.0 mobile release didn't cause it — the Google config was correct.",
        es: "Bug: en el teléfono, tocar 'Sign in with Google' abría una pestaña nueva en `accounts.google.com/gsi/transform` que quedaba EN BLANCO y no dejaba continuar. Causa: el botón usaba el modo popup por defecto; los navegadores móviles abren el popup como pestaña separada y el credencial nunca vuelve a la pestaña original. (En desktop el popup sí funcionaba.) No lo causó la release móvil v0.22.0 — la config de Google estaba correcta.",
      },
      {
        en: "Fix: the button now uses `ux_mode=redirect` + `login_uri` → Google does a full-page navigation (no popups) and posts the ID token to the backend. Works the same on mobile and desktop.",
        es: "Fix: el botón ahora usa `ux_mode=redirect` + `login_uri` → Google hace una navegación de página completa (sin popups) y postea el ID token al backend. Funciona igual en móvil y desktop.",
      },
      {
        en: "Backend: new `POST /api/v1/auth/login/google/callback` that verifies the anti-CSRF double-submit token (`g_csrf_token` body == cookie), validates the ID token + allow-list (reuses the JSON-flow helpers), sets the session cookie and redirects to `/leads`. Failures → `/login?error=google_failed|google_denied` (the login page shows the notice). +4 tests.",
        es: "Backend: nuevo `POST /api/v1/auth/login/google/callback` que verifica el token doble-submit anti-CSRF (`g_csrf_token` body == cookie), valida el ID token + allow-list (reusa los helpers del flujo JSON), setea la cookie de sesión y redirige a `/leads`. Fallos → `/login?error=google_failed|google_denied` (la página de login muestra el aviso). +4 tests.",
      },
      {
        en: "Requires adding ONE URL in Google Cloud Console → Authorized redirect URIs: `https://inmo-demo.ekoaiautomation.com/api/v1/auth/login/google/callback` (see docs/setup-google-signin.md). Password login didn't change.",
        es: "Requiere agregar UNA URL en Google Cloud Console → Authorized redirect URIs: `https://inmo-demo.ekoaiautomation.com/api/v1/auth/login/google/callback` (ver docs/setup-google-signin.md). El login por contraseña no cambió.",
      },
    ],
  },
  {
    version: "0.22.0",
    date: "2026-05-29",
    title: {
      en: "Native-app-style mobile dashboard: bottom tab bar + slim top bar + notch",
      es: "Dashboard móvil tipo app nativa: barra de pestañas inferior + barra superior delgada + notch",
    },
    changes: [
      {
        en: "Fixed bottom tab bar (phones only, hidden on desktop): Discovery · Leads · Inbox · Properties · Stats. The active tab is highlighted in violet per the current route; Inbox shows an amber dot when there are pending items. It's the primary navigation on mobile, native-app style.",
        es: "Barra de pestañas inferior fija (solo en teléfonos, oculta en escritorio): Discovery · Leads · Inbox · Properties · Stats. La pestaña activa se resalta en violeta según la ruta actual; Inbox muestra un punto ámbar cuando hay pendientes. Es la navegación principal en móvil, estilo app nativa.",
      },
      {
        en: "The top bar is simplified on mobile: brand + language + logout (and a Settings gear for admins, since it's not in the tab bar). The full desktop links hide below `md`. Desktop doesn't change.",
        es: "La barra superior se simplifica en móvil: marca + idioma + salir (y engranaje de Settings para admins, ya que no está en la tab bar). Los enlaces completos de escritorio se ocultan por debajo de `md`. El escritorio no cambia.",
      },
      {
        en: "Notch / safe-area support: `viewport-fit=cover` + dark `theme-color` + apple-web-app metadata; the tab bar respects `env(safe-area-inset-bottom)` and content reserves bottom space (via `body:has(.eko-tabbar)`, without affecting login/about which have no tab bar).",
        es: "Soporte de notch / safe-area: `viewport-fit=cover` + `theme-color` oscuro + metadatos apple-web-app; la tab bar respeta `env(safe-area-inset-bottom)` y el contenido reserva espacio inferior (vía `body:has(.eko-tabbar)`, sin afectar login/about que no tienen tab bar).",
      },
      {
        en: "Touch composer on mobile: full-width channel selector (SMS/Email/Voice) with bigger tap targets; 'Suggest replies' and 'Send' buttons easier on the thumb. Desktop stays the same.",
        es: "Composer táctil en móvil: selector de canal (SMS/Email/Voz) a ancho completo con áreas de toque más grandes; botones 'Sugerir respuestas' y 'Enviar' más cómodos para el dedo. En escritorio queda igual.",
      },
      {
        en: "Single-column stacking was already handled in the pages via Tailwind responsive classes; this release adds the missing native mobile chrome.",
        es: "El stacking a una columna ya estaba resuelto en las páginas vía clases responsive de Tailwind; este release añade la capa de chrome nativo móvil que faltaba.",
      },
    ],
  },
  {
    version: "0.21.2",
    date: "2026-05-28",
    title: {
      en: "Inbox 'handled' state in its own column (removes the Lead.meta race)",
      es: "Estado 'atendido' del buzón en columna propia (elimina race en Lead.meta)",
    },
    changes: [
      {
        en: "The inbox 'handled' state moved from `Lead.meta[\"inbox\"][\"handled_at\"]` (JSON blob) to a dedicated column `leads.inbox_handled_at` (Alembic 009, backfilled from the existing JSON). Before, marking handled reassigned the WHOLE meta dict → it could clobber (or be clobbered by) another concurrent meta writer (e.g. discovery enrichment writing `meta.enrichment`). Now they're separate columns and don't interfere.",
        es: "El estado 'atendido' del buzón se movió de `Lead.meta[\"inbox\"][\"handled_at\"]` (blob JSON) a una columna dedicada `leads.inbox_handled_at` (Alembic 009, con backfill desde el JSON existente). Antes, marcar atendido reasignaba TODO el dict meta → podía pisar (o ser pisado por) otro writer concurrente del meta (p.ej. el enriquecimiento de discovery escribiendo `meta.enrichment`). Ahora son columnas distintas y no se interfieren.",
      },
      {
        en: "set_handled() now does `lead.inbox_handled_at = when` (no ISO parsing or dict reassignment). Removed the silent parse that could leave a lead 'pending' forever on a corrupt value.",
        es: "set_handled() ahora hace `lead.inbox_handled_at = when` (sin parseo de ISO ni reasignación de dict). Eliminado el parse silencioso que podía dejar un lead 'pendiente' para siempre ante un valor corrupto.",
      },
      {
        en: "Regression test +1: two concurrent sessions on the same lead (one writes meta.enrichment, the other marks handled) → both survive (with the old approach, the last commit erased the other).",
        es: "Test de regresión +1: dos sesiones concurrentes sobre el mismo lead (una escribe meta.enrichment, otra marca atendido) → ambos sobreviven (con el enfoque viejo, el último commit borraba el otro).",
      },
    ],
  },
  {
    version: "0.21.1",
    date: "2026-05-28",
    title: {
      en: "Inbox code-review fixes: past visits, incompatible channel, per-channel counts",
      es: "Fixes de code-review del buzón: visitas pasadas, canal incompatible, counts por canal",
    },
    changes: [
      {
        en: "Fix: the 'Booked' filter showed already-past visits still in scheduled/confirmed (never marked completed). Now _next_visit_per_lead filters scheduled_at >= now → it only counts the NEXT future visit (before it could show the oldest, even a past one).",
        es: "Fix: el filtro 'Con cita' mostraba visitas ya pasadas que seguían en estado scheduled/confirmed (nunca se marcaron completed). Ahora _next_visit_per_lead filtra scheduled_at >= ahora → solo cuenta la PRÓXIMA visita futura (antes podía mostrar la más vieja, incluso pasada).",
      },
      {
        en: "Fix: the channel selector let you pick Email for a phone-only lead (or SMS for an email-only one), which tried to send to an invalid recipient and stored the message as FAILED. Now it validates the channel can reach the lead's identifier (email→address, sms/whatsapp→phone); if not, it returns 'channel_identifier_mismatch' without creating an undeliverable conversation, and the composer shows a clear notice.",
        es: "Fix: el selector de canal permitía elegir Email para un lead identificado solo por teléfono (o SMS para uno de email), lo que intentaba enviar a un destinatario inválido y guardaba el mensaje como FAILED. Ahora se valida que el canal pueda alcanzar al identificador del lead (email→dirección, sms/whatsapp→teléfono); si no, devuelve 'channel_identifier_mismatch' sin crear una conversación no entregable, y el composer muestra un aviso claro.",
      },
      {
        en: "Fix: with ?channel=X the pending/booked counters were computed before filtering by channel → the badges didn't match the rows. Now they're computed over the already-channel-filtered set.",
        es: "Fix: con ?channel=X los contadores pending/booked se calculaban antes de filtrar por canal → los badges no coincidían con las filas. Ahora se calculan sobre el conjunto ya filtrado por canal.",
      },
      {
        en: "Tests +4: past visit doesn't count as 'booked' (+ next_visit_at is the future one), incompatible channel rejected without creating a conversation, create-when-missing uses a compatible channel (whatsapp→sms), counts scoped by channel.",
        es: "Tests +4: visita pasada no cuenta como 'con cita' (+ next_visit_at es la futura), canal incompatible rechazado sin crear conversación, create-when-missing usa canal compatible (whatsapp→sms), counts scoped por canal.",
      },
    ],
  },
  {
    version: "0.21.0",
    date: "2026-05-28",
    title: {
      en: "Communications inbox — lead mailbox with badges, filters and priority",
      es: "Bandeja de comunicaciones — buzón de leads con badges, filtros y prioridad",
    },
    changes: [
      {
        en: "New 'Inbox' tab in the Nav (with a pending counter): an email-style mailbox listing leads with open conversations. Each lead shows its priority (🔥/🟡/⚪), a pending channel badge (✉️ Email / 💬 SMS / 🗣️ Voice) when we owe a reply, and 📅 Visit with date if it has a booked visit; those with nothing pending show '✅ Up to date'.",
        es: "Nueva pestaña 'Bandeja' en el Nav (con contador de pendientes): un buzón estilo correo que lista los leads con conversaciones abiertas. Cada lead muestra su prioridad (🔥/🟡/⚪), un badge del canal pendiente (✉️ Email / 💬 SMS / 🗣️ Voz) cuando esperamos responderle, y 📅 Cita con fecha si tiene una visita agendada; los que no tienen nada pendiente muestran '✅ Al día'.",
      },
      {
        en: "Filters: Pending (default) / Booked / All. Auto-sort by priority (score desc; within the same, the one waiting longest first). 'Pending' = the lead's last message is inbound and we haven't replied/handled it since.",
        es: "Filtros: Pendientes (default) / Con cita / Todos. Orden automático por prioridad (score desc; dentro del mismo, el que espera hace más tiempo primero). 'Pendiente' = el último mensaje del lead es entrante y no lo respondimos/atendimos desde entonces.",
      },
      {
        en: "Marking 'Handled' removes the lead from pending (saved in Lead.meta — no migration); it reappears only if a new lead message arrives. Replying from the conversation also removes it from pending (the last message becomes outbound). A 'Reply' button opens the lead's unified conversation.",
        es: "Marcar 'Atendido' quita el lead de pendientes (se guarda en Lead.meta — sin migración); reaparece solo si entra un nuevo mensaje del lead. Responder desde la conversación también lo saca de pendientes (el último mensaje pasa a saliente). Botón 'Responder' abre la conversación unificada del lead.",
      },
      {
        en: "Backend: services/inbox.py (derived states via grouped queries, no N+1: last message per lead, channels per lead, next active visit) + api/v1/inbox.py (GET /api/v1/inbox?filter=pending|booked|all, GET /inbox/count for the Nav badge, POST/DELETE /inbox/{id}/handled). Protected by the same require_auth as the rest of the data API.",
        es: "Backend: services/inbox.py (estados derivados con queries agrupadas, sin N+1: último mensaje por lead, canales por lead, próxima visita activa) + api/v1/inbox.py (GET /api/v1/inbox?filter=pending|booked|all, GET /inbox/count para el badge del Nav, POST/DELETE /inbox/{id}/handled). Protegido por el mismo require_auth que el resto del data API.",
      },
      {
        en: "Tests +5: pending reflects the last inbound per channel; 'handled' suppresses and a new inbound re-arms; filter=booked only with a visit ordered by date; priority sort + consistent count; mark-handled idempotent + isolated between leads + 404.",
        es: "Tests +5: pending refleja el último entrante por canal; 'atendido' suprime y un nuevo entrante re-arma; filter=booked solo con cita ordenado por fecha; orden por prioridad + count coherente; mark-handled idempotente + aislado entre leads + 404.",
      },
    ],
  },
  {
    version: "0.20.0",
    date: "2026-05-28",
    title: {
      en: "Unified multichannel thread per lead + channel selector + real email (plumbing)",
      es: "Hilo unificado multicanal por lead + selector de canal + email real (plumbing)",
    },
    changes: [
      {
        en: "The lead conversation is now ONE thread that merges ALL channels (SMS + email + WhatsApp) into a time-ordered timeline; each bubble shows its channel icon and the header lists the active channels. Before, you only saw the most recent channel.",
        es: "La conversación del lead ahora es UN solo hilo que junta TODOS los canales (SMS + email + WhatsApp) en una línea de tiempo ordenada por fecha; cada burbuja muestra el ícono de su canal y el header lista los canales activos. Antes solo se veía el canal más reciente.",
      },
      {
        en: "New endpoint GET /api/v1/conversations/{lead_id}/timeline (merges messages from all the lead's conversations with their channel; returns channels[], primary_channel and per-channel summaries; empty 200 if the lead has no conversation yet). MessageOut now includes `channel`.",
        es: "Nuevo endpoint GET /api/v1/conversations/{lead_id}/timeline (mergea los mensajes de todas las conversaciones del lead con su canal; devuelve channels[], primary_channel y resúmenes por canal; 200 vacío si el lead aún no tiene conversación). MessageOut ahora incluye `channel`.",
      },
      {
        en: "The composer lets you CHOOSE the channel when replying (SMS / Email active; Voice disabled 'coming soon', Phase 13). If the lead didn't have that channel, the conversation is created on send. send_human_message accepts `channel` (auto-pick if omitted, back-compat) and rejects voice; HumanMessageIn.channel = Literal[sms,email,whatsapp] (voice → 422).",
        es: "El composer permite ELEGIR el canal al responder (SMS / Email activos; Voz deshabilitada 'próximamente', Phase 13). Si el lead no tenía ese canal, se crea la conversación al enviar. send_human_message acepta `channel` (auto-pick si se omite, back-compat) y rechaza voz; HumanMessageIn.channel = Literal[sms,email,whatsapp] (voz → 422).",
      },
      {
        en: "Fix: the sent message now appears instantly (timeline refetch on the client) instead of relying on router.refresh() — which didn't re-run the client component's effect (the outbound wasn't visible until reload).",
        es: "Fix: el mensaje enviado ahora aparece al instante (refetch del timeline en el cliente) en vez de depender de router.refresh() — que no re-ejecutaba el efecto del componente cliente (el outbound no se veía hasta recargar).",
      },
      {
        en: "Real email (plumbing): docker-compose now passes EMAIL_SIMULATED/RESEND_API_KEY/RESEND_FROM/RESEND_WEBHOOK_SECRET to the backend (was missing); RESEND_FROM default moved to a DEDICATED subdomain (realtors.ekoaiautomation.com) — never mixed with Eko AI Main's biz.ekoaiautomation.com. New guide docs/setup-email.md (subdomain signup + Cloudflare DNS, isolated from the sales platform).",
        es: "Email real (plumbing): docker-compose ahora pasa EMAIL_SIMULATED/RESEND_API_KEY/RESEND_FROM/RESEND_WEBHOOK_SECRET al backend (faltaba); RESEND_FROM default movido a un subdominio DEDICADO (realtors.ekoaiautomation.com) — nunca se mezcla con biz.ekoaiautomation.com de Eko AI Main. Nueva guía docs/setup-email.md (alta de subdominio + DNS Cloudflare, aislado de la sales platform).",
      },
      {
        en: "Tests +8: timeline (2-channel ordered merge, id tiebreak, empty 200) + channel selection (reuses existing conversation, creates if missing, voice 422 + service-level unsupported_channel, auto-pick with no channel).",
        es: "Tests +8: timeline (merge 2 canales ordenado, tiebreak por id, vacío 200) + selección de canal (reusa conversación existente, crea si falta, voz 422 + unsupported_channel a nivel servicio, auto-pick sin canal).",
      },
    ],
  },
  {
    version: "0.19.0",
    date: "2026-05-27",
    title: {
      en: "Sign in with Apple — Apple login (alongside Google + password)",
      es: "Sign in with Apple — login con Apple (además de Google + contraseña)",
    },
    changes: [
      {
        en: "New 'Sign in with Apple' button on /login, below the Google one under the same 'or' separator. Coexists with the password and Google — none replaces the other.",
        es: "Nuevo botón 'Entrar con Apple' en /login, debajo del de Google bajo el mismo separador 'o'. Convive con la contraseña y con Google — ninguno reemplaza al otro.",
      },
      {
        en: "Uses Sign in with Apple JS in popup mode: Apple authenticates in a popup and returns the id_token on the same page; the frontend posts it to POST /api/v1/auth/login/apple.",
        es: "Usa Sign in with Apple JS en modo popup: Apple autentica en una ventana emergente y devuelve el id_token en la misma página; el frontend lo manda a POST /api/v1/auth/login/apple.",
      },
      {
        en: "Backend: verify_apple_id_token validates the identity token's RS256 signature against Apple's public keys (appleid.apple.com/auth/keys), + iss=https://appleid.apple.com, aud=APPLE_CLIENT_ID (the Services ID) and expiry. Reuses the SAME access list as Google (resolve_email_access) — the list is keyed by email, not provider — so an already-authorized email gets in via Apple with the same role.",
        es: "Backend: verify_apple_id_token valida la firma RS256 del identity token contra las llaves públicas de Apple (appleid.apple.com/auth/keys), + iss=https://appleid.apple.com, aud=APPLE_CLIENT_ID (el Services ID) y expiración. Reutiliza la MISMA lista de acceso que Google (resolve_email_access) — la lista se llava por email, no por proveedor — así un correo ya autorizado entra por Apple con el mismo rol.",
      },
      {
        en: "The popup flow returns the id_token directly, so it does NOT require a client secret or .p8 key: just the public Services ID. Apple hidden-relay emails (@privaterelay.appleid.com) only get in if explicitly allow-listed.",
        es: "El flujo popup devuelve el id_token directo, así que NO requiere client secret ni llave .p8: solo el Services ID público. Los correos ocultos de Apple (@privaterelay.appleid.com) solo entran si se autorizan explícitamente.",
      },
      {
        en: "Config: APPLE_CLIENT_ID (backend) + NEXT_PUBLIC_APPLE_CLIENT_ID + NEXT_PUBLIC_APPLE_REDIRECT_URI (frontend, inlined at build). Passed via docker-compose + Dockerfile like Google's. /api/v1/auth/me now reports apple_signin_enabled.",
        es: "Config: APPLE_CLIENT_ID (backend) + NEXT_PUBLIC_APPLE_CLIENT_ID + NEXT_PUBLIC_APPLE_REDIRECT_URI (frontend, inlined en build). Pasados por docker-compose + Dockerfile como los de Google. /api/v1/auth/me ahora reporta apple_signin_enabled.",
      },
      {
        en: "New dependency: pyjwt[crypto] (PyJWKClient to fetch Apple's keys + RSA verification). docs/setup-apple-signin.md with the App ID/Services ID signup at developer.apple.com + troubleshooting.",
        es: "Dependencia nueva: pyjwt[crypto] (PyJWKClient para traer las llaves de Apple + verificación RSA). docs/setup-apple-signin.md con el alta de App ID/Services ID en developer.apple.com + troubleshooting.",
      },
      {
        en: "Tests +4: verify_apple_id_token (happy path with mocked JWKS+decode → verified email; rejects not-configured and unverified email), /me reports apple_signin_enabled, and the Apple login flows (pinned admin + DB member + denied off-list) reusing the Google list.",
        es: "Tests +4: verify_apple_id_token (happy path con JWKS+decode mockeados → email verificado; rechaza no-configurado y email no verificado), /me reporta apple_signin_enabled, y los flujos de login Apple (admin fijado + member de DB + denegado fuera de la lista) reutilizando la lista de Google.",
      },
    ],
  },
  {
    version: "0.18.0",
    date: "2026-05-27",
    title: {
      en: "Version button + changelog in the dashboard",
      es: "Botón de versión + historial de cambios en el dashboard",
    },
    changes: [
      {
        en: "New version button (pill `v0.18.0`) top-right in the Nav, next to the language selector. Clicking it opens a modal with the full version history (version, date, title and changes) read from `lib/version.ts` — like Eko AI Main's.",
        es: "Nuevo botón de versión (pill `v0.18.0`) arriba a la derecha en el Nav, junto al selector de idioma. Al hacer click abre un modal con el historial completo de versiones (versión, fecha, título y cambios) leído de `lib/version.ts` — igual que el de Eko AI Main.",
      },
      {
        en: "The modal closes with ESC, click-outside or the Close button; it locks body scroll while open; rendered via portal. Dashboard violet/noir palette and EN/ES i18n.",
        es: "El modal cierra con ESC, click afuera o el botón Cerrar; bloquea el scroll del body mientras está abierto; se renderiza vía portal. Paleta violeta/noir del dashboard e i18n EN/ES.",
      },
    ],
  },
  {
    version: "0.17.0",
    date: "2026-05-27",
    title: {
      en: "Add Lead — manual lead creation (demo + operational use) with AI kickoff",
      es: "Add Lead — alta manual de leads (demo + uso operativo) con arranque de IA",
    },
    changes: [
      {
        en: "New 'Add Lead' button on /leads + a modal to create a lead by hand. Two uses, same flow: (1) the realtor poses as a client to experience the agent, and (2) the realtor adds a real lead (referral/contact) to their CRM. In both cases the lead enters the SAME pipeline as auto-captured ones — scoring, intent classification, property matching and follow-ups.",
        es: "Nuevo botón 'Add Lead' en /leads + modal para crear un lead a mano. Dos usos con el mismo flujo: (1) el realtor se hace pasar por un cliente para experimentar al agente, y (2) el realtor agrega un lead real (referido/contacto) a su CRM. En ambos casos el lead entra al MISMO pipeline que los capturados automáticamente — scoring, clasificación de intent, matching de propiedades y follow-ups.",
      },
      {
        en: "Optional 'client first message' field: if filled, it's injected as an INBOUND message and triggers the full AI turn (classify + reply + send on the chosen channel) through the same path as a real webhook. On save, the dashboard lands right in the lead's conversation with the AI reply already generated.",
        es: "Campo opcional 'primer mensaje del cliente': si se llena, se inyecta como mensaje INBOUND y dispara el turno completo de la IA (clasifica + responde + envía por el canal elegido) por el mismo camino que un webhook real. Al guardar, el dashboard cae directo en la conversación del lead con la respuesta de la IA ya generada.",
      },
      {
        en: "Modal channels: SMS (default) and Email work today; Voice appears disabled ('coming soon', Phase 13) and WhatsApp is out for now (re-added when enabled). The backend only accepts sms/email for the kickoff, so it doesn't create a conversation that can't be delivered.",
        es: "Canales del modal: SMS (default) y Email funcionan hoy; Voz aparece deshabilitada ('próximamente', Phase 13) y WhatsApp queda fuera por ahora (se re-agrega cuando se habilite). El backend solo acepta sms/email para el arranque, así no se crea una conversación que no se pueda entregar.",
      },
      {
        en: "Backend: POST /api/v1/leads (LeadCreate schema, extra='forbid') with dedupe by identifier (409 if exists), marks meta.source='manual' (NOT demo → a first-class lead, not deletable by seed_demo --reset) and rescores on create. Reuses handle_inbound_message for the first turn; behind the same require_auth as the rest of the data API.",
        es: "Backend: POST /api/v1/leads (schema LeadCreate, extra='forbid') con dedupe por identificador (409 si ya existe), marca meta.source='manual' (NO demo → es un lead de primera clase, no borrable por seed_demo --reset) y rescorea al crear. Reutiliza handle_inbound_message para el primer turno; queda detrás del mismo require_auth que el resto del data API.",
      },
      {
        en: "Frontend: AddLeadButton (modal with the dashboard violet/noir palette), leadsApi.create + LeadCreate interface, EN/ES i18n.",
        es: "Frontend: AddLeadButton (modal con paleta violeta/noir del dashboard), leadsApi.create + interface LeadCreate, i18n EN/ES.",
      },
      {
        en: "Tests +5: create without message (source=manual + score + no conversation), create with first message (mocked LLM → conversation + inbound/outbound), duplicate 409, missing phone 422, unknown field 422.",
        es: "Tests +5: create sin mensaje (source=manual + score + sin conversación), create con primer mensaje (LLM mockeado → conversación + inbound/outbound), duplicado 409, falta phone 422, campo desconocido 422.",
      },
    ],
  },
  {
    version: "0.16.2",
    date: "2026-05-27",
    title: {
      en: "Fix — Google login was failing (missing `requests` library)",
      es: "Fix — el login con Google fallaba (faltaba la librería `requests`)",
    },
    changes: [
      {
        en: "Symptom: the Google button appeared but choosing the account gave 'Google sign-in failed'. Cause: google-auth uses `requests` as the HTTP transport to fetch Google's public keys when validating the ID token, but `requests` is an OPTIONAL dependency and wasn't in requirements → verify_oauth2_token threw 'requests library is not installed' → 401.",
        es: "Síntoma: el botón de Google aparecía pero al elegir la cuenta daba 'Google sign-in failed'. Causa: google-auth usa `requests` como transporte HTTP para traer las llaves públicas de Google al validar el ID token, pero `requests` es dependencia OPCIONAL y no estaba en requirements → verify_oauth2_token tiraba 'requests library is not installed' → 401.",
      },
      {
        en: "Fix: added `requests==2.32.3` to backend/requirements.txt. (Password login was never affected.)",
        es: "Fix: agregado `requests==2.32.3` a backend/requirements.txt. (El password login nunca se vio afectado.)",
      },
      {
        en: "Regression test: `verify_google_id_token` with a malformed token must now fail with 'invalid_id_token', NOT 'google_auth_library_missing' — so a missing transport is caught in CI (before, the tests mocked the verification and didn't catch it).",
        es: "Test de regresión: `verify_google_id_token` con un token malformado ahora debe fallar con 'invalid_id_token', NO con 'google_auth_library_missing' — así un transporte ausente se detecta en CI (antes los tests mockeaban la verificación y no lo agarraban).",
      },
    ],
  },
  {
    version: "0.16.1",
    date: "2026-05-27",
    title: {
      en: "Fix — pass the Google Sign In variables to the containers (compose + Dockerfile)",
      es: "Fix — pasar las variables de Google Sign In a los contenedores (compose + Dockerfile)",
    },
    changes: [
      {
        en: "v0.16.0 brought the Google Sign In code but docker-compose.yml didn't pass the GOOGLE_* variables to the backend, so GOOGLE_ADMIN_EMAILS never reached the container and the bootstrap admin wasn't seeded into allowed_users.",
        es: "v0.16.0 trajo el código de Google Sign In pero el docker-compose.yml no pasaba las variables GOOGLE_* al backend, así que GOOGLE_ADMIN_EMAILS no llegaba al contenedor y el admin bootstrap no se sembraba en allowed_users.",
      },
      {
        en: "Fix: the backend environment block now passes GOOGLE_CLIENT_ID, GOOGLE_ADMIN_EMAILS, GOOGLE_ALLOWED_EMAILS and GOOGLE_ALLOWED_DOMAIN; the frontend receives NEXT_PUBLIC_GOOGLE_CLIENT_ID as a build arg (Next.js inlines NEXT_PUBLIC_* at build time, hence in the Dockerfile, not runtime).",
        es: "Fix: el bloque environment del backend ahora pasa GOOGLE_CLIENT_ID, GOOGLE_ADMIN_EMAILS, GOOGLE_ALLOWED_EMAILS y GOOGLE_ALLOWED_DOMAIN; el frontend recibe NEXT_PUBLIC_GOOGLE_CLIENT_ID como build arg (Next.js inyecta NEXT_PUBLIC_* en tiempo de build, por eso va en el Dockerfile, no en runtime).",
      },
    ],
  },
  {
    version: "0.16.0",
    date: "2026-05-27",
    title: {
      en: "Google Sign In + admin-managed access control (team managed from Settings)",
      es: "Google Sign In + control de acceso por admin (equipo gestionado desde Settings)",
    },
    changes: [
      {
        en: "Google login (Google Identity Services): a 'Sign in with Google' button on /login that coexists with the password. The backend validates the ID token (signature + email_verified) with google-auth and issues the same HMAC session cookie.",
        es: "Login con Google (Google Identity Services): botón 'Entrar con Google' en /login que convive con la contraseña. El backend valida el ID token (firma + email_verified) con la librería google-auth y emite la misma cookie de sesión HMAC.",
      },
      {
        en: "The session now carries identity + role (admin/member). Password login signs in as ADMIN (master key); Google login takes the role from the access list.",
        es: "La sesión ahora lleva identidad + rol (admin/member). El login por contraseña entra como ADMIN (llave maestra); el login por Google toma el rol de la lista de acceso.",
      },
      {
        en: "The allowed-emails list moved from environment variables to the DATABASE (allowed_users table) — admins manage it live from Settings, no redeploy. Each email has an admin or member role.",
        es: "La lista de correos permitidos se movió de variables de entorno a la BASE DE DATOS (tabla allowed_users) — el admin la gestiona en vivo desde Settings, sin redeploy. Cada correo tiene rol admin o member.",
      },
      {
        en: "Settings is back in the nav bar and is ADMIN-ONLY (hidden + 403 for members). It includes the 'Team / Access' panel: add Gmail addresses, set role, promote to admin or remove.",
        es: "Settings volvió a la barra de navegación y es SOLO para admins (oculto y 403 para members). Incluye el panel 'Equipo / Acceso': agregar correos Gmail, asignar rol, promover a admin o quitar.",
      },
      {
        en: "Bootstrap admin pinned by env (GOOGLE_ADMIN_EMAILS) — can't be demoted or removed from the UI, and the API refuses to remove the last admin. Together with the admin-password, this guarantees you never lock yourself out.",
        es: "Admin bootstrap fijado por entorno (GOOGLE_ADMIN_EMAILS) — no se puede degradar ni eliminar desde la UI, y la API rechaza quitar al último admin. Junto con la contraseña-admin, esto garantiza que nunca te quedás afuera.",
      },
      {
        en: "Security: members use the dashboard but get 403 on /team and /settings; a Google account off the list is rejected with a clear message. The GIS flow has no client secret (just the public Client ID).",
        es: "Seguridad: members usan el dashboard pero reciben 403 en /team y /settings; una cuenta de Google fuera de la lista es rechazada con mensaje claro. El flujo GIS no tiene client secret (solo el Client ID público).",
      },
    ],
  },
  {
    version: "0.15.2",
    date: "2026-05-27",
    title: {
      en: "Nav reordered: Discovery · Leads · Properties · Analytics · API · EN",
      es: "Nav reordenado: Discovery · Leads · Properties · Analytics · API · EN",
    },
    changes: [
      {
        en: "Reordered the nav bar to: Discovery, Leads, Properties, Analytics, API, EN (language selector). Discovery goes first (the prospecting flow starts there).",
        es: "Reordené la barra de navegación a: Discovery, Leads, Properties, Analytics, API, EN (selector de idioma). Discovery queda primero (el flujo de prospección arranca ahí).",
      },
      {
        en: "Settings was removed from the top bar so the menu matches what was requested; the page is still available at /settings.",
        es: "Settings se quitó de la barra superior para que el menú coincida con lo pedido; la página sigue disponible en /settings.",
      },
    ],
  },
  {
    version: "0.15.1",
    date: "2026-05-27",
    title: {
      en: "Discovery — SIMULATED fallback per category without a real provider (demo always shows leads)",
      es: "Discovery — fallback a SIMULATED por categoría sin proveedor real (demo siempre muestra leads)",
    },
    changes: [
      {
        en: "In real mode (DISCOVERY_SIMULATED=false, as the ROG demo runs) only investor_llc returned data (free Colorado SOS); the seller categories (fsbo/expired/absentee/preforeclosure/high_equity) and renter came back EMPTY because they have no free real source (ATTOM is paid, FSBO needs a licensed feed).",
        es: "En modo real (DISCOVERY_SIMULATED=false, como corre el demo del ROG) sólo investor_llc traía datos (Colorado SOS gratis); las categorías de vendedor (fsbo/expired/absentee/preforeclosure/high_equity) y renter salían VACÍAS porque no tienen fuente real gratis (ATTOM es pago, FSBO necesita feed licenciado).",
      },
      {
        en: "Fix: if a category has no real provider configured (or returns empty), Discovery falls back to that category's curated SIMULATED leads — so all 7 categories always show demoable leads. Real data (Colorado SOS, and ATTOM once the key is set) takes precedence when present.",
        es: "Fix: si una categoría no tiene proveedor real configurado (o devuelve vacío), Discovery cae a los leads curados SIMULATED de esa categoría — así las 7 categorías siempre muestran leads demoables. Los datos reales (Colorado SOS, y ATTOM cuando se ponga la key) tienen precedencia cuando existen.",
      },
      {
        en: "Test: in real mode, fsbo with no provider still returns simulated leads.",
        es: "Test: en modo real, fsbo sin proveedor sigue devolviendo leads simulados.",
      },
    ],
  },
  {
    version: "0.15.0",
    date: "2026-05-27",
    title: {
      en: "Discovery v2 — search re-oriented to real real-estate leads (not businesses)",
      es: "Discovery v2 — búsqueda reorientada a leads inmobiliarios reales (no negocios)",
    },
    changes: [
      {
        en: "Discovery stopped searching for 'businesses' (Google Maps/Yelp/LinkedIn) and now searches REAL-ESTATE LEADS by category, like an agent prospects. Sellers: FSBO (for sale by owner), expired listings, absentee/out-of-state owners, pre-foreclosure (distressed), high equity (likely-to-sell). Buyers: LLC investors, renters/relocators.",
        es: "Discovery dejó de buscar 'negocios' (Google Maps/Yelp/LinkedIn) y ahora busca LEADS INMOBILIARIOS por categoría, como prospecta un agente. Vendedores: FSBO (venta por dueño), listings expirados, dueños ausentes/fuera del estado, pre-ejecución (distressed), alta plusvalía (likely-to-sell). Compradores: inversores LLC, inquilinos/relocators.",
      },
      {
        en: "Deep research documented in docs/discovery-realestate-research.md (sources by ROI, accessible APIs ATTOM/PropStream/county records/Colorado SOS, and TCPA/DNC compliance).",
        es: "Investigación profunda documentada en docs/discovery-realestate-research.md (fuentes por ROI, APIs accesibles ATTOM/PropStream/county records/Colorado SOS, y cumplimiento TCPA/DNC).",
      },
      {
        en: "Each lead carries motivation ('listing expired 2 weeks ago', 'notice of default'), timeline (immediate/3-6m/exploring), property type and estimated value — which enrichment uses to classify intent (seller→valuation, buyer→buy/rent) and score the lead's heat.",
        es: "Cada lead trae motivación ('listing expiró hace 2 semanas', 'notice of default'), timeline (inmediato/3-6m/explorando), tipo de propiedad y valor estimado — que el enriquecimiento usa para clasificar intent (vendedor→valuation, comprador→buy/rent) y puntuar el calor del lead.",
      },
      {
        en: "SIMULATED-first as always: a curated set of ~17 realistic CO leads per category, $0 without keys. Real per category: investor_llc via Colorado SOS (FREE, already worked); absentee/preforeclosure/high_equity via ATTOM (ATTOM_API_KEY, key-gated stub); fsbo/expired/renter need a licensed feed (stay SIMULATED).",
        es: "SIMULATED-first como siempre: set curado de ~17 leads CO realistas por categoría, $0 sin keys. Real por categoría: investor_llc vía Colorado SOS (GRATIS, ya andaba); absentee/preforeclosure/high_equity vía ATTOM (ATTOM_API_KEY, stub key-gated); fsbo/expired/renter requieren feed licenciado (quedan SIMULATED).",
      },
      {
        en: "API: /discovery/search now takes `category` (instead of `sources`) + an optional `query` refine. BusinessOut/Lead.meta carry motivation/timeline/property_type/est_value.",
        es: "API: /discovery/search ahora toma `category` (en vez de `sources`) + `query` opcional de refine. BusinessOut/Lead.meta llevan motivation/timeline/property_type/est_value.",
      },
      {
        en: "Frontend: category chips (Sellers / Buyers) instead of source toggles, optional refine, and results show motivation + timeline + type + value. Visible DNC/TCPA compliance notice (the leads are prospects, not consented contacts). EN/ES i18n.",
        es: "Frontend: chips de categoría (Vendedores / Compradores) en vez de toggles de fuente, refine opcional, y los resultados muestran motivación + timeline + tipo + valor. Aviso de cumplimiento DNC/TCPA visible (los leads son prospectos, no contactos con consentimiento). i18n EN/ES.",
      },
      {
        en: "Tests updated to categories (simulated search per category, filtering, default to fsbo, cap).",
        es: "Tests actualizados a categorías (search simulado por categoría, filtrado, default a fsbo, cap).",
      },
    ],
  },
  {
    version: "0.14.4",
    date: "2026-05-27",
    title: {
      en: "Fix — show the real error in the UI (no more 'body stream already read')",
      es: "Fix — error real visible en la UI (no más 'body stream already read')",
    },
    changes: [
      {
        en: "The API client (`lib/api.ts`) read an error response body twice (`res.json()` then `res.text()` in the catch), which threw 'Failed to execute text on Response: body stream already read' and MASKED the real error (e.g. a backend 500 showed as that confusing message).",
        es: "El cliente API (`lib/api.ts`) leía el body de una respuesta de error dos veces (`res.json()` y luego `res.text()` en el catch), lo que tiraba 'Failed to execute text on Response: body stream already read' y TAPABA el error real (p.ej. un 500 del backend se mostraba como ese mensaje confuso).",
      },
      {
        en: "Fix: an `errorDetail()` helper that reads the body ONCE as text and then tries `JSON.parse` to extract the `detail`. Applied in `api()` and in `discoveryApi.upload()`.",
        es: "Fix: helper `errorDetail()` que lee el body UNA sola vez como texto y luego intenta `JSON.parse` para sacar el `detail`. Aplicado en `api()` y en `discoveryApi.upload()`.",
      },
      {
        en: "Context: the symptom appeared when the backend returned 500 because the ROG disk was at 100% and Postgres went into recovery mode (crash-loop on 'No space left on device'); space was freed (Docker build cache) and the DB recovered. This fix ensures next time you see the real error, not the double-read one.",
        es: "Contexto: el síntoma apareció cuando el backend devolvió 500 porque el disco del ROG estaba al 100% y Postgres quedó en recovery mode (crash-loop por 'No space left on device'); se liberó espacio (Docker build cache) y la base se recuperó. Este fix asegura que la próxima vez se vea el error real, no el de doble lectura.",
      },
    ],
  },
  {
    version: "0.14.3",
    date: "2026-05-27",
    title: {
      en: "Discovery — server-side enrichment (no longer depends on the browser)",
      es: "Discovery — enriquecimiento server-side (deja de depender del navegador)",
    },
    changes: [
      {
        en: "Problem: leads that went through the flow but stayed un-enriched. Cause: enrichment was only triggered by the FRONTEND loop over the just-CREATED leads — so leads imported before classification (v0.14.2), or skipped by dedupe on re-import, or if the user closed the tab, never got enriched (stayed score 0, no intent).",
        es: "Problema: leads que pasaban por el flujo pero quedaban sin enriquecer. Causa: el enriquecimiento solo lo disparaba el loop del FRONTEND sobre los leads recién CREADOS — así que leads importados antes de la clasificación (v0.14.2), o saltados por dedupe al re-importar, o si el usuario cerraba la pestaña, nunca se enriquecían (quedaban score 0, sin intent).",
      },
      {
        en: "Fix: a server-side enrichment worker. `enrich_pending_leads()` finds unclassified discovery leads (score 0) and enriches them; it runs as an in-process loop (`ENRICHMENT_ENABLED`, every 120s) like the follow-ups one, + a manual endpoint `POST /api/v1/discovery/enrich-pending`. Now enrichment does NOT depend on the browser: every discovery lead ends up classified even if the UI never touched it.",
        es: "Fix: worker server-side de enriquecimiento. `enrich_pending_leads()` busca leads de discovery sin clasificar (score 0) y los enriquece; corre como loop in-process (`ENRICHMENT_ENABLED`, cada 120s) igual que el de follow-ups, + endpoint manual `POST /api/v1/discovery/enrich-pending`. Ahora el enriquecimiento NO depende del navegador: todo lead de discovery termina clasificado aunque la UI no lo haya tocado.",
      },
      {
        en: "Retry-cap: `enrich_lead` counts attempts in `meta.enrichment.attempts`; the sweep gives up on a lead after 3 failures so it doesn't retry forever.",
        es: "Retry-cap: `enrich_lead` cuenta intentos en `meta.enrichment.attempts`; el sweep abandona un lead tras 3 fallos para no reintentar infinito.",
      },
      {
        en: "Backfill: on deploy, the worker (or the manual endpoint) classifies the old leads that were at score 0 / no intent.",
        es: "Backfill: al desplegar, el worker (o el endpoint manual) clasifica los leads viejos que estaban en score 0 / sin intent.",
      },
      {
        en: "The frontend loop stays as immediate feedback (progress bar); the server-side worker is the safety net. Tests +1 (sweep only touches unclassified discovery, respects the cap, doesn't touch conversation leads).",
        es: "El loop del frontend se mantiene como feedback inmediato (barra de progreso); el worker server-side es la red de seguridad. Tests +1 (sweep solo toca discovery sin clasificar, respeta el cap, no toca leads de conversación).",
      },
    ],
  },
  {
    version: "0.14.2",
    date: "2026-05-26",
    title: {
      en: "Discovery — imported leads now get classified (intent + score 🔥) like the rest",
      es: "Discovery — los leads importados ahora se clasifican (intent + score 🔥) como el resto",
    },
    changes: [
      {
        en: "Discovery leads appeared 'bare' in /leads (status new, no intent, score 0 ⚪) versus worked leads showing 🔥/qualified/buy. Now enrichment ALSO classifies and scores the lead, so it shows the same badges (IntentBadge + ScoreBadge with the little flame).",
        es: "Los leads de discovery aparecían 'pelados' en /leads (status new, sin intent, score 0 ⚪) frente a los leads trabajados que muestran 🔥/qualified/buy. Ahora el enriquecimiento TAMBIÉN clasifica y puntúa el lead, así muestra los mismos badges (IntentBadge + ScoreBadge con fueguito).",
      },
      {
        en: "The enrichment LLM now also returns `intent` (buy/rent/valuation/other — best-fit if the contact could be a client, else other) and `relevance` (0-10). enrich_lead sets `lead.intent` and computes `lead.score` + `score_breakdown` with a dedicated scoring for prospected leads (no conversation): partner_type (referral_partner 35 / prospect 32 / vendor 18 / competitor 6 / other 12) + relevance×2 + real contact (+25) + web (+10), mapped to hot≥67/warm≥34/cold with the same thresholds as scoring.py.",
        es: "El LLM de enriquecimiento ahora devuelve también `intent` (buy/rent/valuation/other — best-fit si el contacto pudiera ser cliente, sino other) y `relevance` (0-10). enrich_lead setea `lead.intent` y calcula `lead.score` + `score_breakdown` con un scoring propio para leads prospectados (sin conversación): partner_type (referral_partner 35 / prospect 32 / vendor 18 / competitor 6 / other 12) + relevance×2 + contacto real (+25) + web (+10), mapeado a tier hot≥67/warm≥34/cold con los mismos umbrales que scoring.py.",
      },
      {
        en: "Result: a referring mortgage broker (referral_partner) with contact and high relevance comes out 🔥 hot; a competitor with no contact comes out ⚪ cold — and the leads list ranks them by score alongside the rest.",
        es: "Resultado: un broker hipotecario que refiere (referral_partner) con contacto y alta relevancia sale 🔥 hot; un competidor sin contacto sale ⚪ cold — y la lista de leads los rankea por score junto a los demás.",
      },
      {
        en: "The status stays 'new' (it's honest: they're freshly brought-in, unworked leads). If enrichment fails, the lead is saved anyway unclassified (not lost).",
        es: "El status se mantiene en 'new' (es honesto: son leads recién traídos, sin trabajar). Si el enriquecimiento falla, el lead se guarda igual sin clasificar (no se pierde).",
      },
      {
        en: "Tests +3: _coerce of intent/relevance (normalizes + clamps), discovery_score (referral+contact+web+relevance→hot, other with nothing→cold), and the happy path now verifies enrich sets lead.intent=buy + score>0 + breakdown source=discovery_enrichment.",
        es: "Tests +3: _coerce de intent/relevance (normaliza + clampa), discovery_score (referral+contacto+web+relevancia→hot, other sin nada→cold), y el happy path ahora verifica que enrich setea lead.intent=buy + score>0 + breakdown source=discovery_enrichment.",
      },
    ],
  },
  {
    version: "0.14.1",
    date: "2026-05-26",
    title: {
      en: "Hotfix — widen leads.phone 32→254 (importing discovery gave 500)",
      es: "Hotfix — ensanchar leads.phone 32→254 (importar discovery daba 500)",
    },
    changes: [
      {
        en: "FIX: importing discovery leads with a long identifier (LinkedIn URLs, or the synthetic key `discovery:<source>:<slug>:<city>`) gave HTTP 500 `StringDataRightTruncationError`. Root cause: the `leads.phone` column was still VARCHAR(32) in the DB, even though the model declares String(254) since Phase 3 — the Phase 3 migration never actually widened the column (emails <32 chars worked by luck).",
        es: "FIX: importar leads de discovery con identificador largo (URLs de LinkedIn, o la clave sintética `discovery:<fuente>:<slug>:<ciudad>`) daba HTTP 500 `StringDataRightTruncationError`. Causa raíz: la columna `leads.phone` seguía siendo VARCHAR(32) en la base, aunque el modelo declara String(254) desde Phase 3 — la migración de Phase 3 nunca llegó a ensanchar la columna (los emails <32 chars funcionaban de casualidad).",
      },
      {
        en: "Alembic migration 007_phase12_widen_phone: `ALTER leads.phone TYPE VARCHAR(254)` to align the DB with the model. Safe widening operation (no data loss, keeps the unique index).",
        es: "Migración Alembic 007_phase12_widen_phone: `ALTER leads.phone TYPE VARCHAR(254)` para alinear la base con el modelo. Operación de ensanchado segura (sin pérdida de datos, mantiene el índice único).",
      },
      {
        en: "Without this, the v0.14.0 fix (importing leads with no contact) failed in production for most Colorado SOS/LinkedIn results.",
        es: "Sin esto, el fix de v0.14.0 (importar leads sin contacto) fallaba en producción para la mayoría de los resultados de Colorado SOS/LinkedIn.",
      },
    ],
  },
  {
    version: "0.14.0",
    date: "2026-05-26",
    title: {
      en: "Discovery fix — leads DO get saved + enrichment with progress bar",
      es: "Discovery fix — los leads SÍ se guardan + enriquecimiento con barra de progreso",
    },
    changes: [
      {
        en: "Critical FIX: clicking 'Import selected' didn't show the leads in /leads. Cause: the import used phone|email as the identifier and most sources (Colorado SOS, LinkedIn) carry neither phone nor email → ALL were silently skipped. Now the identifier cascades phone → email → website → stable synthetic key `discovery:<source>:<slug>:<city>`, so every named business is imported AND re-imports dedupe instead of duplicating.",
        es: "FIX crítico: al darle 'Importar seleccionados' los leads no aparecían en /leads. Causa: el import usaba phone|email como identificador y la mayoría de las fuentes (Colorado SOS, LinkedIn) no traen ni teléfono ni email → se saltaban TODOS silenciosamente. Ahora el identificador cae en cascada phone → email → website → clave sintética estable `discovery:<fuente>:<slug>:<ciudad>`, así cada negocio con nombre se importa Y los re-imports deduplican en vez de duplicar.",
      },
      {
        en: "The import now returns `lead_ids` (the created IDs) so they can be enriched.",
        es: "El import ahora devuelve `lead_ids` (los IDs creados) para poder enriquecerlos.",
      },
      {
        en: "NEW lead enrichment (`services/enrichment.py` + `POST /api/v1/discovery/enrich/{lead_id}`): for each imported lead the LLM (Kimi/MiniMax json_mode) infers a normalized business type, partner_type (referral_partner/vendor/prospect/competitor), a summary, an outreach angle and tags — saved in `meta.enrichment`. Marks `contact_missing` when there's no real phone/email. Graceful: if the LLM fails or returns invalid JSON, `status=failed` and the lead is never lost.",
        es: "NUEVO enriquecimiento de leads (`services/enrichment.py` + `POST /api/v1/discovery/enrich/{lead_id}`): por cada lead importado el LLM (Kimi/MiniMax json_mode) infiere tipo de negocio normalizado, partner_type (referral_partner/vendor/prospect/competitor), un resumen, un ángulo de outreach y tags — guardado en `meta.enrichment`. Marca `contact_missing` cuando no hay teléfono/email real. Graceful: si el LLM falla o devuelve JSON inválido, `status=failed` y nunca se pierde el lead.",
      },
      {
        en: "Real progress bar: after importing, the frontend enriches lead by lead showing an X/N bar that visibly advances, and at the end shows a summary + a 'View in Leads' link. Before there was no processing signal.",
        es: "Barra de progreso real: tras importar, el frontend enriquece lead por lead mostrando una barra X/N que avanza visiblemente, y al terminar muestra un resumen + link 'Ver en Leads'. Antes no había ninguna señal de procesamiento.",
      },
      {
        en: "The /leads table now shows contactless discovery leads cleanly (synthetic identifier → '—' with a magnifier icon; URLs like linkedin.com/in/… with a globe icon) instead of the raw slug.",
        es: "La tabla de /leads ahora muestra los leads de discovery sin contacto de forma limpia (identificador sintético → '—' con icono de lupa; URLs como linkedin.com/in/… con icono de globo) en vez del slug crudo.",
      },
      {
        en: "Tests +9: lead_identifier (cascade + deterministic synthetic), contactless import NOW creates + dedupes + returns lead_ids, _coerce (invalid partner_type→other, tags string→list + cap 4), enrich_lead (happy path persists meta + contact_missing, graceful on LLM down and invalid JSON).",
        es: "Tests +9: lead_identifier (cascada + sintético determinista), import sin contacto AHORA crea + deduplica + devuelve lead_ids, _coerce (partner_type inválido→other, tags string→list + cap 4), enrich_lead (happy path persiste meta + contact_missing, graceful ante LLM caído y JSON inválido).",
      },
    ],
  },
  {
    version: "0.13.0",
    date: "2026-05-26",
    title: {
      en: "Phase 12 — Discovery: lead search (4 sources) + import from any file",
      es: "Phase 12 — Discovery: búsqueda de leads (4 fuentes) + importar desde cualquier archivo",
    },
    changes: [
      {
        en: "New Discovery tab (like the sales platform's): find new business leads from 4 sources — Google Maps, Yelp, LinkedIn and Colorado SOS — plus a section to import your existing database from ANY file (PDF, JPG/PNG, TXT, CSV, XLSX, HTML).",
        es: "Nueva pestaña Discovery (como la del sales platform): buscá nuevos leads de negocios en 4 fuentes — Google Maps, Yelp, LinkedIn y Colorado SOS — y sumá una sección para importar tu base de datos existente desde CUALQUIER archivo (PDF, JPG/PNG, TXT, CSV, XLSX, HTML).",
      },
      {
        en: "Preview-and-select flow: searching/uploading returns transient results (not persisted); the dashboard shows a checklist with select-all and you choose which to import → they're created as Leads (status new, meta.source). Dedupe by identifier (phone, else email) against existing leads.",
        es: "Flujo preview-and-select: buscar/subir devuelve resultados transitorios (no se persisten); el dashboard muestra un checklist con select-all y vos elegís cuáles importar → se crean como Leads (status new, meta.source). Dedupe por identificador (teléfono, sino email) contra leads existentes.",
      },
      {
        en: "services/discovery.py (ported and adapted from the Eko AI Main sales platform, Paperclip dropped): SIMULATED-first pattern like listings.py. Default DISCOVERY_SIMULATED=true → curated set of plausible-real CO businesses (no keys). Real adapters per source: Colorado SOS (public Socrata, FREE no key), Yelp Fusion, Google Maps (Outscraper), LinkedIn (SerpApi) — each degrades to [] without its key.",
        es: "services/discovery.py (portado y adaptado del sales platform Eko AI Main, drop de Paperclip): patrón SIMULATED-first como listings.py. Default DISCOVERY_SIMULATED=true → set curado de negocios CO reales-plausibles (sin keys). Adapters reales por fuente: Colorado SOS (Socrata público, GRATIS sin key), Yelp Fusion, Google Maps (Outscraper), LinkedIn (SerpApi) — cada uno degrada a [] sin su key.",
      },
      {
        en: "services/file_import.py — 'any format' extraction: PDF (pypdf), XLSX (openpyxl), JPG/PNG images via OCR (pytesseract + tesseract-ocr in the Dockerfile), CSV/TXT/HTML (stdlib + tag strip). Then extract_leads passes the text through the LLM (json_mode) to pull contacts as a JSON array, with graceful degradation (bad output → [], never crashes).",
        es: "services/file_import.py — extracción 'cualquier formato': PDF (pypdf), XLSX (openpyxl), imágenes JPG/PNG vía OCR (pytesseract + tesseract-ocr en el Dockerfile), CSV/TXT/HTML (stdlib + strip de tags). Luego extract_leads pasa el texto por el LLM (json_mode) para sacar contactos como array JSON, con degradación graceful (output malo → [], nunca crashea).",
      },
      {
        en: "Protected API under /api/v1/discovery: POST /search (query/city/state/sources/max_results), POST /upload (multipart, cap FILE_IMPORT_MAX_MB=25), POST /import (creates the chosen leads). Frontend: /discovery (DiscoveryPanel with 4 source chips + reusable ResultsList + FileImport with drag-drop). Discovery link in the Nav (Search icon).",
        es: "API protegida bajo /api/v1/discovery: POST /search (query/city/state/sources/max_results), POST /upload (multipart, cap FILE_IMPORT_MAX_MB=25), POST /import (crea los leads elegidos). Frontend: /discovery (DiscoveryPanel con 4 chips de fuente + ResultsList reutilizable + FileImport con drag-drop). Link Discovery en el Nav (icono Search).",
      },
      {
        en: "config + .env.example + compose: DISCOVERY_SIMULATED + YELP_API_KEY/OUTSCRAPER_API_KEY/SERPAPI_API_KEY (reuse the sales platform keys) + FILE_IMPORT_MAX_MB. requirements: pypdf/openpyxl/pillow/pytesseract. docs/setup-discovery.md (which source needs which key; Colorado SOS free; flip DISCOVERY_SIMULATED=false).",
        es: "config + .env.example + compose: DISCOVERY_SIMULATED + YELP_API_KEY/OUTSCRAPER_API_KEY/SERPAPI_API_KEY (se reusan las keys del sales platform) + FILE_IMPORT_MAX_MB. requirements: pypdf/openpyxl/pillow/pytesseract. docs/setup-discovery.md (qué fuente necesita qué key; Colorado SOS gratis; flip DISCOVERY_SIMULATED=false).",
      },
      {
        en: "Tests +13 (total 145): test_discovery.py (6 — simulated search returns businesses, filter by source, cap max_results, sanitize_email, import creates+dedupes, import without identifier skip) + test_file_import.py (7 — extract_text plaintext/csv/html-strip/empty, extract_leads parses JSON array, tolerates prose, bad output→[], empty text doesn't call the LLM).",
        es: "Tests +13 (total 145): test_discovery.py (6 — búsqueda simulada devuelve negocios, filtro por fuente, cap max_results, sanitize_email, import crea+dedupe, import sin identificador skip) + test_file_import.py (7 — extract_text plaintext/csv/html-strip/empty, extract_leads parsea JSON array, tolera prosa, output malo→[], texto vacío no llama LLM).",
      },
    ],
  },
  {
    version: "0.12.0",
    date: "2026-05-26",
    title: {
      en: "Phase 11 — Hardening for 1st client: dashboard auth + analytics",
      es: "Phase 11 — Hardening para 1er cliente: auth del dashboard + analíticas",
    },
    changes: [
      {
        en: "Dashboard login (one office = one shared password): /login page + AuthGuard that redirects if the session is missing. HMAC-signed session token (httpOnly cookie, no new dependency). Logout button in the Nav.",
        es: "Login del dashboard (una oficina = un password compartido): página /login + AuthGuard que redirige si la sesión falta. Token de sesión firmado con HMAC (cookie httpOnly, sin dependencia nueva). Botón de salir en el Nav.",
      },
      {
        en: "Gate via `AUTH_ENABLED`: the data API (leads/conversations/visits/settings/properties/analytics) requires login when on; webhooks + health stay open. Default OFF (dev + public demo open); the installer turns it on with a password. WARN at startup if APP_ENV=production and AUTH_ENABLED=false.",
        es: "Gate por `AUTH_ENABLED`: el data API (leads/conversations/visits/settings/properties/analytics) requiere login cuando está activo; webhooks + health quedan abiertos. Default OFF (dev + demo público abiertos); el instalador lo activa con un password. WARN al startup si APP_ENV=production y AUTH_ENABLED=false.",
      },
      {
        en: "/analytics page: funnel by status, conversion rate, leads by channel, by score tier (🔥/🟡/⚪), average first-response time, and new leads per day (14d). GET /api/v1/analytics endpoint (read-only). No charts library (div bars).",
        es: "Página /analytics: funnel por status, tasa de conversión, leads por canal, por tier de score (🔥/🟡/⚪), tiempo de primera respuesta promedio, y nuevos leads por día (14d). Endpoint GET /api/v1/analytics (solo lectura). Sin librería de charts (barras div).",
      },
      {
        en: "config + .env.example + compose: AUTH_ENABLED/DASHBOARD_PASSWORD/AUTH_SECRET/AUTH_TTL_HOURS. The installer (scripts/install.sh) asks for the dashboard password and turns on auth + generates AUTH_SECRET.",
        es: "config + .env.example + compose: AUTH_ENABLED/DASHBOARD_PASSWORD/AUTH_SECRET/AUTH_TTL_HOURS. El instalador (scripts/install.sh) pregunta el password del dashboard y activa auth + genera AUTH_SECRET.",
      },
      {
        en: "EN/ES i18n for login + analytics; Analytics link in the Nav.",
        es: "i18n EN/ES para login + analytics; link Analytics en el Nav.",
      },
      {
        en: "Tests +6 (total 132): auth service (password/token/tamper/expiry) + gate (open if disabled, 401/login/cookie if enabled) + analytics envelope.",
        es: "Tests +6 (total 132): auth service (password/token/tamper/expiry) + gate (abierto si disabled, 401/login/cookie si enabled) + envelope de analytics.",
      },
      {
        en: "Voice (VAPI/Retell) renumbered to Phase 12.",
        es: "Voz (VAPI/Retell) renumerado a Phase 12.",
      },
    ],
  },
  {
    version: "0.11.0",
    date: "2026-05-26",
    title: {
      en: "Phase 10 — Autonomous nurture + the agent offers listings in the conversation",
      es: "Phase 10 — Nurture autónomo + el agente ofrece listings en la conversación",
    },
    changes: [
      {
        en: "Autonomous post-visit follow-up: booking a visit enqueues a reminder 24h before + a post-visit sequence (24h 'how did it go?', 72h nudge if no reply, 7d 'new similar ones'). Bilingual messages sent as the AI agent on the lead's channel.",
        es: "Seguimiento autónomo post-visita: al agendar una visita se encola un recordatorio 24h antes + secuencia post-visita (24h '¿qué te pareció?', 72h nudge si no respondió, 7d 'nuevas similares'). Mensajes bilingües enviados como el agente IA por el canal del lead.",
      },
      {
        en: "FollowUp model + Alembic 006 (lead/visit/kind/status/scheduled_for, UNIQUE visit+kind → idempotent enqueue). services/followups.py: enqueue_for_visit + process_due_followups (skips if human_takeover, visit cancelled, or the 72h if the lead already replied after the visit).",
        es: "Modelo FollowUp + Alembic 006 (lead/visit/kind/status/scheduled_for, UNIQUE visit+kind → enqueue idempotente). services/followups.py: enqueue_for_visit + process_due_followups (se salta si human_takeover, visita cancelada, o el 72h si el lead ya respondió tras la visita).",
      },
      {
        en: "In-process worker (asyncio loop in main.py, FOLLOWUPS_ENABLED + FOLLOWUPS_INTERVAL_SECONDS) that processes the due ones; scripts/run_followups.py for cron. Booking a visit enqueues the sequence.",
        es: "Worker in-process (loop asyncio en main.py, FOLLOWUPS_ENABLED + FOLLOWUPS_INTERVAL_SECONDS) que procesa los vencidos; scripts/run_followups.py para cron. El booking de visita encola la secuencia.",
      },
      {
        en: "The agent now OFFERS listings in the conversation: if the lead is buy/rent and has a zone, the orchestrator injects the REAL matched listings into the system prompt (only those, no inventing) and the LLM offers them naturally. Closes the Phase 7 loop (matching was dashboard-only before).",
        es: "El agente ahora OFRECE listings en la conversación: si el lead es buy/rent y tiene zona, el orquestador inyecta los listings emparejados REALES en el system prompt (solo esos, sin inventar) y el LLM los ofrece naturalmente. Cierra el loop de Phase 7 (antes el matching era solo dashboard).",
      },
      {
        en: "Fix: the matcher mis-coerced the budget (classifier float * Decimal → silent crash); normalized with Decimal(str()). Without this the injection failed live.",
        es: "Fix: el matcher coercía mal el presupuesto (float del classifier * Decimal → crash silencioso); normalizado con Decimal(str()). Sin esto la inyección fallaba en vivo.",
      },
      {
        en: "Tests +6 (total 126): followups (enqueue sequence + idempotent, past-visit no reminder, sends due, human_takeover skip, cancelled doesn't enqueue) + agent receives real listings in the system prompt.",
        es: "Tests +6 (total 126): followups (enqueue secuencia + idempotente, past-visit sin reminder, envía vencido, human_takeover skip, cancelada no encola) + agente recibe listings reales en el system prompt.",
      },
      {
        en: "Voice (VAPI/Retell) renumbered to Phase 11.",
        es: "Voz (VAPI/Retell) renumerado a Phase 11.",
      },
    ],
  },
  {
    version: "0.10.0",
    date: "2026-05-26",
    title: {
      en: "Multilingual dashboard (EN default + ES) with a language selector",
      es: "Dashboard multilingüe (EN default + ES) con selector de idioma",
    },
    changes: [
      {
        en: "The dashboard is now multilingual: English by default, Spanish as the second option, with a language selector (globe + EN/ES) in the Nav, visible on ALL pages.",
        es: "El dashboard ahora es multilingüe: inglés por defecto, español como segunda opción, con un selector de idioma (globo + EN/ES) en el Nav, visible en TODAS las páginas.",
      },
      {
        en: "lib/i18n.tsx: client LanguageProvider + useI18n hook + full EN/ES dictionaries. The choice persists to localStorage and syncs <html lang>. t(key) with fallback to EN and to the key itself.",
        es: "lib/i18n.tsx: LanguageProvider client + hook useI18n + diccionarios completos EN/ES. La elección persiste en localStorage y sincroniza <html lang>. t(key) con fallback a EN y a la propia key.",
      },
      {
        en: "All UI strings go through t(): Nav, pages (leads/properties/settings/detail), badges (status/intent/score/visit), leads table and detail, composer, suggestions, matches, visits, booking, properties, settings, takeover, messages.",
        es: "Todos los strings de UI pasan por t(): Nav, páginas (leads/propiedades/settings/detalle), badges (status/intent/score/visit), tabla y detalle de leads, composer, sugerencias, matches, visitas, booking, propiedades, settings, takeover, mensajes.",
      },
      {
        en: "Locale-aware formatters: relativeTime/exactTime/formatBudget (USD, en/es) + visit/booking dates per the active language.",
        es: "Formatters locale-aware: relativeTime/exactTime/formatBudget (USD, en/es) + fechas de visitas/booking según el idioma activo.",
      },
      {
        en: "Client PageHeader for the titles; the lead detail page is client. /about landing with refreshed copy (MLS matching).",
        es: "PageHeader client para los títulos; la página de detalle de lead es client. Landing /about con copy refrescado (MLS matching).",
      },
      {
        en: "English default aligned with the USA pivot; the backend agent already replied in the lead's language (Phase 3) — this also makes the realtor's interface bilingual.",
        es: "Default English alineado con el pivote USA; el agente backend ya respondía en el idioma del lead (Phase 3) — esto hace bilingüe también la interfaz del realtor.",
      },
    ],
  },
  {
    version: "0.9.1",
    date: "2026-05-26",
    title: {
      en: "SMS hardening — A2P MessagingServiceSid + delivery status callbacks",
      es: "SMS hardening — A2P MessagingServiceSid + delivery status callbacks",
    },
    changes: [
      {
        en: "After reading Twilio's official docs, two production improvements to the SMS channel: (1) sending via MessagingServiceSid for A2P 10DLC, (2) real delivery tracking via StatusCallback.",
        es: "Tras leer la doc oficial de Twilio, dos mejoras de producción del canal SMS: (1) envío vía MessagingServiceSid para A2P 10DLC, (2) tracking de entrega real vía StatusCallback.",
      },
      {
        en: "send_sms: if TWILIO_MESSAGING_SERVICE_SID is set, it sends with MessagingServiceSid (uses the registered A2P campaign/pool) instead of the raw From — recommended by Twilio for US delivery. Fallback to TWILIO_PHONE_NUMBER.",
        es: "send_sms: si TWILIO_MESSAGING_SERVICE_SID está seteado, envía con MessagingServiceSid (usa la campaña/pool A2P registrado) en vez del From crudo — recomendado por Twilio para entrega US. Fallback a TWILIO_PHONE_NUMBER.",
      },
      {
        en: "StatusCallback: new endpoint POST /api/v1/webhooks/sms/status. If TWILIO_STATUS_CALLBACK_URL is set, send_sms asks Twilio to post updates (sent→delivered/undelivered/failed + ErrorCode). The backend reflects the final state on the Message → the dashboard shows real delivery (and logs carrier errors like 30034 = A2P unregistered). twilio_status_to_delivery mapper.",
        es: "StatusCallback: nuevo endpoint POST /api/v1/webhooks/sms/status. Si TWILIO_STATUS_CALLBACK_URL está seteado, send_sms pide a Twilio que postee actualizaciones (sent→delivered/undelivered/failed + ErrorCode). El backend refleja el estado final en el Message → el dashboard muestra entrega real (y loguea errores de carrier como 30034 = A2P sin registrar). Mapper twilio_status_to_delivery.",
      },
      {
        en: "config.py + .env.example + compose: TWILIO_MESSAGING_SERVICE_SID + TWILIO_STATUS_CALLBACK_URL.",
        es: "config.py + .env.example + compose: TWILIO_MESSAGING_SERVICE_SID + TWILIO_STATUS_CALLBACK_URL.",
      },
      {
        en: "docs/setup-twilio.md expanded: A2P 10DLC registration (Sole Proprietor vs Standard), the Messaging Service webhook gotcha (overrides the number's), and STOP/HELP opt-out (Twilio handles it by default).",
        es: "docs/setup-twilio.md ampliado: registro A2P 10DLC (Sole Proprietor vs Standard), gotcha del webhook del Messaging Service (anula el del número), y opt-out STOP/HELP (Twilio lo maneja por default).",
      },
      {
        en: "Inbound webhook: cleaner signature-failure log (without the temporary verbose diagnostic).",
        es: "Webhook inbound: log de fallo de firma más limpio (sin el diagnóstico verbose temporal).",
      },
      {
        en: "Tests +4 (total 120): status mapper (1) + status callback e2e (delivered, undelivered/30034→failed, unknown sid = no-op).",
        es: "Tests +4 (total 120): mapper de estado (1) + status callback e2e (delivered, undelivered/30034→failed, sid desconocido = no-op).",
      },
    ],
  },
  {
    version: "0.9.0",
    date: "2026-05-26",
    title: {
      en: "Phase 9 — SMS channel (Twilio)",
      es: "Phase 9 — Canal SMS (Twilio)",
    },
    changes: [
      {
        en: "Third channel: SMS via Twilio Programmable Messaging, on the same multichannel architecture from Phase 3 (ParsedMessage + dispatcher + channel='sms'). The agent captures, classifies, scores and replies just like WhatsApp/Email.",
        es: "Tercer canal: SMS vía Twilio Programmable Messaging, sobre la misma arquitectura multicanal de Phase 3 (ParsedMessage + dispatcher + channel='sms'). El agente captura, clasifica, scorea y responde igual que WhatsApp/Email.",
      },
      {
        en: "services/sms.py: send_sms (SIMULATED logs / real POST to Twilio's REST API with basic auth), verify_twilio_signature (HMAC-SHA1 over URL + sorted POST params, keyed by the auth token), parse_inbound_sms(form)->ParsedMessage.",
        es: "services/sms.py: send_sms (SIMULATED loguea / real POST a la REST API de Twilio con basic auth), verify_twilio_signature (HMAC-SHA1 sobre URL + params POST ordenados, keyed por el auth token), parse_inbound_sms(form)->ParsedMessage.",
      },
      {
        en: "Webhook POST /api/v1/webhooks/sms: parses Twilio's form, validates X-Twilio-Signature (except SIMULATED), delegates to the orchestrator, returns empty TwiML (the reply goes async via REST). The signature URL is TWILIO_WEBHOOK_URL or rebuilt from forwarded headers (proxy/tunnel).",
        es: "Webhook POST /api/v1/webhooks/sms: parsea el form de Twilio, valida X-Twilio-Signature (salvo SIMULATED), delega al orquestador, responde TwiML vacío (la respuesta sale async vía REST). La URL para la firma es TWILIO_WEBHOOK_URL o se reconstruye de los forwarded headers (proxy/tunnel).",
      },
      {
        en: "Idempotency via UNIQUE messages.external_id (MessageSid) — Twilio retries don't duplicate.",
        es: "Idempotencia vía UNIQUE messages.external_id (MessageSid) — los reintentos de Twilio no duplican.",
      },
      {
        en: "config.py + .env.example + compose: SMS_SIMULATED (default true), TWILIO_ACCOUNT_SID/AUTH_TOKEN/PHONE_NUMBER/WEBHOOK_URL. scripts/simulate_inbound_sms.py for smoke testing.",
        es: "config.py + .env.example + compose: SMS_SIMULATED (default true), TWILIO_ACCOUNT_SID/AUTH_TOKEN/PHONE_NUMBER/WEBHOOK_URL. scripts/simulate_inbound_sms.py para smoke testing.",
      },
      {
        en: "docs/setup-twilio.md: account + number + webhook + signature + cost/security notes.",
        es: "docs/setup-twilio.md: cuenta + número + webhook + firma + notas de costo/seguridad.",
      },
      {
        en: "Tests +9 (total 116): test_sms_service.py (7 — valid/tampered/wrong-token/missing signature, parse ok/missing, send simulated) + test_sms_webhook_e2e.py (2 — inbound creates lead+conversation channel=sms, idempotency on retry).",
        es: "Tests +9 (total 116): test_sms_service.py (7 — firma válida/tampered/wrong-token/missing, parse ok/missing, send simulated) + test_sms_webhook_e2e.py (2 — inbound crea lead+conversation channel=sms, idempotencia en reintento).",
      },
      {
        en: "Voice (VAPI/Retell) still deferred as Phase 10 until a provider account exists.",
        es: "Voz (VAPI/Retell) sigue diferida como Phase 10 hasta tener cuenta de proveedor.",
      },
    ],
  },
  {
    version: "0.8.0",
    date: "2026-05-26",
    title: {
      en: "Phase 8 — Lead intelligence (scoring + prioritization + digest)",
      es: "Phase 8 — Lead intelligence (scoring + priorización + digest)",
    },
    changes: [
      {
        en: "Deterministic, explainable 0-100 lead scoring: services/scoring.py scores signals the pipeline already produced (LLM intent + extracted entities + engagement + recency + visit) WITHOUT extra LLM calls per lead, so the list ranks fast and cheap. Components: intent 20 · budget 15 · engagement 15 · urgency 12 · zone 10 · recency 10 · visit 10 · property_type 8. Status gate: WON/LOST→0, PAUSED→half.",
        es: "Lead scoring 0-100 determinista y explicable: services/scoring.py puntúa señales que el pipeline ya produjo (intent LLM + entidades extraídas + engagement + recency + visita) SIN llamadas LLM extra por lead, así la lista rankea rápido y barato. Componentes: intent 20 · budget 15 · engagement 15 · urgency 12 · zone 10 · recency 10 · visit 10 · property_type 8. Status gate: WON/LOST→0, PAUSED→mitad.",
      },
      {
        en: "leads.score (indexed Int) + score_breakdown (JSON with per-component breakdown + tier) columns. Alembic 005. The orchestrator recomputes the score after each inbound turn; POST /leads/rescore-all for backfill.",
        es: "Columnas leads.score (Int indexado) + score_breakdown (JSON con desglose por componente + tier). Alembic 005. El orquestador recomputa el score tras cada turno inbound; POST /leads/rescore-all para backfill.",
      },
      {
        en: "Tiers 🔥 hot (≥67) / 🟡 warm (≥34) / ⚪ cold. ScoreBadge on each leads-table row; the list now sorts by score by default (sort=score|recent).",
        es: "Tiers 🔥 hot (≥67) / 🟡 warm (≥34) / ⚪ cold. ScoreBadge en cada fila de la tabla de leads; la lista ahora ordena por score por defecto (sort=score|recent).",
      },
      {
        en: "GET /leads/digest — top hot/active leads (excludes won/lost/paused, score>0) → 'Hot leads — who to call first' panel atop /leads. scripts/daily_digest.py for cron (prints the digest, pipe-able to email/Telegram).",
        es: "GET /leads/digest — top leads calientes/activos (excluye won/lost/paused, score>0) → panel 'Leads calientes — a quién llamar primero' arriba de /leads. scripts/daily_digest.py para cron (imprime el digest, pipe-able a email/Telegram).",
      },
      {
        en: "Lead detail shows the ScoreBadge with a label in the header. score + score_breakdown exposed in LeadOut.",
        es: "Lead detail muestra el ScoreBadge con label en el header. score + score_breakdown expuestos en LeadOut.",
      },
      {
        en: "Tests +11 (total 107): test_scoring.py (8 — empty lead 0, fully-qualified=100 hot, won/lost zeroed, paused halved, engagement scales, recency decays, clamp 0-100, tier thresholds) + test_lead_digest.py (3 — rescore+digest ranks and excludes closed, list default sort=score, LeadOut has score).",
        es: "Tests +11 (total 107): test_scoring.py (8 — lead vacío 0, fully-qualified=100 hot, won/lost zeroed, paused halved, engagement escala, recency decae, clamp 0-100, umbrales de tier) + test_lead_digest.py (3 — rescore+digest rankea y excluye cerrados, list default sort=score, LeadOut tiene score).",
      },
      {
        en: "No external accounts. SMS (Twilio) renumbered to Phase 9, Voice (VAPI/Retell) to Phase 10 — still deferred until accounts exist.",
        es: "Sin cuentas externas. SMS (Twilio) renumerado a Phase 9, Voz (VAPI/Retell) a Phase 10 — siguen diferidas hasta tener cuentas.",
      },
    ],
  },
  {
    version: "0.7.0",
    date: "2026-05-25",
    title: {
      en: "Phase 7 — MLS/IDX listings (RESO) + per-lead property matching",
      es: "Phase 7 — MLS/IDX listings (RESO) + per-lead property matching",
    },
    changes: [
      {
        en: "Property model reworked for the USA: source enum reso/idx/mls/manual + status enum (active/pending/sold/off_market), bedrooms/bathrooms (half-baths 2.5)/sqft/property_type/address/city/state/zip/zone/lat-lng/photos/description/listed_at. Alembic 004 drops+recreates the EU placeholder table (it was empty).",
        es: "Property model reworked para USA: source enum reso/idx/mls/manual + status enum (active/pending/sold/off_market), bedrooms/bathrooms (half-baths 2.5)/sqft/property_type/address/city/state/zip/zone/lat-lng/photos/description/listed_at. Alembic 004 dropea+recrea la tabla placeholder EU (estaba vacía).",
      },
      {
        en: "services/listings.py: fetch_listings (SIMULATED = curated set of 9 Miami listings / real = RESO Web API OData with RESO_BASE_URL+RESO_ACCESS_TOKEN), sync_listings (idempotent upsert by source+external_id), match_properties_for_lead (intent gate rent/sale + zone + budget ±10% + type).",
        es: "services/listings.py: fetch_listings (SIMULATED = set curado de 9 listings Miami / real = RESO Web API OData con RESO_BASE_URL+RESO_ACCESS_TOKEN), sync_listings (upsert idempotente por source+external_id), match_properties_for_lead (gate de intención rent/sale + zona + presupuesto ±10% + tipo).",
      },
      {
        en: "Endpoints: GET /properties (status/source/city/zone/type/min-max price filters + pagination), POST /properties/sync (ingest), GET /properties/{id}, GET /leads/{id}/matches (listings that fit the lead).",
        es: "Endpoints: GET /properties (filtros status/source/city/zone/type/min-max price + paginado), POST /properties/sync (ingest), GET /properties/{id}, GET /leads/{id}/matches (listings que encajan con el lead).",
      },
      {
        en: "Frontend: /properties page with a grid of PropertyCard + zone/price filters + a 'Sync MLS' button. MatchesSection in the lead detail shows 'Suggested properties' with a 'Send to lead' button (sends a formatted blurb via the composer). 'Properties' link in the Nav.",
        es: "Frontend: página /properties con grid de PropertyCard + filtros zona/precio + botón 'Sincronizar MLS'. MatchesSection en el detalle del lead muestra 'Propiedades sugeridas' con botón 'Enviar al lead' (manda blurb formateado vía composer). Link 'Propiedades' en el Nav.",
      },
      {
        en: "Listings SIMULATED by default (LISTINGS_SIMULATED=true) — the dashboard + matching work without an MLS account; production via docs/setup-mls.md. The demo set's zones match the demo leads (Brickell/Coral Gables/Doral/Wynwood/Edgewater/Little Havana).",
        es: "Listings SIMULATED por default (LISTINGS_SIMULATED=true) — el dashboard + matching funcionan sin cuenta MLS; producción vía docs/setup-mls.md. Las zonas del set demo coinciden con los leads demo (Brickell/Coral Gables/Doral/Wynwood/Edgewater/Little Havana).",
      },
      {
        en: "scripts/sync_listings.py ingest CLI (idempotent, cron-friendly). config.py + .env.example + docker-compose env (LISTINGS_SIMULATED/PROVIDER/RESO_*).",
        es: "scripts/sync_listings.py ingest CLI (idempotente, cron-friendly). config.py + .env.example + docker-compose env (LISTINGS_SIMULATED/PROVIDER/RESO_*).",
      },
      {
        en: "Tests +12 (total 96): test_listings_service.py (5 — simulated fetch, sale+rent, city filter, non-existent city empty, limit) + test_properties_api.py (7 — idempotent sync, list+filters, price filter, get 404, matches 404, buy-lead Brickell sale-only, rent-lead rentals-only).",
        es: "Tests +12 (total 96): test_listings_service.py (5 — fetch simulado, sale+rent, filtro ciudad, ciudad inexistente vacía, limit) + test_properties_api.py (7 — sync idempotente, list+filtros, filtro precio, get 404, matches 404, buy-lead Brickell sale-only, rent-lead solo rentals).",
      },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-05-25",
    title: {
      en: "Phase 6 — Single-customer installer + branding panel + public demo",
      es: "Phase 6 — Single-customer installer + branding panel + public demo",
    },
    changes: [
      {
        en: "Settings API: GET/PUT /api/v1/settings over the AgentSettings singleton (auto-created with defaults). PUT does a partial update with languages normalization/dedupe (lowercase, no blanks). Each office can brand its own instance.",
        es: "Settings API: GET/PUT /api/v1/settings sobre el singleton AgentSettings (auto-creado con defaults). PUT hace partial update con normalización/dedupe de languages (lowercase, sin vacíos). Cada oficina puede brandear su propia instancia.",
      },
      {
        en: "Frontend /settings — branding panel: agency name + phone, agent persona (system prompt), greeting, languages (es/en/pt/fr chips), business hours (per day, open/close or closed). 'Settings' link in the Nav. Changes apply to replies immediately.",
        es: "Frontend /settings — panel de branding: nombre + teléfono de la agencia, persona del agente (system prompt), saludo, idiomas (chips es/en/pt/fr), horario de atención (por día, open/close o cerrado). Link 'Configuración' en el Nav. Cambios aplican de inmediato a las respuestas.",
      },
      {
        en: "scripts/install.sh — interactive single-customer installer: checks prereqs (docker/compose/daemon), generates .env with strong random secrets (POSTGRES_PASSWORD, WHATSAPP_VERIFY_TOKEN) mode 600 never printed, build+up, waits for health, alembic upgrade head, sets branding via API. Channels stay SIMULATED except explicit opt-in. --no-prompt for provisioning.",
        es: "scripts/install.sh — instalador single-customer interactivo: chequea prereqs (docker/compose/daemon), genera .env con secretos aleatorios fuertes (POSTGRES_PASSWORD, WHATSAPP_VERIFY_TOKEN) mode 600 nunca impresos, build+up, espera health, alembic upgrade head, fija branding vía API. Canales quedan SIMULATED salvo opt-in explícito. --no-prompt para provisioning.",
      },
      {
        en: "backend/scripts/seed_demo.py — idempotent demo dataset (Sunset Realty Group, Miami): 6 bilingual EN/ES leads + realistic conversations + 2 visits (scheduled/completed). Marks meta.demo=true; --reset only deletes demo rows; --keep-settings preserves branding. So inmo-demo.ekoaiautomation.com looks alive.",
        es: "backend/scripts/seed_demo.py — dataset demo idempotente (Sunset Realty Group, Miami): 6 leads bilingües EN/ES + conversaciones realistas + 2 visitas (scheduled/completed). Marca meta.demo=true; --reset borra solo filas demo; --keep-settings preserva branding. Para que inmo-demo.ekoaiautomation.com luzca vivo.",
      },
      {
        en: "deploy/cloudflared/config.example.yml + docs/setup-demo.md — DEDICATED tunnel for inmo-demo.ekoaiautomation.com (isolated from the sales platform's eko-landing tunnel). Security model: all channels SIMULATED (a visitor never triggers a real send), seed data (no real PII), optional Cloudflare Access.",
        es: "deploy/cloudflared/config.example.yml + docs/setup-demo.md — tunnel DEDICADO para inmo-demo.ekoaiautomation.com (aislado del tunnel eko-landing de la sales platform). Modelo de seguridad: todos los canales SIMULATED (un visitante nunca dispara un envío real), datos seed (sin PII real), opcional Cloudflare Access.",
      },
      {
        en: "docs/install.md — full single-office install guide + channel enabling (WhatsApp/Resend/Cal.com) + upgrade. No GPU (cloud LLM Kimi+MiniMax).",
        es: "docs/install.md — guía completa de instalación single-office + enable de canales (WhatsApp/Resend/Cal.com) + upgrade. Sin GPU (LLM en la nube Kimi+MiniMax).",
      },
      {
        en: "CI green for the first time since Phase 1: backend adds a Postgres service + alembic upgrade head (DB tests now actually run) + ruff config ignores 3 rules that clash with intentional idioms (B008 FastAPI Depends, UP042 str-Enum, UP037 SQLAlchemy forward-refs) + auto-fixes the rest. Frontend removes npm cache (no package-lock.json → aborted the job).",
        es: "CI verde por primera vez desde Phase 1: backend agrega servicio Postgres + alembic upgrade head (los tests con DB ahora corren de verdad) + ruff config ignora 3 reglas que chocan con idioms intencionales (B008 FastAPI Depends, UP042 str-Enum, UP037 SQLAlchemy forward-refs) + auto-fix del resto. Frontend quita cache npm (no había package-lock.json → abortaba el job).",
      },
      {
        en: "Tests +7 (total 84): test_settings_api.py (GET auto-create defaults, PUT update + persists, partial update doesn't touch other fields, languages normalize/dedupe, empty body 400, unknown field 422, empty languages 422). test_models singleton made robust (doesn't couple agency_name to a fixed value).",
        es: "Tests +7 (total 84): test_settings_api.py (GET auto-create defaults, PUT update + persiste, partial update no toca otros campos, languages normalize/dedupe, body vacío 400, campo desconocido 422, languages vacío 422). test_models singleton hecho robusto (no acopla agency_name a un valor fijo).",
      },
    ],
  },
  {
    version: "0.5.0",
    date: "2026-05-25",
    title: {
      en: "Phase 5 — Calendar booking (Cal.com) with SIMULATED + dashboard VisitsSection",
      es: "Phase 5 — Calendar booking (Cal.com) con SIMULATED + dashboard VisitsSection",
    },
    changes: [
      {
        en: "Visit model (id, lead_id FK CASCADE, calendar_provider, external_booking_id UNIQUE, status enum scheduled/confirmed/cancelled/completed/no_show, scheduled_at indexed, duration_minutes, timezone, property_address, meeting_url, notes, timestamps). Alembic migration 003_phase5_visits.",
        es: "Visit model (id, lead_id FK CASCADE, calendar_provider, external_booking_id UNIQUE, status enum scheduled/confirmed/cancelled/completed/no_show, scheduled_at indexed, duration_minutes, timezone, property_address, meeting_url, notes, timestamps). Alembic migration 003_phase5_visits.",
      },
      {
        en: "services/calendar_cal.py — Cal.com v2 API wrapper: list_available_slots, create_booking, cancel_booking. SIMULATED mode generates weekday slots 10/11/14/15/16 in-memory + calcom-sim-<uuid> IDs; production hits api.cal.com with the cal-api-version 2024-08-13 header.",
        es: "services/calendar_cal.py — Cal.com v2 API wrapper: list_available_slots, create_booking, cancel_booking. SIMULATED mode genera slots weekday 10/11/14/15/16 in-memory + IDs calcom-sim-<uuid>; producción hace HTTP a api.cal.com con cal-api-version 2024-08-13 header.",
      },
      {
        en: "4 new endpoints: GET /leads/{id}/calendar/slots?days=N&timezone=, POST /leads/{id}/calendar/book, GET /leads/{id}/visits, POST /visits/{id}/cancel. Slots filters the lead's busy_starts (no double-booking in the same conversation).",
        es: "4 endpoints nuevos: GET /leads/{id}/calendar/slots?days=N&timezone=, POST /leads/{id}/calendar/book, GET /leads/{id}/visits, POST /visits/{id}/cancel. Slots filtra busy_starts del lead (no double-booking en la misma conversación).",
      },
      {
        en: "Auto-pick email vs phone for the attendee: if lead.phone contains '@' → email for Cal.com; else phone. Lead with no email + real production → 503 with a clear message.",
        es: "Auto-pick email vs phone para attendee: si lead.phone contiene '@' → email para Cal.com; sino phone. Lead sin email + producción real → 503 con mensaje claro.",
      },
      {
        en: "Frontend: VisitsSection in LeadDetail shows upcoming + past visits with cards (VisitStatusBadge, localized ES date, address, notes, cancel button). BookingDialog modal with a date-grouped slot picker, optional address, notes, confirm.",
        es: "Frontend: VisitsSection en LeadDetail muestra upcoming + past visits con cards (VisitStatusBadge, fecha localizada ES, dirección, notas, cancel button). BookingDialog modal con date-grouped slot picker, dirección opcional, notas, confirm.",
      },
      {
        en: "Dashboard URLs: /leads/{id} now shows (top→bottom): Header with metadata + TakeoverToggle (Phase 2), chat Conversation (Phase 1-3), Composer + Suggest (Phase 4), VisitsSection + Book visit (Phase 5).",
        es: "Dashboard URLs: /leads/{id} ahora muestra (top→bottom): Header con metadata + TakeoverToggle (Phase 2), Conversación chat (Phase 1-3), Composer + Sugerir (Phase 4), VisitsSection + Agendar visita (Phase 5).",
      },
      {
        en: "Tests +13 (total 77): test_calendar_service.py (7 — weekday-only, hours match, busy filter, simulated mode, booking sim id, cancel sim, calcom-sim-* always-local-cancel) + test_visits_api.py (6 — slots endpoint, slots 404, book creates Visit, list visits, cancel flips + rejects re-cancel, no double-booking).",
        es: "Tests +13 (total 77): test_calendar_service.py (7 — weekday-only, hours match, busy filter, simulated mode, booking sim id, cancel sim, calcom-sim-* always-local-cancel) + test_visits_api.py (6 — slots endpoint, slots 404, book creates Visit, list visits, cancel flips + rejects re-cancel, no double-booking).",
      },
      {
        en: "docs/setup-calcom.md production walkthrough (Cal.com account + event type + API key + DNS-less). CALENDAR_SIMULATED env var (default true) + CALCOM_BASE_URL (default api.cal.com).",
        es: "docs/setup-calcom.md producción walkthrough (Cal.com account + event type + API key + DNS-less). CALENDAR_SIMULATED env var (default true) + CALCOM_BASE_URL (default api.cal.com).",
      },
    ],
  },
  {
    version: "0.4.0",
    date: "2026-05-25",
    title: {
      en: "Phase 4 — Manual composer + AI reply suggestions (completes the takeover loop)",
      es: "Phase 4 — Composer manual + AI reply suggestions (completa el loop de takeover)",
    },
    changes: [
      {
        en: "Composer box in /leads/[id]: the realtor writes a reply and sends it via the lead's channel (WhatsApp/Email). It's persisted as Message(sender=HUMAN, direction=OUTBOUND) and routed through the existing multichannel dispatcher.",
        es: "Composer box en /leads/[id]: el realtor escribe una respuesta y la envía vía el canal del lead (WhatsApp/Email). Se persiste como Message(sender=HUMAN, direction=OUTBOUND) y se rutea por el dispatcher multichannel existente.",
      },
      {
        en: "'Suggest replies' button: generates 3 reply drafts via the LLM (Kimi/MiniMax). Each suggestion is clickable and fills the composer textarea — the realtor can edit it before sending.",
        es: "Botón 'Sugerir respuestas': genera 3 borradores de respuesta vía LLM (Kimi/MiniMax). Cada sugerencia es clickeable y llena el textarea del composer — el realtor puede editarla antes de enviar.",
      },
      {
        en: "New backend: POST /api/v1/leads/{id}/messages (human send with auto-pick of the last active conversation's channel; email threading via In-Reply-To of the last inbound) + POST /api/v1/leads/{id}/suggestions (generates N replies in JSON array format, degrades to [] + error on LLM fail or invalid JSON).",
        es: "Backend nuevo: POST /api/v1/leads/{id}/messages (human send con auto-pick del canal de la última conversación activa; threading email via In-Reply-To del último inbound) + POST /api/v1/leads/{id}/suggestions (genera N respuestas en formato JSON array, degrada a [] + error en caso de LLM fail o JSON inválido).",
      },
      {
        en: "Orchestrator: 2 new functions — send_human_message + generate_reply_suggestions. They use the existing dispatcher, Phase 3 language detection, and AgentSettings.languages.",
        es: "Orchestrator: 2 funciones nuevas — send_human_message + generate_reply_suggestions. Usan el dispatcher existente, la detección de idioma del Phase 3, y AgentSettings.languages.",
      },
      {
        en: "Auto-pick channel: if the lead has multiple active conversations (multichannel), the composer uses the last active one. For email it auto-prepends 'Re:' + In-Reply-To header.",
        es: "Auto-pick canal: si el lead tiene múltiples conversaciones activas (multichannel), el composer usa la última activa. Para email auto-prepende 'Re:' + In-Reply-To header.",
      },
      {
        en: "UX: 'count' clamped to [1, 5]. The composer shows a 0/4000 chars counter. In-line errors (no toast/modal). router.refresh() after send → the new bubble appears in the chat without reloading.",
        es: "UX: 'count' clampado a [1, 5]. Composer muestra contador 0/4000 chars. Errores in-line (no toast/modal). router.refresh() tras send → nueva burbuja aparece en el chat sin recargar.",
      },
      {
        en: "Tests +8: human-send happy path (WhatsApp simulated routing), lead-not-found error, empty text 400, lead-without-conversation error, suggestions happy path, suggestions with prose around the JSON, suggestions LLM fail graceful degrade, suggestions count clamp 99→5.",
        es: "Tests +8: human-send happy path (WhatsApp simulated routing), lead-not-found error, empty text 400, lead-without-conversation error, suggestions happy path, suggestions con prose alrededor del JSON, suggestions LLM fail degrade graceful, suggestions count clamp 99→5.",
      },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-05-25",
    title: {
      en: "Phase 3 — Multichannel + Email (Resend) + Bilingual (USA pivot)",
      es: "Phase 3 — Multichannel + Email (Resend) + Bilingual (USA pivot)",
    },
    changes: [
      {
        en: "Strategic USA pivot: the target client moves from EU agencies (WhatsApp-first) to USA realtors where SMS, Email and calls dominate. WhatsApp stays as an optional channel for international clients.",
        es: "Pivote estratégico USA: el target de clientes pasa de inmobiliarias EU (WhatsApp-first) a realtors USA donde dominan SMS, Email y llamadas. WhatsApp queda como canal opcional para clientes internacionales.",
      },
      {
        en: "Multichannel refactor: channel-agnostic schema. Renames messages.wa_message_id→external_id, wa_status→delivery_status, conversations.wa_thread_id→external_thread_id. + messages.subject (email). leads.phone widened 32→254 chars (accepts emails as identifier). Alembic migration 002_phase3_multichannel preserves existing rows.",
        es: "Multichannel refactor: schema agnóstico al canal. Renames messages.wa_message_id→external_id, wa_status→delivery_status, conversations.wa_thread_id→external_thread_id. + messages.subject (email). leads.phone widened 32→254 chars (acepta emails como identifier). Alembic migration 002_phase3_multichannel preserva rows existentes.",
      },
      {
        en: "Shared ParsedMessage in services/_common.py — a dataclass with channel, external_id, from_identifier, content, subject, thread_id. Each channel (WhatsApp / Email / SMS / Voice) emits the same type.",
        es: "ParsedMessage común en services/_common.py — dataclass con channel, external_id, from_identifier, content, subject, thread_id. Cada canal (WhatsApp / Email / SMS / Voice) emite el mismo tipo.",
      },
      {
        en: "Orchestrator with dispatcher: handle_inbound_message now routes outbound to whatsapp_send / email_send per conversation.channel. Lazy imports — a deploy may not have the Resend SDK if it doesn't use email.",
        es: "Orchestrator con dispatcher: handle_inbound_message ahora rutea outbound a whatsapp_send / email_send según conversation.channel. Lazy imports — un deploy puede no tener Resend SDK si no usa email.",
      },
      {
        en: "Email channel (Resend): services/email.py with send_email (threading via In-Reply-To + References), parse_inbound_email (Resend payload + HTML fallback), verify_resend_signature (Svix-style HMAC with multi-sig support). EMAIL_SIMULATED=true in dev (logs outbound, needs no Resend account or DNS).",
        es: "Email channel (Resend): services/email.py con send_email (threading via In-Reply-To + References), parse_inbound_email (Resend payload + HTML fallback), verify_resend_signature (Svix-style HMAC con multi-sig support). EMAIL_SIMULATED=true en dev (loguea outbound, no requiere cuenta Resend ni DNS).",
      },
      {
        en: "New webhook: POST /api/v1/webhooks/email — same contract as WhatsApp (200 + UNIQUE external_id catches retries).",
        es: "Webhook nuevo: POST /api/v1/webhooks/email — mismo contrato que WhatsApp (200 + UNIQUE external_id catches retries).",
      },
      {
        en: "Bilingual: services/i18n.py with detect_language (langdetect, deterministic seed) + pick_supported_language (whitelist AgentSettings.languages) + language_instruction (ES/EN steering line for the system prompt). Detects from the last inbound, NO bias from historical agent replies. The classifier accepts an optional language_hint.",
        es: "Bilingüe: services/i18n.py con detect_language (langdetect, seed determinista) + pick_supported_language (whitelist AgentSettings.languages) + language_instruction (steering line ES/EN para el system prompt). Detecta del último inbound, NO bias en réplicas históricas del agente. Classifier acepta language_hint opcional.",
      },
      {
        en: "Dashboard: MessageBubble shows a channel icon (envelope email, message-circle WhatsApp, message-square SMS, phone voice) + the email subject visible when it applies. LeadsTable shows a heuristic-based glyph next to the identifier (email vs phone).",
        es: "Dashboard: MessageBubble muestra channel icon (envelope email, message-circle WhatsApp, message-square SMS, phone voice) + asunto del email visible cuando applies. LeadsTable muestra heuristic-based glyph al lado del identificador (email vs phone).",
      },
      {
        en: "Backend: the Phase 2 PATCH lead endpoint still works. Pydantic schemas in conversations.py updated to the new naming (external_id / delivery_status / subject / external_thread_id).",
        es: "Backend: PATCH lead endpoint Phase 2 sigue funcionando. Pydantic schemas en conversations.py actualizados al naming nuevo (external_id / delivery_status / subject / external_thread_id).",
      },
      {
        en: "Tests: 55 total (45 + 10 new = 8 email service + 9 i18n - 7 duplicated/collected). Email E2E creates a Lead via address, Conversation(channel=email), 2 Messages with subject + threading.",
        es: "Tests: 55 total (45 + 10 nuevos = 8 email service + 9 i18n - 7 duplicados/colectados). E2E email crea Lead via address, Conversation(channel=email), 2 Messages con subject + threading.",
      },
      {
        en: "Frontend lib/api.ts: Message + Conversation interfaces aligned to the new backend (external_id, delivery_status, subject, external_thread_id).",
        es: "Frontend lib/api.ts: Message + Conversation interfaces alineadas al backend nuevo (external_id, delivery_status, subject, external_thread_id).",
      },
      {
        en: "Roadmap reordered after the USA pivot: Phase 4=SMS (Twilio), Phase 5=Voice (VAPI/Retell), Phase 6=Calendar (moved from Phase 3), Phase 7=MLS/IDX (USA equivalent of Idealista), Phase 8=installer + demo subdomain.",
        es: "Roadmap reordenado post-pivote USA: Phase 4=SMS (Twilio), Phase 5=Voice (VAPI/Retell), Phase 6=Calendar (movido desde Phase 3), Phase 7=MLS/IDX (USA equivalente Idealista), Phase 8=installer + demo subdomain.",
      },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-05-25",
    title: {
      en: "Phase 2 — Realtor dashboard (leads list + chat view + human takeover)",
      es: "Phase 2 — Realtor dashboard (lista leads + chat view + human takeover)",
    },
    changes: [
      {
        en: "Functional frontend dashboard in Next.js 14 App Router. Replaces the landing placeholder at `/` (which now redirects to `/leads`). The old landing stays available at `/about`.",
        es: "Dashboard frontend funcional en Next.js 14 App Router. Reemplaza el landing placeholder en `/` (que ahora redirige a `/leads`). La landing vieja queda accesible en `/about`.",
      },
      {
        en: "`/leads` — leads table with filters by status (New/Qualified/Visiting/Post-visit/Won/Lost/Paused) and intent (Rent/Buy/Valuation/Other). Clicking a lead → detail view.",
        es: "`/leads` — tabla de leads con filtros por status (Nuevo/Cualificado/Visitando/Post-visita/Cerrado/Perdido/Pausado) e intent (Alquiler/Compra/Tasación/Otro). Click en un lead → vista detalle.",
      },
      {
        en: "`/leads/[id]` — detail view with lead metadata (name, phone, zone, budget, type, urgency, timestamps) + full chat-style conversation (inbound/outbound bubbles, LLM provider indicator, Meta send status) + human takeover toggle.",
        es: "`/leads/[id]` — vista detalle con metadata del lead (nombre, teléfono, zona, presupuesto, tipo, urgencia, timestamps) + conversación completa estilo chat (burbujas inbound/outbound, indicador de provider LLM, status de envío Meta) + toggle de control humano.",
      },
      {
        en: "'Human vs AI' toggle — a button that calls `PATCH /api/v1/leads/{id}` with `{human_takeover: true|false}`. When ON, the orchestrator does NOT auto-generate a reply for the next inbound message (Phase 1 already respects this flag).",
        es: "Toggle 'Humano vs IA' — botón que llama `PATCH /api/v1/leads/{id}` con `{human_takeover: true|false}`. Cuando está ON, el orchestrator NO genera respuesta automática para el siguiente mensaje entrante (Phase 1 ya respeta esta flag).",
      },
      {
        en: "Components: `Nav` (top bar with branding + links), `StatusBadge` + `IntentBadge` (palette by category), `FilterBar` (querystring-based, Suspense for SSR), `LeadsTable` (list with light virtualization), `MessageBubble` (chat-style with sender icons), `LeadDetail`, `TakeoverToggle`.",
        es: "Componentes: `Nav` (top bar con branding + links), `StatusBadge` + `IntentBadge` (paleta por categoría), `FilterBar` (querystring-based, Suspense para SSR), `LeadsTable` (lista con virtualización ligera), `MessageBubble` (chat-style con sender icons), `LeadDetail`, `TakeoverToggle`.",
      },
      {
        en: "Typed API client in `lib/api.ts` — TypeScript interfaces for Lead, Conversation, Message + `leadsApi.list/get/patch` and `conversationsApi.get` functions. `format.ts` helper with relative times in Spanish + budget formatting.",
        es: "API client tipado en `lib/api.ts` — interfaces TypeScript para Lead, Conversation, Message + funciones `leadsApi.list/get/patch` y `conversationsApi.get`. Helper `format.ts` con tiempos relativos en castellano + formato de presupuesto.",
      },
      {
        en: "Backend: new endpoint `PATCH /api/v1/leads/{id}` with `LeadPatch` schema (partial update, `extra='forbid'` rejects unknown fields with 422). Accepts name, status, intent, zone, budget_min/max, property_type, urgency, human_takeover.",
        es: "Backend: nuevo endpoint `PATCH /api/v1/leads/{id}` con schema `LeadPatch` (partial update, `extra='forbid'` rechaza campos desconocidos con 422). Acepta name, status, intent, zone, budget_min/max, property_type, urgency, human_takeover.",
      },
      {
        en: "`next.config.js` proxies `/api/*` to `INTERNAL_API_URL` (default `http://backend:8000`) — the JS client always talks same-origin, works from LAN/Tailscale/future Cloudflare without reconfiguring URLs.",
        es: "`next.config.js` proxya `/api/*` a `INTERNAL_API_URL` (default `http://backend:8000`) — cliente JS siempre habla same-origin, funciona desde LAN/Tailscale/futuro Cloudflare sin reconfigurar URLs.",
      },
      {
        en: "Tests +8: `test_leads_api.py` covers list envelope, get 404, PATCH takeover toggle, PATCH partial update (status+zone without touching name), PATCH empty body 400, PATCH unknown field 422, PATCH invalid status 422, PATCH 404. Total now: 33 tests.",
        es: "Tests +8: `test_leads_api.py` cubre list envelope, get 404, PATCH takeover toggle, PATCH partial update (status+zone sin tocar name), PATCH body vacío 400, PATCH campo desconocido 422, PATCH status inválido 422, PATCH 404. Total ahora: 33 tests.",
      },
      {
        en: "Full brand rename Inmobiliario → Realtors in `<title>`, landing copy, README.",
        es: "Brand rename completo Inmobiliario → Realtors en `<title>`, landing copy, README.",
      },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-05-25",
    title: {
      en: "Phase 1 CORE — WhatsApp 24/7 agent with Kimi + MiniMax fallback",
      es: "Phase 1 CORE — WhatsApp 24/7 agent with Kimi + MiniMax fallback",
    },
    changes: [
      {
        en: "Identity setup: root CLAUDE.md with anti-patterns + port map + 3-lines-of-work distinction; GitHub topics + 5 milestones; CI workflow (ruff + pytest + tsc + lint).",
        es: "Identity setup: CLAUDE.md raíz con anti-patterns + port map + 3-líneas-de-trabajo distinction; GitHub topics + 5 milestones; CI workflow (ruff + pytest + tsc + lint).",
      },
      {
        en: "Port remap: `eko-realestate-*` container stack on 3004/8011/5434/6381 to coexist with the sales platform prod (3001/8000/5432/6379), its parallel main dev (3003/8010/5433/6380) and the pricing-v2 preview (3002). Zero collision.",
        es: "Port remap: container stack `eko-realestate-*` en 3004/8011/5434/6381 para coexistir con la sales platform prod (3001/8000/5432/6379), su main dev paralela (3003/8010/5433/6380) y el preview pricing-v2 (3002). Cero colisión.",
      },
      {
        en: "DB layer: SQLAlchemy 2.x async + Alembic baseline migration. 5 models: Lead (with status/intent enums, budget, zone, urgency, human_takeover), Conversation, Message (UNIQUE wa_message_id for webhook idempotency), Property (Phase 4 placeholder), AgentSettings (singleton with a Spanish persona + business_hours).",
        es: "DB layer: SQLAlchemy 2.x async + Alembic baseline migration. 5 modelos: Lead (con status/intent enums, budget, zone, urgency, human_takeover), Conversation, Message (UNIQUE wa_message_id para idempotencia de webhooks), Property (placeholder Phase 4), AgentSettings (singleton con persona en castellano + business_hours).",
      },
      {
        en: "LLM client: Kimi 2.6 primary + MiniMax M2.7 fallback. INLINE fallback per request (if Kimi times out/429/5xx, the same request retries with MiniMax before failing). Both via the `anthropic` SDK with a different `base_url`. An A/B test script with 5 typical ES prompts validated real quality (Kimi ~3.4s avg, MiniMax ~5.6s; both produce natural Spanish).",
        es: "LLM client: Kimi 2.6 primary + MiniMax M2.7 fallback. Fallback INLINE por request (si Kimi timeout/429/5xx, mismo request reintenta con MiniMax antes de fallar). Ambos via SDK `anthropic` con `base_url` distinto. A/B test script con 5 prompts ES típicos validó calidad real (Kimi ~3.4s avg, MiniMax ~5.6s; ambos producen castellano natural).",
      },
      {
        en: "Intent classifier: classifies rent/buy/valuation/other + extracts zone, budget, type, urgency. Pydantic schema validates; degrades to OTHER + logs raw_response on invalid JSON. Coerces \"1.500€\" → 1500.0.",
        es: "Intent classifier: clasifica rent/buy/valuation/other + extrae zona, presupuesto, tipo, urgencia. Pydantic schema valida; degrada a OTHER + log raw_response cuando JSON inválido. Coerce \"1.500€\" → 1500.0.",
      },
      {
        en: "WhatsApp webhook: GET handshake verify (token + challenge), POST inbound with HMAC-SHA256 verify (`X-Hub-Signature-256`). SIMULATED mode by default (logs outbound instead of POSTing to Meta) — development without a Meta Business App. Warning at startup if SIMULATED=true AND APP_ENV=production.",
        es: "WhatsApp webhook: GET handshake verify (token + challenge), POST inbound con HMAC-SHA256 verify (`X-Hub-Signature-256`). Modo SIMULATED por default (loguea outbound en vez de POST a Meta) — desarrollo sin Meta Business App. Warning al startup si SIMULATED=true Y APP_ENV=production.",
      },
      {
        en: "Conversation orchestrator: inbound → upsert Lead → save inbound Message → classify intent (applies if confidence ≥ 0.55) → generate reply with the LLM → save outbound Message (status=PENDING) → send via WhatsApp Cloud API → update wa_message_id + status (SENT/FAILED). Idempotency via UNIQUE wa_message_id (Meta retries don't duplicate leads).",
        es: "Conversation orchestrator: inbound → upsert Lead → save inbound Message → classify intent (aplica si confidence ≥ 0.55) → genera reply con LLM → save outbound Message (status=PENDING) → send via WhatsApp Cloud API → update wa_message_id + status (SENT/FAILED). Idempotencia via UNIQUE wa_message_id (Meta retries no duplican leads).",
      },
      {
        en: "API routes: `GET /api/v1/leads` (paginated list with status/intent filters), `GET /api/v1/leads/{id}` (detail), `GET /api/v1/conversations/{lead_id}` (full history).",
        es: "API routes: `GET /api/v1/leads` (lista paginada con filtros status/intent), `GET /api/v1/leads/{id}` (detail), `GET /api/v1/conversations/{lead_id}` (full history).",
      },
      {
        en: "Tests: 23 total — 4 LLM fallback (mocked anthropic SDK), 7 classifier (mocked LLM responses), 7 signature (HMAC valid/invalid/missing/tampered/wrong-secret), 2 webhook E2E (full flow + idempotency), 2 models (roundtrip + AgentSettings), 1 health. Live DB required for E2E + models.",
        es: "Tests: 23 total — 4 LLM fallback (mocked anthropic SDK), 7 classifier (mocked LLM responses), 7 signature (HMAC valid/invalid/missing/tampered/wrong-secret), 2 webhook E2E (full flow + idempotency), 2 models (roundtrip + AgentSettings), 1 health. Live DB required for E2E + models.",
      },
      {
        en: "Script `simulate_inbound.py` for manual CLI testing: `python scripts/simulate_inbound.py \"+34666123456\" \"Hola...\"` → simulated POST to the webhook.",
        es: "Script `simulate_inbound.py` para CLI testing manual: `python scripts/simulate_inbound.py \"+34666123456\" \"Hola...\"` → POST simulado al webhook.",
      },
      {
        en: "`setup-whatsapp.md` doc with the full flow Meta App → secrets → webhook registration → production checklist + troubleshooting.",
        es: "Doc `setup-whatsapp.md` con flow completo Meta App → secrets → webhook registration → production checklist + troubleshooting.",
      },
    ],
  },
  {
    version: "0.0.1",
    date: "2026-05-25",
    title: {
      en: "Bootstrap",
      es: "Bootstrap",
    },
    changes: [
      {
        en: "Repo skeleton: FastAPI backend + Next.js frontend + Postgres + Redis + Ollama via docker-compose.",
        es: "Esqueleto del repo: backend FastAPI + frontend Next.js + Postgres + Redis + Ollama vía docker-compose.",
      },
      {
        en: "Health endpoint at GET /api/v1/health.",
        es: "Endpoint de salud en GET /api/v1/health.",
      },
      {
        en: "Landing placeholder with brand-aligned design (Eko AI violet palette).",
        es: "Landing placeholder con diseño alineado a la marca (paleta violeta de Eko AI).",
      },
      {
        en: "README + roadmap + architecture docs.",
        es: "Docs de README + roadmap + arquitectura.",
      },
    ],
  },
];
