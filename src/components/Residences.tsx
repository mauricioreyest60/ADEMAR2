import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createPortal } from 'react-dom';
import { X, Maximize2, Bed, Bath, Sparkles, Compass } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';
import residenceTipo1Img from '../assets/images/planta_apto_tipo_1_110m2.webp';
import residenceTipo2Img from '../assets/images/planta_apto_tipo_2_65m2.webp';
import residenceTipo3Img from '../assets/images/planta_apto_tipo_3_227m2.webp';
import residenceTipo4Img from '../assets/images/planta_apto_tipo_4_95m2.webp';
import residenceTipo5Img from '../assets/images/planta_apto_tipo_5_34m2.webp';
import interiorSocialAptoTipo1Img from '../assets/images/render_z_social_apto_tipo_1_ago_2026.webp';
import interiorSocialAptoTipo2Img from '../assets/images/render_z_social_apto_tipo_2_ago_2026.webp';
import interiorSocialAptoTipo3Img from '../assets/images/render_z_social_apto_tipo_3_ago_2026.webp';
import interiorSocialAptoTipo4Img from '../assets/images/render_z_social_apto_tipo_4_ago_2026.webp';
import interiorApartaestudioTipo5Img from '../assets/images/render_apartaestudio_tipo_5_sep_2026.webp';
import interiorResidenciaImg from '../assets/images/regenerated_image_1779933523173.webp';

const residenceTypes = [
  { 
    id: "1", 
    title: "Residencia Tipo 1", 
    subtitle: "Sinfonía Familiar",
    view: "PLAYA",
    area: "110.30 m²",
    bedrooms: "3 Alcobas",
    bathrooms: "3 Baños",
    desc: "Espacios integrados con gran terraza social, vistas al mar y cocina abierta de concepto contemporáneo.",
    img: residenceTipo1Img,
    interiorImg: interiorSocialAptoTipo1Img,
    badge: "1"
  },
  { 
    id: "3", 
    title: "Residencia Tipo 2", 
    subtitle: "Refugio Privado",
    view: "CIÉNAGA",
    area: "65.15 m²",
    bedrooms: "1 Alcoba",
    bathrooms: "2 Baños",
    desc: "Lujo minimalista optimizado para la desconexión total con terraza privada y cocina abierta.",
    img: residenceTipo2Img,
    interiorImg: interiorSocialAptoTipo2Img,
    badge: "2"
  },
  { 
    id: "4", 
    title: "Residencia Tipo 3", 
    subtitle: "Amplitud y Elegancia",
    view: "PLAYA",
    area: "227.20 m²",
    bedrooms: "4 Alcobas",
    bathrooms: "5 Baños",
    desc: "Espacios generosos para la máxima comodidad familiar con vistas panorámicas excepcionales frente a la playa.",
    note: "Alternativa con vista a la playa que comprende el área de 2 residencias tipo 1.",
    img: residenceTipo3Img,
    interiorImg: interiorSocialAptoTipo3Img,
    badge: "3"
  },
  { 
    id: "2", 
    title: "Residencia Tipo 4", 
    subtitle: "Esencia de Costa",
    view: "CIÉNAGA",
    area: "95.80 m²",
    bedrooms: "2 Alcobas",
    bathrooms: "3 Baños",
    desc: "Equilibrio perfecto entre modernidad, confort y vistas panorámicas hacia la ciénaga y la brisa marina.",
    note: "Alternativa con vista a la ciénaga que comprende el área de 1.5 residencias tipo 2.",
    img: residenceTipo4Img,
    interiorImg: interiorSocialAptoTipo4Img,
    badge: "4" 
  },
  { 
    id: "5", 
    title: "Residencia Tipo 5", 
    subtitle: "Horizonte Sereno",
    view: "CIÉNAGA",
    area: "34.50 m²",
    bedrooms: "1 Alcoba",
    bathrooms: "1 Baño",
    desc: "Silueta compacta de alta gama para el descanso absoluto, con cocina abierta y vistas naturales.",
    note: "Alternativa con vista a la ciénaga siempre anexo a la existencia de la residencia tipo 4.",
    img: residenceTipo5Img,
    interiorImg: interiorApartaestudioTipo5Img,
    badge: "5" 
  },
];

export const Residences = () => {
  const [selectedPlan, setSelectedPlan] = React.useState<typeof residenceTypes[0] | null>(null);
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
    <section id="residencias" className="py-20 md:py-32 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 md:mb-20 gap-4 sm:gap-6">
          <div className="max-w-xl">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.25em] mb-2 sm:mb-3 block">Exclusividad</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-tight text-ocean">Espacios a tu Medida</h2>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-ocean/80 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gold/20 shadow-xs">
              48 Unidades • 5 Tipologías
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {residenceTypes.map((type, i) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true, margin: "-20px" }}
              className="group bg-white p-5 sm:p-7 md:p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full w-full border border-gold/15"
            >
              <div 
                onClick={() => setSelectedPlan(type)}
                className="aspect-[4/3] sm:aspect-[4/5] bg-sand/40 rounded-2xl mb-6 overflow-hidden relative flex items-center justify-center p-3 sm:p-4 border border-sand cursor-pointer"
              >
                <img 
                  src={type.img} 
                  alt={type.title}
                  className="w-full h-full object-contain pointer-events-none transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                {/* Large Visible View Badge (PLAYA / CIÉNAGA) */}
                <div className="absolute top-3 left-3 bg-ocean text-white backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest shadow-md border border-gold/40 flex items-center gap-1.5 z-10">
                  <Compass size={14} className="text-gold" />
                  <span className="text-sand/90 text-[10px]">VISTA</span>
                  <span className="text-gold font-extrabold text-xs uppercase tracking-wider">{type.view}</span>
                </div>

                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-ocean shadow-xs border border-gold/20 z-10">
                  TIPO {type.badge || type.id}
                </div>
                
                {/* Area badge */}
                <div className="absolute bottom-3 left-3 bg-ocean/90 text-white backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-wider shadow-sm z-10">
                  {type.area}
                </div>

                <div className="absolute inset-0 bg-ocean/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer z-10">
                  <button 
                    onClick={() => setSelectedPlan(type)}
                    className="p-3.5 bg-white text-ocean rounded-full shadow-xl translate-y-3 group-hover:translate-y-0 transition-transform flex items-center gap-2 text-xs font-bold px-5"
                    aria-label="Ver plano en detalle"
                  >
                    <Maximize2 size={18} className="text-gold" />
                    <span>Ver Plano y Render</span>
                  </button>
                </div>
              </div>
              
              <div className="flex-grow flex flex-col">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="text-xl font-serif italic text-ocean">{type.title}</h3>
                  <span className="text-[11px] font-bold text-gold uppercase tracking-wider">{type.subtitle}</span>
                </div>
                
                {/* Specs pills */}
                <div className="flex flex-wrap items-center gap-2 my-3 text-xs text-ocean/80">
                  <span className="bg-ocean text-gold px-2.5 py-1 rounded-md font-bold text-[11px] flex items-center gap-1.5 shadow-xs border border-gold/30">
                    <Compass size={13} className="text-gold" /> Vista {type.view === 'PLAYA' ? 'Playa' : 'Ciénaga'}
                  </span>
                  <span className="bg-sand/60 px-2.5 py-1 rounded-md font-semibold flex items-center gap-1">
                    <Bed size={13} className="text-gold" /> {type.bedrooms}
                  </span>
                  <span className="bg-sand/60 px-2.5 py-1 rounded-md font-semibold flex items-center gap-1">
                    <Bath size={13} className="text-gold" /> {type.bathrooms}
                  </span>
                </div>

                <p className="text-xs text-ocean/70 leading-relaxed font-normal mb-4">
                  {type.desc}
                </p>

                {type.note && (
                  <div className="mt-auto mb-4 bg-sand/30 p-2.5 rounded-xl border border-gold/15">
                    <p className="text-[10px] text-ocean/60 leading-tight">
                      <span className="font-bold text-gold">Nota:</span> {type.note}
                    </p>
                  </div>
                )}
              </div>

              <button 
                id={`btn-ver-plano-${type.id}`}
                onClick={() => setSelectedPlan(type)}
                className="w-full py-3.5 bg-sand/40 hover:bg-ocean hover:text-white border border-ocean/15 rounded-xl text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-300 text-ocean mt-auto shadow-xs flex items-center justify-center gap-1.5"
              >
                <span>Ver Plano Detallado</span>
                <Sparkles size={12} className="text-gold group-hover:text-white" />
              </button>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-xs md:text-sm text-ocean/80 font-medium max-w-4xl bg-white/80 px-6 py-4 rounded-2xl border border-gold/20 shadow-sm leading-relaxed">
            <span className="font-bold text-ocean">NOTA:</span> Las residencias tipo 3, 4 y 5 se pueden ubicar en cualquier piso del edificio, respetando la ubicación en planta, y dependiendo de la disponibilidad en ese piso, con el valor en el piso indicado
          </p>
          <ImageDisclaimer />
        </div>
      </div>

      {/* Modal for detailed plans */}
      <AnimatePresence>
        {selectedPlan && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center bg-black/60 md:bg-transparent p-0 md:p-12 lg:p-24"
            >
              <div className="absolute inset-0 md:bg-ocean/95 md:backdrop-blur-sm" onClick={() => setSelectedPlan(null)} />
              
              <motion.div 
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className={`relative w-full ${(selectedPlan.badge === "1" || selectedPlan.badge === "2" || selectedPlan.badge === "3" || selectedPlan.badge === "4" || selectedPlan.badge === "5") ? "max-w-7xl lg:max-h-[90vh]" : "max-w-6xl lg:max-h-[85vh]"} bg-white rounded-t-[2.5rem] md:rounded-[2rem] overflow-y-auto lg:overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[90vh] md:h-auto max-h-[95vh] z-[10001] pb-safe-nav md:pb-0`}
              >
              {/* Drag indicator */}
              <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto my-4 md:hidden shrink-0" />
              
              <button 
                onClick={() => setSelectedPlan(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 px-4 md:px-5 py-2 md:py-2.5 bg-white/95 backdrop-blur-md rounded-full text-ocean hover:text-gold border border-ocean/5 hover:border-gold/30 transition-all duration-300 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <X size={14} className="stroke-[2.5]" />
                <span className="tracking-[0.25em]">Volver</span>
              </button>

              {(selectedPlan.badge === "1" || selectedPlan.badge === "2" || selectedPlan.badge === "3" || selectedPlan.badge === "4" || selectedPlan.badge === "5") ? (
                /* Residencia Tipo 1, 2, 3, 4 & 5 - Shared Screen View with NO text and maximum image size */
                <div className="w-full h-full bg-sand/30 p-2 sm:p-6 md:p-12 flex flex-col justify-center relative overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8 w-full h-full max-h-full items-center">
                    {/* Plano de Distribución - Max Size */}
                    <div 
                      onClick={() => setActiveFullscreenImg({ src: selectedPlan.img, alt: `${selectedPlan.title} - Plano de Distribución - VISTA ${selectedPlan.view}` })}
                      className="bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-3xl p-3 sm:p-6 md:p-8 border border-ocean/5 shadow-lg flex flex-col items-center justify-center w-full min-h-[300px] sm:min-h-[380px] lg:h-full overflow-hidden cursor-zoom-in group/img hover:border-gold/30 transition-all duration-300 relative"
                    >
                      {/* Large Orientation Indicator */}
                      <div className="absolute top-4 left-4 z-20 bg-ocean text-white px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-bold tracking-widest shadow-xl border border-gold/40 flex items-center gap-2 backdrop-blur-md">
                        <Compass size={15} className="text-gold" />
                        <span className="text-sand/80 text-[10px] sm:text-xs">ORIENTACIÓN:</span>
                        <span className="text-gold font-extrabold uppercase text-xs sm:text-sm tracking-wider bg-white/10 px-2 py-0.5 rounded-md">{selectedPlan.view}</span>
                      </div>

                      {/* Plano title badge */}
                      <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-ocean/10 text-ocean text-[10px] sm:text-[11px] font-bold tracking-wider uppercase shadow-sm">
                        Plano Arquitectónico
                      </div>

                      <div className="absolute top-4 right-4 text-[10px] font-bold text-ocean bg-sand/95 hover:bg-gold hover:text-ocean backdrop-blur-sm px-3.5 py-1.5 rounded-full opacity-90 sm:opacity-0 sm:group-hover/img:opacity-100 transition-all duration-300 flex items-center gap-1.5 shadow-md z-20 border border-gold/30">
                        <Maximize2 size={12} className="text-ocean" />
                        <span className="hidden sm:inline">Ampliar Plano</span>
                        <span className="sm:hidden">Ampliar</span>
                      </div>
                      <motion.img 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        src={selectedPlan.img} 
                        alt={`${selectedPlan.title} - Plano de Distribución`} 
                        className="max-w-full max-h-full object-contain drop-shadow-[0_20px_40px_rgba(20,40,80,0.1)] group-hover/img:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </div>

                    {/* Foto de diseño interior - Max Size */}
                    <div 
                      onClick={() => setActiveFullscreenImg({ src: selectedPlan.interiorImg, alt: `${selectedPlan.title} - ${selectedPlan.badge === "5" ? "Render Apartaestudio" : "Zona Social y Cocina"}` })}
                      className="bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-3xl p-3 sm:p-6 md:p-8 border border-ocean/5 shadow-lg flex flex-col items-center justify-center w-full min-h-[300px] sm:min-h-[380px] lg:h-full overflow-hidden cursor-zoom-in group/img hover:border-gold/30 transition-all duration-300 relative"
                    >
                      {/* Render title badge */}
                      <div className="absolute top-4 left-4 z-20 bg-ocean/90 text-sand px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-bold tracking-widest shadow-xl border border-gold/40 flex items-center gap-2 backdrop-blur-md">
                        <Sparkles size={14} className="text-gold" />
                        <span className="text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider">
                          {selectedPlan.badge === "5" ? "Render Apartaestudio" : "Render Zona Social & Cocina"}
                        </span>
                      </div>

                      <div className="absolute top-4 right-4 text-[10px] font-bold text-ocean bg-sand/95 hover:bg-gold hover:text-ocean backdrop-blur-sm px-3.5 py-1.5 rounded-full opacity-90 sm:opacity-0 sm:group-hover/img:opacity-100 transition-all duration-300 flex items-center gap-1.5 shadow-md z-20 border border-gold/30">
                        <Maximize2 size={12} className="text-ocean" />
                        <span className="hidden sm:inline">Ampliar Render</span>
                        <span className="sm:hidden">Ampliar</span>
                      </div>
                      <motion.img 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                        src={selectedPlan.interiorImg} 
                        alt={`${selectedPlan.title} - ${selectedPlan.badge === "5" ? "Render Apartaestudio" : "Render Zona Social y Cocina"}`} 
                        className="max-w-full max-h-full object-contain rounded-2xl drop-shadow-[0_20px_40px_rgba(20,40,80,0.1)] group-hover/img:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Dynamic specifications layout for other tipologies */
                <>
                  <div className="w-full lg:w-2/3 bg-sand/40 p-6 lg:p-8 flex flex-col justify-center min-h-[400px] lg:h-full relative selection:bg-gold/10 overflow-y-auto lg:overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full lg:h-[calc(100%-1rem)] max-h-full">
                      {/* Plano de Distribución */}
                      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-ocean/5 shadow-md flex flex-col items-center justify-between h-full group hover:shadow-lg transition-all duration-300">
                        <span className="text-[10px] font-bold text-gold uppercase tracking-[0.25em] mb-4 text-center">
                          Plano de Distribución
                        </span>
                        <div className="flex-1 flex items-center justify-center w-full min-h-[220px] max-h-[45vh] lg:max-h-full overflow-hidden">
                          <motion.img 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            src={selectedPlan.img} 
                            alt={`${selectedPlan.title} - Plano`} 
                            className="max-w-full max-h-full object-contain drop-shadow-[0_15px_30px_rgba(20,40,80,0.08)] group-hover:scale-102 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                        </div>
                      </div>

                      {/* Foto del Interior */}
                      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-ocean/5 shadow-md flex flex-col items-center justify-between h-full group hover:shadow-lg transition-all duration-300">
                        <span className="text-[10px] font-bold text-gold uppercase tracking-[0.25em] mb-4 text-center">
                          Diseño y Confort Interior
                        </span>
                        <div className="flex-1 flex items-center justify-center w-full min-h-[220px] max-h-[45vh] lg:max-h-full overflow-hidden rounded-xl">
                          <motion.img 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                            src={selectedPlan.interiorImg} 
                            alt={`${selectedPlan.title} - Interior`} 
                            className="max-w-full max-h-full object-cover rounded-xl drop-shadow-[0_15px_30px_rgba(20,40,80,0.08)] group-hover:scale-102 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/3 p-6 md:p-10 text-ocean flex flex-col justify-start lg:justify-center overflow-y-auto bg-white/50 backdrop-blur-sm border-t lg:border-t-0 lg:border-l border-ocean/5 h-auto lg:h-full">
                    <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block">Ficha Técnica</span>
                    <h3 className="text-3xl md:text-4xl font-serif mb-5 text-ocean leading-tight">{selectedPlan.title}</h3>
                    <div className="h-[2px] w-12 bg-gold/30 mb-6" />
                    <p className="text-sm opacity-85 font-serif leading-relaxed tracking-[0.02em] mb-8 whitespace-pre-line">
                      {selectedPlan.desc}
                    </p>
                    
                    <div className="space-y-6">
                      <div className="pt-6 border-t border-ocean/5">
                        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-gold mb-2">Acabados Sugeridos</p>
                        <p className="text-xs opacity-70 font-sans leading-relaxed">
                          Pisos de porcelanato rectificado premium, carpintería arquitectónica en maderas nobles, cocina integrada con mesón en cuarzo y griferías de alta gama.
                        </p>
                      </div>
                      
                      <div className="bg-sand/30 p-4 rounded-xl border border-ocean/5">
                        <ImageDisclaimer />
                      </div>

                      <button 
                        id={`btn-cotizar-modal-${selectedPlan.id}`}
                        onClick={() => {
                          setSelectedPlan(null);
                          setTimeout(() => {
                            window.dispatchEvent(new CustomEvent('open-contact-modal'));
                          }, 300);
                        }}
                        className="w-full bg-ocean hover:bg-gold text-sand hover:text-ocean py-4.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                      >
                        Cotizar esta unidad
                      </button>
                    </div>
                  </div>
                </>
              )}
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
              {activeFullscreenImg.alt.includes('VISTA') && (
                <div className="absolute top-6 left-6 z-[220] bg-ocean/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-gold/40 text-sand shadow-2xl flex items-center gap-2.5">
                  <Compass size={18} className="text-gold animate-pulse" />
                  <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-sand/80">ORIENTACIÓN:</span>
                  <span className="text-gold font-extrabold text-sm md:text-base tracking-widest">
                    {activeFullscreenImg.alt.includes('VISTA PLAYA') ? 'PLAYA' : 'CIÉNAGA'}
                  </span>
                </div>
              )}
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
