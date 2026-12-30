import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createPortal } from 'react-dom';
import { X, Expand, Layers, Maximize2 } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';
import duplexTipo6Img from '../assets/images/planta_tipo_6_duplex_completo.webp';
import duplexTipo7Img from '../assets/images/planta_tipo_7_duplex_completo.webp';

const duplexTypes = [
  {
    id: "2",
    title: "Residencia tipo 6 Duplex",
    desc: "La Cúspide del Lujo. Distribución maestra que separa perfectamente el área social privada de los santuarios de descanso, incluyendo un jacuzzi privado en la terraza de la alcoba principal.",
    specs: "Area de Construcción: 226,10 M2. 3 Alcobas | 5 Baños |Deposito | Despensa | Estudio | Cocina abierta | 2 terrazas + Jacuzzi en alcoba ppal.",
    img: duplexTipo6Img,
    interiorImg: "https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.31.40%E2%85%A4PM.png?alt=media&token=a5bed580-72ea-484c-bbfb-5db580a3ebe8"
  },
  {
    id: "1",
    title: "Residencia tipo 7, Dúplex.",
    desc: "Grandeza en 2 niveles. Un espacio diseñado para capturar la inmensidad de la ciénaga caribe a través de grandes ventanales y una distribución fluida en dos niveles.",
    specs: "Area de Construcción: 134,90 M2. 3 Alcobas, 3 Baños, Cocina abierta, Estudio, 2 Terrazas.",
    img: duplexTipo7Img,
    interiorImg: "https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.29.40%E2%85%A4PM.png?alt=media&token=de9e6926-a516-4117-95b9-6b222f76ba69"
  }
];

export const DuplexResidences = () => {
  const [selectedPlan, setSelectedPlan] = React.useState<typeof duplexTypes[0] | null>(null);
  const [activeFullscreenImg, setActiveFullscreenImg] = React.useState<{ src: string; alt: string } | null>(null);

  React.useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeFullscreenImg) {
          setActiveFullscreenImg(null);
        } else {
          setSelectedPlan(null);
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeFullscreenImg]);

  return (
    <section id="duplex" className="py-16 md:py-28 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 sm:mb-12 gap-6 sm:gap-8 lg:gap-12">
          <div className="max-w-3xl">
            <span className="text-gold text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] mb-2 sm:mb-3 block">Double Height Experience</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif leading-tight text-ocean">Residencias Duplex</h2>
            <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-ocean/70 leading-relaxed font-medium">
              Diseños que desafían lo convencional. Nuestras unidades duplex ofrecen techos altos, distribuciones jerárquicas y una sensación de amplitud que solo el verdadero lujo arquitectónico puede brindar.
            </p>
            <div className="mt-4 sm:mt-6 text-xs sm:text-sm text-ocean/80 font-medium bg-sand/40 p-4 sm:p-5 rounded-2xl border border-gold/20 shadow-sm leading-relaxed">
              <span className="font-bold text-ocean">NOTA:</span> Las residencias dúplex se pueden ubicar en cualquier piso del edificio, respetando la ubicación en planta, los tipo 01 y 02, mirando al mar y los tipo 03 y 04 mirando a la ciénaga, con el valor en el piso indicado.
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6 shrink-0">
            <div className="flex flex-col items-center">
              <Layers className="text-gold mb-2" size={32} />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Dos Niveles</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 max-w-6xl mx-auto">
          {duplexTypes.map((type, i) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-ocean/5 flex flex-col h-full w-full"
            >
              {/* Image Preview Box - optimized for wide duplex plans displaying both levels */}
              <div 
                onClick={() => setSelectedPlan(type)}
                className="aspect-[16/10] bg-sand/30 rounded-xl sm:rounded-2xl mb-4 sm:mb-8 overflow-hidden relative flex items-center justify-center p-3 sm:p-6 border border-ocean/5 shadow-inner cursor-pointer"
              >
                <img 
                  src={type.img} 
                  alt={type.title} 
                  className="w-full h-full object-contain pointer-events-none transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Clean Luxury Floating Badge identifying entire plan levels */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-ocean text-white text-[8px] sm:text-[9px] font-bold uppercase tracking-widest px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow-lg z-10 flex items-center gap-1.5 border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Plano Completo: Niveles 1 y 2
                </div>

                <div className="absolute inset-0 bg-ocean/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 sm:px-6 py-2 sm:py-3 bg-white text-ocean text-[9px] sm:text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-2xl backdrop-blur-sm pointer-events-none">
                    Ampliar Plano Completo
                  </span>
                </div>
              </div>

              {type.id === "2" && (
                <div className="flex justify-between items-center -mt-3 sm:-mt-6 mb-4 sm:mb-6 px-1 sm:px-2">
                  <span className="text-[8px] sm:text-[10px] font-bold text-ocean/50 uppercase tracking-[0.1em] sm:tracking-[0.15em]">
                    planta primer nivel
                  </span>
                  <span className="text-[8px] sm:text-[10px] font-bold text-ocean/50 uppercase tracking-[0.1em] sm:tracking-[0.15em]">
                    planta segundo nivel
                  </span>
                </div>
              )}

              {/* Text / Technical Details Box */}
              <div className="flex flex-col flex-grow text-ocean text-left">
                <span className="text-gold text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] mb-2 sm:mb-3 block">Limited Edition</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-2 sm:mb-3 italic">{type.title}</h3>
                
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-ocean/50 mb-4 sm:mb-6 border-b border-ocean/5 pb-2 sm:pb-3">
                  {type.specs}
                </p>
                
                <p className="text-xs sm:text-sm text-ocean/70 leading-relaxed mb-6 sm:mb-8 flex-grow">
                  {type.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 mt-auto">
                  <button 
                    onClick={() => setSelectedPlan(type)}
                    className="py-3 sm:py-4 px-3 border border-ocean/15 hover:border-gold hover:text-white hover:bg-gold rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-widest transition-all duration-300 shadow-sm text-center"
                  >
                    Ver Plano Detallado
                  </button>
                  <button 
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('open-contact-modal'));
                    }}
                    className="py-3 sm:py-4 px-3 bg-ocean hover:bg-gold text-white rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-widest transition-all duration-300 shadow-md text-center"
                  >
                    Consultar Disponibilidad
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 sm:mt-12 flex flex-col items-center gap-4 text-center">
          <ImageDisclaimer />
        </div>
      </div>

      <AnimatePresence>
        {selectedPlan && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center bg-black/60 md:bg-transparent p-0 md:p-12 lg:p-24"
          >
            <div className="absolute inset-0 md:bg-ocean/95 md:backdrop-blur-md" onClick={() => setSelectedPlan(null)} />
            
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-7xl lg:max-h-[90vh] bg-white rounded-t-[2.5rem] md:rounded-[2rem] overflow-y-auto lg:overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[90vh] md:h-full max-h-[95vh] pb-safe-nav md:pb-0"
            >
              <div className="w-12 h-1.5 bg-neutral-200 rounded-full absolute top-4 left-1/2 -translate-x-1/2 z-50 shrink-0 md:hidden" />
              
              <button 
                onClick={() => setSelectedPlan(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 px-4 md:px-5 py-2 md:py-2.5 bg-white/95 backdrop-blur-md rounded-full text-ocean hover:text-gold border border-ocean/5 hover:border-gold/30 transition-all duration-300 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <X size={14} className="stroke-[2.5]" />
                <span className="tracking-[0.25em]">Volver</span>
              </button>
              
              <div className="w-full h-full bg-sand/30 p-6 md:p-12 flex flex-col justify-center relative overflow-hidden">
                <div className="flex items-center justify-center w-full h-full max-h-full">
                  <div 
                    onClick={() => setActiveFullscreenImg({ src: selectedPlan.img, alt: `${selectedPlan.title} - Plano de Distribución` })}
                    className="bg-white/95 backdrop-blur-sm rounded-3xl p-4 md:p-6 lg:p-8 border border-ocean/5 shadow-lg flex items-center justify-center w-full h-full max-h-full max-w-5xl overflow-hidden relative cursor-zoom-in group/img hover:border-gold/30 transition-all duration-300"
                  >
                    <div className="absolute top-4 right-4 text-[10px] font-bold text-ocean bg-sand/90 backdrop-blur-sm px-3 py-1.5 rounded-full opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 shadow-sm">
                      <Maximize2 size={11} className="text-gold" />
                      <span>Ampliar</span>
                    </div>
                    <motion.img 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      src={selectedPlan.img} 
                      alt={`${selectedPlan.title} - Plano de Distribución`} 
                      className="max-w-full max-h-full object-contain drop-shadow-[0_20px_40px_rgba(20,40,80,0.1)] group-hover/img:scale-101 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeFullscreenImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[11000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 lg:p-12 cursor-zoom-out"
            onClick={() => setActiveFullscreenImg(null)}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveFullscreenImg(null);
              }}
              className="absolute top-6 right-6 z-[210] px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white rounded-full border border-white/10 hover:border-white/30 transition-all duration-300 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              <X size={14} className="stroke-[2.5]" />
              <span className="tracking-[0.25em]">Volver</span>
            </button>

            {/* Interactive Image Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="relative w-full h-full flex items-center justify-center max-w-[95vw] max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeFullscreenImg.src}
                alt={activeFullscreenImg.alt}
                className="max-w-full max-h-full object-contain rounded-xl select-none drop-shadow-[0_25px_60px_rgba(0,0,0,0.6)] cursor-zoom-out"
                referrerPolicy="no-referrer"
                loading="lazy"
                onClick={() => setActiveFullscreenImg(null)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
