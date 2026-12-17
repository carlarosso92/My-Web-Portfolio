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
        "label": "Historial",
        "caption": "Historial de intentos · Registro de consultas enviadas y resultados obtenidos por misión",
        "src": "assets/queryquest/query-4.webp"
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
    "summary": "Migrado a Laravel con autenticación y middleware por rol, precios validados en servidor y pruebas automatizadas en PHPUnit. El cliente arma su pedido desde la carta digital; cocina gestiona la cola FIFO y descuenta automáticamente los ingredientes según cada receta al marcar un pedido listo; bodega controla stock, recetas y reposición a proveedores; administración gestiona usuarios, mesas y productos; y finanzas consolida ingresos, egresos y utilidad por periodo.",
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
    "summary": "Sistema integral de comercio y gestión interna diseñado a partir de levantamiento de requisitos y modelado UML, con accesos diferenciados para Cliente, Empleado y Administrador. La tienda ofrece portada de ofertas, catálogo filtrable por categorías y subcategorías y reservas online; empleados operan punto de venta con descuentos, gestión de reservas y devoluciones; y administración controla inventario con código de barras, categorías, proveedores, personal y reportes en PDF y Excel.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript"
    ],
    "cover": 0,
    "screens": [
      {
        "label": "Inicio",
        "caption": "Tienda · Portada con carrusel de ofertas, buscador y productos destacados",
        "src": "assets/don-perico/01-inicio.webp"
      },
      {
        "label": "Catálogo",
        "caption": "Tienda · Catálogo con filtros por categoría y subcategoría y carrito de reservas",
        "src": "assets/don-perico/02-catalogo.webp"
      },
      {
        "label": "Perfil",
        "caption": "Cliente · Edición de datos personales e historial de reservas activas",
        "src": "assets/don-perico/13-perfil.webp"
      },
      {
        "label": "Empleado",
        "caption": "Panel de empleado · Accesos operativos del cajero a ventas, reservas, devoluciones e inventario",
        "src": "assets/don-perico/03-empleado.webp"
      },
      {
        "label": "Ventas",
        "caption": "Punto de venta · Buscador de productos, descuentos aplicados y carrito para procesar boleta",
        "src": "assets/don-perico/04-ventas.webp"
      },
      {
        "label": "Reservas",
        "caption": "Gestión de reservas · Pedidos online con horario de retiro, detalle y procesamiento o anulación",
        "src": "assets/don-perico/05-reservas.webp"
      },
      {
        "label": "Devoluciones",
        "caption": "Devoluciones · Registro y seguimiento de montos devueltos, motivo y tipo de devolución",
        "src": "assets/don-perico/06-devoluciones.webp"
      },
      {
        "label": "Admin",
        "caption": "Panel de administrador · Centro de control con acceso a los 10 módulos del negocio",
        "src": "assets/don-perico/07-admin.webp"
      },
      {
        "label": "Inventario",
        "caption": "Inventario · Gestión de productos con código de barras, categoría, stock y proveedor",
        "src": "assets/don-perico/08-inventario.webp"
      },
      {
        "label": "Categorías",
        "caption": "Categorías · Administración de categorías y subcategorías del catálogo",
        "src": "assets/don-perico/09-categorias.webp"
      },
      {
        "label": "Proveedores",
        "caption": "Proveedores · Directorio de proveedores, datos de contacto y control de pagos",
        "src": "assets/don-perico/10-proveedores.webp"
      },
      {
        "label": "Usuarios",
        "caption": "Gestión de empleados · Administración de personal interno, cargos y sueldos",
        "src": "assets/don-perico/11-empleados.webp"
      },
      {
        "label": "Informes",
        "caption": "Reportes · Exportación de informes en PDF y Excel para ventas, inventario, proveedores y devoluciones",
        "src": "assets/don-perico/12-informes.webp"
      },
      {
        "label": "Ticket PDF",
        "caption": "Comprobante PDF · Ticket de venta generado dinámicamente con Dompdf, detalle de productos y total",
        "src": "assets/don-perico/14-ticket-pdf.webp"
      }
    ]
  },
  "vet": {
    "meta": "06 / 08 · GESTIÓN CLÍNICA",
    "title": "SistemaVet",
    "summary": "Migrado a Laravel con autenticación, middleware por rol (Administrador, Recepcionista, Veterinario, Farmacéutico y Laboratorio) y pruebas automatizadas en PHPUnit. Conecta la agenda de recepción y ficha clínica del paciente con la emisión y dispensación atómica de recetas en farmacia (con descuento de stock e historial de movimientos) y el ciclo de órdenes de exámenes en laboratorio.",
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
        "src": "assets/sistemavet/panel.webp"
      },
      {
        "label": "Consulta",
        "caption": "Consulta veterinaria · Ficha del paciente, agenda de citas e historial clínico integrado",
        "src": "assets/sistemavet/consulta.webp"
      },
      {
        "label": "Farmacia",
        "caption": "Farmacia veterinaria · Dispensación de recetas con descuento de stock y alertas de reposición",
        "src": "assets/sistemavet/farmacia.webp"
      },
      {
        "label": "Laboratorio",
        "caption": "Laboratorio · Órdenes de exámenes, programación de muestras y carga de resultados",
        "src": "assets/sistemavet/laboratorio.webp"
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
        "src": "assets/cesfam/cesfam-0.webp"
      },
      {
        "label": "Seguimiento",
        "caption": "Seguimiento operativo · Alertas activas y acciones sugeridas por área",
        "src": "assets/cesfam/cesfam-1.webp"
      },
      {
        "label": "Atenciones",
        "caption": "Atenciones · Evolución mensual, tiempos de espera y tasas de inasistencia",
        "src": "assets/cesfam/cesfam-2.webp"
      },
      {
        "label": "Insumos",
        "caption": "Insumos · Control de inventario y detección de stock bajo el mínimo",
        "src": "assets/cesfam/cesfam-3.webp"
      },
      {
        "label": "Situaciones",
        "caption": "Situaciones críticas · Consolidado de incidencias que requieren gestión",
        "src": "assets/cesfam/cesfam-4.webp"
      },
      {
        "label": "Acceso",
        "caption": "Acceso · Pantalla de inicio de sesión del panel operativo",
        "src": "assets/cesfam/cesfam-5.webp"
      },
      {
        "label": "Móvil",
        "caption": "Vista móvil · Adaptación responsiva del tablero para consulta en terreno",
        "src": "assets/cesfam/cesfam-6.webp"
      }
    ]
  }
};
