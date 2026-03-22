import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AnimatedSection } from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
const contactSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido").max(100, "El nombre es demasiado largo"),
  email: z.string().trim().email("Email inválido").max(255, "El email es demasiado largo"),
  company: z.string().trim().max(100, "El nombre de empresa es demasiado largo").optional(),
  message: z.string().trim().min(1, "El mensaje es requerido").max(2000, "El mensaje es demasiado largo")
});
export function Contact() {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate form data
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const {
        data,
        error
      } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company?.trim() || undefined,
          message: formData.message.trim()
        }
      });
      if (error) throw error;
      toast({
        title: "¡Mensaje enviado!",
        description: "Hemos recibido tu mensaje y te responderemos pronto."
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        message: ""
      });
    } catch (error: any) {
      console.error("Error sending contact form:", error);
      toast({
        title: "Error al enviar",
        description: "Hubo un problema al enviar tu mensaje. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const contactInfo = [{
    icon: MapPin,
    title: "Nuestra oficina",
    content: <>
          Calle León y Castillo 181, 1ª planta<br />
          35004, Las Palmas de Gran Canaria
        </>
  }, {
    icon: Phone,
    title: "Teléfono",
    content: "928 367 125"
  }, {
    icon: Mail,
    title: "Email",
    content: "marketing@kalimapublicidad.es"
  }];
  return <section id="contacto" className="py-8 md:py-12 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <AnimatedSection animation="slide-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">
                Contacto
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold mb-6 leading-tight">
              ¿Listo para{" "}
              <span className="text-gradient">impulsar tu marca</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Cuéntanos tu proyecto, estamos deseando escuchar tus ideas y convertirlas en realidad.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((item, index) => <motion.div key={item.title} initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: index * 0.15,
              duration: 0.5
            }} viewport={{
              once: true
            }} whileHover={{
              x: 10
            }}>
                  <div className="flex items-start gap-4 group">
                    <motion.div whileHover={{
                  scale: 1.2,
                  rotate: 10
                }} transition={{
                  duration: 0.3
                }} className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20">
                      <item.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground">{item.content}</p>
                    </div>
                  </div>
                </motion.div>)}
            </div>
          </AnimatedSection>

          {/* Right Column - Form */}
          <AnimatedSection animation="slide-in-right" delay={0.2}>
            <motion.div whileHover={{
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
          }} className="bg-card rounded-2xl border border-border p-8 md:p-10 transition-all duration-500">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Nombre *
                    </label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 focus:scale-[1.02]" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 focus:scale-[1.02]" placeholder="tu@email.com" />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Empresa
                  </label>
                  <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 focus:scale-[1.02]" placeholder="Nombre de tu empresa" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Cuéntanos tu proyecto *
                  </label>
                  <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none focus:scale-[1.01]" placeholder="Describe brevemente qué necesitas y cómo podemos ayudarte..." />
                </div>

                <motion.div whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }}>
                  <Button type="submit" size="lg" className={`w-full transition-all duration-300 bg-granate hover:bg-granate/90 text-white shadow-lg hover:shadow-xl ${isSubmitting ? 'scale-95 opacity-80' : ''}`} disabled={isSubmitting}>
                    {isSubmitting ? <motion.span animate={{
                    opacity: [1, 0.5, 1]
                  }} transition={{
                    duration: 1,
                    repeat: Infinity
                  }}>
                        Enviando...
                      </motion.span> : <>
                        Enviar mensaje
                        <motion.div animate={{
                      x: [0, 5, 0],
                      y: [0, -3, 0]
                    }} transition={{
                      duration: 1.5,
                      repeat: Infinity
                    }}>
                          <Send className="w-4 h-4 ml-2" />
                        </motion.div>
                      </>}
                  </Button>
                </motion.div>

                <p className="text-center text-sm text-muted-foreground">
                  Al enviar este formulario, aceptas nuestra{" "}
                  <motion.a href="#" className="text-primary" whileHover={{
                  scale: 1.05
                }}>
                    política de privacidad
                  </motion.a>
                  .
                </p>
              </form>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>;
}