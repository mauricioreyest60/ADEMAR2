import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Phone } from 'lucide-react';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/ADEMAR2%20LOGO_Mesa%20de%20trabajo%201%20(1).png?alt=media&token=664fea06-94a9-482e-aede-d669e13b5b2c";

export const Hero = () => {
  return (
    <section className="relative min-h-[100svh] h-[100svh] min-h-[560px] flex items-center justify-center bg-sand overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-50"
        >
          <source src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Ademar.mp4?alt=media&token=f817ac2d-883f-4bae-910a-69e8cc3b5557" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 via-sand/75 to-sand" />
      </div>
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(197,160,89,0.15),transparent_60%)]" />
      
      <div className="text-center z-10 px-6 max-w-5xl w-full mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative flex flex-col items-center w-full"
        >
          <h1 className="sr-only">ADEMAR 2</h1>
          <div className="w-full max-w-[340px] sm:max-w-[480px] md:max-w-[680px] lg:max-w-[820px] mx-auto px-2">
            <img 
              src={LOGO_URL} 
              alt="ADEMAR 2" 
              className="w-full h-auto object-contain drop-shadow-sm select-none"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Golden Divider and Slogan */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="w-full max-w-[300px] sm:max-w-[440px] md:max-w-[580px] mt-3 sm:mt-5 flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-center gap-3">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold/60 to-gold/90" />
              <div className="text-gold text-xs sm:text-sm">✦</div>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gold/60 to-gold/90" />
            </div>
            <p className="mt-3 sm:mt-4 text-[11px] sm:text-xs md:text-sm tracking-[0.28em] sm:tracking-[0.35em] font-bold text-gold uppercase text-center font-sans">
              Tu playa. Tu mar. Tu hogar.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-6 md:mt-8 flex flex-col items-center"
          >
            <div className="w-px h-10 md:h-12 bg-gradient-to-b from-transparent via-ocean/30 to-transparent mb-3" />
            <p className="text-xs uppercase tracking-[0.4em] font-semibold text-ocean/70 select-none">
              Coveñas, Sucre
            </p>

            {/* Teléfono Desktop y Tablet (visible solo en md en adelante, oculto en móvil) */}
            <a
              href="tel:+573502831256"
              className="hidden md:inline-flex items-center gap-2.5 mt-5 px-5 py-2.5 rounded-full border border-gold/40 bg-sand/85 hover:bg-white text-ocean hover:text-gold hover:border-gold transition-all duration-300 text-sm lg:text-base font-bold tracking-wider shadow-sm group"
              aria-label="Llamar al 350-2831256"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <Phone size={16} className="text-gold group-hover:scale-110 transition-transform" />
              <span className="font-sans font-bold tracking-wider">350-2831256</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10 pointer-events-none"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-ocean opacity-40 select-none">Deslizar para Proyecto</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold" size={18} />
        </motion.div>
      </motion.div>

      {/* Stats/Brief floating details */}
      <div className="absolute bottom-12 left-8 lg:left-12 hidden md:block z-10">
        <div className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Primera línea de playa</div>
        <div className="text-xl lg:text-2xl font-serif text-ocean">Caribe Colombiano</div>
      </div>
      
      <div className="absolute bottom-12 right-8 lg:right-12 hidden md:block text-right z-10">
        <div className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2 font-sans">Proyecto Residencial</div>
        <div className="text-xl lg:text-2xl font-serif text-ocean">15 Pisos / 50 Aptos</div>
      </div>
    </section>
  );
};
