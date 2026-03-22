import { ArrowUpRight, Megaphone, Video, Target, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { InteractiveCard } from "@/components/InteractiveCard";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const services = [{
  title: "Publicidad on line y off line",
  description: "Campañas en medios digitales, redes sociales, Google Ads y plataformas digitales optimizadas para maximizar tu retorno de inversión.",
  features: ["Televisión", "Televisión programada", "Prensa", "Radio", "Revista NT Binter"],
  icon: Megaphone,
  bgColor: "bg-primary"
}, {
  title: "Producción Audiovisual",
  description: "Desde spots publicitarios hasta contenido para redes, creamos piezas audiovisuales que cautivan y convierten.",
  features: ["Vídeos corporativos", "Spots de televisión", "Cuñas de radio", "Fotografía profesional"],
  icon: Video,
  bgColor: "bg-primary"
}, {
  title: "Estrategia de Marca",
  description: "Especialistas en marketing turístico, definimos el posicionamiento ideal para tu marca con planes estratégicos basados en datos y tendencias del mercado.",
  features: ["Análisis de mercado", "Posicionamiento", "Plan de comunicación"],
  icon: Target,
  bgColor: "bg-primary"
}, {
  title: "Eventos y BTL",
  description: "Organizamos experiencias de marca memorables que generan impacto directo y fortalecen la relación con tus clientes.",
  features: ["Activaciones", "Pop-ups", "Lanzamientos de producto"],
  icon: Sparkles,
  bgColor: "bg-primary"
}];

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / services.length;
      scrollRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.scrollWidth / services.length;
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < services.length) {
        setActiveIndex(newIndex);
      }
    }
  };

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        setIsVisible(entry.isIntersecting);
        
        // Reset to first slide when section becomes visible
        if (entry.isIntersecting && !wasVisible) {
          setActiveIndex(0);
          scrollToIndex(0);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Auto-slide functionality - only when visible
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % services.length;
      setActiveIndex(nextIndex);
      scrollToIndex(nextIndex);
    }, 7000);

    return () => clearInterval(interval);
  }, [activeIndex, isVisible]);
  return (
    <section ref={sectionRef} id="servicios" className="pt-4 md:pt-12 pb-6 md:pb-8 bg-secondary/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-mesh opacity-50" />
      
      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <AnimatedSection className="mb-8 md:mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-primary" />
            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm">
              Servicios
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-tight">
              Soluciones <span className="text-primary transition-all duration-300 hover:text-gradient">360º</span>
              <br />para tu marca
            </h2>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed lg:text-right">
              Integramos estrategia, creatividad y difusión para garantizar que tu marca esté presente donde realmente importa.
            </p>
          </div>
        </AnimatedSection>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          {/* Cards container with snap scroll */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {services.map((service, index) => (
              <motion.div 
                key={service.title} 
                className="w-[85vw] flex-shrink-0 snap-center"
                initial={{ opacity: 0.6, scale: 0.95 }}
                animate={{ 
                  opacity: index === activeIndex ? 1 : 0.6,
                  scale: index === activeIndex ? 1 : 0.95
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-3xl bg-card overflow-hidden shadow-lg">
                  <div className="relative h-[420px] overflow-hidden">
                    {/* Solid background */}
                    <div className={`absolute inset-0 ${service.bgColor}`} />
                    
                    {/* Floating geometric shapes */}
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.div 
                        animate={{ 
                          rotate: 360,
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }}
                        className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 rounded-full"
                      />
                      <motion.div 
                        animate={{ 
                          rotate: -360,
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-20 -left-10 w-32 h-32 border border-white/10 rounded-full"
                      />
                      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-white/20 rounded-full" />
                      <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-white/30 rounded-full" />
                    </div>
                    
                    {/* Large icon */}
                    <div className="absolute top-8 right-8">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <service.icon className="w-16 h-16 text-white/20" strokeWidth={1} />
                      </motion.div>
                    </div>
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end pb-8">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        <h3 className="inline-flex items-center gap-2 mb-3">
                          <span className="relative text-xl font-display font-bold uppercase tracking-wide text-white">
                            {service.title}
                            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white/50" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-white/70" />
                        </h3>
                        <p className="text-white/90 mb-4 leading-relaxed text-sm">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.features.map((feature) => (
                            <span 
                              key={feature}
                              className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs text-white"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Dots indicator inside card */}
                    {index === activeIndex && (
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {services.map((_, dotIndex) => (
                          <button
                            key={dotIndex}
                            onClick={() => {
                              setActiveIndex(dotIndex);
                              scrollToIndex(dotIndex);
                            }}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              dotIndex === activeIndex 
                                ? 'w-6 bg-white' 
                                : 'w-2 bg-white/50'
                            }`}
                            aria-label={`Ir al servicio ${dotIndex + 1}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1} animation="scale-in">
              <InteractiveCard>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="group relative rounded-3xl bg-card transition-all duration-500 hover:shadow-dramatic overflow-hidden h-full"
                >
                  <div className="relative h-[480px] md:h-[520px] lg:h-[500px] overflow-hidden">
                    {/* Solid background */}
                    <div className={`absolute inset-0 ${service.bgColor} transition-all duration-700 group-hover:scale-105`} />
                    
                    {/* Floating geometric shapes */}
                    <div className="absolute inset-0 overflow-hidden">
                      <motion.div 
                        animate={{ 
                          rotate: 360,
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }}
                        className="absolute -top-16 -right-16 w-64 h-64 border border-white/10 rounded-full group-hover:border-white/20 transition-colors"
                      />
                      <motion.div 
                        animate={{ 
                          rotate: -360,
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-32 -left-16 w-48 h-48 border border-white/10 rounded-full group-hover:border-white/20 transition-colors"
                      />
                      <motion.div 
                        animate={{ 
                          rotate: 180,
                        }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 right-1/3 w-24 h-24 border border-white/5 rounded-full"
                      />
                      <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-white/20 rounded-full" />
                      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/30 rounded-full" />
                      <div className="absolute bottom-1/4 right-1/2 w-1.5 h-1.5 bg-white/25 rounded-full" />
                    </div>
                    
                    {/* Large icon */}
                    <div className="absolute top-10 right-10">
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="group-hover:scale-110 transition-transform duration-500"
                      >
                        <service.icon className="w-24 h-24 text-white/15 group-hover:text-white/25 transition-colors duration-500" strokeWidth={1} />
                      </motion.div>
                    </div>
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-end pb-12">
                      <h3 className="inline-flex items-center gap-2 mb-4">
                        <span className="relative text-2xl md:text-3xl font-display font-bold uppercase tracking-wide text-white">
                          {service.title}
                          <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white/50 group-hover:bg-white/70 transition-colors" />
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                      </h3>
                      <p className="text-white/90 mb-6 leading-relaxed text-base md:text-lg max-w-md text-left">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-3 justify-start">
                        {service.features.map((feature, featureIndex) => (
                          <motion.span 
                            key={feature}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: featureIndex * 0.1 }}
                            whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.6)' }}
                            className="px-4 py-2 rounded-full border border-white/30 text-sm text-white transition-all duration-300 cursor-default hover:bg-white/10"
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </InteractiveCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
