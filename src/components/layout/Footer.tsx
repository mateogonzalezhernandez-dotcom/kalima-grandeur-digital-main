import { Instagram, Linkedin, Twitter, Facebook, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SITE_DESCRIPTION } from "@/constants/siteMeta";
const socialLinks = [{
  icon: Instagram,
  href: "https://www.instagram.com/kalimapublicidad",
  label: "Instagram"
}, {
  icon: Linkedin,
  href: "https://www.linkedin.com/company/kalimapublicidad",
  label: "LinkedIn"
}, {
  icon: Twitter,
  href: "#",
  label: "Twitter"
}, {
  icon: Facebook,
  href: "#",
  label: "Facebook"
}];
const footerLinks = {
  servicios: [{
    label: "Publicidad on line y off line",
    href: "#servicios"
  }, {
    label: "Producción Audiovisual",
    href: "#servicios"
  }, {
    label: "Eventos y BTL",
    href: "#servicios"
  }, {
    label: "Estrategia de Marca",
    href: "#servicios"
  }],
  empresa: [{
    label: "Nosotros",
    href: "#nosotros"
  }, {
    label: "Servicios",
    href: "#servicios"
  }, {
    label: "Portfolio",
    href: "#portfolio"
  }, {
    label: "Proceso",
    href: "#proceso"
  }, {
    label: "Contacto",
    href: "#contacto"
  }],
  legal: [{
    label: "Aviso legal",
    href: "#"
  }, {
    label: "Política de privacidad",
    href: "#"
  }, {
    label: "Política de cookies",
    href: "#"
  }]
};
export function Footer() {
  return <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute bottom-0 left-0 text-[20vw] font-display font-bold text-background/[0.02] select-none leading-none">
        KALIMA
      </div>
      
      <div className="container mx-auto px-6 py-20 relative">
        {/* Top section with CTA */}
        <AnimatedSection className="text-center mb-20 pb-20 border-b border-background/10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            ¿Listo para <span className="text-[#F5DEB3]">empezar</span>?
          </h2>
          <p className="text-background/60 text-lg mb-8 max-w-xl mx-auto">
            Cuéntanos tu proyecto y transformemos juntos tu marca.
          </p>
          <a href="tel:+34928367125" className="inline-flex items-center gap-3 px-8 py-4 bg-background text-foreground rounded-full font-semibold hover:gap-4 transition-all duration-300 group">
            <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Llama ahora
          </a>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-block mb-6">
              <span className="text-3xl font-display font-bold text-background">
                Kalima Publicidad 
              </span>
            </a>
            <p className="text-background/60 mb-8 max-w-sm leading-relaxed">{SITE_DESCRIPTION}</p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-background/10 text-background/80 transition-colors hover:bg-background/20 hover:text-background"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-display font-semibold text-background mb-6 text-sm uppercase tracking-wider">
              Servicios
            </h4>
            <ul className="space-y-4">
              {footerLinks.servicios.map(link => <li key={link.label}>
                  <a href={link.href} className="text-background/60 hover:text-background transition-colors text-sm link-underline">{link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-6 text-sm uppercase tracking-wider">
              Empresa
            </h4>
            <ul className="space-y-4">
              {footerLinks.empresa.map(link => <li key={link.label}>
                  <a href={link.href} className="text-background/60 hover:text-background transition-colors text-sm link-underline">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-background mb-6 text-sm uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-4">
              {footerLinks.legal.map(link => <li key={link.label}>
                  <a href={link.href} className="text-background/60 hover:text-background transition-colors text-sm link-underline">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/40">
            © {new Date().getFullYear()} Kalima Publicidad. Todos los derechos reservados.
          </p>
          <p className="text-sm text-background/40">
            Hecho con pasión en Gran Canaria 🌴
          </p>
        </div>
      </div>
    </footer>;
}