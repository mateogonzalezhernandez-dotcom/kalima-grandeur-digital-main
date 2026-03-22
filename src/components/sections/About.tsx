import { Target, Users, Award, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const values = [
  {
    icon: Target,
    title: "Resultados",
    description:
      "Campañas que generan conversiones reales.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
  },
  {
    icon: Users,
    title: "Cercanía",
    description:
      "Trabajamos codo a codo contigo.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop"
  },
  {
    icon: Award,
    title: "Excelencia",
    description:
      "Cuidamos cada detalle al máximo.",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=300&fit=crop"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
  }
};

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const bgX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section ref={ref} id="nosotros" className="py-8 md:py-12 bg-[hsl(var(--granate-dark))] relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        style={{ x: bgX, scale: bgScale }}
        className="absolute top-20 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" 
      />
      <motion.div 
        style={{ x: useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]) }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-20 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" 
      />
      
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Text Content - Takes 7 columns */}
          <AnimatedSection animation="slide-in" className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-white/60" />
              <span className="text-white/80 font-medium tracking-[0.2em] uppercase text-base">
                Sobre nosotros
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-8 leading-tight text-white">
              Una agencia que
              <br />
              <span className="text-[#F5DEB3]">entiende tu marca</span>
            </h2>
            
            <div className="space-y-6 text-white/70 text-xl leading-relaxed max-w-2xl">
              <p>
                <strong className="text-white">Kalima Publicidad</strong> nació en Gran
                Canaria con una visión clara: ayudar a las empresas a destacar en
                un mercado cada vez más competitivo.
              </p>
              <p>
                Combinamos la esencia del archipiélago con las últimas tendencias 
                globales para crear comunicaciones auténticas y efectivas. Nuestro 
                equipo multidisciplinar trabaja con empresas que buscan un socio 
                creativo comprometido con su crecimiento.
              </p>
            </div>
          </AnimatedSection>

          {/* Values - Takes 5 columns, aligned to bottom */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 flex flex-col justify-start space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="group relative overflow-hidden rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card min-h-[140px] bg-background"
                >
                  
                  <div className="relative z-10 p-8 flex gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <motion.div 
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg"
                        >
                          <value.icon className="w-6 h-6 text-primary-foreground" />
                        </motion.div>
                        <h3 className="text-2xl font-display font-bold text-foreground">
                          {value.title}
                        </h3>
                      </div>
                      <p className="text-foreground/80 text-lg leading-relaxed pl-16">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
