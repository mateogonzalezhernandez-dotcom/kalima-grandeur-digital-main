import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingCallButton() {
  return (
    <motion.a
      href="tel:+34928367125"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 bg-primary text-primary-foreground rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="Llama ahora"
    >
      <Phone className="w-5 h-5 animate-pulse" />
      <span className="hidden sm:inline">Llama ahora</span>
    </motion.a>
  );
}
