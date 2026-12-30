import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palmtree, Waves, GlassWater, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';

const PISCINA_ADEMAR_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/Piscina%20Ademar.png?alt=media&token=9e3982e7-1b48-411f-98d0-91f2930de206";
import accesoPlaya from '../assets/images/acceso_playa_privada_1779393715409.webp';
import poolBar from '../assets/images/pool_bar_social_deck_1779393730577.webp';

export const BeachClub = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const features = [
    {
      icon: Waves,
      text: "Piscina Infinita Frontal",
      shortDesc: "Horizonte sin fin que se funde visualmente con el Mar Caribe.",
      image: PISCINA_ADEMAR_URL,
      alt: "Piscina Infinita Frontal - ADEMAR 2",
      desc: "Imponente piscina sin fin frente al mar que se funde visualmente con el azul del Mar Caribe, rodeada de zonas de asoleamiento diseñadas para el placer absoluto."
    },
    {
      icon: Palmtree,
      text: "Acceso Directo a Playa",
      shortDesc: "20x7 metros de playa privada exclusiva frente a las olas.",
      image: accesoPlaya,
      alt: "Acceso Directo a Playa - ADEMAR 2",
      desc: "Salida directa desde la zona común hacia los 20x7 metros de playa privada exclusiva, brindando comodidad absoluta, carpas de lujo y atención premium sobre la arena."
    },
    {
      icon: GlassWater,
      text: "Pool Bar & Social Deck",
      shortDesc: "Coctelería gourmet y atardeceres bajo pérgola de madera.",
      image: poolBar,
      alt: "Pool Bar & Social Deck - ADEMAR 2",
      desc: "Exclusiva barra de coctelería gourmet bajo la acogedora sombra de una pérgola de madera, integrada armoniosamente a la terraza de la piscina para disfrutar aperitivos de autor y los mejores atardeceres del Caribe."
    }
  ];

  const handlePrevModal = () => {
    setModalIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const handleNextModal = () => {
    setModalIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="pb-32 bg-sand relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl bg-white border border-sand/40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Side: Preview Image (Clickable for full modal zoom) */}
            <div 
              onClick={() => {
                setModalIndex(activeTab);
                setIsModalOpen(true);
              }}
              className="lg:col-span-7 xl:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-full overflow-hidden bg-ocean/5 cursor-zoom-in group/preview"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeTab}
                  src={features[activeTab].image} 
                  alt={features[activeTab].alt} 
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/preview:scale-[1.02] ${
                    activeTab === 0 ? 'object-[center_35%]' : 'object-center'
                  }`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/20 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating expand prompt */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-white/95 backdrop-blur-sm px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-md text-ocean text-[9px] sm:text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 translate-y-0 sm:translate-y-1 sm:opacity-0 sm:group-hover/preview:translate-y-0 sm:group-hover/preview:opacity-100 transition-all duration-300 border border-sand/40">
                <Info size={12} className="text-gold" />
                <span>Ver foto completa</span>
              </div>
            </div>
            
            {/* Right Side: Description and Custom Selectors */}
            <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-white">
              <div>
                <span className="text-gold text-[10px] font-bold uppercase tracking-[0.35em] mb-2 block">Experiencia Exclusiva</span>
                <h2 className="text-3xl sm:text-4xl font-serif mb-3 leading-tight italic text-ocean">Club de Playa Privada</h2>
                
                <p className="text-xs sm:text-sm text-ocean/70 leading-relaxed font-medium mb-5">
                  Un santuario diseñado para la sofisticación frente a las olas. Selecciona cada experiencia para descubrir los acabados y comodidades.
                </p>
                
                <div className="flex flex-col gap-2.5">
                  {features.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeTab === idx;
                    return (
                      <div
                        key={idx}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setActiveTab(idx);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            setActiveTab(idx);
                          }
                        }}
                        className={`flex gap-3.5 p-3.5 rounded-2xl text-left transition-all duration-300 w-full items-start group/btn cursor-pointer select-none ${
                          isActive 
                            ? 'bg-ocean text-white shadow-lg ring-1 ring-gold/30' 
                            : 'hover:bg-sand/30 bg-sand/15 text-ocean border border-sand/30'
                        }`}
                      >
                        <div className={`mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                          isActive ? 'bg-gold text-white shadow-sm' : 'bg-white text-gold border border-sand/40 group-hover/btn:scale-105'
                        }`}>
                          <Icon size={15} strokeWidth={2.2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-[11px] font-bold uppercase tracking-wider block transition-colors ${
                              isActive ? 'text-gold' : 'text-ocean font-semibold'
                            }`}>{item.text}</span>
                            {isActive && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModalIndex(idx);
                                  setIsModalOpen(true);
                                }}
                                className="text-[9px] font-bold uppercase tracking-wider text-gold hover:underline shrink-0"
                              >
                                Ver Detalle ↗
                              </button>
                            )}
                          </div>
                          <p className={`text-[11px] leading-snug transition-colors mt-1 ${
                            isActive ? 'text-white/85' : 'text-ocean/65 font-medium'
                          }`}>
                            {isActive ? item.desc : item.shortDesc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-sand/30">
                <ImageDisclaimer />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* High-End, Fully Responsive Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto"
          >
            {/* Backdrop Layer */}
            <div 
              className="absolute inset-0 bg-ocean/95 backdrop-blur-md" 
              onClick={() => setIsModalOpen(false)} 
            />
            
            {/* Container box */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-auto md:h-[580px] max-h-[92vh] z-[10001] border border-gold/20"
            >
              {/* Close Button floating top-right */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-white/90 backdrop-blur-sm text-ocean rounded-full shadow-lg hover:bg-gold hover:text-white transition-all duration-300"
                style={{ cursor: 'pointer' }}
                aria-label="Cerrar modal"
              >
                <X size={18} />
              </button>

              {/* Left Column: Image Area */}
              <div className="w-full md:w-[58%] lg:w-[62%] bg-ocean/10 relative overflow-hidden h-[280px] sm:h-[340px] md:h-full shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={modalIndex}
                    src={features[modalIndex].image}
                    alt={features[modalIndex].alt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`w-full h-full object-cover absolute inset-0 ${
                      modalIndex === 0 ? 'object-[center_35%]' : 'object-center'
                    }`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </AnimatePresence>
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/40 via-transparent to-transparent pointer-events-none" />

                {/* Left/Right carousel arrows */}
                <div className="absolute bottom-5 left-5 flex gap-2 z-40">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevModal();
                    }}
                    className="p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-ocean hover:bg-gold hover:text-white shadow-lg transition-all hover:scale-105 active:scale-95"
                    style={{ cursor: 'pointer' }}
                    title="Anterior"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextModal();
                    }}
                    className="p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-ocean hover:bg-gold hover:text-white shadow-lg transition-all hover:scale-105 active:scale-95"
                    style={{ cursor: 'pointer' }}
                    title="Siguiente"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              {/* Right Column: Coastal Luxury Technical Details */}
              <div className="w-full md:w-[42%] lg:w-[38%] p-6 sm:p-7 flex flex-col justify-between overflow-y-auto bg-white">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gold text-[9px] font-bold uppercase tracking-[0.3em] font-sans">
                      Amenidad Club de Playa
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-gold/10 text-gold text-[8px] font-mono font-bold">
                      {modalIndex + 1}/{features.length}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-serif text-ocean mb-2 tracking-tight">
                    {features[modalIndex].text}
                  </h3>
                  
                  <p className="text-xs text-ocean/80 leading-relaxed font-sans mb-4 font-medium">
                    {features[modalIndex].desc}
                  </p>

                  <div className="p-3.5 bg-sand/25 rounded-xl border border-gold/10 text-[11px] text-ocean/80 leading-relaxed space-y-2 mb-4">
                    <div className="flex items-start gap-1.5">
                      <span className="text-gold font-bold">✦</span>
                      <span>Ubicación en primera línea frente al Mar Caribe, Primera Ensenada.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-gold font-bold">✦</span>
                      <span>Sector Punta de Piedra, alta valorización y seguridad.</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-gold font-bold">✦</span>
                      <span>Mobiliario y maderas tratadas para alta resistencia marina.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-sand/40 mt-auto space-y-3">
                  <ImageDisclaimer />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 bg-sand/60 text-ocean py-2.5 px-3 rounded-xl text-[10px] font-bold uppercase tracking-wider border border-gold/20 hover:bg-gold hover:text-white transition-all duration-300 text-center"
                      style={{ cursor: 'pointer' }}
                    >
                      Cerrar
                    </button>
                    <button
                      id="btn-consultar-beach-club"
                      onClick={() => {
                        setIsModalOpen(false);
                        setTimeout(() => {
                          window.dispatchEvent(new CustomEvent('open-contact-modal'));
                        }, 300);
                      }}
                      className="flex-[1.6] bg-ocean text-sand py-2.5 px-4 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-gold hover:text-white transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 group text-center"
                      style={{ cursor: 'pointer' }}
                    >
                      <span>Consultar</span>
                      <span className="text-gold group-hover:text-white transition-transform group-hover:translate-x-0.5 duration-300">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
