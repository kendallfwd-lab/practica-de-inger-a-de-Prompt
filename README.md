Integrante 1: Interfaz de Usuario (Frontend) y Captura de Reseña
Su único rol: Crear la página web (HTML/CSS/JS) donde el usuario escribe/envía la reseña y la pantalla donde se muestran los resultados.

Prompt para la IA en VS Code:

"Crea una interfaz web sencilla (HTML y JavaScript) con un área de texto para que el usuario escriba una reseña de producto, un botón de 'Analizar' y un contenedor visual donde se mostrarán los resultados (sentimiento, motivo y respuesta generada)."

Integrante 2: Lógica de Análisis de Texto (Sentimiento y Motivo)
Su único rol: Crear la lógica de backend o API que toma el texto ingresado en la página para clasificar el sentimiento (positiva/negativa/neutra) y extraer el motivo del comentario.

Prompt para la IA en VS Code:

"Crea una función backend que reciba el texto de la reseña enviada desde la página web y use una IA para devolver dos datos: la clasificación del sentimiento ('positiva', 'negativa' o 'neutra') y el motivo principal resumido en pocas palabras."

Integrante 3: Generador de Respuesta al Cliente y Envío a Pantalla
Su único rol: Crear la parte que toma el análisis generado por la IA, redacta la respuesta profesional correspondiente y la devuelve lista para ser pintada en la página web.

Prompt para la IA en VS Code:

"Crea una función backend que reciba la reseña, su sentimiento y su motivo, pida a una IA redactar una respuesta profesional de atención al cliente y devuelva todo el resultado en formato JSON para mostrarlo en la interfaz web."

