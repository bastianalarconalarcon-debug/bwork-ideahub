// Textos del sitio en español (Chile/LATAM). Para otro idioma, copia este archivo
// como en.ts o pt.ts, traduce los valores y regístralo en src/i18n/index.ts.

const es = {
  meta: {
    title: "Huawei IdeaHub B3 y Board 3 Pro en Chile · BWork",
    description:
      "Pantallas Huawei IdeaHub B3 y Board 3 Pro para salas de reunión, directorios y aulas. Cotiza con BWork, partner autorizado Huawei, con instalación y soporte.",
  },

  nav: {
    b3: "IdeaHub B3",
    board: "Board 3 Pro",
    compare: "Comparar",
    howToBuy: "Cómo comprar",
    faq: "Preguntas",
    quote: "Cotizar",
    menu: "Abrir menú",
    close: "Cerrar menú",
    home: "inicio",
    skip: "Saltar al contenido",
  },

  // Eslogan. Opciones descartadas, por si quieres probar otra:
  //   "La reunión empieza cuando entras."
  //   "Se ve como un mueble. Trabaja como un equipo."
  //   "A la altura de lo que se decide en ella."
  //   "Menos cables. Más reunión."
  hero: {
    eyebrow: "Huawei IdeaHub, instalada por BWork",
    headline: "Una pantalla.\nToda la sala.",
    subheadline:
      "La videollamada y la pizarra en un solo equipo, de 65, 75 u 86 pulgadas. Te lo dejamos instalado y funcionando.",
    primaryCta: "Cotizar con BWork",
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
    eyebrow: "Ambientes",
    title: "Una para cada sala.",
    items: [
      {
        id: "directorio",
        name: "Directorio",
        body: "La sesión de directorio y esa presentación al cliente que no puede salir mal.",
        image: "/assets/rooms/directorio.webp",
      },
      {
        id: "sala",
        name: "Sala de reuniones",
        body: "La reunión de los lunes y la videollamada con regiones.",
        image: "/assets/rooms/sala-reuniones.webp",
      },
      {
        id: "aula",
        name: "Aula",
        body: "Clases híbridas, con el notebook del profesor en grande y sin cables.",
        image: "/assets/rooms/aula.webp",
      },
      {
        id: "abierto",
        name: "Espacio abierto",
        body: "Conversaciones rápidas de pie, sin tener que reservar sala.",
        image: "/assets/rooms/espacio-abierto.webp",
      },
    ],
  },

  lineup: {
    eyebrow: "Modelos",
    title: "¿Cuál es para ti?",
    sizes: "Tamaños",
    size: "Tamaño",
    inches: "pulgadas",
    addToQuote: "Agregar a la cotización",
    added: "Agregado",
    datasheet: "Ficha técnica (PDF)",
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
        q: "¿Cuál es la diferencia entre el IdeaHub B3 y el Board 3 Pro?",
        a: "El B3 trae cámara 4K, micrófonos y parlantes integrados, y te deja usar Zoom o Webex desde tu notebook: está pensado para salas de video. El Board 3 Pro se enfoca en pizarra y proyección, suma Miracast y seguridad CC EAL6+, pero para videollamadas necesita una cámara externa.",
      },
      {
        q: "¿Necesito un computador para hacer videollamadas?",
        a: "Con el IdeaHub B3, no: Huawei Cloud Meeting corre en el equipo a 1080p. Si tu empresa usa Zoom o Webex, conectas tu notebook por USB-C o con la llave IdeaShare y la reunión pasa a la pantalla, con la cámara y el audio del IdeaHub.",
      },
      {
        q: "¿Puedo proyectar sin conectarme a la red de la empresa?",
        a: "Sí. El IdeaHub crea su propia conexión Wi-Fi directa, así que proyectas en 4K desde el notebook o el teléfono sin clave de red. También puedes usar la llave IdeaShare, un cable USB-C o HDMI, o NFC con teléfonos Huawei.",
      },
      {
        q: "¿Qué tamaños hay?",
        a: "Los dos modelos vienen en 65, 75 y 86 pulgadas. Como referencia, el de 86 pulgadas mide casi 2 metros de ancho. Te ayudamos a elegir según el largo de la sala y la distancia de la última silla.",
      },
      {
        q: "¿Se instala en el muro o va en un pedestal?",
        a: "Las dos opciones. Hay soporte de muro y pedestal con ruedas como accesorios opcionales. Lo definimos en la visita según la sala.",
      },
      {
        q: "¿Se pueden administrar muchos equipos a la vez?",
        a: "Sí. Con IdeaManager el área de TI programa el apagado, instala actualizaciones en lote, recibe alertas de falla y publica avisos en todas las pantallas desde un solo lugar.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Depende del modelo, el tamaño, la cantidad de salas y el tipo de montaje. Arma tu cotización en el formulario y te enviamos el detalle.",
      },
    ],
  },

  quote: {
    eyebrow: "Cotización",
    title: "Cotiza con BWork.",
    body: "Cuéntanos de tus salas. Te responde un especialista de BWork, partner autorizado Huawei.",
    listTitle: "Tu selección",
    listEmpty: "Aún no agregas equipos. Puedes elegirlos en el formulario o en Modelos.",
    remove: "Quitar",
    fields: {
      name: "Nombre",
      company: "Empresa",
      role: "Cargo",
      email: "Correo",
      phone: "Teléfono",
      country: "País",
      city: "Ciudad",
      model: "Modelo de interés",
      rooms: "Cantidad de salas",
      message: "Mensaje",
      messagePlaceholder: "Ej.: dos salas de 8 personas y un directorio.",
    },
    modelUnsure: "Aún no lo sé",
    consent:
      "Acepto que BWork use estos datos para responder mi cotización y que los comparta con el partner Huawei asignado a mi ciudad.",
    consentLink: "Cómo usamos tus datos",
    marketing: "Quiero recibir novedades de BWork (opcional).",
    submit: "Enviar cotización",
    sending: "Enviando…",
    required: "Obligatorio",
    invalidEmail: "Revisa el correo",
    successTitle: "Listo, la recibimos.",
    successBody: "Te escribirá {partner} al correo que dejaste.",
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
      "Especificaciones según fichas técnicas Huawei (abril y octubre de 2024). Pueden variar según configuración y versión.",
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
