// Textos del sitio en español (Chile/LATAM). Para otro idioma, copia este archivo
// como en.ts o pt.ts, traduce los valores y regístralo en src/i18n/index.ts.

const es = {
  meta: {
    title: "Huawei IdeaHub para tu casa: oficina, estudio y cine · BWork",
    description:
      "Pantalla táctil 4K de hasta 86 pulgadas para la oficina de tu casa: videollamadas, Windows con OPS y cine. Instalada por BWork, partner autorizado Huawei.",
  },

  nav: {
    b3: "IdeaHub B3",
    board: "Board 3 Pro",
    specs: "Especificaciones",
    faq: "Preguntas",
    quote: "Agendar visita",
    menu: "Abrir menú",
    close: "Cerrar menú",
    home: "inicio",
    skip: "Saltar al contenido",
  },

  // Eslogan. Opciones descartadas, por si quieres probar otra:
  //   "Trabaja de día. Mira cine de noche."
  //   "Una pantalla. Toda la casa."
  //   "El estudio que tu casa merecía."
  hero: {
    eyebrow: "Huawei IdeaHub, instalada en tu casa por BWork",
    headline: "La oficina de tu casa.\nY de noche, el cine.",
    subheadline:
      "Una pantalla táctil 4K de hasta 86 pulgadas. De día trabajas en ella; de noche la llevas al living.",
    primaryCta: "Agendar una visita",
    demoCta: "Agendar demo",
    whatsappCta: "Hablar por WhatsApp",
    scrollHint: "Desliza",
  },

  chapters: [
    {
      id: "pantalla",
      eyebrow: "Pantalla",
      title: "4K, de borde a borde.",
      body: "El vidrio va pegado directo al panel, sin espacio entre medio. Bordes delgados y 9,2 cm de fondo: en la sala parece un mueble más. Certificada por TÜV Rheinland por baja luz azul.",
      note: "",
    },
    {
      id: "camara",
      eyebrow: "Cámara y audio",
      title: "La cámara sigue a quien habla.",
      body: "Cámara 4K con encuadre automático: centra a quien está hablando y, si conversan dos, muestra a los dos. Seis micrófonos captan la voz hasta a 10 metros y cuatro parlantes suman 30 W.",
      note: "Cámara integrada solo en IdeaHub B3. El Board 3 Pro usa una cámara externa.",
    },
    {
      id: "pizarra",
      eyebrow: "Pizarra y proyección",
      title: "Escribe como en papel. Proyecta sin clave.",
      body: "16 milisegundos entre el lápiz y el trazo. Al terminar escaneas un QR y te llevas la pizarra. Para proyectar en 4K desde el notebook o el teléfono no necesitas la red de la empresa: el equipo crea su propia conexión.",
      note: "",
    },
    {
      id: "compatible",
      eyebrow: "Compatible y seguro",
      title: "Usa lo que tu empresa ya usa.",
      body: "Con el B3, tu reunión de Zoom o Webex pasa del notebook a la pantalla con un cable USB-C o la llave IdeaShare. Para TI está IdeaManager: actualiza todos los equipos de una vez y avisa si alguno falla.",
      note: "Seguridad certificada CC EAL5+ en el B3 y CC EAL6+ en el Board 3 Pro.",
    },
    {
      id: "soporte",
      eyebrow: "Instalación y soporte",
      title: "Instalada, probada y con soporte local.",
      body: "Vamos a tu oficina, definimos tamaño y montaje, la instalamos en muro o pedestal y le enseñamos a tu equipo a usarla. Si algo falla, nos llamas a nosotros.",
      note: "",
    },
  ],

  rooms: {
    eyebrow: "Para quién",
    title: "Para quien trabaja desde su casa.",
    items: [
      {
        id: "ejecutivos",
        name: "Ejecutivos",
        body: "El directorio a las nueve y la casa a las seis. La reunión importante la das desde el estudio, con una cámara que te sigue.",
      },
      {
        id: "musica",
        name: "DJs y productores",
        body: "FL Studio en 86 pulgadas, con Windows dentro de la pantalla. Ves la sesión completa y mueves las pistas con el dedo.",
      },
      {
        id: "arquitectura",
        name: "Arquitectos y diseñadores",
        body: "Abres el plano, lo marcas con el lápiz y se lo muestras al cliente en la misma videollamada.",
      },
      {
        id: "cine",
        name: "Cine en casa",
        body: "El viernes en la noche, la misma pantalla se va al living.",
      },
    ],
  },

  lineup: {
    eyebrow: "Modelos",
    title: "¿Cuál es para ti?",
    sizes: "Tamaños",
    size: "Tamaño",
    inches: "pulgadas",
    addToQuote: "Me interesa",
    added: "Anotado",
    datasheet: "Ficha técnica (PDF)",
    ops: "Windows 11 con OPS i5 o i7 (opcional)",
    compareTitle: "Comparar",
    rows: {
      camera: "Cámara",
      meetings: "Videollamadas",
      audio: "Audio",
      projection: "Proyección",
      wireless: "Inalámbrico",
      security: "Seguridad",
      writing: "Pizarra",
    },
    shared: "Los dos: pantalla 4K D-LED de 85 % NTSC, 8 núcleos, 8 GB de RAM y 64 GB, HarmonyOS, y versiones de 65, 75 y 86 pulgadas.",
  },

  specs: {
    eyebrow: "Especificaciones",
    title: "Todos los datos.",
    source: "Fuente: ficha técnica Huawei, revisión de",
    opsSource: "Módulo OPS: datos de Huawei.",
    sizesGroup: "Tamaños y pesos",
    model: "Modelo",
    dimensions: "Dimensiones (alto × ancho × fondo, mm)",
    package: "Embalaje (mm)",
    weight: "Peso neto / bruto (kg)",
  },

  howToBuy: {
    eyebrow: "Cómo comprar",
    title: "Tres pasos y queda instalada.",
    steps: [
      {
        title: "Elige modelo y tamaño",
        body: "Agrega a tu cotización los equipos que te interesan. Si no estás seguro, escríbenos igual y lo vemos juntos.",
      },
      {
        title: "Te contactamos",
        body: "Un especialista de BWork revisa tus salas, confirma tamaño, montaje y accesorios, y te envía la cotización.",
      },
      {
        title: "Instalación y soporte",
        body: "Instalamos, configuramos y capacitamos a tu equipo. Después seguimos a cargo del soporte.",
      },
    ],
  },

  partners: {
    eyebrow: "Dónde comprar",
    title: "Partners autorizados.",
    country: "País",
    city: "Ciudad",
    all: "Todos",
    allCities: "Todas las ciudades",
    coverage: "Cobertura",
    nationwide: "Todo el país",
    empty: "Todavía no hay un partner en esa zona. Escríbenos y te ayudamos igual.",
    contact: "Cotizar con",
  },

  socialProof: {
    eyebrow: "Clientes",
    title: "Quienes ya la usan.",
  },

  faq: {
    eyebrow: "Preguntas",
    title: "Preguntas frecuentes.",
    items: [
      {
        q: "¿Sirve para ver películas?",
        a: "Sí. Le conectas un Apple TV, un Chromecast o una consola a una de sus dos entradas HDMI. Trae cuatro parlantes que suman 30 W y una salida de audio para agregar una barra de sonido.",
      },
      {
        q: "¿Puedo usar mis programas de Windows, como FL Studio?",
        a: "Sí, con el módulo OPS: un computador con Windows 11 que va dentro de la pantalla, con Intel Core i5 o i7 de 12.ª generación, 16 GB de RAM y 512 GB SSD. Si prefieres tu notebook, lo conectas por USB-C o HDMI y lo manejas tocando la pantalla.",
      },
      {
        q: "¿Cuál es la diferencia entre el IdeaHub B3 y el Board 3 Pro?",
        a: "El B3 trae cámara 4K, micrófonos y parlantes integrados: es el indicado si haces videollamadas. El Board 3 Pro se enfoca en pizarra y proyección, suma Miracast y seguridad CC EAL6+, y para videollamadas necesita una cámara externa.",
      },
      {
        q: "¿Se puede mover entre habitaciones?",
        a: "Sí, con el pedestal con ruedas opcional. Ojo con el peso: la de 86 pulgadas pesa 63 kg, así que se mueve entre dos personas y por piso parejo. Si va fija, la montamos en el muro.",
      },
      {
        q: "¿Mis visitas pueden proyectar sin la clave del Wi-Fi?",
        a: "Sí. La pantalla crea su propia conexión directa, así que proyectan en 4K desde su teléfono o notebook sin entrar a la red de tu casa.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Depende del modelo, el tamaño, el OPS y el montaje. Agenda una visita y te enviamos una propuesta con el detalle.",
      },
    ],
  },

  quote: {
    eyebrow: "Visita",
    title: "Agenda una visita.",
    body: "Vamos a tu casa, vemos el espacio y te recomendamos tamaño, montaje y OPS. Después la instalamos y seguimos a cargo del soporte.",
    listTitle: "Tu selección",
    listEmpty: "Aún no agregas equipos. Puedes elegirlos en el formulario o en Modelos.",
    remove: "Quitar",
    fields: {
      name: "Nombre",
      company: "Empresa (opcional)",
      role: "Cargo",
      email: "Correo",
      phone: "Teléfono",
      country: "País",
      city: "Comuna o ciudad",
      model: "Modelo de interés",
      rooms: "Cantidad de salas",
      message: "Mensaje",
      messagePlaceholder: "Ej.: estudio de 4 × 3 m; también la quiero para ver películas en el living.",
    },
    modelUnsure: "Aún no lo sé",
    consent: "Acepto que BWork use estos datos para coordinar mi visita y responder mi solicitud.",
    consentLink: "Cómo usamos tus datos",
    marketing: "Quiero recibir novedades de BWork (opcional).",
    submit: "Agendar visita",
    sending: "Enviando…",
    required: "Obligatorio",
    invalidEmail: "Revisa el correo",
    successTitle: "Listo, la recibimos.",
    successBody: "Te escribirá {partner} para coordinar la visita.",
    fallbackTitle: "Falta un paso.",
    fallbackBody:
      "Abrimos tu programa de correo con la cotización lista. Si no se abrió, escríbenos por WhatsApp.",
    errorTitle: "No pudimos enviarla.",
    errorBody: "Inténtalo de nuevo en un momento o escríbenos por WhatsApp.",
    quoteListLabel: "Cotización",
  },

  motion: {
    label: "Animaciones",
    hint: "Tu sistema pide reducir el movimiento, por eso ves esta versión fija. Activa las animaciones para ver el IdeaHub en movimiento mientras bajas.",
  },

  cookies: {
    text: "Usamos cookies de medición y publicidad para saber qué campañas funcionan. Puedes aceptarlas o seguir sin ellas.",
    accept: "Aceptar",
    reject: "Solo necesarias",
    more: "Más información",
  },

  footer: {
    legal:
      "Huawei e IdeaHub son marcas registradas de Huawei Technologies Co., Ltd. BWork es partner autorizado Huawei y comercializa estos productos de forma independiente.",
    specsNote:
      "Especificaciones según fichas técnicas Huawei (abril y octubre de 2024). Pueden variar según configuración y versión. Datos del módulo OPS entregados por Huawei.",
    privacy: "Privacidad",
    rights: "Todos los derechos reservados.",
  },

  countries: [
    { code: "CL", name: "Chile" },
    { code: "AR", name: "Argentina" },
    { code: "BO", name: "Bolivia" },
    { code: "BR", name: "Brasil" },
    { code: "CO", name: "Colombia" },
    { code: "CR", name: "Costa Rica" },
    { code: "EC", name: "Ecuador" },
    { code: "SV", name: "El Salvador" },
    { code: "GT", name: "Guatemala" },
    { code: "HN", name: "Honduras" },
    { code: "MX", name: "México" },
    { code: "PA", name: "Panamá" },
    { code: "PY", name: "Paraguay" },
    { code: "PE", name: "Perú" },
    { code: "DO", name: "República Dominicana" },
    { code: "UY", name: "Uruguay" },
    { code: "OTHER", name: "Otro" },
  ],
};

export default es;
export type Dictionary = typeof es;
