// Ola con Claude. Recibe el resumen del ciclo y la conversación, y devuelve texto en directo.
// No se guarda ni se registra ningún mensaje.
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM } from './public/js/assistant.js';

export function validate(b) {
  const ok = typeof b?.context === 'string' && b.context.length <= 4000 && Array.isArray(b.messages) && b.messages.length > 0 && b.messages.length <= 21
    && b.messages.every((m, i) => m && m.role === (i % 2 ? 'assistant' : 'user') && typeof m.content === 'string' && m.content.trim() && m.content.length <= 3000)
    && b.messages.at(-1).role === 'user';
  return ok ? { context: b.context, messages: b.messages.map(({ role, content }) => ({ role, content })) } : null;
}

export function createAI(client = new Anthropic()) {
  return async function* ask({ context, messages }, signal) {
    const [first, ...rest] = messages;
    const stream = client.beta.messages.stream({
      model: 'claude-opus-5-6',
      max_tokens: 8000,
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      messages: [{ role: 'user', content: `<resumen>\n${context}\n</resumen>\n\n${first.content}` }, ...rest],
    }, { signal });
    for await (const e of stream) if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') yield { text: e.delta.text };
    const end = await stream.finalMessage();
    if (end.stop_reason === 'refusal') yield { error: 'No puedo ayudarte con eso. Prueba a preguntarlo de otra forma o consúltalo con una profesional.' };
  };
}
export function explain(e) {
  if (e instanceof Anthropic.AuthenticationError) return 'La IA no está bien configurada en el servidor.';
  if (e instanceof Anthropic.RateLimitError) return 'Hay muchas consultas ahora mismo. Espera un momento.';
  if (e instanceof Anthropic.APIConnectionError) return 'No hay conexión con la IA. Inténtalo de nuevo.';
  return 'La IA no ha podido responder. Inténtalo de nuevo.';
}
