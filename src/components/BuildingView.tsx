import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Award, Sparkles, Compass, Waves, Maximize2, X } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';
import buildingImage from '../assets/images/edificio_ademar_completo_15pisos.webp';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/ADEMAR2%20LOGO_Mesa%20de%20trabajo%201%20(1).png?alt=media&token=664fea06-94a9-482e-aede-d669e13b5b2c";

export const BuildingView = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  const highlights = [
    {
      icon: Shield,
      title: "Sistema Constructivo Tradicional",
      desc: "Estructura sismorresistente convencional en concreto reforzado, combinada con modernos y refinados acabados de la más alta especificación técnica que aseguran máxima durabilidad frente a la salinidad marina."
    },
    {
      icon: Award,
      title: "15 Pisos de Majestuosidad",
      desc: "Una imponente torre diseñada para ofrecer vistas panorámicas inmejorables y permanentes del atardecer caribeño desde cada balcón y rincón del proyecto."
    },
    {
      icon: Compass,
      title: "Salida Directa al Mar y Playa Privada",
      desc: "Acceso exclusivo e inmediato directo al mar con un frente de playa privada delimitada de 20x7 metros de longitud de uso reservado con servicios de lujo, justo antes de conectar con la arena pública."
    },
    {
      icon: Waves,
      title: "Zonas Húmedas de Categoría Premium",
      desc: "Sofisticada piscina infinita con horizonte perdido que se funde con el océano, piscina segura para niños, espléndida terraza solárium para asoleamiento y un exclusivo Pool Bar."
    }
  ];

  return (
    <section id="vista-playa" className="py-20 lg:py-32 bg-[#f8fafc] relative overflow-hidden">
      {/* Dynamic Background Elements for Coastal luxury vibe */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sand/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* MOBILE HEADER (< lg): Appears first for optimal context */}
        <div className="lg:hidden space-y-4 mb-8 text-left">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.35em] block font-sans">
            Vista desde playa
          </span>
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1e293b] leading-tight font-light font-sans">
              EDIFICIO
            </h2>
            <div className="pt-0.5">
              <span className="sr-only">ADEMAR 2</span>
              <img 
                src={LOGO_URL} 
                alt="ADEMAR 2" 
                className="h-10 sm:h-12 w-auto object-contain select-none -ml-0.5"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
          <div className="w-16 h-1 bg-gold rounded mt-2" />
          <p className="text-neutral-500 font-sans text-sm leading-relaxed font-semibold">
            Diseño sofisticado pensado para maximizar el deleite en cada espacio, fusionando ingeniería de punta tradicional con el inigualable estilo de vida costero.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* LEFT SIDE: TITLES & TEXTS (Desktop) + HIGHLIGHTS */}
          <div className="lg:col-span-6 space-y-8 lg:space-y-10 order-2 lg:order-1">
            {/* Desktop-only Title */}
            <div className="hidden lg:block space-y-4">
              <span className="text-gold text-xs font-bold uppercase tracking-[0.4em] block font-sans">
                Vista desde playa
              </span>
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl lg:text-5xl font-serif text-[#1e293b] leading-tight font-light font-sans">
                  EDIFICIO
                </h2>
                <div className="pt-1">
                  <span className="sr-only">ADEMAR 2</span>
                  <img 
                    src={LOGO_URL} 
                    alt="ADEMAR 2" 
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain select-none -ml-0.5"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="w-16 h-1 bg-gold rounded mt-3" />
              <p className="text-neutral-500 font-sans text-sm md:text-base leading-relaxed font-semibold pt-2">
                Diseño sofisticado pensado para maximizar el deleite en cada espacio, fusionando ingeniería de punta tradicional con el inigualable estilo de vida costero.
              </p>
            </div>

            {/* HIGHLIGHTED LIST ITEMS */}
            <div className="space-y-4 sm:space-y-6">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex gap-4 items-start group p-3 sm:p-4 rounded-2xl bg-white/70 hover:bg-white transition-all duration-300 border border-neutral-100/80 hover:border-gold/30 hover:shadow-sm"
                  >
                    <div className="mt-1 w-10 h-10 rounded-xl bg-sand/20 shadow-sm border border-gold/20 flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                      <Icon size={18} className="text-gold group-hover:text-white transition-colors" />
                    </div>
                    <div className="space-y-1 text-left">
                      <h4 className="text-sm font-bold text-ocean font-sans">
                        {item.title}
                      </h4>
                      <p className="text-[11px] md:text-xs text-neutral-500 font-normal leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-ocean/5">
              <ImageDisclaimer />
            </div>
          </div>

          {/* RIGHT SIDE: FULL BUILDING IMAGE EN FRENTE AL TEXTO */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md lg:max-w-lg mx-auto rounded-3xl md:rounded-[2.5rem] shadow-2xl group border border-ocean/10 bg-gradient-to-b from-sky-50/70 via-white to-sand/30 p-2.5 sm:p-3.5"
            >
              {/* Full Image container - complete 15 floors and the entire lower pool area */}
              <div 
                className="relative rounded-2xl md:rounded-[2rem] overflow-hidden bg-white shadow-inner cursor-pointer"
                onClick={() => setIsFullscreen(true)}
              >
                <img 
                  src={buildingImage} 
                  alt="Vista completa de los 15 pisos y piscina inferior del Edificio Ademar 2 desde la playa" 
                  className="w-full h-auto object-contain block rounded-2xl md:rounded-[2rem] transition-transform duration-700 group-hover:scale-[1.015]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Floating pill badge: 15 Pisos & Piscina Inferior */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-ocean/90 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/20 shadow-md flex items-center gap-1.5 pointer-events-none">
                  <Sparkles size={12} className="text-gold shrink-0" />
                  <span>15 Pisos & Piscina Inferior</span>
                </div>

                {/* Quick Expand Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFullscreen(true);
                  }}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-white/95 hover:bg-white text-ocean text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-ocean/10 backdrop-blur-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="Ver imagen completa en alta resolución"
                >
                  <Maximize2 size={13} className="text-gold" />
                  <span className="text-[11px]">Ampliar</span>
                </button>
              </div>

              <div className="mt-2.5 px-2 flex justify-between items-center text-[11px] text-ocean/60 font-sans">
                <span className="font-medium">15 Pisos • Playa Privada • Piscina Inferior</span>
                <button 
                  onClick={() => setIsFullscreen(true)}
                  className="text-gold hover:text-gold/80 font-bold underline transition-colors cursor-pointer"
                >
                  Ver en detalle
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFullscreen(false)}
            className="fixed inset-0 z-[200] bg-ocean/95 backdrop-blur-xl flex flex-col items-center justify-center p-3 sm:p-6"
          >
            {/* Close Button */}
            <div className="w-full max-w-5xl flex justify-between items-center mb-3 px-2">
              <div className="text-white text-left">
                <p className="text-xs uppercase tracking-widest text-gold font-bold">Edificio Ademar 2</p>
                <h3 className="text-base sm:text-lg font-serif">Vista Completa: 15 Pisos y Piscina Inferior</h3>
              </div>
              <button
                onClick={() => setIsFullscreen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
                title="Cerrar"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Image Display */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] overflow-auto rounded-2xl shadow-2xl bg-white/5 border border-white/10 p-1 flex items-center justify-center"
            >
              <img 
                src={buildingImage} 
                alt="Vista completa de los 15 pisos y piscina inferior del Edificio Ademar 2" 
                className="max-h-[82vh] w-auto h-auto object-contain rounded-xl select-none"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

