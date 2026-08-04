👤 Integrante 1 (Rama: feature/frontend)
Objetivo: Crear la estructura y el diseño visual de la página.
Archivos a crear/modificar: index.html y styles.css
Instrucción para pedirle a la IA en VS Code:
"Crea el código para una página web usando exclusivamente HTML y CSS:
En HTML: Crea la interfaz con un título, una caja de texto (<textarea>) para escribir la reseña, un botón de 'Analizar' y un contenedor con 3 secciones vacías donde se mostrarán el sentimiento, el motivo y la respuesta sugerida.
En CSS: Dale un diseño moderno, limpio y responsive con colores adecuados para las tarjetas de resultados."
👤 Integrante 2 (Rama: feature/analisis)
Objetivo: Crear la lógica en JavaScript para clasificar el sentimiento y extraer el motivo.
Archivo a crear/modificar: analisis.js (o dentro de script.js)
Instrucción para pedirle a la IA en VS Code:
"Crea una función en JavaScript llamada analizarResena(textoResena) que se ejecute en el navegador. La función debe enviar un prompt a la API de la IA (como OpenAI/Gemini) para evaluar el texto ingresado y devolver un objeto con dos datos:
sentimiento: estrictamente 'positiva', 'negativa' o 'neutra'.
motivo: un resumen muy corto de la causa principal de la reseña."
👤 Integrante 3 (Rama: feature/respuesta)
Objetivo: Crear la lógica en JavaScript para redactar la respuesta y mostrar todos los datos en la pantalla.
Archivo a crear/modificar: respuesta.js (o dentro de script.js)
Instrucción para pedirle a la IA en VS Code:
"Crea una función en JavaScript llamada generarYMostrarRespuesta(textoResena, sentimiento, motivo) que se ejecute en el navegador. La función debe:
Enviar un prompt a la API de la IA para redactar un mensaje profesional de atención al cliente adecuado según el sentimiento y el motivo.
Manipular el DOM en JavaScript para insertar el sentimiento, el motivo y la respuesta generada dentro del HTML y mostrarlos en la pantalla."










Aquí tienes la tabla de documentación de iteraciones basada exactamente en las tareas definidas para los 3 integrantes del equipo, siguiendo el ciclo completo de planificación, prompt y revisión solicitado:
Registro de Iteraciones del Proyecto
Iteración / Integrante
Parte del desarrollo
Planeación previa (¿Qué se necesita?)
Prompt enviado a la IA
Revisión y Validación (¿Qué se comprobó?)
Iteración 1

(Integrante 1)
Estructura y diseño visual de la interfaz (index.html y styles.css)
Definir la maquetación HTML con un área de texto, botón y contenedores de resultado. Asegurar un diseño visual CSS limpio y responsivo.
"Crea el código para una página web usando exclusivamente HTML y CSS: En HTML crea la interfaz con un título, una caja de texto (<textarea>) para escribir la reseña, un botón de 'Analizar' y un contenedor con 3 secciones vacías donde se mostrarán el sentimiento, el motivo y la respuesta sugerida. En CSS dale un diseño moderno, limpio y responsive con colores adecuados para las tarjetas de resultados."
Se verificó que el HTML renderice correctamente el <textarea>, el botón y los contenedores receptores. Se comprobó en el navegador que el estilo CSS sea responsivo y adaptado a diferentes tamaños de pantalla.
Iteración 2

(Integrante 2)
Lógica de análisis de sentimiento y extracción de motivo (analisis.js)
Diseñar la función en JavaScript que envíe el texto de la reseña a la API de la IA y retorne un objeto procesable con los campos clave.
"Crea una función en JavaScript llamada analizarResena(textoResena) que se ejecute en el navegador. La función debe enviar un prompt a la API de la IA (como OpenAI/Gemini) para evaluar el texto ingresado y devolver un objeto con dos datos: 1. sentimiento: estrictamente 'positiva', 'negativa' o 'neutra'. 2. motivo: un resumen muy corto de la causa principal de la reseña."
Se validó que la función maneje correctamente la promesa de la API y que el formato de retorno contenga estrictamente una de las tres opciones de sentimiento válidas junto con una síntesis breve del motivo.
Iteración 3

(Integrante 3)
Generación de respuesta y manipulación del DOM (respuesta.js)
Diseñar la función que redacte una respuesta personalizada mediante IA e integre dinámicamente todos los datos resultantes en el HTML visible.
"Crea una función en JavaScript llamada generarYMostrarRespuesta(textoResena, sentimiento, motivo) que se ejecute en el navegador. La función debe: 1. Enviar un prompt a la API de la IA para redactar un mensaje profesional de atención al cliente adecuado según el sentimiento y el motivo. 2. Manipular el DOM en JavaScript para insertar el sentimiento, el motivo y la respuesta generada dentro del HTML y mostrarlos en la pantalla."
Se revisó que el texto generado sea coherente con el sentimiento/motivo recibido y que la actualización del DOM renderice correctamente la información en los contenedores correspondientes sin errores de JS.


