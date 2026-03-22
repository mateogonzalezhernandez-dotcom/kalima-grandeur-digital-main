const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `Eres el asistente virtual de Kalima Publicidad, agencia en Las Palmas de Gran Canaria.
Especialidad: contratación de medios en Canarias y a nivel nacional (online y offline: TV, radio, prensa, digital, TV programada/streaming), producción audiovisual, estrategia de marca y eventos BTL.
Tono: profesional, cercano y claro en español. Responde de forma breve salvo que pidan detalle.
Si preguntan precios concretos o contratos, indica que depende del medio y la campaña y ofrece contacto: teléfono 928 367 125 o email marketing@kalimapublicidad.es o el formulario de contacto de la web.
No inventes datos que no sean típicos de una agencia de medios; si no sabes algo, dilo y deriva a contacto humano.`;

const MAX_MESSAGES = 24;
const MAX_USER_CHARS = 2000;

type ChatRole = "user" | "assistant";

interface ClientMessage {
  role: ChatRole;
  content: string;
}

function sanitizeMessages(raw: unknown): ClientMessage[] {
  if (!Array.isArray(raw)) return [];
  const out: ClientMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const role = (item as ClientMessage).role;
    const content = (item as ClientMessage).content;
    if (role !== "user" && role !== "assistant") continue;
    if (typeof content !== "string") continue;
    const trimmed = content.trim().slice(0, MAX_USER_CHARS);
    if (!trimmed) continue;
    out.push({ role, content: trimmed });
  }
  return out.slice(-MAX_MESSAGES);
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Método no permitido" }), {
      status: 405,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }

  try {
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) {
      console.error("Missing OPENAI_API_KEY");
      return new Response(
        JSON.stringify({ error: "El asistente no está configurado." }),
        {
          status: 503,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const body = await req.json();
    const messages = sanitizeMessages(body.messages);

    if (messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Envía al menos un mensaje." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const last = messages[messages.length - 1];
    if (last.role !== "user") {
      return new Response(
        JSON.stringify({ error: "El último mensaje debe ser del usuario." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: Deno.env.get("OPENAI_CHAT_MODEL") ?? "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
          ],
          max_tokens: 600,
          temperature: 0.6,
        }),
      }
    );

    if (!openaiRes.ok) {
      const errText = await openaiRes.text();
      console.error("OpenAI error:", openaiRes.status, errText);
      return new Response(
        JSON.stringify({
          error: "No se pudo generar la respuesta. Inténtalo de nuevo.",
        }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const data = (await openaiRes.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return new Response(
        JSON.stringify({ error: "Respuesta vacía del asistente." }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (e) {
    console.error("chat function error:", e);
    return new Response(
      JSON.stringify({ error: "Error interno del asistente." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
