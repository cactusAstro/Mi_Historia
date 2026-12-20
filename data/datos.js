/* =====================================================================
   MI HISTORIA · TODOS LOS DATOS
   ---------------------------------------------------------------------
   Todo el texto de la web sale de aquí. Cambia algo, guarda, recarga la
   página y ya está: no hace falta tocar el HTML, el CSS ni el JS.

   Trucos:
   - Cada texto va entre comillas "así" y termina en coma.
   - Para añadir un hito, copia una línea { fecha: ..., texto: ... }.
   - fecha: "" deja el hito sin fecha.
   - clave: true lo resalta en la línea del tiempo.
   - Las fotos van en img/ con el nombre exacto que pone aquí. Mientras
     falte una, en su sitio sale «Foto pendiente».
   - En «pendientes» puedes apuntar lo que te falte por decidir.
   ===================================================================== */

const DATOS = {

  /* ---------- Menú: número, título y nombre corto ------------------- */
  secciones: [
    { id: "portada",      n: "00", titulo: "Portada",                  corto: "Inicio" },
    { id: "quien-soy",    n: "01", titulo: "Quién soy",                corto: "Yo" },
    { id: "historia",     n: "02", titulo: "Mi historia",              corto: "Historia" },
    { id: "estudios",     n: "03", titulo: "Estudios",                 corto: "Estudios" },
    { id: "practicas",    n: "04", titulo: "Prácticas en el hospital", corto: "Prácticas" },
    { id: "proyectos",    n: "05", titulo: "Proyectos y webs",         corto: "Proyectos" },
    { id: "gimnasio",     n: "06", titulo: "Gimnasio",                 corto: "Gym" },
    { id: "organizo",     n: "07", titulo: "Cómo me organizo",         corto: "Orden" },
    { id: "cosas",        n: "08", titulo: "Mis cosas",                corto: "Cosas" },
    { id: "gustos",       n: "09", titulo: "Gustos",                   corto: "Gustos" },
    { id: "cal",          n: "10", titulo: "Cal",                      corto: "Cal" },
    { id: "gente",        n: "11", titulo: "Mi gente",                 corto: "Gente" },
    { id: "como-estoy",   n: "12", titulo: "Cómo estoy",               corto: "Cómo estoy" },
    { id: "palabras",     n: "13", titulo: "En mis palabras",          corto: "Palabras" },
    { id: "logros",       n: "14", titulo: "Logros",                   corto: "Logros" },
    { id: "lo-que-viene", n: "15", titulo: "Lo que viene",             corto: "2027" },
    { id: "carta",        n: "16", titulo: "Carta a mi yo de 2027",    corto: "Carta" }
  ],

  /* ---------- Huecos por rellenar (ahora no queda ninguno) ------------
     Para apuntar uno: { seccion: "gimnasio", que: "Lo que falta" }
     No se ve en la página: queda como comentario dentro de su sección. */
  pendientes: [],

  /* ---------- 00 · Portada y 01 · Quién soy -------------------------- */
  perfil: {
    nombre: ["Iván", "Ibáñez", "Benedicto"],
    nacimiento: "2007-05-27",              // la edad se calcula sola
    lugar: "Villaspesa (Teruel)",
    frasePortada: "Quiero demasiado y no me gusta hacer daño",
    botonPortada: "Empezar mi historia",
    cielo: "cielo.jpg",                    // un atardecer mío de febrero de 2026
    fotoPortada: { archivo: "recorte_bmw.png", alt: "Iván apoyado en el capó de un BMW M4, con los brazos cruzados" },

    palabras: ["Ansioso", "vergonzoso", "y cariñoso"],

    // {edad} se cambia solo por los años que tengas
    ficha: [
      { etiqueta: "Edad",           valor: "{edad} años",  nota: "Nací en 2007." },
      { etiqueta: "Cumpleaños",     valor: "27 de mayo" },
      { etiqueta: "Apodo",          valor: "Astro",        nota: "Antes, IvanyVex." },
      { etiqueta: "Dónde vivo",     valor: "Villaspesa",   nota: "Teruel. Sin coche: dependo de mis padres para ir a Teruel. Me estoy sacando el carnet." },
      { etiqueta: "Qué estudio",    valor: "1.º de DAM",   nota: "En el IES Segundo de Chomón (Teruel), curso 2026-27, por la tarde (15:45–21:20)." },
      { etiqueta: "Título de SMR",  cifra: 7.4, unidad: "de media", alta: true, nota: "Técnico en Sistemas Microinformáticos y Redes, el 3 de julio de 2026. Segundo de mi promoción, a 0,2 de la nota más alta." },
      { etiqueta: "Prácticas",      valor: "Hospital Obispo Polanco", nota: "En Teruel." },
      { etiqueta: "Días de gym",    cifra: 3, unidad: "a la semana", nota: "Pecho-espalda, pierna y brazo." }
    ],

    objetivos: [
      "Mejorar en informática real y consolidar redes",
      "Trabajar en proyectos profesionales",
      "Ganar músculo"
    ],

    frases: [
      { titulo: "Lo que más me gusta de mí", texto: "Quiero demasiado y no me gusta hacer daño." },
      { titulo: "Mi frase",                  texto: "Los traidores con los traidores." },
      { titulo: "Antes de juzgarme",         texto: "Que sepan mi dolor y lo cariñoso que puedo llegar a ser." }
    ],
    meGustariaOir: { titulo: "Lo que me gustaría oír", texto: "Ve con calma. Vas bien." }
  },

  /* ---------- 02 · Mi historia ----------------------------------------
     luz: cuánto brilla la línea en esa etapa → "alta", "media" o "baja" */
  historiaFoto: { archivo: "recorte_mando.png", alt: "Iván de pequeño con el mando de la PlayStation en las manos" },

  historia: [
    {
      id: "e2007", periodo: "2007–2019", titulo: "Infancia", luz: "media",
      resumen: "Siempre me he exigido ser el mejor.",
      hitos: [
        { fecha: "27 de mayo de 2007",     texto: "Nazco.", clave: true },
        { fecha: "De pequeño",             texto: "Quería ser CEO de Apple y youtuber. Veía Bob Esponja y jugaba a la PS1, PS2, PS3, PS4 y con robots." },
        { fecha: "",                       texto: "Reparaba mis mandos de PS4: ahí empezó la informática.", clave: true },
        { fecha: "",                       texto: "Tuve una tortuga." },
        { fecha: "",                       texto: "Mi lugar seguro de pequeño: la piscina climatizada, sentado en un banquito de una esquina viendo a los demás hacer deporte." },
        { fecha: "2016",                   texto: "Empiezo a jugar a GTA V. Sigo jugando desde entonces." },
        { fecha: "4.º–6.º de primaria",    texto: "Ansiedad los fines de semana por estudiar y porque todo saliera perfecto. Siempre me he exigido ser el mejor." },
        { fecha: "5.º–6.º de primaria",    texto: "A mí y a mis amigos no nos dejaban jugar porque no jugábamos al fútbol; nos llamaban «los raros»." },
        { fecha: "Curso 2018-19",          texto: "6.º de Primaria en La Salle-San José (Teruel)." },
        { fecha: "Con 11–12 años",         texto: "Cuando llegaron los móviles, no nos metían en el grupo de clase." },
        { fecha: "2019",                   texto: "Mi primer iPhone 5 y un portátil Acer." },
        { fecha: "2019",                   texto: "Empiezo a escuchar «M.D.L.R.» de Morad." }
      ],
      fotos: [
        { archivo: "yo_robot.jpg",      alt: "Iván de pequeño riéndose en el suelo con un robot y un mando", pie: "Con mi robot, mayo de 2011" },
        { archivo: "yo_mando.jpg",      alt: "Iván de pequeño, de pie, con el mando de la PlayStation", pie: "Con el mando de la Play, mayo de 2012" },
        { archivo: "yo_mandos_ps4.jpg", alt: "Iván sonriendo en un sillón, con una foto pequeña de dos mandos de PS4", pie: "Y mis mandos de PS4, junio de 2017" },
        { archivo: "yo_bici.jpg",       alt: "Iván de pequeño montado en su bici", pie: "Con la bici" }
      ]
    },
    {
      id: "e2020", periodo: "2020", titulo: "La cuarentena y una Navidad dura", luz: "media",
      resumen: "La cuarentena: mi mejor recuerdo.",
      hitos: [
        { fecha: "Curso 2019-20",   texto: "1.º de la ESO en La Salle." },
        { fecha: "La cuarentena",   texto: "Mi mejor recuerdo. Todo el día jugando y estudiando, a gusto en casa.", clave: true },
        { fecha: "Curso 2020-21",   texto: "2.º de la ESO en La Salle." },
        { fecha: "Navidad de 2020", texto: "Con 13 años. La pasé solo con mis padres, que habían discutido, y me dijeron que yo tenía la culpa del mal ambiente. Desde entonces la Navidad se me hace solitaria." }
      ],
      fotos: [
        { archivo: "yo_cuarentena.jpg", alt: "Iván en su cuarto apuntando con una pistola Nerf", pie: "En la cuarentena, abril de 2020" },
        { archivo: "yo_pequeno.jpg",    alt: "Iván de pequeño sonriendo junto al río", pie: "Junto al río, junio de 2020" }
      ]
    },
    {
      id: "e2021", periodo: "2021", titulo: "IvanyVex", luz: "alta",
      resumen: "Mi última época feliz.",
      hitos: [
        { fecha: "11 de julio de 2021", texto: "Abro mi canal IvanyVex (vídeos de GTA y Fortnite), primero en la PS4 y desde diciembre en la PS5.", clave: true },
        { fecha: "",                    texto: "Juego con DaniRep. Mi vídeo preguntándole qué desayunaba pasa de 100.000 visitas. Llego a 308 suscriptores y conozco a Avitoito y raulsito_TV." },
        { fecha: "Los viernes",         texto: "Por la tarde, sin exámenes, jugando y grabando: mi última época feliz.", clave: true },
        { fecha: "2.º de la ESO",       texto: "Me doblé el tobillo (mi única lesión)." }
      ],
      cifras: [
        { cifra: 100000, antes: "Más de", unidad: "visitas en mi vídeo con DaniRep" },
        { cifra: 308, unidad: "suscriptores en IvanyVex" }
      ],
      fotos: [
        { archivo: "yo_2021.jpg", alt: "Iván sonriendo con la mochila de clase en la mano", pie: "Abril de 2021" }
      ]
    },
    {
      id: "e2022", periodo: "2022", titulo: "La Salle y el bullying", luz: "baja",
      resumen: "Empieza a gustarme entrenar.",
      hitos: [
        { fecha: "Curso 2021-22",         texto: "3.º de la ESO en La Salle, del 1 de septiembre de 2021 al 17 de junio de 2022." },
        { fecha: "Febrero de 2022",       texto: "Me ponen fibra y hago directos." },
        { fecha: "Marzo de 2022",         texto: "Compro mi portátil HP." },
        { fecha: "Marzo–junio de 2022",   texto: "3.º de la ESO en La Salle: bullying. Se reían de mí por gustarme una chica y por declararme, me llamaban «enfermo» por estudiar y por mi canal, me dejaban notas con insultos. Al denunciarlo, la orientadora me dijo que las notas las había escrito yo. Sentí que el colegio lo tapaba." },
        { fecha: "",                      texto: "Con una cuenta falsa descubrí que la chica que me gustaba hablaba mal de mí y me había bloqueado. Desde entonces no he vuelto a intentar ligar." },
        { fecha: "Mayo–junio de 2022",    texto: "Voy a una psicóloga clínica. Su informe del 6 de junio habla de un cuadro ansioso-depresivo por el acoso escolar. No me sentí escuchado y al mes dejé de ir." },
        { fecha: "Junio de 2022",         texto: "Recibo 18 denuncias, para mí de compañeros, y YouTube me borra el canal." },
        { fecha: "Verano de 2022",        texto: "Lo paso solo en mi cuarto. Empieza a gustarme entrenar.", clave: true },
        { fecha: "Diciembre de 2022",     texto: "Entreno a escondidas en el baño de casa: 4 bloques de 10 flexiones en pared, 10 sentadillas, 40 abdominales y 30 abdominales sentado, y después 3.000 pasos y 10 minutos corriendo." }
      ]
    },
    {
      id: "e2223", periodo: "2022-23", titulo: "Cambio al Chomón (4.º de la ESO)", luz: "baja",
      resumen: "Entro por fin al gimnasio.",
      hitos: [
        { fecha: "Curso 2022-23",         texto: "4.º de la ESO en el IES Segundo de Chomón. Es el curso que repetí." },
        { fecha: "Cambio de instituto",   texto: "Me cambio al IES Segundo de Chomón por el bullying." },
        { fecha: "Primer trimestre",      texto: "7 suspensos. Muy solo." },
        { fecha: "Desde enero de 2023",   texto: "Corro solo en una pista de baloncesto de Teruel en los recreos: mi lugar bonito y seguro. Todavía lo es.", clave: true },
        { fecha: "28 de enero de 2023",   texto: "Sábado. Conozco a mi primera novia en un cumpleaños." },
        { fecha: "11 de febrero de 2023", texto: "Somos novios desde ese día." },
        { fecha: "26 de marzo de 2023",   texto: "La dejo por WhatsApp. Ella tenía 19 y yo 15. Sentía que me ocultaba cosas y que borraba mensajes. Lo que más me dolió: que yo, con 15, era más maduro que ella con 19." },
        { fecha: "Mi regla desde entonces", texto: "A quien te pone los cuernos y te oculta cosas se le deja cuanto antes; a quien te cuida y te quiere se le dice a la cara." },
        { fecha: "6 de junio de 2023",    texto: "Entro por fin al gimnasio (Free Time).", clave: true }
      ]
    },
    {
      id: "e2324", periodo: "2023-24", titulo: "Repito 4.º", luz: "baja",
      resumen: "Minutos después llamaron para decir que era un error.",
      hitos: [
        { fecha: "Curso 2023-24",  texto: "4.º de la ESO (repetido) en el Chomón." },
        { fecha: "En los recreos", texto: "No dejaban salir y no tenía amigos: me metía solo en un baño individual para que no me vieran." },
        { fecha: "Todo el curso",  texto: "Me insultaron por tener entradas." },
        { fecha: "Al acabar",      texto: "Me dijeron que había vuelto a repetir; minutos después la orientadora llamó para decir que era un error." }
      ]
    },
    {
      id: "e2425", periodo: "2024-25", titulo: "SMR 1", luz: "baja",
      resumen: "Empiezo genial: media de 9,6.",
      hitos: [
        { fecha: "Curso 2024-25",          texto: "1.º de SMR en el Chomón, del 1 de septiembre de 2024 al 23 de junio de 2025." },
        { fecha: "Al empezar",             texto: "Empiezo genial: media de 9,6.", clave: true },
        { fecha: "Navidad de 2024",        texto: "Entreno tranquilo: de mis mejores momentos en el gym." },
        { fecha: "20 de enero de 2025",    texto: "Empiezo a hablar con una chica." },
        { fecha: "27 de enero de 2025",    texto: "Me dice que le gusto. Cambio mucho por ella." },
        { fecha: "Febrero–abril de 2025",  texto: "El acosador, cinco años mayor que yo, me amenaza por WhatsApp y por correo. La defiendo a ella. Sentí que el instituto intentaba frenarme para que no denunciara, pero denuncio. Tengo una orden de protección." },
        { fecha: "4 de marzo de 2025",     texto: "Lo dejo escrito en mi cuaderno de prácticas." },
        { fecha: "30 de abril de 2025",    texto: "Ella me deja." },
        { fecha: "27 de mayo de 2025",     texto: "Mi cumpleaños: ingresado en el hospital por una sinusitis. Nadie me felicita. Fueron meses muy oscuros." },
        { fecha: "Junio de 2025",          texto: "En Redes Locales tenía un 9,8, pero suspendo Packet Tracer en junio 1 y me mandan a junio 2 con toda la asignatura." },
        { fecha: "Julio de 2025",          texto: "Siento que ella me miente, y deja de hablarme. Pierdo a mi único amigo." },
        { fecha: "Agosto de 2025",         texto: "Me cambio al gimnasio Hammer de Teruel.", clave: true }
      ]
    },
    {
      id: "e2526", periodo: "2025-26", titulo: "SMR 2", luz: "alta",
      resumen: "Termino segundo de mi promoción.",
      hitos: [
        { fecha: "Curso 2025-26",           texto: "2.º de SMR en el Chomón, del 8 de septiembre de 2025 al 23 de junio de 2026." },
        { fecha: "10 de noviembre de 2025", texto: "Me compro el MacBook Air M4." },
        { fecha: "",                        texto: "Recupero Redes Locales: el único que aprueba la recuperación, y con la nota más alta.", clave: true },
        { fecha: "Navidad de 2025",         texto: "Otra vez entrenando tranquilo: de mis mejores momentos en el gym." },
        { fecha: "Febrero de 2026",         texto: "Primera versión de ATR_GYM en Aplicaciones Web." },
        { fecha: "Marzo de 2026",           texto: "Un amigo de ella me amenaza con denunciarme por algo que no hice." },
        { fecha: "Prácticas (FCT)",         texto: "En el Hospital Obispo Polanco." },
        { fecha: "3 de julio de 2026",      texto: "Termino SMR con un 7,4, segundo de mi promoción.", clave: true }
      ],
      fotos: [
        { archivo: "atardecer_2026.jpg", alt: "Cielo rojo y naranja al atardecer sobre los montes", pie: "Un atardecer de febrero de 2026" }
      ]
    },
    {
      id: "e2627", periodo: "2026-27", titulo: "DAM 1", luz: "baja",
      resumen: "Descansar, sacarme el carnet y elegir mi camino.",
      hitos: [
        { fecha: "Curso 2026-27",                texto: "1.º de DAM en el Chomón." },
        { fecha: "Septiembre de 2026",           texto: "Entro en DAM con la nota de acceso más alta de mi grupo.", clave: true },
        { fecha: "Septiembre–noviembre de 2026", texto: "Me citan por un juicio de delitos leves por unas llamadas de broma. El 3 de noviembre me condenan a una multa de 150 € más costas. Desde el juicio desconecto de casi todo." },
        { fecha: "2 de noviembre de 2026",       texto: "Hago los cuestionarios de salud de la app Salud; me salen ansiedad y depresión altas." },
        { fecha: "Notas del trimestre",          texto: "3; 2,2; 4,4; 3,5; y un 0,6 en el examen de Programación de la 1.ª evaluación." },
        { fecha: "1–13 de diciembre de 2026",    texto: "Contesto 6 rondas de preguntas para conocerme mejor." },
        { fecha: "13 de diciembre de 2026",      texto: "Mi ex de 2025 me escribe pidiendo perdón. Le digo que no y la bloqueo." },
        { fecha: "14 de diciembre de 2026",      texto: "Suspendo el teórico del carnet con 7 fallos." },
        { fecha: "16 de diciembre de 2026",      texto: "Examen de Lenguaje de marcas. Ese día María Pilar, la chica que me gusta, se cambia al grado de Producción Audiovisual." },
        { fecha: "18 de diciembre de 2026",      texto: "Saco un 8,1 en un examen de Lenguaje de marcas." },
        { fecha: "Diciembre de 2026",            texto: "Decido dejar DAM después de Navidad para descansar, sacarme el carnet y elegir mi camino.", clave: true }
      ]
    }
  ],

  seRepite: {
    titulo: "Lo que se repite",
    golpe: "Cada golpe llegó antes de recuperarme del anterior, y casi siempre sin nadie al lado.",
    aunAsiTitulo: "Y aun así",
    aunAsi: [
      "Saqué 4.º",
      "Me fue genial en SMR",
      "Aprobé Redes siendo el único",
      "Terminé segundo",
      "Hice prácticas en un hospital",
      "Entreno desde 2023",
      "Cuido de Cal"
    ],
    serieAntes: "Mi serie se llamaría",
    serie: "El fuego siempre renace"
  },

  /* ---------- 03 · Estudios ------------------------------------------ */
  // Las notas de SMR son las del certificado oficial: 15 módulos, 7,4 de media.
  estudios: {
    titulo: {
      cifra: 7.4, unidad: "de media en SMR",
      texto: "Técnico en Sistemas Microinformáticos y Redes desde el 3 de julio de 2026. Segundo de mi promoción, a 0,2 de la nota más alta."
    },
    cursos: [
      {
        nombre: "SMR 1", curso: "2024-25",
        modulos: [
          { nombre: "Redes Locales",                     nota: "7", detalle: "OSI y TCP/IP, unas 30 prácticas de Packet Tracer con VLAN, enrutamiento, WLAN y RADIUS, subnetting FLSM y VLSM, NAT e IPv6." },
          { nombre: "Sistemas Operativos Monopuesto",    nota: "8" },
          { nombre: "Montaje y Mantenimiento de Equipos", nota: "7" },
          { nombre: "Aplicaciones Ofimáticas",           nota: "8" },
          { nombre: "Inglés Profesional",                nota: "8" },
          { nombre: "IPE I",                             nota: "7" },
          { nombre: "Digitalización",                    nota: "6" },
          { nombre: "Periodo de prácticas",              detalle: "Con su cuaderno de seguimiento." }
        ]
      },
      {
        nombre: "SMR 2", curso: "2025-26",
        modulos: [
          { nombre: "Sistemas Operativos en Red",        nota: "9", detalle: "Linux, Windows y NFS." },
          { nombre: "Servicios en Red",                  nota: "7", detalle: "DHCP en Linux y Windows Server, DNS con BIND9 y zona secundaria, SSH, xrdp y FTP con ProFTPD." },
          { nombre: "Seguridad",                         nota: "8" },
          { nombre: "Aplicaciones Web",                  nota: "6", detalle: "HTML, JavaScript y Bootstrap: web de gimnasio, ATR GYM y examen de una web de taller mecánico." },
          { nombre: "Python",                            nota: "7", detalle: "Funciones y POO." },
          { nombre: "IPE II",                            nota: "8", detalle: "Plan de empresa, marca personal y CV." },
          { nombre: "Proyecto intermodular D2P",         nota: "7", detalle: "Red D2P.LAN, zona DNS d2p.lan, memoria, presentación y web." },
          { nombre: "Sostenibilidad",                    nota: "8" }
        ]
      },
      {
        nombre: "DAM 1", curso: "2026-27",
        modulos: [
          { nombre: "Programación",                      detalle: "Java con IntelliJ, POO." },
          { nombre: "Bases de datos" },
          { nombre: "Sistemas informáticos" },
          { nombre: "Digitalización" },
          { nombre: "Entornos de desarrollo",            nota: ["3,85", "3,3"], detalle: "Notas del 18 de diciembre de 2026." },
          { nombre: "Lenguaje de marcas",                nota: ["8,1", "4,7"], detalle: "XML y DTD. Notas del 18 de diciembre de 2026." },
          { nombre: "Inglés" },
          { nombre: "IPPE",                              detalle: "Convalidada." }
        ]
      }
    ],
    comoMeVa: {
      titulo: "Cómo me va en DAM",
      texto: "No me gusta cómo se dan las clases: leer documentos durante dos horas y ejercicios repetitivos. Voy a dejarlo después de Navidad."
    },
    despues: {
      titulo: "Lo que haría después",
      texto: "Descansar, sacarme el carnet y luego ASIR online o el grado superior de Acondicionamiento Físico."
    },
    mereceLaPena: {
      titulo: "Para que un curso merezca la pena",
      texto: "Que los profesores hagan las cosas bien y que se valore mi esfuerzo."
    },
    puntoDebil: {
      titulo: "Mi punto débil (según yo)",
      texto: "Querer avanzar sin tener la base bien consolidada, sobre todo en redes y servidores."
    },
    favoritas: {
      titulo: "Mis asignaturas favoritas",
      lista: ["Sistemas Operativos en Red", "Montaje y Mantenimiento de Equipos", "Redes Locales", "Sistemas Operativos Monopuesto"]
    },
    mejorProfesor: { titulo: "Mi mejor profesor", nombre: "Julio", detalle: "Sistemas Operativos en Red." }
  },

  /* ---------- 04 · Prácticas en el hospital --------------------------- */
  practicas: {
    centro: "Hospital Obispo Polanco",
    tutor: "Ricardo",
    tareas: [
      { icono: "impresora",  titulo: "Soporte técnico",               texto: "Impresoras, drivers, IPs estáticas, dispositivos médicos y soporte técnico." },
      { icono: "base",       titulo: "Base de datos de incidencias",  texto: "En LibreOffice Base, mejorada con relaciones, búsquedas e informes." },
      { icono: "pulso",      titulo: "Panel web de impresoras",       texto: "Con Node.js: hace ping a las impresoras y muestra su estado y número de serie." },
      { icono: "inventario", titulo: "Inventario del nuevo hospital", texto: "El inventario de equipos HP del nuevo hospital." }
    ]
  },

  /* ---------- 05 · Proyectos y webs ----------------------------------- */
  proyectos: {
    lista: [
      { icono: "barra",  nombre: "ATR_GYM",      tipo: "Web",
        captura: { archivo: "web_atr_gym.jpg", alt: "Portada de ATR_GYM: «Entrena con método» sobre fondo negro" },
        texto: "Web de gimnasio con powerlifting, boxeo y culturismo. Escenas 3D con Three.js, calculadoras, rutinas, guía de suplementos y test. Se instala como app (PWA) y funciona sin conexión. Nació en SMR 2." },
      { icono: "movil",  nombre: "ATRGymApp",    tipo: "App para iPhone",
        texto: "La versión nativa para iOS (SwiftUI), instalada en mi iPhone." },
      { icono: "subida", nombre: "ATR Progreso", tipo: "App",
        captura: { archivo: "web_atr_progreso.jpg", alt: "Pantalla de ATR Progreso para apuntar una sesión" },
        texto: "Para apuntar entrenos con 1RM estimado, récords y aviso de doble progresión. Tiene versión en Java." },
      { icono: "red",    nombre: "D2P",          tipo: "Proyecto intermodular",
        texto: "Red D2P.LAN, zona DNS d2p.lan, memoria, presentación y web." }
    ],
    creativa: {
      icono: "corazon", nombre: "Programación creativa",
      capturas: [
        { archivo: "web_cumple.jpg",    alt: "Atardecer en una playa con palmeras, hecho con código", pie: "Mi web de cumpleaños para 2027" },
        { archivo: "web_petalos.jpg",   alt: "Corazón rosa brillante lleno de pétalos", pie: "Corazón con pétalos" },
        { archivo: "web_hilo_rojo.jpg", alt: "Un hilo rojo con forma de corazón delante de la luna", pie: "El Hilo Rojo" },
        { archivo: "web_corazon.jpg",   alt: "Corazón dibujado con luz roja de neón", pie: "Corazón de neón" },
        { archivo: "web_estrellas.jpg", alt: "Corazón dibujado con puntos de luz y estrellas", pie: "Corazón de estrellas" },
        { archivo: "web_tests.jpg",     alt: "Web para practicar los tests de conducir", pie: "Tests de conducir" }
      ],
      piezas: [
        "Un corazón latiendo con pétalos", "Un paisaje nocturno con luciérnagas", "Partículas con letras",
        "Una página de aniversario", "El Hilo Rojo", "Nuestra Historia", "Nuestro Universo",
        "Colisión de galaxias", "Un shooter 3D con Three.js", "Mi web de cumpleaños para 2027",
        "Una web de tests de conducir", "Y más"
      ]
    },
    suenos: [
      { icono: "tienda", titulo: "Mi empresa soñada",   nombre: "ATR informatic", texto: "Una tienda de informática." },
      { icono: "gota",   titulo: "La app que crearía",  texto: "Para medir el agua que bebes, contar tus problemas, la actividad física y el bienestar." }
    ]
  },

  /* ---------- 06 · Gimnasio -------------------------------------------- */
  gimnasio: {
    frase: "El power es mi vida",
    camino: [
      { fecha: "Verano de 2022",     texto: "Me empieza a gustar." },
      { fecha: "Diciembre de 2022",  texto: "Entreno a escondidas en el baño." },
      { fecha: "6 de junio de 2023", texto: "Free Time." },
      { fecha: "Agosto de 2025",     texto: "Hammer. Me encantan sus máquinas, el ambiente y que está cerca del instituto." }
    ],
    medidas: {
      titulo: "Medidas (septiembre de 2026)",
      lista: [
        { valor: "81 kg" },
        { valor: "1,81 m" },
        { valor: "42 cm", etiqueta: "de brazo" }
      ]
    },
    // Las tres del powerlifting, con su barra dibujada (20 kg de barra + discos)
    barras: [
      { ejercicio: "Sentadilla libre", kg: 100 },
      { ejercicio: "Press banca",      kg: 100, nota: "PR" },
      { ejercicio: "Peso muerto",      kg: 150, nota: "PR" }
    ],
    marcas: [
      ["Press banca",                "PR 100 kg (trabajo con 90 kg)"],
      ["Press inclinado mancuernas", "40 kg / mano"],
      ["Press militar mancuernas",   "32,5–35 kg / mano"],
      ["Sentadilla libre",           "100 kg"],
      ["Hack squat",                 "PR 87,5 kg"],
      ["Peso muerto",                "PR 150 kg"],
      ["Jalón al pecho",             "90 kg × 6–7"],
      ["Remo en polea",              "95 kg"],
      ["Curl bíceps mancuernas",     "17,5 kg × 8 · 20 kg × 6"],
      ["Prensa",                     "260–270 kg × 8–9"]
    ],
    datos: [
      { titulo: "Rutina",             texto: "3 días: pecho-espalda, pierna y brazo. Antes hacía 4 (Push, Pull, Legs y torso)." },
      { titulo: "Estilo",             texto: "Powerlifting y boxeo." },
      { titulo: "Sueño",              texto: "Competir en powerlifting IPF, subjunior, -93 kg." },
      { titulo: "Objetivo",           texto: "120 kg en banca o 25 kg en curl unilateral." },
      { titulo: "Ritual",             texto: "Agua, straps, toalla, AirPods Pro 2, calentar y series de aproximación." },
      { titulo: "A qué hora",         texto: "Por la tarde, para ver el gimnasio de noche con las luces." },
      { titulo: "Ejercicio favorito", texto: "Curl de bíceps apoyado en el jalón." },
      { titulo: "El que odio",        texto: "Elevaciones posteriores de hombro." },
      { titulo: "Un récord nuevo es", texto: "Felicidad y quitarme la angustia de no ser mejor." }
    ],
    canciones: {
      titulo: "Lo que suena entrenando",
      lista: [
        { tema: "Toca",        artista: "Morad" },
        { tema: "Thor",        artista: "Beny Jr" },
        { tema: "¿Cómo es?",   artista: "Beny Jr y Morad" },
        { tema: "Qué pasa",    artista: "Morad" },
        { tema: "My Hood",     artista: "Morad" },
        { tema: "Poroporop",   artista: "Beny Jr", nota: "Mi entrada en el gym" }
      ]
    },
    idolos: { titulo: "Mis ídolos", lista: ["Josema Beast", "Morad", "Beny Jr", "Mike Tyson", "Topuria"] },
    fotoGrande: { archivo: "yo_boxeo.jpg", alt: "Iván en guardia con guantes de boxeo rojos, en blanco y negro" },
    fotos: [
      { archivo: "yo_gym.jpg",             alt: "Iván haciendo press banca con 100 kg", pie: "Press banca, 100 kg" },
      { archivo: "yo_gym_noche.jpg",       alt: "Iván entrenando de noche",             pie: "Entrenando de noche" },
      { archivo: "yo_camiseta_blanca.jpg", alt: "Iván en el vestuario del Hammer",      pie: "Vestuario del Hammer" }
    ]
  },

  /* ---------- 07 · Cómo me organizo ------------------------------------- */
  organizo: {
    arbol: { raiz: "Escritorio", carpetas: ["CLASE", "Multimedia", "Proyectos"] },
    notaArbol: "Archivos sin tildes ni ñ. Un zip al lado de cada carpeta, siempre al día.",
    sistema: [
      { nombre: "ZAFARRANCHO",             texto: "La revisión completa del Escritorio." },
      { nombre: "EMPOLLAR / EXAMEN HECHO", texto: "Cómo preparo y devuelvo el material de cada examen." },
      { nombre: "Apple Notes",             texto: "Una carpeta por asignatura." },
      { nombre: "Mail",                    texto: "Con reglas automáticas." }
    ],
    porque: "Me gusta tenerlo todo ordenado porque me divierte verlo y así lo recuerdo con el tiempo."
  },

  /* ---------- 08 · Mis cosas --------------------------------------------- */
  cosas: {
    dispositivos: [
      { icono: "iphone",  nombre: "iPhone 17",           nota: "Con AppleCare+ y atajo de Shazam en el botón de acción." },
      { icono: "macbook", nombre: "MacBook Air M4 13\"", nota: "256 GB." },
      { icono: "ps5",     nombre: "PS5" },
      { icono: "ps4",     nombre: "PS4" },
      { icono: "watch",   nombre: "Apple Watch Series 9" },
      { icono: "airpods", nombre: "AirPods Pro 2" },
      { icono: "homepod", nombre: "HomePod mini",        nota: "1.ª gen." },
      { icono: "portatil", nombre: "HP 255 G8",          nota: "Portátil." }
    ],
    falta: { icono: "ipad", nombre: "iPad con Apple Pencil", nota: "Me falta para completar el ecosistema." },
    porqueMac: { titulo: "Por qué Mac", texto: "Porque es fluido y sencillo. Me flipa cualquier cosa de Apple." },
    mania: { titulo: "Mi manía", texto: "Limpiar a fondo el Apple Watch y el iPhone al final del día." },
    setup: {
      titulo: "Mi setup ideal",
      texto: "Todo negro con luces rojas.",
      piezas: ["PS5 Pro edición PS1", "Torre de PC cara", "El MacBook más caro, con pantalla táctil", "Un monitor curvo"]
    }
  },

  /* ---------- 09 · Gustos -------------------------------------------------
     arte: el dibujo de la carátula                                         */
  gustos: [
    { titulo: "Juegos", arte: "sable", lineas: [
      { fuerte: "GTA VI", texto: "Voy a por el 100 % y el platino. Adoro a Jason y a Lucía." },
      { fuerte: "Star Wars Jedi: Fallen Order y Survivor", texto: "Platinos en PS5. Cal Kestis, Merrin y BD-1 me acompañaron en mi etapa de soledad." },
      { fuerte: "También", texto: "Ratchet & Clank y Astro's Playroom." },
      { fuerte: "El que me marcó de pequeño", texto: "Star Wars: La amenaza de los Sith." },
      { fuerte: "Mi sable", texto: "Sería morado." }
    ]},
    { titulo: "Música", arte: "mascara", lineas: [
      { fuerte: "Escucho", texto: "Morad, Beny Jr, Central Cee, JUL, Baby Gang y Skinny Flex." },
      { fuerte: "Dos temas", texto: "De Jul, «Totto et Ninetta»; de Central Cee, «Eurovision»." },
      { fuerte: "Escribo", texto: "Letras de drill y trap desde los 16 (dolor, lucha, verdad). Sueño con hacerme famoso con máscara, como ATR." },
      { fuerte: "Conciertos soñados", texto: "Travis Scott, Inna, Beny Jr, Morad y JUL." },
      { fuerte: "No me gusta", texto: "El reguetón, por sus letras." }
    ]},
    { titulo: "Coche", arte: "coche",
      foto: { archivo: "yo_bmw.jpg", alt: "Iván con un BMW M4" },
      lineas: [
        { fuerte: "El soñado", texto: "BMW M4 Competition." },
        { fuerte: "El primero", texto: "El que pueda permitirme." }
    ]},
    { titulo: "Sitios", arte: "palmera",
      foto: { archivo: "web_cumple.jpg", alt: "Playa con palmeras al atardecer, de mi web de cumpleaños", centro: "62% 50%" },
      lineas: [
      { fuerte: "Iría a", texto: "Miami, Nueva York (Central Park) y Dubái." },
      { fuerte: "Mi primer día en Miami", texto: "Un parque tranquilo con playa, fuentes y palmeras, viendo el atardecer." }
    ]},
    { titulo: "Comida", arte: "pizza", lineas: [
      { fuerte: "Me encanta", texto: "Pizza de cuatro quesos, durum, kebab, espaguetis, arroz con pollo y chocolate." },
      { fuerte: "Cada día", texto: "Arroz casero con huevo y jamón York (me lo comería cada día)." },
      { fuerte: "Mío", texto: "Mi revuelto con jamón entre pan." },
      { fuerte: "Odio", texto: "El pescado." }
    ]},
    { titulo: "Bebida", arte: "bebida", lineas: [
      { fuerte: "Agua", texto: "Me sienta genial." },
      { fuerte: "Monster", texto: "También." }
    ]},
    { titulo: "Ropa", arte: "ropa", lineas: [
      { fuerte: "Llevo", texto: "Nike y Jordan. Colecciono Jordan 1." },
      { fuerte: "Me gustarían", texto: "Hoodrich y Trapstar." }
    ]},
    { titulo: "Vídeos", arte: "terror", lineas: [
      { fuerte: "Historias de terror", texto: "Relatos con Trolly y Melias." },
      { fuerte: "También", texto: "Apple y Rickyedit." },
      { fuerte: "Me hace reír", texto: "Remedios, de TikTok, con sus recetas raras pero graciosas." }
    ]},
    { titulo: "Lo que me relaja", arte: "nieve",
      foto: { archivo: "chopera.jpg", alt: "Paseo entre chopos con el sol de lado, mayo de 2020" },
      lineas: [
      { fuerte: "Siempre", texto: "El ruido blanco, la nieve, los animales, andar y el agua." },
      { fuerte: "Estación favorita", texto: "Verano." }
    ]},
    { titulo: "Si fuera otra cosa", arte: "gato",
      foto: { archivo: "cal_gorra.jpg", alt: "Cal con una gorra roja" },
      lineas: [
      { fuerte: "Animal", texto: "Un Maine coon." },
      { fuerte: "Superpoder", texto: "Leer la mente." }
    ]},
    { titulo: "Pelis", arte: "cine", lineas: [
      { fuerte: "Veo pocas", texto: "Pero cualquiera de Star Wars me gusta." }
    ]}
  ],

  /* ---------- 10 · Cal ----------------------------------------------------- */
  cal: {
    recorte: { archivo: "recorte_cal.png", alt: "Cal, un gato gris y blanco de pelo largo, mirando hacia arriba" },
    historia: "Era un gatito solo en la calle que lloraba mucho. Cuando me vio se me subió encima pidiendo ayuda y decidí cuidarlo como a mi vida.",
    nombre: "Su nombre viene de Cal Kestis.",
    comoEs: { titulo: "Cómo es", texto: "Es bueno, cariñoso y atento. Le gusta su espacio y que lo quieran, y le encanta el pollo." },
    sonreir: { titulo: "Me hace sonreír", texto: "Cuando duerme, juega con sus juguetitos o se me tumba encima." },
    siHablara: { titulo: "Si hablara", texto: "Le preguntaría cómo se siente." },
    capsula: { titulo: "En mi cápsula del tiempo", texto: "Iría Cal." },
    fotos: [
      { archivo: "cal_1.jpg", alt: "Cal, un gato gris y blanco de pelo largo, tumbado mirando a la cámara", pie: "Cal", centro: "50% 0%" },
      { archivo: "cal_2.jpg", alt: "Cal dormido sobre una manta verde, con los ojos cerrados", pie: "Dormido" },
      { archivo: "cal_3.jpg", alt: "Cal bostezando con la boca abierta, asomado a su cama", pie: "Bostezando", centro: "50% 12%" }
    ]
  },

  /* ---------- 11 · Mi gente -------------------------------------------------- */
  gente: {
    consejo: {
      titulo: "El mejor consejo",
      de: "David, de mi antiguo gimnasio",
      texto: "Aléjate de quien no te trae nada bueno, trabaja en ti, no busques validación ni pongas a nadie por encima de ti, y no tienes que salvar a nadie salvo a ti mismo."
    },
    personas: [
      { nombre: "Ana",         papel: "Mi madre",                    texto: "Prepara oposiciones de auxiliar administrativo." },
      { nombre: "Ángel",       papel: "Mi padre" },
      { nombre: "La familia de mi padre", papel: "Mi primo, mi prima y mis tíos", texto: "Me llevo bien con ellos." },
      { nombre: "Julio",       papel: "Profesor que me marcó",       texto: "El mejor." },
      { nombre: "Ricardo",     papel: "Profesor que me marcó",       texto: "Mi tutor de prácticas." },
      { nombre: "María Pilar", papel: "La chica que me gusta",       texto: "Me gustan su risa y su pelo, y hacía la clase más alegre. El 16 de diciembre de 2026 se cambió de grado." },
      { nombre: "DaniRep",     papel: "Mi última época feliz",       texto: "Con él, sus moderadores y mi canal viví mi última época feliz." }
    ],
    aMisPadres: { titulo: "Lo que les pediría a mis padres", texto: "Me gustaría que no me hicieran sentir una carga y que entendieran que puedo tener fallos." }
  },

  /* ---------- 12 · Cómo estoy ---------------------------------------------------
     La caja del 024 está fija en index.html para que se vea siempre.            */
  comoEstoy: {
    ahora: "Llevo mucho tiempo, sobre todo desde el juicio, desconectado de casi todo: todo se me hace monótono, estoy triste, me siento solo, no tengo ganas de hablar ni de entrenar y estoy incómodo en todas partes.",
    metafora: {
      titulo: "No es falta de capacidad",
      texto: "Es como un procesador que baja el rendimiento para no quemarse: thermal throttling. Lo que hace falta es refrigeración, no exigirme más.",
      refrigeracion: ["Descanso", "Quitarme carga", "Ayuda"]
    },
    ayuda: { titulo: "Lo que me ayuda", lista: ["Comer bien", "Jugar", "Ver vídeos", "El gimnasio", "Cal", "Andar"] },
    bloques: [
      { titulo: "En el cuerpo",        texto: "La ansiedad la noto en el cuerpo: me cuesta dormir, tengo taquicardias, picor y caída del pelo, y tartamudeo cuando estoy estresado." },
      { titulo: "Cuando estoy mal",    texto: "Me callo y me aíslo. Me gustaría un abrazo y que alguien se quede conmigo aunque no hablemos." },
      { titulo: "Lo que quiero hacer", texto: "Buscar un psicólogo nuevo, y si uno no me escucha, cambiar." }
    ]
  },

  /* ---------- 13 · En mis palabras --------------------------------------------------
     rondas: de qué ronda (1 a 6) sale cada respuesta. Algunas mezclan dos.
     La 6 es la divertida.                                                          */
  palabras: {
    temas: ["Sobre mí", "Emociones", "Amor", "Familia", "Futuro", "¿Qué prefieres?"],
    respuestas: [
      { tema: "Sobre mí", rondas: [1, 6], p: "Mañana, tarde o noche",      r: "Todas me gustan; ahora, noche y tarde." },
      { tema: "Sobre mí", rondas: [1], p: "Estoy orgulloso de",         r: "Seguir vivo y seguir yendo al gimnasio." },
      { tema: "Sobre mí", rondas: [3], p: "Me siento yo mismo",         r: "Solo." },
      { tema: "Sobre mí", rondas: [3], p: "Ser un buen hombre es",      r: "Querer mucho, poder proteger y no mentir." },
      { tema: "Sobre mí", rondas: [1], p: "Lo que la gente no sabe",    r: "Lo mal que lo estoy pasando." },
      { tema: "Sobre mí", rondas: [2], p: "Lo que casi nadie ve",       r: "El amor que guardo." },
      { tema: "Sobre mí", rondas: [1], p: "¿Hablar o escuchar?",        r: "Soy más de escuchar." },
      { tema: "Sobre mí", rondas: [4], p: "Mi regla de vida",           r: "No ir de persona en persona por gusto, sino por amor." },
      { tema: "Sobre mí", rondas: [6], p: "Aprendería en una semana",   r: "A hablar con fluidez." },
      { tema: "Sobre mí", rondas: [4], p: "Me gustaría aprender",       r: "A sobrepensar menos." },
      { tema: "Sobre mí", rondas: [6], p: "Mi charla de 5 minutos",     r: "Aprender a no perderse a uno mismo por culpa de gente traidora y mala." },

      { tema: "Emociones", rondas: [1], p: "Me hace reír",              r: "Los juegos. No sonrío mucho, pero quiero ser feliz de verdad." },
      { tema: "Emociones", rondas: [1], p: "Me saca de quicio",         r: "La gente que molesta a los demás y luego me juzga a mí cuando respondo." },
      { tema: "Emociones", rondas: [1], p: "Me da miedo",               r: "No ser nada en la vida. El futuro me da miedo." },
      { tema: "Emociones", rondas: [3], p: "Me da paz",                 r: "Dormir y las horas antes de dormir." },
      { tema: "Emociones", rondas: [3], p: "Me cuesta perdonar",        r: "Que me traten mal y luego digan que el malo soy yo." },
      { tema: "Emociones", rondas: [1], p: "Me hace sentir querido",    r: "Los abrazos, la lealtad, que me busquen y me pidan ayuda." },

      { tema: "Amor", rondas: [1], p: "Mis relaciones",                 r: "He tenido dos. No me van los líos: para mí una relación va en serio." },
      { tema: "Amor", rondas: [1, 3], p: "Me enamora",                     r: "Que sea muy cariñosa, pero con muy pocas personas. Me fijo en su risa y su forma de ser." },
      { tema: "Amor", rondas: [3], p: "Sabría que me quiere de verdad", r: "Si se queda en mis malos momentos y no me hace sentir una carga." },
      { tema: "Amor", rondas: [1], p: "Mi pareja ideal",                r: "Casera, tímida, trabajadora, con comunicación sana y que seamos un equipo." },
      { tema: "Amor", rondas: [1], p: "La cita perfecta",               r: "Un parque con palmeras y agua." },
      { tema: "Amor", rondas: [4], p: "El domingo perfecto",            r: "No me gustan mucho los domingos. Prefiero un sábado en un spa a solas con mi novia, abrazos y cenar juntos." },
      { tema: "Amor", rondas: [3], p: "Lo más bonito que haría por mi pareja", r: "Llevarla a un lugar bonito y estar abrazados durante horas." },
      { tema: "Amor", rondas: [6], p: "El regalo que más me gustaría esta Navidad", r: "Un abrazo de una persona que me guste." },

      { tema: "Familia", rondas: [3, 4], p: "Mi familia del futuro",       r: "Todo lo que no he tenido. Jugaría con mi hijo a los tres Star Wars Jedi." },
      { tema: "Familia", rondas: [4], p: "Mi cumpleaños",               r: "Hace años que no lo celebro; celebrar los 20 se me haría raro." },

      { tema: "Futuro", rondas: [2], p: "A los 25",                     r: "Trabajo, ingresos propios, independencia y una pareja estable." },
      { tema: "Futuro", rondas: [2], p: "Viviría en",                   r: "Miami, Suiza o Alemania." },
      { tema: "Futuro", rondas: [2], p: "Mi deseo",                     r: "Vivir solo en una casa que me guste, tranquilo." },
      { tema: "Futuro", rondas: [1], p: "Mi trabajo soñado",            r: "Mi propia tienda de informática y ser preparador de culturismo y powerlifting." },
      { tema: "Futuro", rondas: [5], p: "El sitio de trabajo ideal",    r: "Con ventanas, luz natural, fuentes y decoración con agua." },
      { tema: "Futuro", rondas: [5], p: "Me gustaría enseñar",          r: "Cosas de iPhone y cómo funciona su tecnología." },
      { tema: "Futuro", rondas: [4], p: "Cenaría con",                  r: "DaniRep." },
      { tema: "Futuro", rondas: [2], p: "Al Iván de dentro de 5 años",  r: "«Por favor, solo quiero que todo vaya bien»." },

      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Miami sin dinero extra pero sin preocupaciones." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Ser invisible para estar solo cuando quiera." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Un gimnasio acogedor con zonas para una persona." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Renunciar a los videojuegos antes que al móvil." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Un gatito que hable." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Playa todo el año." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Cenar con alguien que se preocupe de verdad por mí." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Prefiero",     r: "Saber lo que piensan los demás." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Con un millón", r: "Un spa y un gimnasio pequeño para mí." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Una época",    r: "El futuro." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Un poder inútil", r: "Hablar con un doble mío para no volver a estar solo." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "Inventaría",   r: "Una cama que te desestrese y te despierte poco a poco." },
      { tema: "¿Qué prefieres?", rondas: [6], p: "En GTA",       r: "Robar e irme a playas con palmeras." }
    ]
  },

  /* ---------- 14 · Logros ----------------------------------------------
     Con «desde» en vez de «cifra», cuenta solo los días que han pasado.  */
  logros: [
    { cifra: 7.4,                             texto: "de media en SMR" },
    { cifra: 9,                               texto: "en Sistemas Operativos en Red" },
    { antes: "Llevo",  desde: "2023-06-06",   texto: "días entrenando, desde el 6 de junio de 2023" },
    { cifra: 308,                             texto: "suscriptores en IvanyVex" },
    { antes: "Más de", cifra: 100000,         texto: "visitas en un vídeo" },
    { cifra: 2,                               texto: "platinos", nota: "Star Wars Jedi: Fallen Order y Survivor", icono: "trofeo" }
  ],

  /* ---------- 15 · Lo que viene ----------------------------------------- */
  loQueViene: {
    anio: "2027",
    foto: { archivo: "camino.jpg", alt: "Un camino al atardecer con la sombra de Iván en primer plano, octubre de 2026" },
    pasosTitulo: "Lo pendiente",
    pasos: [
      { texto: "Dejar DAM después de Navidad", nota: "Anulación de matrícula en secretaría, hasta finales de marzo." },
      { texto: "Descansar de verdad" },
      { texto: "Volver a presentarme al teórico y sacarme el carnet" },
      { texto: "Elegir mi camino", opciones: ["ASIR online", "Grado superior de Acondicionamiento Físico"] },
      { texto: "Buscar un psicólogo nuevo", nota: "Cita por Salud Informa." },
      { texto: "Pagar la multa del juicio", nota: "Cuando llegue el requerimiento." },
      { texto: "Subir ATR_GYM a GitHub" }
    ],
    listaTitulo: "Cosas que quiero hacer en 2027",
    // hecho: true la deja marcada para siempre, aunque se borren los datos del navegador
    lista: [
      { id: "abrazar",    texto: "Abrazar a alguien",        hecho: false },
      { id: "amigos",     texto: "Hacer nuevos amigos",      hecho: false },
      { id: "cita",       texto: "Tener una cita",           hecho: false },
      { id: "concierto",  texto: "Ir a un concierto",        hecho: false },
      { id: "mar",        texto: "Ver el mar",               hecho: false },
      { id: "sitio",      texto: "Ir a un sitio nuevo",      hecho: false },
      { id: "competir",   texto: "Competir en powerlifting", hecho: false },
      { id: "cumple",     texto: "Celebrar mi cumpleaños",   hecho: false },
      { id: "feliz",      texto: "Volver a ser feliz",       hecho: false }
    ]
  },

  /* ---------- 16 · Carta a mi yo de 2027 --------------------------------
     El sobre no se abre hasta el día de «abre» (mira la fecha del navegador).
     Cambia la línea del TODO por tu carta, con todas las líneas que quieras.
     Una línea en blanco separa los párrafos. Deja las dos comillas ` como
     están: la de arriba abre el texto y la de abajo lo cierra.             */
  carta: {
    abre: "2027-01-01",
    texto: `
<!-- TODO: escribir aquí mi carta -->
`
  },

  /* ---------- Pie ------------------------------------------------------- */
  pie: "Hecho para mí, por mí. Última actualización: diciembre de 2026."
};
