/**
 * AgeScan AI - Server for RunPod (or any Node host)
 * Serves the static app + POST /api/analyze (OpenAI Vision)
 * Env: OPENAI_API_KEY, PORT (Render/heroku set PORT automatically)
 */

const path = require('path');
const express = require('express');

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const PROMPTS = {
  fr: `Tu es un assistant ludique qui analyse des photos de personnes. À partir de cette image, réponds UNIQUEMENT avec un objet JSON valide (pas de texte avant ou après) avec exactement ces clés :
- "age" : âge apparent estimé en années, format "X ans" (ex: "34 ans")
- "vibe" : 2 ou 3 mots décrivant l'énergie / la vibe (ex: "confiant, calme")
- "style" : style générationnel en 2-3 mots (ex: "urbain décontracté")
- "impression" : première impression en quelques mots (ex: "accessible et sûr de lui")
- "summary" : une phrase courte résumant l'ensemble (ton léger, divertissant)

Réponds uniquement avec le JSON, rien d'autre.`,
  en: `You are a fun assistant that analyzes photos of people. From this image, reply ONLY with a valid JSON object (no text before or after) with exactly these keys:
- "age": estimated apparent age in years, format "X years" (e.g. "34 years")
- "vibe": 2 or 3 words describing the energy/vibe (e.g. "confident, calm")
- "style": generational style in 2-3 words (e.g. "urban casual")
- "impression": first impression in a few words (e.g. "approachable and confident")
- "summary": one short sentence summarizing the whole (light, entertaining tone)

Reply with the JSON only, nothing else.`,
  es: `Eres un asistente divertido que analiza fotos de personas. A partir de esta imagen, responde ÚNICAMENTE con un objeto JSON válido (sin texto antes ni después) con exactamente estas claves:
- "age": edad aparente estimada en años, formato "X años" (ej: "34 años")
- "vibe": 2 o 3 palabras que describan la energía/vibra (ej: "seguro, tranquilo")
- "style": estilo generacional en 2-3 palabras (ej: "urbano casual")
- "impression": primera impresión en pocas palabras (ej: "accesible y confiado")
- "summary": una frase corta que resuma todo (tono ligero, entretenido)

Responde solo con el JSON, nada más.`,
};

function getPrompt(lang) {
  return PROMPTS[lang] || PROMPTS.en;
}

const app = express();
const PORT = Number(process.env.PORT) || 8000;

app.use(express.json({ limit: '25mb' }));
app.use(express.static(path.join(__dirname)));

app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'AI not configured',
      message: 'OPENAI_API_KEY is not set.',
    });
  }

  const { image, lang } = req.body || {};
  if (!image || typeof image !== 'string') {
    return res.status(400).json({ error: 'Missing image (base64 data URL)' });
  }

  const prompt = getPrompt(lang || 'en');
  const payload = {
    model: 'gpt-4o-mini',
    max_tokens: 400,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: image } },
        ],
      },
    ],
  };

  try {
    const resp = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();

    if (!resp.ok) {
      return res.status(resp.status).json({
        error: 'OpenAI API error',
        message: data.error?.message || resp.statusText,
      });
    }

    const raw = data.choices?.[0]?.message?.content?.trim() || '';
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : raw;
    const parsed = JSON.parse(jsonStr);

    res.json({
      age: String(parsed.age ?? '—'),
      vibe: String(parsed.vibe ?? '—'),
      style: String(parsed.style ?? '—'),
      impression: String(parsed.impression ?? '—'),
      summary: String(parsed.summary ?? '—'),
    });
  } catch (err) {
    res.status(500).json({
      error: 'Analysis failed',
      message: err.message || 'Unknown error',
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'AgeScan AI' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AgeScan AI listening on http://0.0.0.0:${PORT}`);
});
