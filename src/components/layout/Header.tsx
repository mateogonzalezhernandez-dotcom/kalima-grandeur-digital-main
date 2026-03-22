import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import kalimaLogo from "@/assets/kalima-logo-text.png";

const navLinks = [
  { href: "#inicio", label: "Inicio", section: "inicio" },
  { href: "#nosotros", label: "Nosotros", section: "nosotros" },
  { href: "#servicios", label: "Servicios", section: "servicios" },
  { href: "#portfolio", label: "Portfolio", section: "portfolio" },
  { href: "#proceso", label: "Proceso", section: "proceso" },
  { href: "#contacto", label: "Contacto", section: "contacto" }
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-2 ${isScrolled ? "glass shadow-sm" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.a 
          href="#inicio"
          onClick={(e) => handleNavClick(e, "#inicio")}
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <img src={kalimaLogo} alt="Kalima Publicidad" className="h-20 md:h-20 lg:h-24 w-auto object-contain" />
        </motion.a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.section;
            
            return link.href === "#contacto" ? (
              <motion.a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-2 px-5 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                {link.label}
              </motion.a>
            ) : (
              <motion.a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                  isActive ? "text-primary" : "text-foreground/70 hover:text-foreground"
                }`}
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {link.label}
                {/* Active indicator */}
                <motion.span 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: isActive ? "60%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Hover dot */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary transition-transform duration-300 ${
                  isActive ? "scale-0" : "scale-0 group-hover:scale-100"
                }`} />
              </motion.a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <motion.button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          aria-label="Toggle menu" 
          className="lg:hidden p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={22} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute left-0 right-0 top-full border-b border-border shadow-xl z-50 bg-background"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.section;
                
                return (
                  <motion.a 
                    key={link.href} 
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`text-xl font-display font-semibold transition-all duration-300 py-4 px-4 rounded-lg border-b border-border/30 last:border-b-0 ${
                      isActive 
                        ? "text-primary bg-primary/10" 
                        : "text-foreground hover:text-primary hover:bg-primary/10"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {isActive && (
                        <motion.span 
                          layoutId="activeMobile"
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      )}
                      {link.label}
                    </span>
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}