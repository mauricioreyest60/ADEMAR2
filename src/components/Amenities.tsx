import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageDisclaimer } from './ImageDisclaimer';
import { 
  Waves, 
  Dumbbell, 
  Laptop, 
  Wind, 
  Palmtree, 
  GlassWater,
  X,
  ChevronLeft,
  ChevronRight 
} from 'lucide-react';

import { db } from '../lib/firebase';
import { collection, query, onSnapshot } from 'firebase/firestore';

const PISCINA_ADEMAR_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/Piscina%20Ademar.png?alt=media&token=9e3982e7-1b48-411f-98d0-91f2930de206";

// Authentic ADEMAR 2 luxury assets
import accesoPlaya from '../assets/images/acceso_playa_privada_1779393715409.webp';
import poolBar from '../assets/images/pool_bar_social_deck_1779393730577.webp';
import gimnasioLujo from '../assets/images/GIMNASIO PRIMER PISO.webp';
import spaZonasHumedas from '../assets/images/RENDER IA BANO TURCO MAYO 2026.webp';
import coworkingEjecutivo from '../assets/images/RENDER COWORKING MAYO 2026.webp';

export const Amenities = () => {
  const [dbAssets, setDbAssets] = useState<any[]>([]);
  const [selectedAmenity, setSelectedAmenity] = useState<number | null>(null);
  const [activeFullscreenImg, setActiveFullscreenImg] = useState<{ src: string, alt: string } | null>(null);
  const [isImageContain, setIsImageContain] = useState(false);

  // Auto-set optimal fit mode when selected amenity changes
  useEffect(() => {
    if (selectedAmenity === null) return;
    if (selectedAmenity === 3 || selectedAmenity === 5) {
      setIsImageContain(true);
    } else {
      setIsImageContain(false);
    }
  }, [selectedAmenity]);

  // Dynamic asset synchronization from Firestore
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    const timeout = setTimeout(() => {
      const q = query(collection(db, 'assets'));
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setDbAssets(docs);
        },
        (error) => {
          console.warn('Amenities: assets snapshot blocked or offline:', error.message);
        }
      );
    }, 50);

    return () => {
      clearTimeout(timeout);
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const amenities = [
    {
      id: 0,
      name: "Piscina Infinita",
      icon: Waves,
      defaultImage: PISCINA_ADEMAR_URL,
      keywords: ["piscina", "infinita", "pool", "piscina_infinita"],
      desc: "Espectacular piscina infinita con diseño vanguardista frente al mar caribe de Coveñas, que se funde visualmente con el azul del mar caribe, rodeada de solárium y áreas de descanso premium.",
      features: [
        "Vista panorámica ininterrumpida de Primera Ensenada",
        "Asoleadoras húmedas y secas de última gama",
        "Integración perfecta con los vientos marinos de Coveñas"
      ]
    },
    {
      id: 1,
      name: "Club de Playa",
      icon: Palmtree,
      defaultImage: accesoPlaya,
      keywords: ["playa", "beach", "mar", "acceso_playa", "club", "playa_privada"],
      desc: "Acceso exclusivo y directo desde las áreas sociales a los 20 metros de frente de playa privada sobre la Primera Ensenada. Disfruta de la comodidad absoluta sobre la arena con carpas de lujo, asoleadoras de diseño y atención premium.",
      features: [
        "Playa privada de 20x7 metros de alta tranquilidad",
        "Pérgolas exclusivas diseñadas con materiales naturales",
        "Ambiente privado y seguro a pocos pasos del Hotel Poblado"
      ]
    },
    {
      id: 2,
      name: "Pool Bar & Social Deck",
      icon: GlassWater,
      defaultImage: poolBar,
      keywords: ["bar", "poolbar", "terraza", "deck", "social", "pergolado"],
      desc: "Exclusiva barra de coctelería gourmet bajo la acogedora sombra de una pérgola de madera fina tropical, integrada armoniosamente a la terraza de la piscina para disfrutar aperitivos de autor frente al mar.",
      features: [
        "Pérgola de madera robusta y bar de coctelería de autor",
        "Mobiliario de exterior diseñado para disfrutar los atardeceres",
        "Espacio de tertulia y frescura bajo el sol caribeño"
      ]
    },
    {
      id: 3,
      name: "Gimnasio de Lujo",
      icon: Dumbbell,
      defaultImage: gimnasioLujo,
      keywords: ["gym", "gimnasio", "gim", "entrenamiento", "fitness"],
      desc: "Gimnasio completamente dotado de equipos de última generación de grado profesional. Diseñado para ofrecer una rutina activa.",
      features: [
        "Equipos profesionales de alta gama para entrenamiento y fuerza",
        "Entorno climatizado y confortable para el bienestar de tu salud"
      ]
    },
    {
      id: 4,
      name: "Spa con Zonas Húmedas",
      icon: Wind,
      defaultImage: spaZonasHumedas,
      keywords: ["spa", "humedas", "sauna", "masaje", "turco", "jacuzzi", "bienestar"],
      desc: "Un fascinante oasis diseñado para la descompresión muscular y la renovación absoluta. Incluye jacuzzi spa de hidromasaje, sauna de madera fina tratada y baño turco con aromaterapia integrada.",
      features: [
        "Circuito húmedo completo con cascada de sensaciones",
        "Sauna de madera técnicamente tratada",
        "Baño turco a vapor para depuración de la piel"
      ]
    },
    {
      id: 5,
      name: "Coworking Ejecutivo",
      icon: Laptop,
      defaultImage: coworkingEjecutivo,
      keywords: ["cowork", "coworking", "oficina", "trabajo", "sala_juntas", "negocios"],
      desc: "Zona de co-trabajo ejecutivo climatizada y optimizada para el nomadismo digital. Conectividad simétrica de alta velocidad y ambiente silencioso perfecto para videoconferencias corporativas.",
      features: [
        "Conectividad simétrica redundante de altísima velocidad",
        "Estaciones de trabajo individuales con tomas ergonómicas",
        "Mobiliario de diseño contemporáneo y asilamiento de sonido"
      ]
    }
  ];

  const getImageUrl = (item: typeof amenities[0]) => {
    return item.defaultImage;
  };

  const handlePrevModal = () => {
    if (selectedAmenity === null) return;
    setSelectedAmenity((prev) => (prev === 0 ? amenities.length - 1 : prev! - 1));
  };

  const handleNextModal = () => {
    if (selectedAmenity === null) return;
    setSelectedAmenity((prev) => (prev === amenities.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="amenidades" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] mb-3 sm:mb-4 block">Exclusividad & Estilo</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 sm:mb-6 text-ocean font-medium">Amenidades Diseñadas para el Bienestar</h2>
        <p className="max-w-2xl mx-auto opacity-60 mb-10 sm:mb-16 md:mb-20 leading-relaxed font-medium text-ocean text-sm sm:text-base">
          Espacios premium concebidos para sanar, conectar y sumergirse en la serenidad frente a las olas. Haz clic en cualquiera para abrir detalles e imágenes del diseño final:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {amenities.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              viewport={{ once: true, margin: "-20px" }}
              className="group relative bg-white border border-gold/15 rounded-3xl md:rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-[290px] sm:h-[340px] md:h-[380px] flex flex-col w-full cursor-pointer"
              onClick={() => setSelectedAmenity(item.id)}
            >
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={getImageUrl(item)}
                  alt={item.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                {/* Lighter, bottom-focused gradient to keep images bright and vibrant */}
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/85 via-ocean/20 to-transparent pointer-events-none" />
              </div>

              <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6 text-left pointer-events-none z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white mb-3 sm:mb-4 group-hover:bg-gold group-hover:text-white transition-colors duration-300 border border-white/30 shadow-sm">
                  <item.icon size={20} className="sm:w-6 sm:h-6 stroke-[1.75]" />
                </div>
                <h3 className="text-base sm:text-xl font-bold uppercase tracking-[0.1em] text-white mb-1 drop-shadow-sm">
                  {item.name}
                </h3>
                <p className="text-sand/90 text-[10px] sm:text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0">
                  <span>Ver Galería</span>
                  <span>→</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedAmenity !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center p-0 md:p-8 lg:p-12 overflow-y-auto"
            id={`modal-amenity-${selectedAmenity}`}
          >
            <div 
              className="absolute inset-0 bg-black/60 md:bg-ocean/95 md:backdrop-blur-md" 
              onClick={() => setSelectedAmenity(null)} 
            />
            
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-white rounded-t-[2.5rem] md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[85vh] md:h-[520px] max-h-[90vh] z-[10001] border-t md:border border-gold/15 mx-0 md:mx-4 pb-safe-nav md:pb-0"
            >
              <div className="w-12 h-1.5 bg-neutral-200 rounded-full absolute top-4 left-1/2 -translate-x-1/2 z-50 shrink-0 md:hidden" />

              <button
                onClick={() => setSelectedAmenity(null)}
                className="absolute top-4 right-4 md:top-5 md:right-5 z-50 p-2.5 bg-sand/90 text-ocean rounded-full shadow-lg hover:bg-gold hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
                style={{ cursor: 'pointer' }}
                aria-label="Cerrar modal"
              >
                <X size={18} />
              </button>

              <div className="w-full md:w-1/2 h-[180px] sm:h-[220px] md:h-full bg-neutral-950 relative overflow-hidden flex items-center justify-center shrink-0 group/media">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedAmenity}
                    src={getImageUrl(amenities[selectedAmenity])}
                    alt={amenities[selectedAmenity].name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={`w-full h-full absolute inset-0 transition-all duration-300 ${
                      isImageContain ? 'object-contain bg-neutral-950 p-1 md:p-3' : 'object-cover object-center'
                    }`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </AnimatePresence>
                
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/30 via-transparent to-transparent pointer-events-none" />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsImageContain(prev => !prev);
                  }}
                  className="absolute top-4 left-4 z-40 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-lg text-ocean text-[10px] font-bold uppercase tracking-wider shadow-lg hover:bg-gold hover:text-white transition-all flex items-center gap-1 cursor-pointer select-none"
                  style={{ cursor: 'pointer' }}
                >
                  <span>{isImageContain ? "✦ Enfoque" : "✦ Ver Completa"}</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveFullscreenImg({
                      src: getImageUrl(amenities[selectedAmenity]),
                      alt: amenities[selectedAmenity].name
                    });
                  }}
                  className="absolute top-4 right-14 z-40 px-3 py-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white text-[9px] tracking-wider uppercase font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer select-none"
                  style={{ cursor: 'pointer' }}
                >
                  Click para zoom ⛶
                </button>

                <div className="absolute bottom-4 left-4 flex gap-1.5 z-40">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevModal();
                    }}
                    className="p-2 md:p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-ocean hover:bg-gold hover:text-white shadow-xl transition-all hover:scale-105 active:scale-95 shrink-0"
                    style={{ cursor: 'pointer' }}
                    title="Anterior"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextModal();
                    }}
                    className="p-2 md:p-2.5 bg-white/95 backdrop-blur-sm rounded-full text-ocean hover:bg-gold hover:text-white shadow-xl transition-all hover:scale-105 active:scale-95 shrink-0"
                    style={{ cursor: 'pointer' }}
                    title="Siguiente"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto md:overflow-hidden bg-white h-[calc(100%-180px)] sm:h-[calc(100%-220px)] md:h-full">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-gold text-[9px] font-bold uppercase tracking-[0.3em] font-sans">
                      Amenidades del Proyecto
                    </span>
                    <span className="w-1.5 px-1 py-0.5 rounded bg-gold/10 text-gold text-[8px] font-mono font-bold">
                      {selectedAmenity + 1}/{amenities.length}
                    </span>
                  </div>
                  
                  <div className="inline-flex items-center justify-center p-2 bg-sand/80 rounded-lg text-ocean">
                    {React.createElement(amenities[selectedAmenity].icon, { size: 18, strokeWidth: 1.5 })}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif text-ocean tracking-tight font-bold">
                    {amenities[selectedAmenity].name}
                  </h3>
                  
                  <p className="text-[11px] sm:text-xs text-ocean/80 leading-relaxed font-sans font-medium text-left">
                    {amenities[selectedAmenity].desc}
                  </p>

                  <div className="p-3 bg-sand/35 rounded-xl border border-gold/5 text-[9px] sm:text-[10px] text-ocean/70 leading-relaxed font-semibold space-y-1.5 text-left">
                    {amenities[selectedAmenity].features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <span className="text-gold shrink-0">✦</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5 pt-3 border-t border-ocean/5 mt-3">
                  <ImageDisclaimer />
                  
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setSelectedAmenity(null)}
                      className="flex-1 bg-sand text-ocean py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] border border-gold/15 hover:bg-gold hover:text-white transition-all cursor-pointer text-center"
                    >
                      Volver
                    </button>
                    <button
                      id={`btn-consultar-amenity-${amenities[selectedAmenity].id}`}
                      onClick={() => {
                        setSelectedAmenity(null);
                        setTimeout(() => {
                           window.dispatchEvent(new CustomEvent('open-contact-modal'));
                        }, 300);
                      }}
                      className="flex-[1.4] bg-ocean text-sand py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition-all shadow-md flex items-center justify-center gap-1.5 group cursor-pointer"
                    >
                      <span>Consultar</span>
                      <span className="text-gold group-hover:text-white transition-transform group-hover:translate-x-1 duration-300">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeFullscreenImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[11000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 lg:p-12 cursor-zoom-out"
            onClick={() => setActiveFullscreenImg(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveFullscreenImg(null);
              }}
              className="absolute top-6 right-6 z-[11100] px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white rounded-full border border-white/10 hover:border-white/30 transition-all duration-300 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              <X size={14} className="stroke-[2.5]" />
              <span className="tracking-[0.25em]">Volver</span>
            </button>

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