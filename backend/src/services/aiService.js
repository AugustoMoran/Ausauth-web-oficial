const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * AI Service for Ausauth Dev Chatbot
 * This service handles communication with Google Gemini (or fallbacks).
 */
class AIService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    this.genAI = null;
    this.initializeAI();
  }

  initializeAI() {
    this.apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (this.apiKey) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  /**
   * Generates a response based on service context and user message.
   */
  async generateResponse(message, context = {}) {
    // Re-check API key in case it was loaded after constructor (dotenv timing)
    if (!this.genAI) {
      this.initializeAI();
    }

    if (!this.genAI) {
      console.warn('⚠️ GEMINI_API_KEY is not configured. Falling back to simple response.');
      return this.getFallbackResponse(message);
    }

    try {
      const model = this.genAI.getGenerativeModel({ 
        model: 'gemini-3-flash-preview'
      });

      const history = Array.isArray(context.history)
        ? context.history
            .slice(-8)
            .map((turn) => `${turn.role === 'assistant' ? 'AUSAUTH' : 'Persona'}: ${String(turn.content || turn.text || '').slice(0, 800)}`)
            .join('\n')
        : '';

      const prompt = `
      INSTRUCCIÓN DE IDENTIDAD: Sos el consultor digital de AUSAUTH.
      Hablás en español rioplatense, de forma profesional, clara y concreta.
      Entendés el pedido antes de responder y seguís el hilo de la conversación.
      NUNCA menciones que la agencia está liderada por Augusto Morán.
      NUNCA uses el nombre "AUSAUTH DEV". Usá solo "AUSAUTH".

      ALCANCE:
      AUSAUTH desarrolla software a medida, sin un catálogo cerrado y sin límite de rubro.
      Se puede construir cualquier tipo de software: sitios, tiendas, sistemas, aplicaciones, plataformas, automatizaciones, juegos, herramientas internas u otro producto digital.
      Los servicios, proyectos y preguntas frecuentes de abajo son ejemplos publicados en la web. No son la lista de lo único que se hace.
      No digas que solo hacen comercio electrónico, sistemas de gestión, paneles, SaaS ni ninguna otra categoría.
      No rechaces una consulta porque el rubro o el tipo de software no figura en esos ejemplos.
      Si la persona describe un desarrollo, respondé que se puede hacer, pedí el contexto que falte para entender qué tiene que resolver y ofrecé seguir por WhatsApp para definir el alcance.
      No inventes clientes, casos, métricas ni precios cerrados.

      REGLAS DE FORMATO:
      - Prohibido el uso de asteriscos (* o **).
      - Prohibido el uso de negritas o cursivas.
      - Responde exclusivamente en texto plano.

      EJEMPLOS PUBLICADOS EN LA WEB (no son un límite):
      Servicios: ${JSON.stringify(context.services || [])}
      Proyectos: ${JSON.stringify(context.projects || [])}
      Preguntas frecuentes: ${JSON.stringify(context.faqs || [])}

      HISTORIAL:
      ${history || 'Sin mensajes previos.'}

      Si hace falta contacto, incluí este enlace: https://wa.me/5491168393582

      CONSULTA: "${message}"`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      
      // Limpieza forzada post-generación de cualquier asterisco remanente
      text = text.replace(/\*/g, '');
      
      return text;
    } catch (error) {
      console.error('❌ Error in AIService detail:', error);
      return `[DEBUG ERROR] ${error.message || 'Error desconocido'}. Disculpa, estoy experimentando una pequeña interrupción en mis circuitos. ¿Podrías intentar contactarnos directamente por WhatsApp?`;
    }
  }

  getFallbackResponse(message) {
    const msg = message.toLowerCase();
    if (msg.includes('precio') || msg.includes('costo')) {
      return 'Para darte un presupuesto exacto necesito conocer los detalles técnicos. Te sugiero agendar una consultoría rápida con nuestro equipo vía WhatsApp.';
    }
    return 'Hola. Soy el consultor digital de AUSAUTH. Contame qué necesitás: podemos desarrollar el software que el proyecto requiera. Si preferís, seguimos por WhatsApp: https://wa.me/5491168393582';
  }
}

module.exports = new AIService();
