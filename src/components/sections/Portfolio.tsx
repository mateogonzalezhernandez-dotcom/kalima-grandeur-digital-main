import { useState, useRef, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AnimatedSection } from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import revistaNTBinter from "@/assets/revista-nt-binter.png";

const projects = [{
  title: "Canarias7",
  category: "Prensa",
  description: "Gestión de campañas publicitarias en el periódico líder en Canarias",
  fullDescription: "Colaboramos con Canarias7 para la gestión integral de campañas publicitarias, optimizando la presencia de nuestros clientes en el periódico de referencia de Gran Canaria. Desarrollamos estrategias de inserción publicitaria adaptadas a cada sector y objetivo de comunicación.",
  services: ["Planificación de medios", "Inserción publicitaria", "Creatividad", "Seguimiento"],
  externalUrl: "https://www.canarias7.es/"
}, {
  title: "Revista NT Binter Canarias",
  category: "Revistas",
  description: "Publicidad en la revista de Binter Canarias",
  fullDescription: "Gestionamos la inserción publicitaria en NT Magazine, la revista de a bordo de Binter Canarias. Un medio exclusivo que llega a miles de pasajeros mensualmente, ideal para campañas dirigidas a viajeros y turistas.",
  services: ["Publicidad en revistas", "Páginas completas", "Publirreportajes", "Creatividad editorial"],
  image: revistaNTBinter,
  externalUrl: "https://www.revistabinter.com/"
}, {
  title: "CADENA COPE, ONDA CERO, CADENA 100, EUROPA FM, ROCK FM...",
  category: "Radio",
  description: "Gestión y contratación de campañas publicitarias en los principales medios locales y nacionales",
  fullDescription: "Gestionamos la contratación publicitaria en las principales emisoras de radio de España. Negociamos las mejores tarifas y espacios para maximizar el impacto de las campañas de nuestros clientes tanto a nivel regional como nacional.",
  services: ["Compra de medios", "Cuñas publicitarias", "Patrocinios", "Negociación de tarifas", "Estrategia de radio", "Producción de cuñas"],
  externalUrl: undefined
}, {
  title: "ANTENA 3, TELECINCO, TV CANARIA",
  category: "Televisión",
  description: "Gestión y contratación de campañas publicitarias en los principales canales locales y nacionales",
  fullDescription: "Planificamos y contratamos espacios publicitarios en los principales canales de televisión nacionales y autonómicos, optimizando la inversión de nuestros clientes. Seleccionamos los bloques horarios y programas más afines al público objetivo de cada campaña.",
  services: ["Planificación TV", "Compra de espacios", "Spots publicitarios", "Medición de resultados"],
  externalUrl: undefined
}, {
  title: "MOVISTAR, NETFLIX, PRIME, DISNEY PLUS",
  category: "Televisión Programada",
  description: "Gestión y contratación publicitaria en las principales plataformas de streaming y televisión de pago",
  fullDescription: "Gestionamos la inserción publicitaria en las plataformas de streaming y televisión de pago más relevantes del mercado. Desarrollamos estrategias de publicidad programática y segmentada para alcanzar audiencias específicas en entornos premium de contenido bajo demanda.",
  services: ["Publicidad en streaming", "Segmentación de audiencias", "Campañas programáticas", "Branded content"],
  externalUrl: undefined
}];
type Project = typeof projects[0];

// MediaCard Component with enhanced animations
const MediaCard = ({
  project,
  onSelect
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) => {
  const commonProps = {
    whileHover: { y: -8, scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.3 },
    className: "group relative rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary/10 block"
  };

  const content = (
    <div className="relative h-48 md:h-56 lg:h-64 flex items-center justify-center bg-primary overflow-hidden">
      {project.image && (
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {project.image && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      )}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="flex items-center justify-between mb-3">
          <motion.span whileHover={{
          scale: 1.1
        }} className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold border border-white">
            {project.category}
          </motion.span>
          <motion.div animate={{
          x: [0, 5, 0]
        }} transition={{
          duration: 1.5,
          repeat: Infinity
        }}>
            <div className="flex items-center gap-2">
              <span className="text-sm text-white/70 group-hover:text-white transition-colors">Pincha aquí</span>
              <ExternalLink className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
            </div>
          </motion.div>
        </div>
        <motion.h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-primary-foreground transition-colors" initial={{
        opacity: 0.8
      }} whileHover={{
        opacity: 1
      }}>
          {project.title}
        </motion.h3>
        <p className="text-white/80 text-base line-clamp-2">
          {project.description}
        </p>
      </div>
    </div>
  );

  if (project.externalUrl) {
    return (
      <motion.a href={project.externalUrl} target="_blank" rel="noopener noreferrer" {...commonProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div onClick={() => onSelect(project)} {...commonProps}>
      {content}
    </motion.div>
  );
};

// Mobile MediaCard - simplified for carousel
const MobileMediaCard = ({
  project,
  onSelect,
  isActive
}: {
  project: Project;
  onSelect: (p: Project) => void;
  isActive: boolean;
}) => <motion.div onClick={() => {
  if (project.externalUrl) {
    window.open(project.externalUrl, '_blank');
  } else {
    onSelect(project);
  }
}} initial={{
  opacity: 0.6,
  scale: 0.95
}} animate={{
  opacity: isActive ? 1 : 0.6,
  scale: isActive ? 1 : 0.95
}} transition={{
  duration: 0.3
}} className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg">
    <div className="relative h-[280px] flex items-center justify-center bg-primary overflow-hidden">
      {project.image && (
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {project.image && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      )}
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold border border-white">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/70">Pincha aquí</span>
            <ExternalLink className="w-4 h-4 text-white/70" />
          </div>
        </div>
        <h3 className="text-xl font-display font-bold text-white mb-1">
          {project.title}
        </h3>
        <p className="text-white/80 text-sm line-clamp-2">
          {project.description}
        </p>
      </div>
    </div>
  </motion.div>;
export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / projects.length;
      scrollRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
    }
  };
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.scrollWidth / projects.length;
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < projects.length) {
        setActiveIndex(newIndex);
      }
    }
  };

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = isVisible;
      setIsVisible(entry.isIntersecting);
      
      // Reset to first slide when section becomes visible
      if (entry.isIntersecting && !wasVisible) {
        setActiveIndex(0);
        scrollToIndex(0);
      }
    }, {
      threshold: 0.3
    });
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, [isVisible]);

  // Auto-slide functionality - only when visible
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % projects.length;
      setActiveIndex(nextIndex);
      scrollToIndex(nextIndex);
    }, 7000);
    return () => clearInterval(interval);
  }, [activeIndex, isVisible]);
  return <section ref={sectionRef} id="portfolio" className="pt-4 md:pt-6 pb-8 md:pb-12 bg-[hsl(var(--granate-dark))]">
      <div className="container mx-auto px-6">
        {/* Portfolio Header */}
        <AnimatedSection className="mb-4 text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-[2px] bg-white/60" />
            <span className="text-white/80 font-medium tracking-[0.2em] uppercase text-base">
              Portfolio
            </span>
            <div className="w-12 h-[2px] bg-white/60" />
          </div>
        </AnimatedSection>

        {/* Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-8">
          <div className="group cursor-pointer">
          <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-4">
            <span className="text-white">CONTRATACIÓN DE</span> <span className="text-[#F5DEB3]">MEDIOS</span>
          </h2>
            <p className="text-white/70 text-lg md:text-xl">Medios on line, off line, televisión, televisión programada, prensa, radio y revista NT Binter.</p>
          </div>
        </AnimatedSection>


        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div ref={scrollRef} onScroll={handleScroll} className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide" style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}>
            {projects.map((project, index) => <div key={project.title} className="w-[85vw] flex-shrink-0 snap-center relative">
                <MobileMediaCard project={project} onSelect={setSelectedProject} isActive={index === activeIndex} />
              </div>)}
          </div>
          {/* Dots indicator below carousel */}
          <div className="flex justify-center gap-2 mt-4">
            {projects.map((_, dotIndex) => <button key={dotIndex} onClick={() => {
            setActiveIndex(dotIndex);
            scrollToIndex(dotIndex);
          }} className={`h-2 rounded-full transition-all duration-300 ${dotIndex === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/30'}`} aria-label={`Ir al proyecto ${dotIndex + 1}`} />)}
          </div>
        </div>

        {/* Desktop Grid - Custom Layout */}
        <div className="hidden md:flex flex-col gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Row 1: Canarias 7 */}
          <div className="w-full">
            {projects.filter(p => p.title === "Canarias7").map(project => <AnimatedSection key={project.title} animation="scale-in" delay={0.1} className="w-full">
                <MediaCard project={project} onSelect={setSelectedProject} />
              </AnimatedSection>)}
          </div>

          {/* Row 2: Revista NT Binter */}
          <div className="w-full">
            {projects.filter(p => p.title === "Revista NT Binter Canarias").map(project => <AnimatedSection key={project.title} animation="scale-in" delay={0.2} className="w-full">
                <MediaCard project={project} onSelect={setSelectedProject} />
              </AnimatedSection>)}
          </div>

          {/* Row 3: Radio (grouped) */}
          <div className="w-full">
            {projects.filter(p => p.category === "Radio").map(project => <AnimatedSection key={project.title} animation="scale-in" delay={0.3} className="w-full">
                <MediaCard project={project} onSelect={setSelectedProject} />
              </AnimatedSection>)}
          </div>

          {/* Row 4: Televisión (grouped) */}
          <div className="w-full">
            {projects.filter(p => p.category === "Televisión").map(project => <AnimatedSection key={project.title} animation="scale-in" delay={0.4} className="w-full">
                <MediaCard project={project} onSelect={setSelectedProject} />
              </AnimatedSection>)}
          </div>

          {/* Row 5: Televisión Programada */}
          <div className="w-full">
            {projects.filter(p => p.category === "Televisión Programada").map(project => <AnimatedSection key={project.title} animation="scale-in" delay={0.5} className="w-full">
                <MediaCard project={project} onSelect={setSelectedProject} />
              </AnimatedSection>)}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0">
          {selectedProject && <div className="flex flex-col animate-scale-in">
              {/* Header with primary background */}
              <div className="relative w-full h-48 md:h-64 flex-shrink-0 bg-primary">
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  {selectedProject.category}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-display font-bold">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>
                <p className="text-base text-muted-foreground mt-4">
                  {selectedProject.fullDescription}
                </p>
                <div className="mt-6">
                  <h4 className="font-semibold text-foreground mb-3">Servicios realizados:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((service, index) => <span key={service} className="px-3 py-1 rounded-full bg-secondary text-sm text-foreground animate-fade-in" style={{
                  animationDelay: `${index * 0.1}s`
                }}>
                        {service}
                      </span>)}
                  </div>
                </div>
              </div>
            </div>}
        </DialogContent>
      </Dialog>
    </section>;
}