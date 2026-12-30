import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';
import plantaGeneralImg from '../assets/images/regenerated_image_1788196143818.webp';
import plantaPisoTipoAlternativoImg from '../assets/images/planta_piso_tipo_alternativa_sept_2026.webp';

export const FloorPlan = () => {
  const [fullscreenImg, setFullscreenImg] = useState<{ src: string; alt: string; label: string; sublabel?: string } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenImg(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="planta-general" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Distribución</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">Planta General Residencias</h2>
          <p className="max-w-2xl mx-auto text-lg opacity-60 leading-relaxed font-medium">
            Una visión integral del proyecto. Descubre la distribución inteligente de la torre, diseñada para garantizar privacidad, fluidez y vistas inigualables al mar o a la cienaga en cada unidad.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-sand/30 p-4 sm:p-8 md:p-12 lg:p-20 shadow-2xl border border-ocean/5"
        >
          {/* Planta Piso Tipo Principal */}
          <div className="flex flex-col items-center">
            <div 
              onClick={() => setFullscreenImg({ src: plantaGeneralImg, alt: "Planta General ADEMAR 2 - Planta Piso Tipo", label: "Planta Piso Tipo" })}
              className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-2 sm:p-4 shadow-sm cursor-zoom-in group relative overflow-hidden transition-all duration-300 hover:border-gold/30 border border-transparent"
            >
              <div className="absolute top-4 right-4 text-[10px] font-bold text-ocean bg-sand/95 hover:bg-gold hover:text-ocean backdrop-blur-sm px-3.5 py-1.5 rounded-full opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 flex items-center gap-1.5 shadow-md z-20 border border-gold/30">
                <Maximize2 size={12} className="text-ocean" />
                <span>Ampliar Planta</span>
              </div>
              <img 
                src={plantaGeneralImg} 
                alt="Planta General ADEMAR 2" 
                className="w-full h-auto drop-shadow-md rounded-xl group-hover:scale-[1.01] transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            
            <p className="text-center mt-6 text-sm font-bold uppercase tracking-[0.25em] text-ocean/80">
              Planta Piso Tipo
            </p>
          </div>

          <div className="w-full h-px bg-ocean/10 max-w-4xl mx-auto my-12 sm:my-16" />

          {/* Planta Piso Tipo Alternativo */}
          <div className="flex flex-col items-center">
            <div 
              onClick={() => setFullscreenImg({ 
                src: plantaPisoTipoAlternativoImg, 
                alt: "Planta Piso Tipo Alternativo ADEMAR 2", 
                label: "PISO TIPO ALTERNATIVO",
                sublabel: "Para los apartamentos tipo 4 y 5, con vista a la ciénaga."
              })}
              className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-2 sm:p-4 shadow-sm cursor-zoom-in group relative overflow-hidden transition-all duration-300 hover:border-gold/30 border border-transparent"
            >
              <div className="absolute top-4 right-4 text-[10px] font-bold text-ocean bg-sand/95 hover:bg-gold hover:text-ocean backdrop-blur-sm px-3.5 py-1.5 rounded-full opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 flex items-center gap-1.5 shadow-md z-20 border border-gold/30">
                <Maximize2 size={12} className="text-ocean" />
                <span>Ampliar Planta</span>
              </div>
              <img 
                src={plantaPisoTipoAlternativoImg} 
                alt="Piso Tipo Alternativo ADEMAR 2" 
                className="w-full h-auto drop-shadow-md rounded-xl group-hover:scale-[1.01] transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            
            <p className="text-center mt-6 text-sm font-bold uppercase tracking-[0.25em] text-ocean/80">
              PISO TIPO ALTERNATIVO
            </p>
            <p className="text-center mt-1.5 text-xs sm:text-sm text-ocean/60 font-medium italic">
              Para los apartamentos tipo 4 y 5, con vista a la ciénaga.
            </p>
          </div>
          
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-ocean/10 pt-12 items-end">
            {[
              { title: "Ventilación Cruzada", desc: "Diseño optimizado para capturar las brisas marinas naturales." },
              { title: "Espacios Integrados", desc: "Zonas sociales que fluyen sin barreras hacia amplias terrazas." },
              { title: "Privacidad Total", desc: "Núcleos de circulación diseñados para el máximo confort acústico." }
            ].map((feature, i) => (
              <div key={i} className="text-center md:text-left">
                <h4 className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2">{feature.title}</h4>
                <p className="text-xs opacity-60 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <ImageDisclaimer />
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      <AnimatePresence>
        {fullscreenImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImg(null)}
            className="fixed inset-0 z-50 bg-ocean/95 backdrop-blur-xl flex flex-col items-center justify-center p-3 sm:p-6 md:p-10 cursor-zoom-out"
          >
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 flex items-center gap-3 z-50">
              <span className="text-sand/80 text-xs sm:text-sm font-bold tracking-widest uppercase hidden sm:inline">
                {fullscreenImg.label}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setFullscreenImg(null);
                }}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-gold hover:text-ocean text-white flex items-center justify-center transition-colors shadow-lg border border-white/20"
                aria-label="Cerrar vista completa"
              >
                <X size={20} />
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-7xl max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={fullscreenImg.src}
                alt={fullscreenImg.alt}
                className="max-w-full max-h-[80vh] object-contain rounded-xl sm:rounded-2xl drop-shadow-2xl bg-white p-2 sm:p-4"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <p className="text-sand/90 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mt-4 text-center">
                {fullscreenImg.label}
              </p>
              {fullscreenImg.sublabel && (
                <p className="text-sand/70 text-[11px] sm:text-xs italic mt-1 text-center font-normal">
                  {fullscreenImg.sublabel}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
