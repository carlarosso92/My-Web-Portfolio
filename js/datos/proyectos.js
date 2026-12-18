const projectDetails = {
  "queryquest": {
    "meta": "01 / 08 · EDUCACIÓN INTERACTIVA",
    "title": "QueryQuest",
    "summary": "Aventura educativa creada junto a Felipe Cid para que aprender a consultar bases de datos (SQL) sea entretenido y práctico en lugar de teórico. A través de 30 misiones divididas en tres regiones, cada estudiante resuelve desafíos reales con retroalimentación inmediata hasta obtener su constancia de finalización. Además, ofrece un panel docente que facilita acompañar el avance del curso y revisar las respuestas de cada alumno.",
    "stack": [
      "JavaScript",
      "PHP",
      "MariaDB",
      "CSS"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Campamento",
        "caption": "Campamento · Pantalla principal del estudiante con acceso al mapa, avance y perfil",
        "src": "assets/queryquest/query-0.webp"
      },
      {
        "label": "Mapa",
        "caption": "Mapa de regiones · Recorrido visual por las tres regiones y progreso desbloqueado",
        "src": "assets/queryquest/query-1.webp"
      },
      {
        "label": "Misiones",
        "caption": "Selección de misiones · Listado de desafíos SQL disponibles y estado de avance",
        "src": "assets/queryquest/query-2.webp"
      },
      {
        "label": "Editor SQL",
        "caption": "Editor de consultas (SQL) · Resolución de la misión 30 con ejecución en vivo y retroalimentación inmediata",
        "src": "assets/queryquest/query-3.webp"
      },
      {
        "label": "Docente",
        "caption": "Panel docente · Seguimiento del avance del curso y revisión de soluciones por estudiante",
        "src": "assets/queryquest/query-5.webp"
      },
      {
        "label": "Constancia",
        "caption": "Constancia · Certificado descargable emitido al completar las 30 misiones",
        "src": "assets/queryquest/query-6.webp"
      },
      {
        "label": "Acceso",
        "caption": "Inicio de sesión · Acceso de estudiantes y docentes con credenciales registradas",
        "src": "assets/queryquest/query-8.webp"
      },
      {
        "label": "Personaje",
        "caption": "Selección de personaje · Personalización del avatar al comenzar la aventura",
        "src": "assets/queryquest/query-9.webp"
      },
      {
        "label": "Bienvenida",
        "caption": "Bienvenida de Mara · Introducción guiada a la historia y dinámica del juego",
        "src": "assets/queryquest/query-10.webp"
      },
      {
        "label": "Logros",
        "caption": "Logros regionales · Insignias desbloqueadas al superar cada etapa de SQL",
        "src": "assets/queryquest/query-11.webp"
      },
      {
        "label": "Final",
        "caption": "Aventura completada · Pantalla de cierre y resumen final del recorrido",
        "src": "assets/queryquest/query-12.webp"
      }
    ]
  },
  "mum": {
    "meta": "02 / 08 · PROYECTO REAL · COLABORATIVO",
    "title": "MUM · Museo Urbano del Mayaca",
    "summary": "Proyecto colaborativo de AIEP Valparaíso creado para acercar la biodiversidad y los ocho sectores del humedal Mayaca (entre Quillota y La Cruz) a la comunidad. Mi aporte abarcó desde definir qué necesitaba el sitio y reorganizar toda su información para que sea fácil de consultar, hasta comprobar que cada pantalla funcionara correctamente tanto en computador como en teléfono antes de su publicación.",
    "stack": [
      "Análisis de requisitos",
      "MySQL",
      "SQL",
      "Playwright",
      "Postman"
    ],
    "cover": 0,
    "screens": [
      {
        "src": "assets/mum/mum-0.webp",
        "label": "Aves",
        "caption": "Catálogo de aves · Fichas de especies registradas en el humedal Mayaca (entorno de pruebas QA)"
      },
      {
        "src": "assets/mum/mum-1.webp",
        "label": "Mapa",
        "caption": "Mapa interactivo · Exploración geográfica de los ocho sectores entre Quillota y La Cruz"
      },
      {
        "src": "assets/mum/mum-2.webp",
        "label": "Biodiversidad",
        "caption": "Biodiversidad · Clasificación de flora y fauna local con información y fuentes"
      },
      {
        "src": "assets/mum/mum-3.webp",
        "label": "Galería",
        "caption": "Galería multimedia · Registro fotográfico del humedal y sus especies"
      },
      {
        "src": "assets/mum/mum-4.webp",
        "label": "Móvil",
        "caption": "Vista móvil · Validación de pruebas (QA) y navegación adaptada a teléfono"
      }
    ],
    "sections": [
      [
        "Mi aporte por etapas",
        "Me encargué del análisis de requisitos y del rediseño de la base de datos. Luego trabajé en el equipo de QA.",
        [
          [
            "01 · Requisitos, actores y alcance",
            "Identifiqué a los actores y sus roles, analicé los procesos y definí qué funciones incluiría la primera versión. Redacté la especificación de requisitos y las reglas de negocio."
          ],
          [
            "02 · Modelación y base de datos",
            "Revisé el diseño inicial y rehíce la base de datos en MySQL. Elaboré el modelo entidad-relación (MER) y sus diagramas por área para explicar cómo se relacionan los lugares, las especies, sus fuentes y el material multimedia."
          ],
          [
            "03 · Pruebas y seguimiento",
            "Participé en el diseño de un plan de 32 casos. Ejecuté pruebas manuales y automatizadas con Playwright y documenté los resultados para que el equipo pudiera reproducir las incidencias."
          ]
        ]
      ],
      [
        "Evidencias QA",
        "Como parte del equipo de QA, preparé casos de prueba y reuní evidencias de la navegación en escritorio y móvil. Registré por separado las pruebas de API con Postman. Las capturas actuales permiten comparar el mapa en escritorio y móvil y recorrer las fichas de biodiversidad."
      ],
      [
        "Documentación",
        "Redacté tres documentos de análisis en su versión 1.5. Describen los requisitos y el alcance, los actores y procesos, y las reglas de negocio. Para el modelo de datos v3 elaboré un diagrama general y vistas por área. El informe SQL documenta 16 vistas. En QA, el plan v3.2 vincula cada caso con sus evidencias."
      ]
    ]
  },
  "canasta": {
    "meta": "08 / 08 · AUTOMATIZACIÓN",
    "title": "Canasta básica",
    "summary": "Proyecto desarrollado junto a Felipe Cid y Patricio Bustamante para resolver un problema cotidiano: comparar precios de la canasta básica a mano consume horas y suele generar errores. A partir de una lista de compras, el sistema consulta automáticamente los precios y disponibilidad de más de 30 productos en supermercados online (como Jumbo), organiza la información calculando precios mínimos, promedios y máximos, y envía un informe claro en Excel directo al correo. Así ayuda a las familias a encontrar opciones más económicas y a pequeños comerciantes a tomar mejores decisiones de compra con datos confiables y actualizados.",
    "stack": [
      "Python",
      "Selenium",
      "SQL Server",
      "Excel"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Lista",
        "caption": "Lista de compras · Archivo de entrada con los productos a consultar automáticamente",
        "src": "assets/canasta-basica/precios-0.webp"
      },
      {
        "label": "Recolección",
        "caption": "Precios recolectados · Recolección automática en supermercados (scraping con Selenium) y almacenamiento en base de datos",
        "src": "assets/canasta-basica/precios-1.webp"
      },
      {
        "label": "Excel",
        "caption": "Resumen en Excel · Reporte con mínimos, promedios y máximos enviado por correo",
        "src": "assets/canasta-basica/precios-2.webp"
      }
    ]
  },
  "cineteca": {
    "meta": "03 / 08 · APLICACIÓN WEB",
    "title": "CinetecaWeb",
    "summary": "Aplicación web pensada para amantes del cine que buscan ordenar su catálogo y descubrir nuevas recomendaciones en un solo lugar. Cualquier visitante puede explorar películas y leer opiniones; quienes se registran pueden crear sus listas de favoritas, vistas y pendientes, además de publicar sus propias reseñas. Incluye un panel interno para mantener al día estrenos, afiches, géneros y reparto. Collage de acceso por Carla Rosso; ilustraciones de lentes y personaje por Felipe Cid.",
    "stack": [
      "Python",
      "Flask",
      "SQLite",
      "JavaScript"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Catálogo",
        "caption": "Catálogo principal · Exploración de películas con filtros por género y acceso a fichas",
        "src": "assets/cineteca/cine-0.webp"
      },
      {
        "label": "Reseñas",
        "caption": "Ficha y reseñas · Detalle de película, reparto y publicación o edición de reseñas",
        "src": "assets/cineteca/cine-1.webp"
      },
      {
        "label": "Perfil",
        "caption": "Perfil y listas · Organización personal de películas favoritas, vistas y pendientes",
        "src": "assets/cineteca/cine-2.webp"
      },
      {
        "label": "Admin",
        "caption": "Panel de administración · Gestión de películas, afiches, géneros, dirección y reparto",
        "src": "assets/cineteca/cine-3.webp"
      },
      {
        "label": "Acceso",
        "caption": "Acceso · Inicio de sesión y registro con collage ilustrado por Carla Rosso",
        "src": "assets/cineteca/cine-4.webp"
      },
      {
        "label": "Móvil",
        "caption": "Vista móvil · Diseño adaptado a teléfono para explorar el catálogo y leer reseñas",
        "src": "assets/cineteca/cine-5.webp"
      }
    ]
  },
  "siglo": {
    "meta": "04 / 08 · GESTIÓN WEB",
    "title": "Restaurante Siglo XXI",
    "summary": "Solución web diseñada para ordenar la operación diaria de un restaurante, donde cada encargado accede únicamente a las pantallas que le corresponden según su rol (Cliente en mesa, Cocina, Bodega, Finanzas y Administración) y cuenta con un Centro de Ayuda integrado. Los clientes eligen desde una carta digital con filtros y comanda; cocina recibe los pedidos por orden de llegada y, al preparar un plato, se descuentan automáticamente los ingredientes de bodega según su receta en gramos, ml o unidades. También centraliza reposiciones a proveedores, control visual de mesas y el balance financiero del negocio.",
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "PHPUnit"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Carta y Pedido",
        "caption": "Carta digital (Rol Cliente) · Filtros por categoría, selección de mesa y resumen de comanda listo para enviar a cocina",
        "src": "assets/restaurante-siglo-xxi/rest-carta.png?v=20261217v2"
      },
      {
        "label": "Acceso por Roles",
        "caption": "Acceso restringido por rol · Cada encargado ingresa directamente a su área sin distracciones, con acceso al Centro de Ayuda",
        "src": "assets/restaurante-siglo-xxi/rest-login.png?v=20261217v2"
      },
      {
        "label": "Cocina",
        "caption": "Monitor de cocina (Rol Chef) · Cola por orden de llegada (FIFO) en vivo con preparación, despacho e historial de pedidos",
        "src": "assets/restaurante-siglo-xxi/rest-cocina.png?v=20261217v2"
      },
      {
        "label": "Salón y Mesas",
        "caption": "Control de salón (Rol Admin) · Indicadores en tiempo real y tarjetas de mesas diferenciadas por color según disponibilidad",
        "src": "assets/restaurante-siglo-xxi/rest-mesas.png?v=20261217v2"
      },
      {
        "label": "Gestión de Carta",
        "caption": "Administración de platos · Catálogo completo con fotografía, buscador y creación en ventana emergente con carga de imagen",
        "src": "assets/restaurante-siglo-xxi/rest-productos.png?v=20261217v2"
      },
      {
        "label": "Bodega",
        "caption": "Bodega e inventario (Rol Bodega) · Indicadores de stock con barras de nivel y alertas automáticas bajo el mínimo",
        "src": "assets/restaurante-siglo-xxi/rest-bodega.png?v=20261217v2"
      },
      {
        "label": "Recetas",
        "caption": "Gestión de recetas · Ingredientes por plato expresados en gramos, ml o unidades con descuento automático en cocina",
        "src": "assets/restaurante-siglo-xxi/rest-recetas.png?v=20261217v2"
      },
      {
        "label": "Proveedores",
        "caption": "Pedidos a proveedores · Calculadora de abastecimiento sugerido, creación en ventana emergente y recepción directa al stock",
        "src": "assets/restaurante-siglo-xxi/rest-proveedores.png?v=20261217v2"
      },
      {
        "label": "Finanzas",
        "caption": "Resumen financiero (Rol Finanzas) · Utilidad diaria, mensual e histórica, balance visual de ingresos vs. egresos y detalle",
        "src": "assets/restaurante-siglo-xxi/rest-finanzas.png?v=20261217v2"
      },
      {
        "label": "Centro de Ayuda",
        "caption": "Centro de Ayuda integrado · Guía rápida por rol para que cada usuario del restaurante sepa cómo operar su módulo",
        "src": "assets/restaurante-siglo-xxi/rest-ayuda.png?v=20261217v2"
      }
    ]
  },
  "perico": {
    "meta": "05 / 08 · COMERCIO WEB",
    "title": "Don Perico",
    "summary": "Sistema completo pensado para modernizar un minimarket de barrio conectando su tienda online con la operación interna. Los clientes pueden revisar ofertas, armar su carrito y reservar pedidos para retirar en tienda; el equipo prepara los paquetes con una lista interactiva y procesa las ventas en caja. Al finalizar cada compra, el sistema aplica automáticamente los descuentos vigentes, actualiza el inventario y genera la boleta en PDF al instante, además de ofrecer control de proveedores, personal y reportes en PDF y Excel.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Inicio",
        "caption": "Tienda · Portada con banner promocional, buscador integrado y navegación por categorías",
        "src": "assets/don-perico/dp-01-inicio.png?v=20261217"
      },
      {
        "label": "Ofertas",
        "caption": "Sección de ofertas · Descuentos activos con precio tachado, precio oferta y etiquetas de porcentaje",
        "src": "assets/don-perico/dp-ofertas.png?v=20261217"
      },
      {
        "label": "Carrito",
        "caption": "Carrito lateral · Selección de productos, controles de cantidad y total estimado para reservar",
        "src": "assets/don-perico/dp-02-carrito.png?v=20261217"
      },
      {
        "label": "Perfil Cliente",
        "caption": "Perfil del cliente · Datos personales editables en ventana emergente e historial de reservas activas",
        "src": "assets/don-perico/dp-perfil-cliente.png?v=20261217"
      },
      {
        "label": "Ticket Reserva",
        "caption": "Ticket de reserva · El cliente recibe este ticket con su código de retiro y se envía automáticamente a su correo electrónico",
        "src": "assets/don-perico/dp-05-comprobante-reserva.png?v=20261217"
      },
      {
        "label": "Panel Admin",
        "caption": "Panel de administrador · Indicadores en vivo (reservas, inventario, alertas de stock y ofertas) y acceso a los 10 módulos",
        "src": "assets/don-perico/dp-03-admin.png?v=20261217"
      },
      {
        "label": "Preparar Reserva",
        "caption": "Armado de pedidos · Pantalla emergente interactiva con lista de verificación, barra de progreso y entrega",
        "src": "assets/don-perico/dp-04-preparar-reserva.png?v=20261217"
      },
      {
        "label": "Punto de Venta",
        "caption": "Caja / Punto de venta (POS) · Buscador rápido, alertas de stock, descuentos aplicados automáticamente y carrito en caja",
        "src": "assets/don-perico/dp-06-ventas.png?v=20261217"
      },
      {
        "label": "Agregar Productos",
        "caption": "Ingreso de inventario · Alta de múltiples productos vinculados a proveedor, factura y categoría",
        "src": "assets/don-perico/dp-07-agregar-producto.png?v=20261217"
      },
      {
        "label": "Boleta PDF",
        "caption": "Boleta automática en PDF · Al finalizar una venta se genera automáticamente el documento con correlativo, fecha, detalle, descuentos aplicados y total",
        "src": "assets/don-perico/14-ticket-pdf.webp"
      }
    ]
  },
  "vet": {
    "meta": "06 / 08 · GESTIÓN CLÍNICA",
    "title": "SistemaVet",
    "summary": "Plataforma web diseñada para modernizar la operación de clínicas veterinarias que llevaban sus registros en papel u hojas de cálculo, centralizando toda la información con acceso controlado por rol. Cada integrante del equipo —Administración, Recepción, Veterinario, Farmacia y Laboratorio— ingresa únicamente a las pantallas que le corresponden según su cargo. Conecta el registro de tutores y mascotas, la agenda de citas y turnos, y el historial clínico persistente con la entrega de recetas en farmacia (descontando el stock automáticamente) y la carga de resultados de laboratorio directo a la ficha del paciente.",
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "PHPUnit"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Panel",
        "caption": "Panel de administración · Indicadores clínicos, accesos por área y gestión de usuarios por rol",
        "src": "assets/sistemavet/vet-panel.png?v=20261217"
      },
      {
        "label": "Consulta",
        "caption": "Consulta veterinaria · Ficha del paciente, agenda de citas e historial clínico integrado",
        "src": "assets/sistemavet/vet-consulta.png?v=20261217"
      },
      {
        "label": "Farmacia",
        "caption": "Farmacia veterinaria · Dispensación de recetas con descuento de stock y alertas de reposición",
        "src": "assets/sistemavet/vet-farmacia.png?v=20261217"
      },
      {
        "label": "Laboratorio",
        "caption": "Laboratorio · Órdenes de exámenes, programación de muestras y carga de resultados",
        "src": "assets/sistemavet/vet-laboratorio.png?v=20261217"
      },
      {
        "label": "Acceso",
        "caption": "Acceso de personal · Inicio de sesión en pantalla dividida con identidad clínica y control de roles",
        "src": "assets/sistemavet/vet-login.png?v=20261217"
      }
    ]
  },
  "cesfam": {
    "meta": "07 / 08 · INTELIGENCIA DE NEGOCIOS",
    "title": "Gestión inteligente CESFAM",
    "summary": "Panel de análisis creado junto a Felipe Cid para ayudar a los equipos directivos de un CESFAM a detectar problemas antes de que afecten a los pacientes (trabajado con datos simulados). Permite comparar áreas y meses en segundos, visualizar tasas de inasistencia y tiempos de espera, identificar medicamentos o insumos por debajo del mínimo y priorizar situaciones críticas con acciones concretas sugeridas.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "Canvas"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Resumen",
        "caption": "Resumen ejecutivo · Indicadores generales de atenciones, esperas y cumplimiento por área",
        "src": "assets/cesfam/cesfam-resumen.png?v=20261217"
      },
      {
        "label": "Seguimiento",
        "caption": "Seguimiento operativo · Quiebres de stock, comparativa mensual y alertas priorizadas",
        "src": "assets/cesfam/cesfam-seguimiento.png?v=20261217"
      },
      {
        "label": "Centro de Datos",
        "caption": "Centro de Gestión de Datos · Vista por pestañas (Insumos, Atenciones y Situaciones) con barras de stock, alertas automáticas y editor lateral en vivo",
        "src": "assets/cesfam/cesfam-insumos.png?v=20261217"
      },
      {
        "label": "Acceso",
        "caption": "Acceso · Pantalla de inicio de sesión del panel operativo",
        "src": "assets/cesfam/cesfam-acceso.png?v=20261217"
      }
    ]
  }
};
