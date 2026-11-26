/**
 * Catálogo completo de RGA Vialidad S.A.S. & Metalúrgica Ghea S.A.
 * Datos extraídos fielmente del catálogo técnico oficial 2024 / 2025.
 */

const CATALOG_DATA = [
  // --- CARTELERÍA VIAL PERMANENTE ---
  {
    id: "VIAL-01",
    category: "vial-permanente",
    categoryLabel: "Cartelería Vial Permanente",
    code: "VP-CEDA",
    title: "Ceda el Paso",
    subtitle: "Señalización Reglamentaria de Prioridad",
    measures: "Triangular 900 mm de lado",
    materials: "Chapa galvanizada #16 / Láminas 3M Grado Ingeniería / Alta Intensidad",
    application: "Control de intersecciones y accesos a rutas, autopistas y rotondas.",
    tag: "3M Oficial",
    featured: true,
    badgeColor: "bg-amber-500",
    iconType: "triangle-down",
    signColor: "border-red-600 bg-white text-black",
    visual: {
      type: "yield",
      text: "CEDA EL PASO"
    },
    description: "Señal reglamentaria confeccionada con láminas reflectivas 3M con garantía oficial. Fabricada bajo especificaciones de Vialidad Nacional."
  },
  {
    id: "VIAL-02",
    category: "vial-permanente",
    categoryLabel: "Cartelería Vial Permanente",
    code: "VP-PARE",
    title: "PARE / Alto Reglamentario",
    subtitle: "Señalización Reglamentaria Obligatoria",
    measures: "Octogonal 750 mm / 900 mm",
    materials: "Chapa galvanizada #16 + Reflectivo 3M Grado Ingeniería",
    application: "Detención obligatoria en cruces ferroviarios, esquinas y accesos críticos.",
    tag: "Homologado",
    featured: true,
    badgeColor: "bg-red-600",
    iconType: "octagon",
    visual: {
      type: "stop",
      text: "PARE"
    },
    description: "Cartel octogonal reflectivo de máxima reflectancia diurna y nocturna. Resistencia a impactos y corrosión climática."
  },
  {
    id: "VIAL-03",
    category: "vial-permanente",
    categoryLabel: "Cartelería Vial Permanente",
    code: "VP-LOMADA",
    title: "Lomada / Reductor de Velocidad",
    subtitle: "Señalización Preventiva de Peligro",
    measures: "Rombo 600x600 mm / 750x750 mm / 900x900 mm",
    materials: "Chapa DD / Chapa Galvanizada con vinilo amarillo 3M reflectivo",
    application: "Advertencia de reductores de velocidad en travesías urbanas y rutas.",
    tag: "3M Reflectivo",
    featured: true,
    visual: {
      type: "hazard-diamond",
      text: "LOMADA",
      symbol: "bump"
    },
    description: "Señal preventiva romboidal amarilla con reborde negro y símbolo homologado de perfil de lomada."
  },
  {
    id: "VIAL-04",
    category: "vial-permanente",
    categoryLabel: "Cartelería Vial Permanente",
    code: "VP-DESTINOS",
    title: "Cartel Informativo de Destinos y Distancias",
    subtitle: "Señalización Vial Informativa de Ruta",
    measures: "1800 x 1200 mm / A medida según proyecto vial",
    materials: "Chapa galvanizada con fondo verde vial reflectivo 3M y tipografía Highway Gothic",
    application: "Indicación de localidades, kilometrajes y empalmes de rutas nacionales y provinciales.",
    tag: "Vialidad Nacional",
    featured: true,
    visual: {
      type: "highway-green",
      routes: [
        { dest: "CONHELLO", km: "34" },
        { dest: "RUCANELO", km: "58" },
        { dest: "VICTORIA", km: "121" }
      ],
      routeBoxes: ["102", "35"]
    },
    description: "Cartel vial interurbano de alta visibilidad para rutas provinciales y nacionales. Garantía de reflectancia de 10 años con láminas 3M."
  },
  {
    id: "VIAL-05",
    category: "vial-permanente",
    categoryLabel: "Cartelería Vial Permanente",
    code: "VP-PORTICO",
    title: "Pórticos Aéreos de Autopista",
    subtitle: "Cartelería Aérea en Ménsulas y Pórticos",
    measures: "Módulos de 3000 x 1500 mm / Hasta 12 metros de luz",
    materials: "Estructura reticulada en acero cincado + Paneles modulares de chapa con reflectivo Grado Diamante 3M",
    application: "Autovías, autopistas, distribuidores de tránsito y circunvalaciones.",
    tag: "Gran Escala",
    featured: true,
    visual: {
      type: "highway-portal",
      destinations: "CÓRDOBA | SANTA FE | ROSARIO"
    },
    description: "Fabricación integral que combina la ingeniería de RGA Vialidad con el poder industrial de Metalúrgica Ghea S.A. para el cálculo y montaje de pórticos pesados."
  },

  // --- SEÑALIZACIÓN TRANSITORIA PARA OBRA ---
  {
    id: "OBRA-01",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "TO0001",
    title: "Atención - Entrada y Salida de Vehículos Pesados",
    subtitle: "Señal de Advertencia para Obra Vial y Civil",
    measures: "1800 x 1200 mm / 800 x 800 mm",
    materials: "Chapa tratada con fondo reflectivo naranja vial 3M",
    application: "Accesos a obradores, canteras y frentes de pavimentación.",
    tag: "Línea Obra",
    featured: true,
    visual: {
      type: "work-rect",
      header: "ATENCIÓN",
      body: "ENTRADA Y SALIDA DE VEHÍCULOS PESADOS"
    },
    description: "Indica y previene a usuarios de la vía pública sobre la circulación de camiones y maquinaria pesada."
  },
  {
    id: "OBRA-02",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "TO0002",
    title: "Atención - A 500 Mts. Inicio de Obra",
    subtitle: "Señal de Aproximación y Alerta Temprana",
    measures: "1800 x 1200 mm",
    materials: "Chapa galvanizada #18 con lámina reflectiva naranja de alta intensidad",
    application: "Colocación previa a 500 metros del inicio de zona de trabajo.",
    tag: "Seguridad Vial",
    featured: true,
    visual: {
      type: "work-rect",
      header: "ATENCIÓN",
      body: "A 500 MTS. INICIO DE OBRA"
    },
    description: "Elemento clave en el esquema de seguridad transitoria para reducir siniestralidad en aproximaciones de obra."
  },
  {
    id: "OBRA-03",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "TO0003",
    title: "Precaución - Obra en Construcción",
    subtitle: "Cartelería Transitoria de Advertencia",
    measures: "1800 x 1200 mm",
    materials: "Chapa galvanizada o vinilo sobre bastidor metálico",
    application: "Frentes activos de construcción vial o edilicia.",
    tag: "3M Grado Ingeniería",
    visual: {
      type: "work-rect",
      header: "PRECAUCIÓN",
      body: "OBRA EN CONSTRUCCIÓN"
    },
    description: "Cartel normalizado para la delimitación de perímetros operativos en vías públicas y autopistas."
  },
  {
    id: "OBRA-04",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "TO0004",
    title: "Precaución - Circule a Velocidad Máxima 20 km/h",
    subtitle: "Reducción Forzada de Velocidad de Obra",
    measures: "1800 x 1200 mm",
    materials: "Chapa con reflectivo 3M naranja y letras en negro opaco",
    application: "Zonas de paso angosto, desvíos y máquinas operando.",
    tag: "Reglamentaria de Obra",
    visual: {
      type: "work-rect",
      header: "PRECAUCIÓN",
      body: "CIRCULE A UNA VELOCIDAD MÁXIMA DE 20 KM/H"
    },
    description: "Aviso de reducción obligatoria para resguardar operarios en pista y vehículos en tránsito."
  },
  {
    id: "OBRA-05",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "TO0006 / TO0007",
    title: "Rombos Preventivos de Obra (Hombres y Máquinas)",
    subtitle: "Señales Romboidales Naranjas de Zona de Trabajo",
    measures: "800 x 800 mm",
    materials: "Chapa con orla perimetral negra y pictograma normalizado",
    application: "Demarcación visual a lo largo de toda la traza en reparación.",
    tag: "Set de Obras",
    featured: true,
    visual: {
      type: "work-diamond",
      title: "HOMBRES Y MÁQUINAS TRABAJANDO",
      sub: "Banquina descalzada / Banderillero"
    },
    description: "Incluye variantes TO0005 (Banquina descalzada), TO0006 (Hombres trabajando), TO0007 (Excavadora), TO0008 (Banderillero), TO0009 (Entrada de camiones)."
  },
  {
    id: "OBRA-06",
    category: "transitoria-obra",
    categoryLabel: "Señalización Transitoria de Obra",
    code: "PC0001 a PC0016",
    title: "Línea Plástico Corrugado para Obra",
    subtitle: "Señalización Rápida y Liviana de Alta Resistencia",
    measures: "500 x 700 mm",
    materials: "Plástico corrugado alveolar de alto impacto resistente a rayos UV",
    application: "Obras urbanas rápidas, zanjeos, tendidos de fibra óptica y redes de agua/gas.",
    tag: "Práctico y Económico",
    visual: {
      type: "corrugated",
      examples: ["Desvío", "Peligro Zanja Abierta", "Reducción de Calzada", "Prohibido Avanzar"]
    },
    description: "Cartelería liviana de fácil traslado y montaje para contratistas viales, municipios y empresas de servicios públicos."
  },

  // --- GASODUCTOS Y ALTA TENSIÓN ---
  {
    id: "GAS-01",
    category: "gasoductos-energia",
    categoryLabel: "Gasoductos y Alta Tensión",
    code: "GAS-ECOGAS",
    title: "Señalización de Gasoductos - ECOGAS",
    subtitle: "Precaución Cañería de Gas y No Excavar",
    measures: "600 x 400 mm con soporte poste metálico hincado",
    materials: "Chapa esmaltada al horno con vinilo reflectivo amarillo/azul institucional y número de emergencias 0800",
    application: "Trazas de gasoductos troncales, ramales de derivación y cruces de caminos.",
    tag: "Norma Enargas",
    featured: true,
    visual: {
      type: "gas-ecogas",
      title: "ECOGAS - PRECAUCION",
      sub: "CAÑERIA DE GAS - TEL: 0800-555-6677",
      warn: "NO EXCAVAR"
    },
    description: "Cartel de advertencia crítica para evitar roturas de cañerías por maquinaria agrícola o vial. Provisto con o sin poste de anclaje."
  },
  {
    id: "GAS-02",
    category: "gasoductos-energia",
    categoryLabel: "Gasoductos y Alta Tensión",
    code: "GAS-TGS",
    title: "Señalética TGS - Gasoducto Alta Presión",
    subtitle: "Demarcación de Cruces y Puntos de Medición",
    measures: "700 x 500 mm / Planos normalizados TGS",
    materials: "Chapa de acero galvanizado con pintura poliuretánica y vinilo autoadhesivo reflectivo",
    application: "Trazas de Transportadora de Gas del Sur (TGS) y cruces especiales.",
    tag: "Alta Presión",
    featured: true,
    visual: {
      type: "gas-tgs",
      title: "TGS - PELIGRO",
      sub: "GASODUCTO ALTA PRESION - 0-800-999-8989"
    },
    description: "Confeccionado bajo rigurosas especificaciones de manuales técnicos para operadores de transporte de hidrocarburos."
  },
  {
    id: "ELEC-01",
    category: "gasoductos-energia",
    categoryLabel: "Gasoductos y Alta Tensión",
    code: "ELEC-TRANSENER",
    title: "Señalización TRANSENER - Riesgo Eléctrico",
    subtitle: "Cartel Peligro Alta Tensión No Subir",
    measures: "Normalizado según plano Transener / 800 x 400 mm",
    materials: "Chapa con tratamiento anticorrosivo, serigrafía UV o vinilo reflectivo 3M",
    application: "Torres de transmisión eléctrica de 132kV / 500kV y estaciones transformadoras.",
    tag: "Riesgo Eléctrico",
    featured: true,
    visual: {
      type: "elec-transener",
      title: "PELIGRO - RIESGO ELÉCTRICO",
      sub: "NO SUBIR - TRANSENER 0800-333-3904"
    },
    description: "Cartelería de extrema seguridad con símbolos normalizados de rayo y silueta tachada de trepado a torres."
  },
  {
    id: "ELEC-02",
    category: "gasoductos-energia",
    categoryLabel: "Gasoductos y Alta Tensión",
    code: "ELEC-AEREO",
    title: "Carteles de Numeración para Reconocimiento Aéreo",
    subtitle: "Identificación de Líneas desde Helicóptero / Dron",
    measures: "1000 x 600 mm con números gigantes reflectivos",
    materials: "Chapa galvanizada de gran grosor con reflectivo amarillo 3M de alta visibilidad",
    application: "Reconocimiento aéreo de piquetes y estructuras en líneas de extra alta tensión.",
    tag: "Especial",
    visual: {
      type: "aerial-id",
      number: "453",
      label: "RECONOCIMIENTO AÉREO"
    },
    description: "Permite a cuadrillas aéreas y de helicóptero identificar las torres durante patrullajes de mantenimiento de líneas."
  },

  // --- CARTELES NOMENCLADORES URBANOS ---
  {
    id: "NOM-01",
    category: "nomencladores-urbanos",
    categoryLabel: "Carteles Nomencladores Urbanos",
    code: "NOM-DOBLE",
    title: "Cartel Nomenclador de Calles Doble",
    subtitle: "Señalización Urbana de Calles, Avenidas y Pasajes",
    measures: "Chapas de 600x200 mm o 700x250 mm montadas en cruz",
    materials: "Chapa plegada con pestañas de refuerzo, pintura horneada azul vial y letras en vinilo blanco reflectivo 3M",
    application: "Intersecciones urbanas municipales, comunales y avenidas.",
    tag: "Municipal",
    featured: true,
    visual: {
      type: "street-sign",
      street1: "Aristóbulo del Valle",
      num1: "0 - 100",
      street2: "España",
      num2: "100 - 200"
    },
    description: "Diseño ergonómico y resistente con flechas direccionales de circulación y numeración de cuadra. Excelente visibilidad nocturna."
  },
  {
    id: "NOM-02",
    category: "nomencladores-urbanos",
    categoryLabel: "Carteles Nomencladores Urbanos",
    code: "NOM-BARRIO",
    title: "Nomenclador para Loteos y Barrios Privados",
    subtitle: "Indicación de Manzanas, Lotes y Sectores",
    measures: "800 x 400 mm / Personalizable",
    materials: "Chapa tratada con gráfica personalizada, escudos municipales o logos del barrio",
    application: "Urbanizaciones cerradas, loteos abiertos, parques industriales y countries.",
    tag: "Personalizado",
    featured: true,
    visual: {
      type: "neighborhood-sign",
      title: "Manzana 213",
      sub: "Lote 9 - 16"
    },
    description: "Solución estética y duradera para orientar a visitantes, proveedores y servicios de correo en loteos residenciales e industriales."
  },
  {
    id: "NOM-03",
    category: "nomencladores-urbanos",
    categoryLabel: "Carteles Nomencladores Urbanos",
    code: "NOM-POSTE",
    title: "Columna de Acero para Nomenclador con Bulonería",
    subtitle: "Columna Tubular con Anclaje Antivandálico",
    measures: "Caño estructural de 2½\" o 3\" x 3,50 mts de longitud",
    materials: "Tubo de acero con capuchón protector superior y pintura anticorrosiva o cincado",
    application: "Fijación e instalación en esquinas y ochavas.",
    tag: "Metalúrgica Ghea",
    visual: {
      type: "pole-structure",
      desc: "Columna tubular con abrazaderas de cruce"
    },
    description: "Fabricación metalúrgica propia que asegura una fijación firme frente a vientos fuertes y actos vandálicos."
  },

  // --- CARTELES RUTEROS Y GIGANTOGRAFÍAS ---
  {
    id: "RUT-01",
    category: "carteles-ruteros",
    categoryLabel: "Carteles Ruteros y Gigantografías",
    code: "RUT-PROVINCIA",
    title: "Cartel Rutero de Obra Pública Provincial",
    subtitle: "Gran Formato para Infraestructura y Gasoductos",
    measures: "6000 x 3000 mm / 8000 x 4000 mm",
    materials: "Estructura de perfiles de acero reticulado + Chapa montada con ploteo UV resistente al intemperie",
    application: "Grandes obras viales, gasoductos troncales y acueductos provinciales.",
    tag: "Gran Formato",
    featured: true,
    visual: {
      type: "billboard-rutero",
      title: "OBRA DEL GOBIERNO DE CÓRDOBA",
      sub: "GASODUCTOS TRONCALES - SISTEMA SURESTE"
    },
    description: "Cumple con los manuales de marca institucional del Estado Provincial y Nacional. Estructuras calculadas contra cargas de viento."
  },
  {
    id: "RUT-02",
    category: "carteles-ruteros",
    categoryLabel: "Carteles Ruteros y Gigantografías",
    code: "RUT-NACION",
    title: "Cartel de Autopistas - Vialidad Nacional / Presidencia",
    subtitle: "Cartelería Oficial de Obras Viales Federales",
    measures: "7000 x 3500 mm / 5000 x 2500 mm",
    materials: "Bastidor reticulado con patas de fijación en tierra u hormigón",
    application: "Construcción de autopistas, pavimentaciones y repavimentaciones de rutas nacionales.",
    tag: "Obra Nacional",
    featured: true,
    visual: {
      type: "billboard-rutero",
      title: "CONSTRUCCIÓN DE AUTOPISTA",
      sub: "MINISTERIO DE TRANSPORTE - VIALIDAD NACIONAL"
    },
    description: "Carteles de obra de máxima durabilidad para soportar años de intemperie durante los plazos de ejecución de grandes obras."
  },
  {
    id: "RUT-03",
    category: "carteles-ruteros",
    categoryLabel: "Carteles Ruteros y Gigantografías",
    code: "RUT-COMERCIAL",
    title: "Gigantografía Rutera Comercial y Corporativa",
    subtitle: "Publicidad en Rutas y Accesos a Ciudades",
    measures: "A medida (hasta 12x4 metros)",
    materials: "Estructuras metálicas pesadas con iluminación opcional solar o eléctrica",
    application: "Marcas corporativas, maquinaria agrícola (ej. Pauny), concesionarias y empresas.",
    tag: "Comercial",
    visual: {
      type: "billboard-comercial",
      brand: "PAUNY",
      slogan: "LA FUERZA DE LA MAYORÍA"
    },
    description: "Soluciones de impacto visual a campo abierto con materiales que mantienen el brillo y colores vivos sin decolorarse con el sol."
  },

  // --- SEGURIDAD INDUSTRIAL Y DE PLANTA ---
  {
    id: "SEG-01",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "AT0002 / AT0003",
    title: "Línea ATENCIÓN (Amarillo / Negro)",
    subtitle: "Riesgos de Choque Eléctrico, Incendio y Maquinaria",
    measures: "100x150, 200x300, 300x450, 400x600, 600x900 mm",
    materials: "Vinilo autoadhesivo / Chapa galvanizada / Plástico Alto Impacto (PAI)",
    application: "Plantas industriales, talleres, tableros eléctricos y salas de máquinas.",
    tag: "Norma IRAM 10005",
    featured: true,
    visual: {
      type: "plant-attention",
      header: "ATENCIÓN",
      warning: "RIESGO DE CHOQUE ELÉCTRICO"
    },
    description: "Catálogo completo: Riesgo de incendio, explosión, tóxico, cáustico, cargas suspendidas, alta presión, hombres trabajando, no abra esta válvula."
  },
  {
    id: "SEG-02",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "PR0001 / PR0004",
    title: "Línea PROHIBICIÓN (Rojo / Blanco)",
    subtitle: "Prohibido Fumar, No Pasar, Celulares y Estacionar",
    measures: "100x150, 200x300, 300x450, 400x600, 600x900 mm",
    materials: "Vinilo autoadhesivo / Chapa galvanizada / PAI",
    application: "Delimitación de áreas restringidas y prevención de riesgos de seguridad.",
    tag: "Obligatorio ART",
    featured: true,
    visual: {
      type: "plant-prohibition",
      items: ["PROHIBIDO FUMAR", "PROHIBIDO PASAR", "PROHIBIDO EL USO DE CELULARES"]
    },
    description: "Señales de prohibición absoluta según directivas de Higiene y Seguridad Laboral."
  },
  {
    id: "SEG-03",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "OB0001 a OB0018",
    title: "Línea OBLIGACIÓN (Azul / Blanco EPP)",
    subtitle: "Uso Obligatorio de Elementos de Protección Personal",
    measures: "100x150, 200x300, 300x450, 400x600, 600x900 mm",
    materials: "Vinilo o PAI para colocación en accesos de planta",
    application: "Ingreso a líneas de montaje, fundiciones, obras y depósitos.",
    tag: "EPP Vital",
    featured: true,
    visual: {
      type: "plant-obligation",
      items: ["Casco de Seguridad", "Guantes", "Protector Auditivo", "Botas con Puntera", "Arnés"]
    },
    description: "Obligación de usar casco, antiparras, protección auditiva, máscara, barbijo, delantal y arnés."
  },
  {
    id: "SEG-04",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "EV0001 a EV0015",
    title: "Línea EVACUACIÓN y EMERGENCIA (Verde / Blanco)",
    subtitle: "Salidas de Emergencia, Punto de Reunión y Botiquines",
    measures: "300x150 mm, 300x200 mm, 100x100 mm",
    materials: "Vinilo fotoluminiscente (brilla en la oscuridad) o reflectivo en chapa",
    application: "Planes de evacuación edilicios e industriales.",
    tag: "Fotoluminiscente",
    featured: true,
    visual: {
      type: "plant-evac",
      text: "SALIDA DE EMERGENCIA",
      sub: "PUNTO DE REUNIÓN / BOTIQUÍN"
    },
    description: "Indica recorridos de escape, puertas de emergencia, lavaojos, duchas químicas y puntos seguros de encuentro."
  },
  {
    id: "SEG-05",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "IN0001 a IN0014",
    title: "Línea INCENDIO (Rojo / Blanco)",
    subtitle: "Matafuegos, Nichos Hidrantes y Alarmas",
    measures: "100x150, 200x300, 300x450, 400x600, 600x900 mm",
    materials: "Chapa esmaltada o vinilo de alta adherencia",
    application: "Ubicación inmediata de equipamiento contra incendio.",
    tag: "Bomberos / ART",
    visual: {
      type: "plant-fire",
      text: "MATAFUEGO - NICHO HIDRANTE - ALARMA"
    },
    description: "Identificación de extintores, gabinetes hidrantes, carros de espuma y pulsadores de emergencia."
  },
  {
    id: "SEG-06",
    category: "seguridad-planta",
    categoryLabel: "Seguridad Industrial y de Planta",
    code: "TP0001 a TP0025",
    title: "Línea TRÁNSITO EN PLANTA",
    subtitle: "Ordenamiento y Control de Vehículos Internos",
    measures: "600 x 800 mm en chapa galvanizada",
    materials: "Reflectivo Grado Ingeniería con fondo blanco y orlas normalizadas",
    application: "Circulación interna de autoelevadores, camiones de logística y personal peatonal.",
    tag: "Logística Segura",
    featured: true,
    visual: {
      type: "plant-traffic",
      items: ["Velocidad Máxima 20", "Pare", "Cruce Peatonal", "Estacione de Culata", "Giro Obligatorio"]
    },
    description: "Organiza el tránsito pesado y liviano dentro de predios fabriles, centros de distribución y playones de carga."
  },

  // --- DESARROLLOS METALÚRGICOS ---
  {
    id: "MET-01",
    category: "desarrollos-metalurgicos",
    categoryLabel: "Desarrollos Metalúrgicos & Ploteo",
    code: "MET-PORTICOS",
    title: "Pórticos, Ménsulas y Columnas Viales Pesadas",
    subtitle: "Fabricación Metalúrgica de Gran Envergadura",
    measures: "Según pliegos y memorias de cálculo estructural",
    materials: "Acero estructural IRAM-IAS U500 galvanizado por inmersión en caliente",
    application: "Soporte de cartelería aérea en rutas, peajes y distribuidores.",
    tag: "Metalúrgica Ghea",
    featured: true,
    visual: {
      type: "metal-heavy",
      title: "ESTRUCTURAS PESADAS",
      sub: "Pórticos viales galvanizados"
    },
    description: "Respaldado por el taller y equipamiento de soldadura automatizada y corte de Metalúrgica Ghea S.A."
  },
  {
    id: "MET-02",
    category: "desarrollos-metalurgicos",
    categoryLabel: "Desarrollos Metalúrgicos & Ploteo",
    code: "MET-OBRAS",
    title: "Ejecución de Obras Metalúrgicas y Carpintería",
    subtitle: "Galpones, Tinglados, Barandas y Defensas",
    measures: "A requerimiento de obra",
    materials: "Perfiles conformados, tubos estructurales y chapas plegadas",
    application: "Plantas industriales, obradores y defensas viales.",
    tag: "Infraestructura",
    visual: {
      type: "metal-work",
      title: "OBRAS METALÚRGICAS",
      sub: "Arquitectura metálica y desarrollos especiales"
    },
    description: "Soluciones a medida para proyectos viales y civiles que requieren desarrollos metalúrgicos específicos no estandarizados."
  },
  {
    id: "MET-03",
    category: "desarrollos-metalurgicos",
    categoryLabel: "Desarrollos Metalúrgicos & Ploteo",
    code: "PLOT-VEHICULAR",
    title: "Ploteo Vehicular y de Flotas de Uso Intensivo",
    subtitle: "Gráfica Vial Reflectiva para Camionetas y Camiones de Obra",
    measures: "Adaptable a pick-ups, camiones mixer, furgones y maquinaria",
    materials: "Vinilo fundido vehicular con bandas perimetrales reflectivas reglamentarias 3M",
    application: "Flotas corporativas de constructoras, petroleras, mineras y servicios públicos.",
    tag: "Flotas",
    visual: {
      type: "vehicle-wrap",
      title: "PLOTEO DE FLOTAS",
      sub: "Láminas reflectivas grado diamante"
    },
    description: "Ploteo institucional y de seguridad con bandas chevron traseras fluorescentes de advertencia."
  }
];

// Lista de Clientes destacados del catálogo (página 17)
const CLIENTS_DATA = [
  { name: "Arcor", sector: "Alimenticia / Multinacional" },
  { name: "Bosal", sector: "Autopartista Internacional" },
  { name: "Iveco", sector: "Fabricante de Camiones y Buses" },
  { name: "Klonal Laboratorios", sector: "Industria Farmacéutica" },
  { name: "Benito Roggio e Hijos S.A.", sector: "Constructora / Obras Viales e Infraestructura" },
  { name: "MWM International", sector: "Motores Diésel / Navistar" },
  { name: "Panpharma", sector: "Industria Química / Farmacéutica" },
  { name: "Pritty", sector: "Embotelladora Nacional" },
  { name: "Renault", sector: "Terminal Automotriz" },
  { name: "Sachs (ZF Sachs)", sector: "Amortiguadores y Embragues" },
  { name: "Sener", sector: "Ingeniería y Construcción" },
  { name: "Volkswagen", sector: "Terminal Automotriz / Cajas de Cambio" },
  { name: "Supercemento", sector: "Obras Civiles y de Infraestructura" },
  { name: "BBC (Boetto y Buttigliengo)", sector: "Constructora Vial" },
  { name: "SACDE", sector: "Sociedad Argentina de Construcción y Desarrollo Estratégico" },
  { name: "Odebrecht", sector: "Infraestructura e Ingeniería" },
  { name: "Chediack", sector: "Construcciones Viales y Civiles" },
  { name: "TGS", sector: "Transportadora de Gas del Sur" },
  { name: "Ecogas", sector: "Distribuidora de Gas Natural" },
  { name: "Transener", sector: "Transporte de Energía Eléctrica en Alta Tensión" },
  { name: "Vialidad Nacional", sector: "Presidencia de la Nación" },
  { name: "Gobierno de Córdoba", sector: "Ministerio de Infraestructura y Servicios Públicos" }
];
