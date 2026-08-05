/**
 * analisis.js
 *
 * Función que se ejecuta en el navegador: envía una reseña a la API de un
 * modelo de IA (OpenAI, Gemini, Claude, etc.) y devuelve su análisis.
 *
 * Cómo usarla:
 *   const resultado = await analizarResena("El producto llegó dañado...");
 *   console.log(resultado); // { sentimiento: "negativa", motivo: "..." }
 *
 * IMPORTANTE: nunca pongas tu API key directamente en un archivo JS que
 * corre en el navegador (cualquiera que abra la página la puede robar
 * mirando el código fuente). Lo correcto en un proyecto real es tener un
 * backend propio que reciba la reseña, guarde la key ahí, y llame a la IA.
 * Para esta práctica se deja la key como variable configurable, pensada
 * para pruebas locales.
 */

// --- Configuración ---
const API_KEY = "TU_API_KEY_AQUI"; // reemplaza con tu key (solo para pruebas locales)
const API_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = "gpt-4o-mini";

/**
 * Analiza una reseña de cliente y devuelve su sentimiento y motivo.
 * @param {string} textoResena - El texto de la reseña a analizar.
 * @returns {Promise<{sentimiento: string, motivo: string}>}
 */
async function analizarResena(textoResena) {
  // 1. Definimos el prompt con contexto claro y formato de salida exacto
  const prompt = `
Eres un asistente de atención al cliente de un e-commerce.
Analiza la siguiente reseña de un cliente y responde SOLO con un JSON,
sin texto adicional antes ni después, con esta estructura exacta:

{
  "sentimiento": "positiva" | "negativa" | "neutra",
  "motivo": "resumen muy corto (máximo 10 palabras) de la causa principal"
}

Reseña del cliente: "${textoResena}"
`.trim();

  try {
    // 2. Llamamos a la API del modelo
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error de la API: ${response.status}`);
    }

    const data = await response.json();

    // 3. Extraemos el texto de la respuesta del modelo
    const textoRespuesta = data.choices[0].message.content.trim();

    // 4. Convertimos ese texto (que debe ser un JSON) en un objeto real
    const resultado = JSON.parse(textoRespuesta);

    return {
      sentimiento: resultado.sentimiento,
      motivo: resultado.motivo,
    };
  } catch (error) {
    console.error("Error al analizar la reseña:", error);
    // Si algo falla (red, formato inesperado, etc.) devolvemos un valor seguro
    return { sentimiento: "neutra", motivo: "No se pudo analizar la reseña." };
  }
}