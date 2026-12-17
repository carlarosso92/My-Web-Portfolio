const projectDetails = {
  "queryquest": {
    "meta": "01 / 08 · EDUCACIÓN INTERACTIVA",
    "title": "QueryQuest",
    "summary": "Aventura educativa desarrollada junto a Felipe Cid para practicar SQL en 30 misiones distribuidas en tres regiones. El estudiante escribe consultas, revisa su historial de intentos y recibe retroalimentación inmediata hasta obtener una constancia de finalización. Incluye un panel docente para seguir el avance del curso y revisar las soluciones de cada estudiante.",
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
        "caption": "Campamento · Hub principal del estudiante con acceso al mapa, avance y perfil",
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
        "caption": "Editor SQL · Resolución de la misión 30 con ejecución de consultas y feedback inmediato",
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
    "summary": "El Museo Urbano del Mayaca permite explorar la biodiversidad y los ocho sectores del humedal entre Quillota y La Cruz. Las capturas corresponden al entorno de QA del proyecto colaborativo de AIEP Valparaíso, consultado el 15 de diciembre de 2026.",
    "externalLink": {
      "label": "Ver sitio QA ↗",
      "url": "https://mum-front-qa.pages.dev/"
    },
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
        "caption": "Catálogo de aves · Fichas de especies registradas en el humedal Mayaca (entorno QA)"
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
        "caption": "Vista móvil · Validación QA de lugares y navegación responsiva en teléfono"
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
    "summary": "Automatización de consulta de precios a partir de una lista de compras. Python y Selenium buscan los productos y filtran coincidencias por descripción; SQL Server almacena marca, descripción y precio para calcular mínimos, promedios y máximos; finalmente, el script genera el libro de Excel y lo envía por correo.",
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
        "caption": "Precios recolectados · Scraping con Selenium y registro filtrado en SQL Server",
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
    "summary": "Evolución web de la aplicación de escritorio, construida en Python y Flask con persistencia en SQLite. Permite explorar el catálogo y leer reseñas como visitante; las cuentas registradas pueden organizar favoritas, vistas y pendientes, además de publicar y editar sus propias reseñas. Incorpora un panel de administración para gestionar películas, afiches, géneros, dirección y reparto. Collage de acceso por Carla Rosso; lentes y personaje de popcorn por Felipe Cid.",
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
        "caption": "Vista móvil · Adaptación responsiva del catálogo y reseñas en pantalla pequeña",
        "src": "assets/cineteca/cine-5.webp"
      }
    ]
  },
  "siglo": {
    "meta": "04 / 08 · GESTIÓN WEB",
    "title": "Restaurante Siglo XXI",
    "summary": "Desarrollado en Laravel con autenticación y middleware por rol, precios validados en servidor y pruebas automatizadas en PHPUnit. El cliente arma su pedido desde la carta digital; cocina gestiona la cola FIFO y descuenta automáticamente los ingredientes según cada receta al marcar un pedido listo; bodega controla stock, recetas y reposición a proveedores; administración gestiona usuarios, mesas y productos; y finanzas consolida ingresos, egresos y utilidad por periodo.",
    "stack": [
      "Laravel",
      "PHP",
      "MySQL",
      "PHPUnit"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Carta",
        "caption": "Carta digital · Selección de mesa, carrito en sesión y precios validados en servidor",
        "src": "assets/restaurante-siglo-xxi/carta.webp"
      },
      {
        "label": "Cocina",
        "caption": "Monitor de cocina · Cola FIFO con descuento automático de stock por receta",
        "src": "assets/restaurante-siglo-xxi/cocina.webp"
      },
      {
        "label": "Bodega",
        "caption": "Bodega e inventario · Control de insumos y alertas de stock bajo el mínimo",
        "src": "assets/restaurante-siglo-xxi/bodega.webp"
      },
      {
        "label": "Recetas",
        "caption": "Gestión de recetas · Ingredientes y cantidades vinculadas a cada plato",
        "src": "assets/restaurante-siglo-xxi/recetas.webp"
      },
      {
        "label": "Proveedores",
        "caption": "Pedidos a proveedores · Órdenes con ítems y reposición automática al recibir",
        "src": "assets/restaurante-siglo-xxi/proveedores.webp"
      },
      {
        "label": "Finanzas",
        "caption": "Resumen financiero · Ingresos, egresos, utilidad neta y filtro por periodo",
        "src": "assets/restaurante-siglo-xxi/finanzas.webp"
      },
      {
        "label": "Admin",
        "caption": "Panel de administración · Gestión de usuarios, roles, mesas y carta",
        "src": "assets/restaurante-siglo-xxi/admin.webp"
      }
    ]
  },
  "perico": {
    "meta": "05 / 08 · COMERCIO WEB",
    "title": "Don Perico",
    "summary": "Sistema integral de comercio y gestión interna diseñado a partir de levantamiento de requisitos y modelado UML, con accesos diferenciados para Cliente, Empleado y Administrador. La tienda ofrece portada de ofertas, catálogo filtrable por categorías y subcategorías y reservas online; al finalizar una venta o reserva, el sistema automatiza el cálculo de descuentos vigentes, la actualización de stock y la generación inmediata de la boleta/comprobante en PDF con Dompdf. Administración controla además inventario con código de barras, ingreso de productos vinculados a factura de proveedor, personal y reportes en PDF y Excel.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Inicio y Ofertas",
        "caption": "Tienda · Portada con banner promocional, buscador integrado y sección de ofertas destacadas",
        "src": "assets/don-perico/dp-01-inicio.png"
      },
      {
        "label": "Carrito",
        "caption": "Carrito lateral · Gestión de productos seleccionados, controles de cantidad y total para reservar",
        "src": "assets/don-perico/dp-02-carrito.png"
      },
      {
        "label": "Panel Admin",
        "caption": "Panel de administrador · KPIs en vivo (reservas, inventario, alertas de stock y ofertas) y acceso a los 10 módulos",
        "src": "assets/don-perico/dp-03-admin.png"
      },
      {
        "label": "Preparar Reserva",
        "caption": "Armado de pedidos · Pantalla emergente interactiva con checklist, barra de progreso y cierre de entrega",
        "src": "assets/don-perico/dp-04-preparar-reserva.png"
      },
      {
        "label": "Comprobante",
        "caption": "Comprobante de reserva · Ticket imprimible con código de retiro, detalle de productos y total CLP",
        "src": "assets/don-perico/dp-05-comprobante-reserva.png"
      },
      {
        "label": "Punto de Venta",
        "caption": "Caja / POS · Buscador rápido, alertas de stock, descuentos aplicados automáticamente y carrito en caja",
        "src": "assets/don-perico/dp-06-ventas.png"
      },
      {
        "label": "Agregar Productos",
        "caption": "Ingreso de inventario · Alta de múltiples productos vinculados a proveedor, factura y categoría",
        "src": "assets/don-perico/dp-07-agregar-producto.png"
      },
      {
        "label": "Boleta PDF",
        "caption": "Boleta automática en PDF · Al finalizar una venta se genera automáticamente con Dompdf el comprobante con correlativo, fecha, detalle de ítems, descuentos aplicados y total",
        "src": "assets/don-perico/14-ticket-pdf.webp"
      }
    ]
  },
  "vet": {
    "meta": "06 / 08 · GESTIÓN CLÍNICA",
    "title": "SistemaVet",
    "summary": "Desarrollado en Laravel con autenticación, middleware por rol (Administrador, Recepcionista, Veterinario, Farmacéutico y Laboratorio) y pruebas automatizadas en PHPUnit. Conecta la agenda de recepción y ficha clínica del paciente con la emisión y dispensación atómica de recetas en farmacia (con descuento de stock e historial de movimientos) y el ciclo de órdenes de exámenes en laboratorio.",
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
        "src": "assets/sistemavet/vet-panel.png"
      },
      {
        "label": "Consulta",
        "caption": "Consulta veterinaria · Ficha del paciente, agenda de citas e historial clínico integrado",
        "src": "assets/sistemavet/vet-consulta.png"
      },
      {
        "label": "Farmacia",
        "caption": "Farmacia veterinaria · Dispensación de recetas con descuento de stock y alertas de reposición",
        "src": "assets/sistemavet/vet-farmacia.png"
      },
      {
        "label": "Laboratorio",
        "caption": "Laboratorio · Órdenes de exámenes, programación de muestras y carga de resultados",
        "src": "assets/sistemavet/vet-laboratorio.png"
      },
      {
        "label": "Acceso",
        "caption": "Acceso de personal · Login split-screen con identidad clínica y control de roles",
        "src": "assets/sistemavet/vet-login.png"
      }
    ]
  },
  "cesfam": {
    "meta": "07 / 08 · INTELIGENCIA DE NEGOCIOS",
    "title": "Gestión inteligente CESFAM",
    "summary": "Junto a Felipe Cid desarrollé un panel para analizar la gestión de un centro de salud familiar con datos simulados. Los filtros permiten comparar áreas y meses, revisar inasistencias y tiempos de espera e identificar insumos bajo el nivel mínimo. La vista de seguimiento reúne las situaciones que requieren atención y las acciones sugeridas.",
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
        "caption": "Resumen ejecutivo · Indicadores generales de atenciones, esperas y cumplimiento",
        "src": "assets/cesfam/cesfam-resumen.png"
      },
      {
        "label": "Seguimiento",
        "caption": "Seguimiento operativo · Quiebres de stock, comparativa mensual y alertas priorizadas",
        "src": "assets/cesfam/cesfam-seguimiento.png"
      },
      {
        "label": "Atenciones",
        "caption": "Atenciones · Administración de atenciones, tiempos de espera y tasas de inasistencia",
        "src": "assets/cesfam/cesfam-atenciones.png"
      },
      {
        "label": "Insumos",
        "caption": "Insumos · Control de inventario y detección de stock bajo el mínimo",
        "src": "assets/cesfam/cesfam-insumos.png"
      },
      {
        "label": "Situaciones",
        "caption": "Situaciones críticas · Consolidado de incidencias y acciones sugeridas",
        "src": "assets/cesfam/cesfam-situaciones.png"
      },
      {
        "label": "Acceso",
        "caption": "Acceso · Pantalla de inicio de sesión del panel operativo",
        "src": "assets/cesfam/cesfam-acceso.png"
      }
    ]
  }
};
