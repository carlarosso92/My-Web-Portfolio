# Portafolio de Carla Rosso

Abre `index.html` en el navegador. Si recibiste un ZIP, extrae primero la carpeta completa. Las fuentes y los estilos están incluidos. Para regenerar las utilidades de Tailwind después de cambiar clases, ejecuta desde esta carpeta `npx tailwindcss@3.4.17 -c tailwind.config.cjs -o css/tailwind.css --minify`.

## Dónde editar

| Contenido | Archivo |
| --- | --- |
| Portada, orden de las tarjetas, perfil y contacto | `index.html` |
| Estilos propios y adaptación a pantallas | `css/styles.css` |
| Colores y fuentes de Tailwind | `tailwind.config.cjs` |
| Fichas, etiquetas y orden de las capturas | `js/datos/proyectos.js` |
| Imágenes | `assets/<proyecto>/` |
| Datos del informe de precios | `js/datos/precios.js` |
| Filtros y visualización de precios | `js/canasta.js` |
| Vista interactiva de QueryQuest | `js/queryquest.js` |
| Menú móvil y aparición de secciones | `js/navegacion.js` |
| Ventanas de proyectos y selector de capturas | `js/galeria.js` |
| Mapa estelar | `js/constelaciones.js` |

Para cambiar una captura, sustituye el PNG conservando el nombre. Si cambias su ruta, actualiza también la entrada en `js/datos/proyectos.js`. Mantén el orden de los scripts al final de `index.html` para cargar los datos antes de las funciones que los usan.

## Visor de capturas

Pulsa una captura para verla a pantalla completa. Un clic alterna entre el encuadre completo y el doble de tamaño. También puedes usar la rueda, los botones + y −, o dos dedos. Arrastra para mover la imagen ampliada. Las flechas cambian de captura, 0 restablece la escala y Escape vuelve al proyecto.

El visor está en `js/visor.js` y `css/visor.css`. Los punteros de escritorio se guardan en `assets/cursor-lila.svg` y `assets/cursor-rosa.svg`.
