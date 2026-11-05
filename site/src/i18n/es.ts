// Textos del sitio en español (Chile/LATAM). Para otro idioma, copia este archivo
// como en.ts o pt.ts, traduce los valores y regístralo en src/i18n/index.ts.

const es = {
  meta: {
    title: "Huawei IdeaHub para tu casa: oficina, estudio y cine · BWork",
    description:
      "Pantalla táctil 4K de hasta 86 pulgadas para la oficina de tu casa: videollamadas, Windows con OPS y cine. Instalada por BWork, partner autorizado Huawei.",
  },

  nav: {
    models: "Modelos",
    specs: "Especificaciones",
    faq: "Preguntas",
    quote: "Comprar",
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
    primaryCta: "Ver modelos y precios",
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
      note: "Datos del IdeaHub B3. El S3 también trae cámara; el Board 3 Pro usa una externa.",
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
      title: "Lista para usar, con soporte local.",
      body: "Con pedestal llega lista: la enchufas y funciona. Si la quieres en el muro, la instalamos por un adicional, y si tu equipo lo necesita, lo capacitamos. Si algo falla, nos llamas a nosotros.",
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
    bundle: "Bundle completo",
    size: "Tamaño",
    mount: "Montaje",
    mounts: { stand: "Pedestal con ruedas", wall: "Soporte de muro" },
    mountNotes: {
      stand: "Llega armada y lista para usar, sin costo extra.",
      wall: "Instalación en muro: adicional, se cotiza aparte.",
    },
    vat: "IVA incluido",
    installments: "Hasta {n} cuotas sin interés de {cuota}",
    transfer: "o {precio} pagando por transferencia",
    includes: "Incluye",
    includesItems: ["Windows 11 con OPS {ops}", "IdeaHub Controller", "IdeaShare Key USB-C", "Despacho en Santiago"],
    addToQuote: "Comprar",
    added: "Agregado",
    datasheet: "Ficha técnica (PDF)",
    priceNote:
      "Precios en pesos chilenos, con IVA incluido. Con tarjeta, hasta 6 cuotas sin interés con Mercado Pago; por transferencia, un precio menor. Pueden cambiar sin aviso.",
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
        q: "¿Qué incluye el precio?",
        a: "Es un bundle completo: la pantalla, el módulo OPS con Windows 11, el IdeaHub Controller, la IdeaShare Key USB-C, el montaje que elijas y el despacho en Santiago (por ahora no despachamos a regiones). Con pedestal llega armada y lista para usar, sin costo extra. La instalación en muro es un adicional que se cotiza aparte y, si quieres, capacitamos a tu equipo.",
      },
      {
        q: "¿Qué modelo elijo?",
        a: "El S3 es el más completo: cámara doble 4K con zoom 5×, 24 micrófonos y sonido 3D de 70 W. El B3 trae cámara 4K, micrófonos y parlantes, y va muy bien para videollamadas desde el estudio. El Board 3 Pro se enfoca en pizarra y proyección, y para videollamadas necesita una cámara externa.",
      },
      {
        q: "¿Puedo usar mis programas de Windows, como FL Studio?",
        a: "Sí. Todos se venden con el módulo OPS, un computador con Windows 11 que va dentro de la pantalla. S3 y B3 traen Intel Core i7-12700, 16 GB de RAM y 512 GB SSD; el Board 3 Pro, Intel Core i5-12400, 8 GB y 256 GB SSD. También puedes conectar tu notebook por USB-C o HDMI y manejarlo tocando la pantalla.",
      },
      {
        q: "¿Sirve para ver películas?",
        a: "Sí. Le conectas un Apple TV, un Chromecast o una consola por HDMI y, si quieres más sonido, sumas una barra por la salida de audio. El S3 ya trae sonido 3D de 70 W con woofer.",
      },
      {
        q: "¿Se puede mover entre habitaciones?",
        a: "Sí, si eliges el pedestal con ruedas. Ojo con el peso: la de 86 pulgadas pesa entre 61 y 65 kg según el modelo, así que se mueve entre dos personas y por piso parejo.",
      },
      {
        q: "¿Cuánto cuesta y cómo pago?",
        a: "Desde {desde} con IVA incluido. Con tarjeta pagas en hasta 6 cuotas sin interés con Mercado Pago; por transferencia, el precio es menor. Cada modelo muestra los dos precios según el tamaño y el montaje que elijas.",
      },
    ],
  },

  quote: {
    eyebrow: "Tu pedido",
    title: "Finaliza tu compra.",
    body: "Revisa tu selección, déjanos los datos de despacho (solo Santiago) y elige cómo pagar. Si aún no eliges un modelo, escríbenos y te ayudamos.",
    listTitle: "Tu selección",
    mounts: { stand: "con pedestal", wall: "con soporte de muro" },
    listEmpty: "Aún no eliges un modelo. Puedes hacerlo aquí o en Modelos.",
    remove: "Quitar",
    fields: {
      name: "Nombre",
      company: "Empresa (opcional)",
      role: "Cargo",
      email: "Correo",
      phone: "Teléfono",
      address: "Dirección de despacho",
      addressPlaceholder: "Calle, número, depto.",
      country: "País",
      city: "Comuna o ciudad",
      model: "Modelo de interés",
      rooms: "Cantidad de salas",
      message: "Mensaje",
      messagePlaceholder: "Ej.: la quiero en el estudio y también para ver películas en el living.",
    },
    modelUnsure: "Aún no lo sé",
    consent: "Acepto que BWork use estos datos para responder mi solicitud.",
    consentLink: "Cómo usamos tus datos",
    marketing: "Quiero recibir novedades de BWork (opcional).",
    submit: "Enviar consulta",
    pay: {
      label: "Forma de pago",
      card: "Mercado Pago",
      cardDetail: "Tarjeta, hasta {n} cuotas sin interés",
      transfer: "Transferencia bancaria",
      transferDetail: "Te enviamos los datos para transferir",
      total: "Total",
      submitCard: "Pagar con Mercado Pago",
      submitTransfer: "Pedir datos de transferencia",
      redirecting: "Te llevamos a Mercado Pago…",
      unavailable: "El pago con Mercado Pago no está disponible en este momento. Puedes pedir los datos de transferencia.",
    },
    sending: "Enviando…",
    required: "Obligatorio",
    invalidEmail: "Revisa el correo",
    successTitle: "Listo, la recibimos.",
    successBody: "Te escribirá {partner} con la confirmación y los pasos para el pago.",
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
      "Especificaciones según fichas técnicas Huawei (B3: abril 2024; Board 3 Pro: octubre 2024; S3: junio 2025). Pueden variar según configuración y versión. Datos del módulo OPS entregados por Huawei.",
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
