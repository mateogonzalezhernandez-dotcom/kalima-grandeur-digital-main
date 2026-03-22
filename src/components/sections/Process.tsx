import { MessageSquare, Search, Lightbulb, Rocket, BarChart3 } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
const steps = [{
  number: "01",
  icon: MessageSquare,
  title: "Briefing",
  description: "Escuchamos tus necesidades y objetivos."
}, {
  number: "02",
  icon: Search,
  title: "Investigación",
  description: "Analizamos mercado y competencia."
}, {
  number: "03",
  icon: Lightbulb,
  title: "Estrategia",
  description: "Desarrollamos conceptos creativos."
}, {
  number: "04",
  icon: Rocket,
  title: "Lanzamiento",
  description: "Ejecutamos con precisión."
}, {
  number: "05",
  icon: BarChart3,
  title: "Optimización",
  description: "Medimos y mejoramos resultados."
}];
export function Process() {
  const ref = useRef<HTMLElement>(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const textX = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  return <section ref={ref} id="proceso" className="pt-4 pb-8 md:pt-6 md:pb-12 bg-secondary/50 relative overflow-hidden">
      {/* Animated background text */}
      <motion.div style={{
      x: textX
    }} className="absolute top-1/2 left-0 -translate-y-1/2 text-[15vw] font-display font-bold text-primary/[0.02] select-none whitespace-nowrap">
        PROCESO
      </motion.div>
      
      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-6 md:mb-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-[2px] bg-primary" />
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">NUESTRO PROCESO</span>
            <div className="w-12 h-[2px] bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
            Cómo <span className="text-gradient">trabajamos</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Un método probado que garantiza resultados excepcionales.
          </p>
        </AnimatedSection>

        {/* Process Steps - Timeline style */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          
          {steps.map((step, index) => <AnimatedSection key={step.number} delay={index * 0.1} animation="fade-up" className="relative">
              <div className={`flex items-start gap-4 md:gap-8 mb-12 md:mb-16 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Center node - mobile: left side, desktop: center */}
                <motion.div whileHover={{
              scale: 1.2,
              rotate: 360
            }} whileTap={{
              scale: 0.9
            }} transition={{
              duration: 0.4
            }} className="relative md:absolute left-0 md:left-1/2 md:-translate-x-1/2 flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-card border-2 border-primary/20 flex items-center justify-center group hover:border-primary hover:bg-primary cursor-pointer z-10 hover:shadow-primary">
                  <step.icon className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </motion.div>

                {/* Content */}
                <div className={`flex-1 min-w-0 ${index % 2 === 0 ? 'md:pr-16 lg:pr-24 md:text-right' : 'md:pl-28 lg:pl-32 md:text-left'}`}>
                  <div className={`inline-flex items-center gap-3 mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <span className="text-xs md:text-sm font-mono text-primary tracking-wider">
                      PASO {step.number}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-xl md:text-3xl font-display font-bold mb-1 md:mb-2 text-foreground break-words">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-lg">
                    {step.description}
                  </p>
                </div>

                {/* Spacer for alternating layout - desktop only */}
                <div className="hidden md:block flex-1" />
              </div>
            </AnimatedSection>)}
        </div>
      </div>
    </section>;
}