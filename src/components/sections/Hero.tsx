import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { TextReveal } from "@/components/TextReveal";
import { Marquee } from "@/components/Marquee";
import { FloatingElement } from "@/components/FloatingElement";
import { MagneticButton } from "@/components/MagneticButton";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import kalimaLogo from "@/assets/kalima-logo-text.png";
import { SITE_TWITTER_DESCRIPTION } from "@/constants/siteMeta";
const clients = ["Canarias7", "Cope", "Antena 3", "TV Canaria", "Onda Cero", "Tele 5", "Binter"];
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  return <section ref={ref} id="inicio" className="relative min-h-[85vh] md:h-screen flex flex-col overflow-hidden">
      {/* Background with parallax */}
      <motion.div style={{
      y: backgroundY
    }} className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute inset-0 bg-cover bg-center scale-110" style={{
        backgroundImage: `url(${heroBg})`
      }} animate={{
        scale: [1.1, 1.15, 1.1],
        x: [0, 10, 0],
        y: [0, -10, 0]
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        <div className="absolute inset-0 bg-background/90 bg-mesh" />
      </motion.div>

      {/* Decorative elements with enhanced animations */}
      <motion.div style={{
      opacity
    }} className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating circles with rotation */}
        <FloatingElement delay={0} duration={4} y={15}>
          <motion.div animate={{
          rotate: 360
        }} transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }} className="absolute top-1/4 left-[10%] w-72 h-72 border border-primary/10 rounded-full" />
        </FloatingElement>
        <FloatingElement delay={1} duration={5} y={20}>
          <motion.div animate={{
          rotate: -360
        }} transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }} className="absolute top-1/3 right-[15%] w-48 h-48 border border-primary/5 rounded-full" />
        </FloatingElement>
        <FloatingElement delay={2} duration={3} y={10}>
          <motion.div animate={{
          scale: [1, 1.3, 1]
        }} transition={{
          duration: 4,
          repeat: Infinity
        }} className="absolute bottom-1/4 left-[20%] w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
        </FloatingElement>
        
        {/* Geometric shapes with pulse */}
        <FloatingElement delay={0.5} duration={3.5} y={8}>
          <motion.div animate={{
          rotate: [45, 90, 45],
          scale: [1, 1.2, 1]
        }} transition={{
          duration: 3,
          repeat: Infinity
        }} className="absolute top-[20%] right-[10%] w-4 h-4 bg-primary/20" />
        </FloatingElement>
        <FloatingElement delay={1.5} duration={4} y={12}>
          <motion.div animate={{
          rotate: [12, -12, 12]
        }} transition={{
          duration: 2,
          repeat: Infinity
        }} className="absolute bottom-[30%] left-[8%] w-6 h-6 border-2 border-primary/15" />
        </FloatingElement>
        
        {/* Pulsing dots */}
        {[...Array(5)].map((_, i) => <motion.div key={i} animate={{
        scale: [1, 1.5, 1],
        opacity: [0.2, 0.5, 0.2]
      }} transition={{
        duration: 2 + i * 0.5,
        repeat: Infinity,
        delay: i * 0.3
      }} className="absolute w-2 h-2 bg-primary/30 rounded-full" style={{
        top: `${20 + i * 15}%`,
        right: `${10 + i * 8}%`
      }} />)}
        
        {/* Large background text with parallax */}
        <motion.div style={{
        y: textY
      }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-bold text-primary/[0.02] select-none whitespace-nowrap">
          KALIMA
        </motion.div>
      </motion.div>

      {/* Main content */}
      <div className="container mx-auto px-6 relative z-10 flex-1 flex items-center justify-center pb-6 md:pb-20 pt-16 md:pt-24">
        <div className="max-w-7xl mx-auto text-center mt-12 md:mt-0">

          {/* Main Heading with scale animation */}
          <motion.h1 initial={{
          opacity: 0,
          y: 50
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold leading-[0.85] mb-4 md:mb-8">
            <motion.span initial={{
            opacity: 0,
            x: -50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="block">Transformamos ideas EN</motion.span>
            <motion.span initial={{
            opacity: 0,
            x: 50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.4
          }} className="block">
              <span className="text-gradient">experiencias</span>
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.8
        }} className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 font-body leading-relaxed">
            {SITE_TWITTER_DESCRIPTION}
          </motion.p>

          {/* CTA */}
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 1
        }} className="flex justify-center">
            <MagneticButton>
              <Button variant="hero" size="default" asChild className="group text-sm">
                <a href="#contacto" className="bg-primary">
                  Empezar proyecto
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

    </section>;
}