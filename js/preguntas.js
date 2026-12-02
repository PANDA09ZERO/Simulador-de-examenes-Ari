// ============================================================
// TEMA 1: MARKETING OPERATIVO Y ESTRATÉGICO (40 preguntas)
// ============================================================

const preguntasMarketing = [
    // ===== CONCEPTOS BÁSICOS DE MARKETING =====
    {
        pregunta: "¿Qué es el marketing según el material técnico?",
        opciones: [
            "Solo promocionar productos por televisión",
            "La disciplina dedicada a analizar, gestionar y satisfacer las necesidades y deseos de los consumidores a través de la creación, promoción y distribución de bienes y servicios",
            "Un proceso exclusivo de ventas puerta a puerta",
            "Solamente la publicidad en redes sociales",
            "Un método para calcular precios"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un tipo de marketing mencionado?",
        opciones: [
            "Marketing digital",
            "Marketing directo",
            "Marketing relacional",
            "Marketing internacional",
            "Marketing de guerrilla"
        ],
        correcta: 3
    },
    {
        pregunta: "¿Qué es el marketing operativo?",
        opciones: [
            "La planificación estratégica a largo plazo",
            "Las acciones y tácticas concretas a corto plazo para alcanzar objetivos específicos",
            "El análisis de la competencia",
            "La definición de la misión y visión de la empresa",
            "La creación de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es una característica del marketing operativo?",
        opciones: [
            "Planificación a largo plazo",
            "Estrategias generales",
            "Acciones a corto plazo y tácticas específicas",
            "Análisis de tendencias de mercado a 10 años",
            "Definición de la cultura corporativa"
        ],
        correcta: 2
    },
    {
        pregunta: "¿Cuál es el enfoque principal del marketing estratégico?",
        opciones: [
            "Promociones de fin de semana",
            "Planificación a largo plazo basada en análisis del entorno de mercado",
            "Descuentos temporales",
            "Campañas de redes sociales",
            "Merchandising en punto de venta"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué característica NO corresponde al marketing estratégico?",
        opciones: [
            "Es proactivo y anticipa cambios",
            "Está orientado al cliente",
            "Se basa en la investigación",
            "Se enfoca en objetivos a corto plazo",
            "Es a largo plazo"
        ],
        correcta: 3
    },
    {
        pregunta: "¿Qué es el público meta o target?",
        opciones: [
            "Todos los consumidores del mundo",
            "El grupo específico de consumidores al que se dirige un producto o servicio",
            "Los empleados de la empresa",
            "Los proveedores de la empresa",
            "La competencia directa"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la propuesta de valor?",
        opciones: [
            "El precio más bajo del mercado",
            "La promesa única que un producto o servicio ofrece para satisfacer las necesidades del cliente y distinguirse de la competencia",
            "El descuento por volumen de compra",
            "La garantía del producto",
            "El empaque del producto"
        ],
        correcta: 1
    },

    // ===== MARKETING MIX (4P'S) =====
    {
        pregunta: "¿Cuáles son las 4 P's del marketing mix?",
        opciones: [
            "Producto, Precio, Plaza y Promoción",
            "Producto, Precio, Publicidad y Posicionamiento",
            "Planificación, Presupuesto, Promoción y Plaza",
            "Producto, Personas, Proceso y Promoción",
            "Precio, Plaza, Posicionamiento y Publicidad"
        ],
        correcta: 0
    },
    {
        pregunta: "Según el material, ¿qué incluye el elemento 'Producto' en el marketing mix?",
        opciones: [
            "Solo el precio",
            "Diferentes tipos de materiales, colores y características como ajuste perfecto",
            "Únicamente la marca",
            "Solo la publicidad",
            "Exclusivamente la distribución"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué factores se deben considerar al fijar el precio de un producto?",
        opciones: [
            "Solo los costos de producción",
            "Precios de la competencia, costos de producción, demanda del mercado y objetivos de rentabilidad",
            "Solamente la demanda del mercado",
            "Únicamente los precios de la competencia",
            "Solo los objetivos de rentabilidad"
        ],
        correcta: 1
    },
    {
        pregunta: "¿A qué se refiere la 'Plaza' en el marketing mix?",
        opciones: [
            "La ubicación física de la empresa",
            "La distribución y ubicación correcta del producto para obtener el mejor rendimiento posible",
            "El precio en diferentes países",
            "La promoción en puntos de venta",
            "El diseño del logo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué implica la 'Promoción' en el marketing mix?",
        opciones: [
            "Solo publicidad en televisión",
            "Usar diferentes canales publicitarios para anunciar el producto apropiadamente",
            "Únicamente descuentos",
            "Solo relaciones públicas",
            "Exclusivamente marketing digital"
        ],
        correcta: 1
    },

    // ===== HERRAMIENTAS DE ANÁLISIS ESTRATÉGICO =====
    {
        pregunta: "¿Qué analiza la herramienta PESTEL?",
        opciones: [
            "Solo factores económicos",
            "Factores Políticos, Económicos, Sociales, Tecnológicos, Ambientales y Legales",
            "Únicamente factores tecnológicos",
            "Solo factores legales",
            "Exclusivamente factores sociales"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Para qué sirve el análisis FODA (SWOT)?",
        opciones: [
            "Identificar precios de la competencia",
            "Identificar Fortalezas, Oportunidades, Debilidades y Amenazas",
            "Calcular el presupuesto de marketing",
            "Diseñar el logo de la empresa",
            "Segmentar el mercado"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué evalúan las 5 fuerzas de Porter?",
        opciones: [
            "Las estrategias de publicidad",
            "La competitividad de un mercado",
            "Los precios de los productos",
            "Los canales de distribución",
            "La fidelidad del cliente"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la teoría del ciclo de vida del producto (CVP)?",
        opciones: [
            "Solo la fase de crecimiento",
            "Describe las etapas: introducción, crecimiento, madurez y declive",
            "Únicamente la fase de madurez",
            "Solo la fase de declive",
            "Describe solo la introducción del producto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un tipo de segmentación de mercado?",
        opciones: [
            "Segmentación geográfica",
            "Segmentación demográfica",
            "Segmentación psicográfica",
            "Segmentación climática",
            "Segmentación conductual"
        ],
        correcta: 3
    },
    {
        pregunta: "¿Qué es la segmentación de mercados?",
        opciones: [
            "Vender a todos los consumidores por igual",
            "Dividir un mercado en grupos más pequeños y homogéneos con características similares",
            "Ignorar las diferencias entre consumidores",
            "Crear un solo producto para todo el mercado",
            "Eliminar productos del mercado"
        ],
        correcta: 1
    },

    // ===== INVESTIGACIÓN DE MERCADO =====
    {
        pregunta: "¿Cuál es la utilidad principal de la investigación de mercado?",
        opciones: [
            "Gastar el presupuesto de marketing",
            "Proporcionar insights valiosos para tomar decisiones informadas sobre comercialización",
            "Crear publicidad",
            "Diseñar logos",
            "Contratar personal"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuáles son las dos fuentes principales de información en investigación de mercado?",
        opciones: [
            "Primarias y secundarias",
            "Internet y televisión",
            "Internas y externas",
            "Directas e indirectas",
            "Formales e informales"
        ],
        correcta: 0
    },
    {
        pregunta: "¿Qué es la investigación cualitativa?",
        opciones: [
            "Datos numéricos y estadísticos",
            "Busca entender percepciones, opiniones y motivaciones",
            "Solo encuestas en línea",
            "Únicamente análisis de datos numéricos",
            "Solo estadísticas"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la investigación cuantitativa?",
        opciones: [
            "Grupos focales",
            "Se centra en datos numéricos y estadísticos",
            "Entrevistas en profundidad",
            "Observación participante",
            "Análisis de discurso"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el muestreo en investigación de mercado?",
        opciones: [
            "Vender muestras del producto",
            "Seleccionar una parte de la población para investigar",
            "Enviar muestras gratis",
            "Probar el producto en laboratorio",
            "Crear prototipos"
        ],
        correcta: 1
    },

    // ===== MARKETING DE GUERRILLA =====
    {
        pregunta: "¿Qué es el marketing de guerrilla?",
        opciones: [
            "Marketing militar",
            "Conjunto de estrategias no convencionales, innovadoras y de bajo costo para lograr máximo impacto",
            "Marketing con armas",
            "Promoción en campos de batalla",
            "Publicidad en zonas de conflicto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es una característica del marketing de guerrilla?",
        opciones: [
            "Alto presupuesto",
            "Bajo presupuesto, alto impacto y creatividad",
            "Sigue normas convencionales",
            "Utiliza medios tradicionales",
            "Requiere gran inversión"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el marketing de emboscada?",
        opciones: [
            "Marketing en la selva",
            "Aprovechar eventos sin ser patrocinador oficial",
            "Publicidad nocturna",
            "Marketing militar",
            "Promoción en campamentos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el marketing viral?",
        opciones: [
            "Marketing de virus",
            "Busca que el contenido sea compartido masivamente",
            "Publicidad de medicamentos",
            "Marketing de laboratorios",
            "Promoción de vacunas"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el marketing de experiencia?",
        opciones: [
            "Marketing en la experiencia",
            "Crea experiencias memorables para el consumidor",
            "Publicidad en museos",
            "Marketing de viajes",
            "Promoción de eventos"
        ],
        correcta: 1
    },

    // ===== PLAN DE MARKETING =====
    {
        pregunta: "¿Qué es un plan de marketing según Kotler?",
        opciones: [
            "Un documento sin importancia",
            "Debe incluir un análisis interno y externo",
            "Solo incluye el presupuesto",
            "Únicamente las 4P's",
            "Solo la publicidad"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué debe incluir el análisis interno en un plan de marketing?",
        opciones: [
            "Solo los precios",
            "Fortalezas y debilidades internas de la empresa",
            "Solo la competencia",
            "Únicamente el mercado",
            "Solo los clientes"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el análisis de la competencia?",
        opciones: [
            "Ignorar a los competidores",
            "Examinar e identificar competidores directos e indirectos para evidenciar fortalezas y debilidades",
            "Copiar a la competencia",
            "Eliminar competidores",
            "Comprar la competencia"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuáles son los tres tipos de competidores mencionados?",
        opciones: [
            "Directos, indirectos y potenciales",
            "Grandes, medianos y pequeños",
            "Nacionales, internacionales y locales",
            "Online, offline y mixtos",
            "Primarios, secundarios y terciarios"
        ],
        correcta: 0
    },

    // ===== OBJETIVOS Y KPI'S =====
    {
        pregunta: "¿Qué son los objetivos SMART?",
        opciones: [
            "Objetivos sin importancia",
            "Objetivos definidos dentro de un marco específico y medible: Específicos, Medibles, Alcanzables, Relevantes y Determinados temporalmente",
            "Objetivos confusos",
            "Objetivos a largo plazo sin medición",
            "Objetivos sin plazo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué son los KPI's en marketing?",
        opciones: [
            "Kilómetros por hora",
            "Indicadores clave de rendimiento que miden el progreso hacia metas empresariales específicas",
            "Kilos por pulgada",
            "Costos de producción",
            "Precios de venta"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué mide un KPI de seguimiento como el porcentaje de retención de clientes?",
        opciones: [
            "Las ventas totales",
            "El número de clientes que continúan usando los productos durante un cierto periodo",
            "Los costos de producción",
            "La publicidad",
            "El precio de los productos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es un ejemplo de objetivo SMART?",
        opciones: [
            "Vender más",
            "Incrementar las ventas anuales de productos XYZ en un 20% dentro del próximo año",
            "Ser los mejores",
            "Mejorar la calidad",
            "Aumentar la publicidad"
        ],
        correcta: 1
    },

    // ===== PLAN DE ACCIÓN =====
    {
        pregunta: "¿Qué es un plan de acción?",
        opciones: [
            "Un documento sin estructura",
            "Un documento que describe los pasos necesarios para alcanzar un objetivo o cumplir una meta, incluyendo plazos, responsables y recursos",
            "Solo el presupuesto",
            "Únicamente las metas",
            "Solo los responsables"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué elementos debe incluir un plan de acción?",
        opciones: [
            "Solo fechas",
            "Plazos, responsables asignados, recursos financieros y/o materiales requeridos",
            "Solo recursos",
            "Únicamente responsables",
            "Solo presupuesto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el presupuesto en un plan de marketing?",
        opciones: [
            "Una proyección de ingresos y gastos a corto y largo plazo",
            "Solo los gastos",
            "Solo los ingresos",
            "Las ventas del año anterior",
            "El precio de los productos"
        ],
        correcta: 0
    }
];

// ============================================================
// TEMA 2: BRANDING Y CONSTRUCCIÓN DE MARCA (35 preguntas)
// ============================================================

const preguntasBranding = [
    // ===== CONCEPTOS BÁSICOS DE MARCA =====
    {
        pregunta: "¿Qué es una marca según el material técnico?",
        opciones: [
            "Solo el logo de una empresa",
            "El identificador comercial de los bienes y servicios que ofrece una empresa y los diferencia de los de la competencia",
            "Solamente el nombre de la empresa",
            "Únicamente el eslogan",
            "Solo el empaque del producto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la importancia de una marca?",
        opciones: [
            "No tiene importancia",
            "Permite a las empresas destacar en el mercado",
            "Solo sirve para identificar productos",
            "Únicamente para cumplir con la ley",
            "Solo para decorar"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el branding?",
        opciones: [
            "Solo diseñar logos",
            "El ejercicio creativo y estratégico con el que se idean marcas y se gestionan en todos sus aspectos de contacto con el usuario",
            "Únicamente la publicidad",
            "Solo el packaging",
            "Exclusivamente las redes sociales"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la Brand Essence o esencia de la marca?",
        opciones: [
            "El logo de la marca",
            "La sensación que perciben los clientes cuando interactúan con el negocio, el ADN de la marca",
            "El eslogan de la marca",
            "El empaque del producto",
            "El precio del producto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la diferencia entre marca corporativa y marca de producto?",
        opciones: [
            "Son lo mismo",
            "La marca corporativa representa la empresa con sus valores y visión; la marca producto se dirige a un público determinado para resultados de venta específicos",
            "La marca producto es más importante",
            "La marca corporativa solo es para grandes empresas",
            "La marca producto no tiene importancia"
        ],
        correcta: 1
    },

    // ===== ELEMENTOS DE LA MARCA =====
    {
        pregunta: "¿Qué es el naming en branding?",
        opciones: [
            "El diseño del logo",
            "El nombre o conjunto de palabras que se utilizan para identificar una empresa, producto o servicio",
            "El empaque del producto",
            "El eslogan de la marca",
            "El color de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un logotipo?",
        opciones: [
            "Una imagen sin texto",
            "Un símbolo de identificación visual de una marca",
            "Solo el nombre de la empresa",
            "El empaque del producto",
            "El eslogan de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un isotipo?",
        opciones: [
            "La representación gráfica de una compañía a través de una imagen carente de elementos textuales",
            "El nombre de la marca",
            "El eslogan",
            "El empaque",
            "El precio"
        ],
        correcta: 0
    },
    {
        pregunta: "¿Qué es un imagotipo?",
        opciones: [
            "Solo el nombre",
            "La fusión entre imagen y palabras para representar una marca",
            "Solo una imagen",
            "El eslogan de la marca",
            "El color de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un isologo?",
        opciones: [
            "Solo texto",
            "Combinación de un logotipo y un isotipo, un símbolo gráfico que combina imagen y palabra",
            "Solo imagen",
            "El eslogan",
            "El empaque"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el slogan de una marca?",
        opciones: [
            "El nombre de la marca",
            "Una frase que destaca lo que hace una empresa, su valor o misión",
            "El logo de la marca",
            "El empaque del producto",
            "El precio del producto"
        ],
        correcta: 1
    },

    // ===== BRAND EQUITY Y ACTIVOS =====
    {
        pregunta: "¿Qué es el Brand Equity?",
        opciones: [
            "El precio de la marca",
            "El valor adicional que agrega una marca a la oferta de un producto, determinado por la percepción y experiencia del cliente",
            "El costo de la marca",
            "El logo de la marca",
            "El eslogan de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué son los Brand Assets o activos de marca?",
        opciones: [
            "El dinero de la marca",
            "Elementos como logotipos, slogans, sonidos, tipografías, paletas de colores que ayudan a identificar la marca",
            "Las acciones de la marca",
            "El valor contable de la marca",
            "Los empleados de la marca"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué son los factores pasivos de la marca?",
        opciones: [
            "Los que requieren interacción con el cliente",
            "Los que dicen todo de la marca sin necesidad de interactuar, parte de la identidad visual, verbal, sensorial y actitudinal",
            "Los que se activan en redes sociales",
            "Los que generan ventas directas",
            "Los que requieren inversión"
        ],
        correcta: 1
    },

    // ===== ARQUETIPOS E IDENTIDAD =====
    {
        pregunta: "¿Qué es un arquetipo de marca?",
        opciones: [
            "Un tipo de logo",
            "La identidad que expresa una organización, el conjunto de valores, rasgos de personalidad y creencias que la definen",
            "El empaque del producto",
            "El precio de la marca",
            "El eslogan"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la identidad verbal de una marca?",
        opciones: [
            "El logo de la marca",
            "La forma que tienen las marcas de transmitir sus mensajes con percepciones alineadas a su propuesta de valor y personalidad",
            "El empaque del producto",
            "El color de la marca",
            "El precio"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la identidad visual de una marca?",
        opciones: [
            "Solo el nombre",
            "La construcción de elementos gráficos y visuales para comunicar el concepto, valores y posicionamiento de la marca",
            "El precio del producto",
            "El empaque solo",
            "El eslogan solamente"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Brand Voice?",
        opciones: [
            "El logo de la marca",
            "El tono e identidad de la marca, que determina qué personalidad y características transmiten sus textos",
            "El empaque del producto",
            "El precio",
            "El eslogan"
        ],
        correcta: 1
    },

    // ===== MANUAL DE MARCA =====
    {
        pregunta: "¿Qué son las Brand Guidelines?",
        opciones: [
            "El manual de finanzas",
            "Un documento con pautas y especificaciones que describen cómo la marca debe ser percibida, incluyendo identidad visual y tono de voz",
            "El manual de ventas",
            "El manual de recursos humanos",
            "El manual de producción"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un Brand Book?",
        opciones: [
            "Un libro de cuentos",
            "Un documento corporativo oficial que define y consolida la cultura corporativa y las bases para una comunicación coherente de la marca",
            "Un libro de finanzas",
            "Un libro de ventas",
            "Un libro de producción"
        ],
        correcta: 1
    },
    {
        pregunta: "¿A quién está dirigido el Brand Book?",
        opciones: [
            "Solo al público externo",
            "Tanto a la audiencia interna (empleados) como externa (competencia, medios, proveedores)",
            "Solo a la competencia",
            "Solo a los clientes",
            "Solo a los proveedores"
        ],
        correcta: 1
    },

    // ===== POSICIONAMIENTO Y ARQUITECTURA =====
    {
        pregunta: "¿Qué es el posicionamiento de marca?",
        opciones: [
            "El precio de la marca",
            "El valor único que una marca tiene ante sus clientes, una estrategia para definir su identidad y comunicar su propuesta de valor",
            "El logo de la marca",
            "El empaque del producto",
            "El eslogan"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la arquitectura de marca?",
        opciones: [
            "El diseño de la oficina",
            "El conjunto de estrategias y tácticas para construir y organizar el portafolio de marcas de una empresa",
            "El edificio de la empresa",
            "La estructura organizacional",
            "El manual de producción"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la diferencia entre branding y publicidad?",
        opciones: [
            "Son lo mismo",
            "Branding es el ejercicio creativo y estratégico para idear marcas; la publicidad son acciones de comunicación para dar a conocer productos",
            "La publicidad es más importante",
            "El branding no es necesario",
            "Son completamente diferentes sin relación"
        ],
        correcta: 1
    },

    // ===== BRANDING DIGITAL =====
    {
        pregunta: "¿Qué es el branding digital?",
        opciones: [
            "Solo hacer publicidad en internet",
            "La gestión estratégica y creativa en medios digitales para construir la identidad de una marca y hacerla relevante, diferente y sostenible",
            "Solo crear redes sociales",
            "Únicamente hacer SEO",
            "Solo marketing de contenidos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la UX (User Experience) en el contexto del branding?",
        opciones: [
            "El precio del producto",
            "Un conjunto de factores que generan sensaciones durante la interacción del usuario con un producto o servicio",
            "El logo de la marca",
            "El eslogan",
            "El empaque"
        ],
        correcta: 1
    },

    // ===== MERCHANDISING =====
    {
        pregunta: "¿Qué es el merchandising?",
        opciones: [
            "Solo vender productos",
            "La estrategia de promoción de un producto o marca para influir en la decisión de compra en el punto de venta o canal online",
            "Solo hacer descuentos",
            "Únicamente la publicidad en TV",
            "Solo el empaque"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué técnicas utiliza el merchandising?",
        opciones: [
            "Solo descuentos",
            "Ofertas flash, PLV atractivo, colocación cuidada del producto, corners de venta",
            "Solo publicidad digital",
            "Únicamente redes sociales",
            "Solo promociones en línea"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué ejemplo de merchandising exitoso se menciona?",
        opciones: [
            "Sierra Mist",
            "3M con sus tapones para oídos",
            "PepsiCo",
            "Tropicana",
            "Nike"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué ejemplo de merchandising fallido se menciona?",
        opciones: [
            "Apple",
            "Sierra Mist",
            "3M",
            "Coca-Cola",
            "Starbucks"
        ],
        correcta: 1
    }
];

// ============================================================
// TEMA 3: PACKAGING Y DISEÑO DE EMPAQUES (35 preguntas)
// ============================================================

const preguntasPackaging = [
    // ===== CONCEPTOS BÁSICOS =====
    {
        pregunta: "¿Qué es el packaging o empaquetado?",
        opciones: [
            "Solo decorar productos",
            "Un conjunto de actividades centradas en la preparación de productos para su almacenaje, distribución y venta final",
            "Solo el diseño de cajas",
            "Únicamente la etiqueta",
            "Solo el transporte"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es el objetivo del packaging en marketing?",
        opciones: [
            "Solo proteger el producto",
            "Ser un método de seducción para conseguir nuevos clientes o fidelizar a antiguos compradores",
            "Solo transportar productos",
            "Únicamente almacenar productos",
            "Solo mostrar el precio"
        ],
        correcta: 1
    },

    // ===== MATERIALES DE EMPAQUE =====
    {
        pregunta: "¿Cuál es una desventaja del plástico como material de empaque?",
        opciones: [
            "Es muy pesado",
            "Dependiendo del tipo, puede ser extremadamente difícil de reciclar",
            "Es muy caro",
            "No es durable",
            "No protege los productos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué material de empaque es 100% reciclable y conserva el sabor y frescura?",
        opciones: [
            "Plástico",
            "Vidrio",
            "Acero",
            "Aluminio",
            "Madera"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué material de empaque es completamente compostable al final de su vida útil?",
        opciones: [
            "Plástico",
            "Vidrio",
            "Acero",
            "Aluminio",
            "Madera"
        ],
        correcta: 4
    },
    {
        pregunta: "¿Qué porcentaje del aluminio se recicla aproximadamente?",
        opciones: [
            "25%",
            "45%",
            "65%",
            "85%",
            "95%"
        ],
        correcta: 2
    },

    // ===== GAMA CROMÁTICA =====
    {
        pregunta: "¿Qué transmite el color negro en un packaging?",
        opciones: [
            "Alegría y frescura",
            "Elegancia y riqueza",
            "Pureza y simplicidad",
            "Calor y pasión",
            "Incertidumbre y miedo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué simboliza el color blanco en el packaging?",
        opciones: [
            "Muerte y mal",
            "Elegancia y riqueza",
            "Pureza y simplicidad",
            "Calor y pasión",
            "Incertidumbre"
        ],
        correcta: 2
    },
    {
        pregunta: "¿Qué color es considerado pasivo y puede simbolizar incertidumbre o miedo?",
        opciones: [
            "Negro",
            "Blanco",
            "Gris",
            "Verde",
            "Amarillo"
        ],
        correcta: 2
    },
    {
        pregunta: "¿Qué color es emocionalmente sereno y puede ser influenciado por el amarillo o el azul?",
        opciones: [
            "Negro",
            "Blanco",
            "Gris",
            "Verde",
            "Rojo"
        ],
        correcta: 3
    },
    {
        pregunta: "¿Qué color denota calidez, pasión y energía en el packaging?",
        opciones: [
            "Negro",
            "Blanco",
            "Gris",
            "Verde",
            "Rojo"
        ],
        correcta: 4
    },
    {
        pregunta: "¿Qué color es el más vivo y aporta mayor frescura a cualquier packaging?",
        opciones: [
            "Negro",
            "Blanco",
            "Amarillo",
            "Verde",
            "Rojo"
        ],
        correcta: 2
    },

    // ===== TIPOS DE EMBALAJE =====
    {
        pregunta: "¿Qué es el embalaje primario?",
        opciones: [
            "El packaging de transporte",
            "El packaging de venta final de cada unidad, el que el consumidor elige en el punto de venta",
            "El embalaje colectivo",
            "El empaque de envío",
            "El palet de transporte"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el embalaje secundario?",
        opciones: [
            "El packaging de venta individual",
            "El envase colectivo que agrupa cierto número de unidades individuales",
            "El embalaje de transporte",
            "La etiqueta del producto",
            "El empaque de lujo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el embalaje terciario?",
        opciones: [
            "El packaging de venta final",
            "El envase colectivo",
            "El embalaje de transporte que sirve para facilitar el transporte y almacenamiento",
            "La etiqueta del producto",
            "El empaque de lujo"
        ],
        correcta: 2
    },

    // ===== ETIQUETA Y DISEÑO =====
    {
        pregunta: "¿Cuáles son los objetivos de la etiqueta o rótulo del empaque?",
        opciones: [
            "Solo mostrar el precio",
            "Protección, comodidad, promoción y comunicación",
            "Solo informar la fecha de caducidad",
            "Únicamente el nombre del producto",
            "Solo el logo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el lettering en packaging?",
        opciones: [
            "El color de la caja",
            "El arte de dibujar las letras, composiciones tipográficas con personalidad",
            "El material de la caja",
            "El tamaño del empaque",
            "La forma del empaque"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un mockup en packaging?",
        opciones: [
            "El producto final",
            "Un bosquejo o exposición de una idea de diseño de manera previa al resultado final",
            "El empaque real",
            "La etiqueta final",
            "El precio del producto"
        ],
        correcta: 1
    },

    // ===== DISEÑO SOSTENIBLE =====
    {
        pregunta: "¿Qué es un packaging sustentable?",
        opciones: [
            "El packaging más barato",
            "El que se desarrolla dentro de una cadena de suministros que busca la mejora productiva ecológica y reducción del impacto ambiental",
            "El packaging más grande",
            "El packaging más pequeño",
            "El packaging más colorido"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuáles son las 3 R del packaging logístico?",
        opciones: [
            "Revisar, Recibir y Retornar",
            "Reducir, Reciclar y Reutilizar",
            "Registrar, Reportar y Revisar",
            "Recompensar, Reconocer y Revisar",
            "Recibir, Reducir y Revisar"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la economía circular en packaging?",
        opciones: [
            "Un modelo lineal basado en extraer, fabricar y desechar",
            "Un modelo basado en minimizar residuos, alargar el uso de productos y regenerar sistemas naturales",
            "Un modelo de producción masiva",
            "Un modelo de consumo rápido",
            "Un modelo de obsolescencia programada"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué material sostenible es 100% biodegradable y proviene de vegetales como la soja o el maíz?",
        opciones: [
            "Plástico tradicional",
            "Vidrio",
            "Bioplásticos",
            "Acero",
            "Aluminio"
        ],
        correcta: 2
    },

    // ===== CASOS DE ESTUDIO =====
    {
        pregunta: "¿Qué empresa perdió 100 millones de dólares por un rediseño de packaging fallido?",
        opciones: [
            "Apple",
            "PepsiCo con Tropicana",
            "Sierra Mist",
            "Coca-Cola",
            "Nike"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué pasó con el rediseño de packaging de Tropicana en 2009?",
        opciones: [
            "Fue un gran éxito",
            "6 semanas después del lanzamiento lo retiraron por un descenso del 20% en ventas",
            "Las ventas aumentaron un 50%",
            "No tuvo ningún efecto",
            "Fue premiado internacionalmente"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál fue el problema con el packaging de Sierra Mist?",
        opciones: [
            "El precio era muy alto",
            "La tipografía estaba intencionadamente borrosa y confundía a los consumidores",
            "El empaque era demasiado grande",
            "Los colores eran muy oscuros",
            "El material era muy frágil"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué concepto creativo utilizó Squeeze & Fresh en su packaging?",
        opciones: [
            "Colores brillantes",
            "Un diseño que muestra una fruta mordida cuando se consume el producto, jugando con el concepto de vacío",
            "Formas geométricas",
            "Tipografía vintage",
            "Materiales reciclados"
        ],
        correcta: 1
    }
];

// ============================================================
// TEMA 4: GESTIÓN COMERCIAL Y TRADE MARKETING (40 preguntas)
// ============================================================

const preguntasComercial = [
    // ===== VENTAS Y NEGOCIACIÓN =====
    {
        pregunta: "¿Qué son las ventas según el material técnico?",
        opciones: [
            "Solo la publicidad",
            "El proceso mediante el cual se intercambian bienes o servicios por dinero u otros valores",
            "Solo la promoción de productos",
            "Únicamente el marketing digital",
            "Solo el diseño de productos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la negociación comercial?",
        opciones: [
            "El proceso de venta automática",
            "El proceso que precede a la venta donde las partes discuten los términos para llegar a un acuerdo mutuamente beneficioso",
            "Solo la fijación de precios",
            "Únicamente la distribución",
            "Solo la publicidad"
        ],
        correcta: 1
    },

    // ===== SEGMENTACIÓN DE MERCADOS =====
    {
        pregunta: "¿Qué es la segmentación de mercados?",
        opciones: [
            "Vender a todos los consumidores",
            "El proceso de dividir un mercado en grupos más pequeños y homogéneos de consumidores con características similares",
            "Ignorar las diferencias entre consumidores",
            "Crear un producto único para todos",
            "Eliminar segmentos del mercado"
        ],
        correcta: 1
    },

    // ===== PROCESO DE DECISIÓN DEL CONSUMIDOR =====
    {
        pregunta: "¿Cuáles son las etapas del proceso de decisión del consumidor?",
        opciones: [
            "Solo compra y post-compra",
            "Reconocimiento de necesidad, búsqueda de información, evaluación de alternativas, decisión y comportamiento post-compra",
            "Solo evaluación y decisión",
            "Únicamente búsqueda y compra",
            "Solo reconocimiento y compra"
        ],
        correcta: 1
    },

    // ===== HERRAMIENTAS DE ANÁLISIS =====
    {
        pregunta: "¿Para qué sirve el Empathy Map?",
        opciones: [
            "Para calcular precios",
            "Para comprender mejor a los clientes visualizando sus pensamientos, sentimientos, acciones y preocupaciones",
            "Para diseñar logos",
            "Para crear publicidad",
            "Para gestionar inventarios"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Customer Journey Map?",
        opciones: [
            "Un mapa de la ciudad",
            "Una representación visual del viaje del cliente desde el descubrimiento hasta la compra y más allá",
            "Un mapa de la empresa",
            "Un plano de la tienda",
            "Un diagrama de producción"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Lean Canvas?",
        opciones: [
            "Un lienzo para pintar",
            "Una herramienta para desarrollar y validar modelos de negocio de manera ágil y eficiente",
            "Un manual de producción",
            "Una guía de ventas",
            "Un plan de marketing"
        ],
        correcta: 1
    },

    // ===== ESTRATEGIAS COMERCIALES =====
    {
        pregunta: "¿Qué son las estrategias comerciales?",
        opciones: [
            "Solo descuentos",
            "Planes de acción diseñados para alcanzar objetivos comerciales específicos",
            "Solo publicidad",
            "Únicamente distribución",
            "Solo precios"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué son los OKR comerciales?",
        opciones: [
            "Objetivos de ventas sin seguimiento",
            "Un marco de gestión de objetivos centrado en objetivos y resultados clave relacionados con ventas y rendimiento comercial",
            "Solo metas de publicidad",
            "Únicamente presupuestos",
            "Solo indicadores de costos"
        ],
        correcta: 1
    },

    // ===== GESTIÓN DE PRECIOS (PRICING) =====
    {
        pregunta: "¿Qué es el Pricing?",
        opciones: [
            "Solo calcular costos",
            "El proceso de establecer el valor monetario de un producto o servicio para obtener beneficios",
            "Solo la publicidad",
            "Únicamente la distribución",
            "Solo el diseño del producto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué factores influyen en la fijación de precios?",
        opciones: [
            "Solo los costos",
            "Costos de producción, demanda del mercado, competencia y estrategias empresariales",
            "Solo la demanda",
            "Únicamente la competencia",
            "Solo las estrategias empresariales"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la elasticidad de precios?",
        opciones: [
            "La flexibilidad del producto",
            "La medida de sensibilidad de la demanda ante cambios en el precio",
            "La resistencia del producto",
            "La durabilidad del producto",
            "El peso del producto"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el margen de contribución?",
        opciones: [
            "La ganancia total",
            "La diferencia entre el precio de venta y los costos variables asociados a la producción y venta",
            "El costo total",
            "El precio de venta",
            "Los costos fijos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el punto de equilibrio?",
        opciones: [
            "El precio más alto",
            "El nivel de ventas en el cual los ingresos totales igualan los costos totales, indicando el nivel mínimo para evitar pérdidas",
            "El precio más bajo",
            "El máximo de ventas",
            "El costo de producción"
        ],
        correcta: 1
    },

    // ===== CANALES DE DISTRIBUCIÓN =====
    {
        pregunta: "¿Qué es un canal de distribución directo?",
        opciones: [
            "Con intermediarios",
            "El fabricante vende directamente al consumidor final sin intermediarios",
            "Con mayoristas",
            "Con minoristas",
            "Con distribuidores"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un canal de distribución indirecto?",
        opciones: [
            "Sin intermediarios",
            "Implica la presencia de uno o más intermediarios entre el fabricante y el consumidor final",
            "Solo venta en línea",
            "Solo venta física",
            "Solo venta puerta a puerta"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un canal digital de distribución?",
        opciones: [
            "Solo tiendas físicas",
            "Distribución de productos a través de plataformas en línea como sitios web de comercio electrónico",
            "Solo mayoristas",
            "Solo minoristas",
            "Solo distribución física"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la diferencia entre multicanalidad y omnicanalidad?",
        opciones: [
            "Son lo mismo",
            "Multicanalidad usa múltiples canales; omnicanalidad integra todos los canales de manera coherente para una experiencia sin fisuras",
            "La multicanalidad es mejor",
            "La omnicanalidad es más cara",
            "No hay diferencia significativa"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la logística inversa?",
        opciones: [
            "El envío de productos al cliente",
            "El proceso de gestionar el flujo de productos desde el consumidor de vuelta al fabricante para devoluciones, reparación o reciclaje",
            "El almacenamiento de productos",
            "La producción de productos",
            "La distribución de productos"
        ],
        correcta: 1
    },

    // ===== TRADE MARKETING =====
    {
        pregunta: "¿Qué es el Trade Marketing?",
        opciones: [
            "La publicidad en televisión",
            "Una disciplina enfocada en la colaboración entre fabricantes y distribuidores para promover y vender productos en el punto de venta",
            "El marketing digital",
            "El marketing de guerrilla",
            "El marketing directo"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es una función del Trade Marketing?",
        opciones: [
            "Solo hacer publicidad",
            "Desarrollar relaciones con los canales de distribución y diseñar estrategias adaptadas a los distribuidores",
            "Solo diseñar logos",
            "Únicamente crear contenido digital",
            "Solo gestionar redes sociales"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el surtido eficiente de productos?",
        opciones: [
            "Tener muchos productos",
            "La selección y disponibilidad adecuada de productos en el punto de venta para satisfacer las necesidades del consumidor",
            "Tener pocos productos",
            "Tener productos caros",
            "Tener productos baratos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Layout y Facing en el punto de venta?",
        opciones: [
            "El precio de los productos",
            "La disposición y presentación visual de los productos en el punto de venta",
            "El tipo de productos",
            "La calidad de los productos",
            "El empaque de los productos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Merchandising Comercial?",
        opciones: [
            "Solo la publicidad",
            "Un conjunto de técnicas y estrategias orientadas a la promoción y venta de productos en el punto de venta",
            "Solo el diseño de empaques",
            "Únicamente la fijación de precios",
            "Solo la distribución"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un Planograma en merchandising?",
        opciones: [
            "Un plano de la tienda",
            "Una herramienta que determina la ubicación exacta de cada producto en el estante, optimizando el espacio según ventas y público objetivo",
            "Un diagrama de producción",
            "Un gráfico de ventas",
            "Un mapa de distribución"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué ejemplo de merchandising se menciona con Apple?",
        opciones: [
            "Tiendas tradicionales",
            "Flagship stores con estética minimalista donde los productos están al servicio del cliente",
            "Ventas en línea exclusivas",
            "Publicidad en televisión",
            "Descuentos masivos"
        ],
        correcta: 1
    }
];

// ============================================================
// TEMA 5: PLAN DE MARKETING DIGITAL (35 preguntas)
// ============================================================

const preguntasDigital = [
    // ===== SOCIAL MEDIA =====
    {
        pregunta: "¿Qué son las redes sociales o social media?",
        opciones: [
            "Solo plataformas para compartir fotos",
            "Plataformas en línea donde los usuarios crean perfiles, interactúan, comparten contenido y participan en conversaciones digitales",
            "Solo redes profesionales",
            "Únicamente redes de entretenimiento",
            "Solo redes de noticias"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la plataforma de redes sociales con más de 2.8 mil millones de usuarios mensuales?",
        opciones: [
            "Instagram",
            "Facebook",
            "Twitter",
            "TikTok",
            "LinkedIn"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuántos usuarios activos mensuales tiene Instagram aproximadamente?",
        opciones: [
            "500 millones",
            "700 millones",
            "1.2 mil millones",
            "2 mil millones",
            "3 mil millones"
        ],
        correcta: 2
    },
    {
        pregunta: "¿Qué plataforma social es ideal para B2B y reclutamiento?",
        opciones: [
            "Facebook",
            "Instagram",
            "Twitter",
            "LinkedIn",
            "TikTok"
        ],
        correcta: 3
    },

    // ===== SEGMENTACIÓN EN SOCIAL MEDIA =====
    {
        pregunta: "¿Cuáles son los criterios de segmentación en redes sociales?",
        opciones: [
            "Solo edad y género",
            "Comportamiento, ubicación, demografía y psicográfica",
            "Solo ubicación",
            "Únicamente comportamiento",
            "Solo psicográfica"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué herramienta gratuita de Facebook permite analizar estadísticas de la página?",
        opciones: [
            "Google Analytics",
            "Facebook Insights",
            "Twitter Analytics",
            "Instagram Insights",
            "LinkedIn Analytics"
        ],
        correcta: 1
    },

    // ===== CONTENT MARKETING E INBOUND =====
    {
        pregunta: "¿Qué es el Content Marketing?",
        opciones: [
            "Solo publicidad",
            "La creación y distribución de contenido valioso y relevante para atraer y retener a una audiencia",
            "Solo SEO",
            "Únicamente redes sociales",
            "Solo email marketing"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el Inbound Marketing?",
        opciones: [
            "Publicidad tradicional",
            "Una estrategia que utiliza contenido para atraer usuarios hacia la marca de forma orgánica, ofreciendo soluciones a sus necesidades",
            "Marketing directo",
            "Marketing de guerrilla",
            "Marketing de emboscada"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuáles son las tres fases principales de la metodología Inbound?",
        opciones: [
            "Inicio, desarrollo y fin",
            "Atraer, convertir y deleitar",
            "Planificar, ejecutar y medir",
            "Crear, publicar y compartir",
            "Diseñar, producir y vender"
        ],
        correcta: 1
    },

    // ===== CREATIVIDAD DIGITAL =====
    {
        pregunta: "¿Qué es el Copywriting en creatividad digital?",
        opciones: [
            "Copiar textos",
            "El arte de escribir textos persuasivos y atractivos para influir en el comportamiento del lector",
            "Escribir código",
            "Diseñar gráficos",
            "Crear videos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es la Dirección de Arte en creatividad digital?",
        opciones: [
            "Solo crear logos",
            "La creación y gestión de elementos visuales y estéticos que complementan el mensaje de un proyecto digital",
            "Solo escribir textos",
            "Únicamente diseñar empaques",
            "Solo gestionar redes"
        ],
        correcta: 1
    },

    // ===== SOCIAL ADS =====
    {
        pregunta: "¿Qué son los Social ADS?",
        opciones: [
            "Publicaciones orgánicas",
            "Anuncios pagados en redes sociales para alcanzar audiencias específicas y fomentar interacción",
            "Contenido generado por usuarios",
            "Publicaciones de influencers",
            "Contenido viral"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué significa TOFU en el embudo de conversión?",
        opciones: [
            "Top of Full User",
            "Top of Funnel - Parte superior del embudo, fase de concienciación",
            "Time of Full Update",
            "Type of User",
            "Term of Use"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué significa MOFU en el embudo de conversión?",
        opciones: [
            "Middle of Full Use",
            "Middle of Funnel - Mitad del embudo, fase de consideración activa",
            "Mode of User",
            "Method of Use",
            "Model of Function"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué significa BOFU en el embudo de conversión?",
        opciones: [
            "Bottom of User",
            "Bottom of Funnel - Parte inferior del embudo, usuarios listos para comprar",
            "Base of Function",
            "Beginning of Use",
            "Business of User"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es una ventaja del Social ADS?",
        opciones: [
            "Es muy costoso",
            "Permite una segmentación amplia y precisa superior a otros canales",
            "No se puede medir",
            "No alcanza audiencias específicas",
            "Solo funciona en una plataforma"
        ],
        correcta: 1
    },

    // ===== E-COMMERCE =====
    {
        pregunta: "¿Qué es un e-commerce?",
        opciones: [
            "Una tienda física",
            "La compra y venta de bienes y servicios a través de internet",
            "Un mercado local",
            "Una feria comercial",
            "Un almacén"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el hosting en una página web?",
        opciones: [
            "El nombre de la página",
            "El servicio de alojamiento que proporciona un servidor web para almacenar los archivos de una página",
            "El diseño de la página",
            "El contenido de la página",
            "El precio de la página"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es un dominio web?",
        opciones: [
            "El diseño del sitio",
            "La dirección web única que las personas utilizan para acceder a un sitio web",
            "El contenido del sitio",
            "El hosting del sitio",
            "El código del sitio"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es WordPress?",
        opciones: [
            "Un lenguaje de programación",
            "Un sistema de gestión de contenidos (CMS) ampliamente utilizado para crear y administrar sitios web",
            "Un sistema operativo",
            "Una base de datos",
            "Un servidor web"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es WooCommerce?",
        opciones: [
            "Un sistema de pago",
            "Un plugin de WordPress que permite convertir un sitio web en una tienda en línea completa",
            "Un lenguaje de programación",
            "Un sistema de envíos",
            "Un sistema de inventario"
        ],
        correcta: 1
    },

    // ===== SEO Y SEM =====
    {
        pregunta: "¿Qué es el SEO?",
        opciones: [
            "Publicidad pagada",
            "Conjunto de estrategias y técnicas para mejorar la visibilidad y posicionamiento en motores de búsqueda",
            "Marketing en redes sociales",
            "Email marketing",
            "Marketing de contenidos"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es el SEM?",
        opciones: [
            "Optimización orgánica",
            "Estrategia de marketing digital que utiliza inversión directa para promocionar sitios con anuncios pagados",
            "Marketing de contenidos",
            "Marketing en redes sociales",
            "Marketing de guerrilla"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre SEO y SEM?",
        opciones: [
            "Son lo mismo",
            "SEO es orgánico (gratuito) y SEM es pagado",
            "SEO es más rápido",
            "SEM es más efectivo",
            "SEO no funciona"
        ],
        correcta: 1
    },

    // ===== GOOGLE ADS =====
    {
        pregunta: "¿Qué tipo de campaña de Google Ads es ideal para tiendas en línea?",
        opciones: [
            "Campañas de Búsqueda",
            "Campañas de Shopping",
            "Campañas de Display",
            "Campañas de Video",
            "Campañas de Remarketing"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué es una campaña de Remarketing en Google Ads?",
        opciones: [
            "Publicidad en YouTube",
            "Anuncios que se muestran a usuarios que han visitado previamente un sitio web para recordarles los productos",
            "Publicidad en redes sociales",
            "Anuncios en sitios de noticias",
            "Publicidad en televisión"
        ],
        correcta: 1
    },

    // ===== GOOGLE ANALYTICS Y KPI'S =====
    {
        pregunta: "¿Qué es Google Analytics?",
        opciones: [
            "Una herramienta de publicidad",
            "Una herramienta de análisis web que proporciona información sobre tráfico, comportamiento de usuarios y conversiones",
            "Un sistema de pago",
            "Un sistema de envíos",
            "Un sistema de inventario"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué mide la tasa de conversión?",
        opciones: [
            "El número de visitas",
            "El porcentaje de visitantes que realizan una acción deseada como comprar o llenar un formulario",
            "El tiempo en el sitio",
            "La cantidad de páginas vistas",
            "El costo por clic"
        ],
        correcta: 1
    },
    {
        pregunta: "¿Qué mide la tasa de abandono del carrito?",
        opciones: [
            "Los productos vendidos",
            "Cuántos usuarios agregan productos al carrito pero no completan la compra",
            "Los clientes fieles",
            "Las visitas al sitio",
            "El tiempo de compra"
        ],
        correcta: 1
    }
];

// ============================================================
// EXPORTACIÓN - TODOS LOS TEMAS JUNTOS
// ============================================================

const temas = {
    marketing: {
        nombre: "Marketing Operativo y Estratégico",
        preguntas: preguntasMarketing,
        icono: "📊"
    },
    branding: {
        nombre: "Branding y Construcción de Marca",
        preguntas: preguntasBranding,
        icono: "🏷️"
    },
    packaging: {
        nombre: "Packaging y Diseño de Empaques",
        preguntas: preguntasPackaging,
        icono: "📦"
    },
    comercial: {
        nombre: "Gestión Comercial y Trade Marketing",
        preguntas: preguntasComercial,
        icono: "💼"
    },
    digital: {
        nombre: "Plan de Marketing Digital",
        preguntas: preguntasDigital,
        icono: "📱"
    }
};

// ============================================================
// FUNCIÓN PARA SELECCIONAR PREGUNTAS ALEATORIAS
// ============================================================

function seleccionarPreguntas(tema, cantidad) {
    const banco = temas[tema]?.preguntas || [];
    
    if (banco.length === 0) {
        console.error(`❌ Tema "${tema}" no encontrado o sin preguntas`);
        return [];
    }

    const cantidadReal = Math.min(cantidad, banco.length);
    const copia = [...banco];

    // Mezclar (Fisher-Yates)
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia.slice(0, cantidadReal);
}

// ============================================================
// EXPORTAR PARA EL NAVEGADOR
// ============================================================

window.temas = temas;
window.seleccionarPreguntas = seleccionarPreguntas;
window.preguntasMarketing = preguntasMarketing;
window.preguntasBranding = preguntasBranding;
window.preguntasPackaging = preguntasPackaging;
window.preguntasComercial = preguntasComercial;
window.preguntasDigital = preguntasDigital;

console.log("📚 Banco de preguntas de Marketing cargado correctamente.");
console.log(`📊 Total: Marketing: ${preguntasMarketing.length}, Branding: ${preguntasBranding.length}, Packaging: ${preguntasPackaging.length}, Comercial: ${preguntasComercial.length}, Digital: ${preguntasDigital.length}`);