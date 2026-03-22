import { Resend } from "https://esm.sh/resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

interface ContactEmailRequest {
  name: string;
  email: string;
  company?: string;
  message: string;
}

Deno.serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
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
    const { name, email, company, message }: ContactEmailRequest = await req.json();

    // Validate required fields
    if (!name || !email || !message) {
      console.error("Missing required fields:", { name: !!name, email: !!email, message: !!message });
      return new Response(
        JSON.stringify({ error: "Nombre, email y mensaje son requeridos" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format:", email);
      return new Response(
        JSON.stringify({ error: "Formato de email inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
      return new Response(
        JSON.stringify({ error: "Configuración del servidor incompleta" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    if (!resendApiKey) {
      console.error("Missing RESEND_API_KEY");
      return new Response(
        JSON.stringify({ error: "Servicio de correo no configurado" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { error: dbError } = await supabase.from("contact_submissions").insert({
      name: name.trim(),
      email: email.trim(),
      company: company?.trim() || null,
      message: message.trim(),
    });

    if (dbError) {
      console.error("DB insert failed:", dbError);
      return new Response(
        JSON.stringify({ error: "No se pudo registrar el mensaje. Inténtalo más tarde." }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = company?.trim() ? escapeHtml(company.trim()) : "";
    const safeMessageHtml = escapeHtml(message.trim()).replace(/\n/g, "<br>");

    const resend = new Resend(resendApiKey);
    const fromNotify =
      Deno.env.get("RESEND_FROM_NOTIFY") ??
      "Kalima Web <onboarding@resend.dev>";
    const fromConfirm =
      Deno.env.get("RESEND_FROM_CONFIRM") ??
      "Kalima Publicidad <onboarding@resend.dev>";

    console.log("Sending contact email from:", name, email);

    // Send notification email to Kalima
    const { error: notifyErr, data: notifyData } = await resend.emails.send({
      from: fromNotify,
      to: ["marketing@kalimapublicidad.es"],
      subject: `Nuevo contacto web: ${name.trim()}${company?.trim() ? ` - ${company.trim()}` : ""}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #D35400, #E67E22); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #D35400; }
            .message-box { background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #D35400; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">Nuevo mensaje de contacto</h1>
            </div>
            <div class="content">
              <div class="field">
                <span class="label">Nombre:</span> ${safeName}
              </div>
              <div class="field">
                <span class="label">Email:</span> <a href="mailto:${safeEmail}">${safeEmail}</a>
              </div>
              ${safeCompany ? `<div class="field"><span class="label">Empresa:</span> ${safeCompany}</div>` : ""}
              <div class="field">
                <span class="label">Mensaje:</span>
                <div class="message-box">${safeMessageHtml}</div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (notifyErr) {
      console.error("Notification email failed:", notifyErr);
      return new Response(
        JSON.stringify({ error: "No se pudo enviar la notificación. Inténtalo más tarde." }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    console.log("Notification email sent:", notifyData);

    // Send confirmation email to client
    const { error: confirmErr, data: confirmData } = await resend.emails.send({
      from: fromConfirm,
      to: [email.trim()],
      subject: "Hemos recibido tu mensaje - Kalima Publicidad",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #D35400, #E67E22); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">¡Gracias por contactarnos!</h1>
            </div>
            <div class="content">
              <p>Hola <strong>${safeName}</strong>,</p>
              <p>Hemos recibido tu mensaje y nos pondremos en contacto contigo en menos de 24 horas.</p>
              <p>Mientras tanto, puedes seguirnos en nuestras redes sociales para ver nuestros últimos proyectos.</p>
              <p>Un saludo,<br><strong>El equipo de Kalima Publicidad</strong></p>
            </div>
            <div class="footer">
              <p>Calle León y Castillo 181, 1ª planta<br>35004 Las Palmas de Gran Canaria<br>+34 928 367 125</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (confirmErr) {
      console.error("Confirmation email failed:", confirmErr);
      return new Response(
        JSON.stringify({ error: "Tu mensaje se registró pero el correo de confirmación falló." }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    console.log("Confirmation email sent:", confirmData);

    return new Response(
      JSON.stringify({ success: true, message: "Emails enviados correctamente" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Error al enviar el email" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
