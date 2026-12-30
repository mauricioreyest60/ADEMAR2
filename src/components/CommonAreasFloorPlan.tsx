import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Waves, Coffee, Car, X, Sparkles, Check, Gamepad2 } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';

// Asset imports
import plantaGeneralZonasComunes from '../assets/images/regenerated_image_1788193709265.webp';
import plantaDetalladaPrimerPiso from '../assets/images/planta_detallada_zonas_comunes_primer_piso.webp';
import plantaGeneralSegundoPiso from '../assets/images/planta_general_zonas_comunes_segundo_piso.webp';
import jacuzziRender from '../assets/images/regenerated_image_1779412079371.webp';

import accesoVehicularImg from '../assets/images/regenerated_image_1779411382182.webp';
import wellnessHubImg from '../assets/images/regenerated_image_1779399965751.webp';
import saunaInteriorImg from '../assets/images/RENDER IA SK UP SAUNA MAYO 2026.webp';
import lobbySocialImg from '../RECEPCION Y LOBBY DOBLE ALTURA AGOSTO 2026.webp';
import lobbySocialTwoImg from '../SALA DE ESPERA AMBIENTADA AGO 2026.webp';
import terrazaPlayaImg from '../assets/images/acceso_playa_privada_1779393715409.webp';
import cocinaSocialImg from '../RENDER COCINA SOCIAL MAQUETE AGO 2026.webp';

export const CommonAreasFloorPlan = () => {
  const [selectedZone, setSelectedZone] = useState<any | null>(null);
  const [zoomedImg, setZoomedImg] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedZone(null);
        setZoomedImg(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const zones = [
    {
      id: 1,
      icon: Car,
      title: "Acceso vehicular y Rampa interna.",
      desc: "Ingreso vehicular sobre una vía de desaceleración, con rampa vehicular interna a los 3 pisos de amplios parqueaderos, vegetación tropical que da la bienvenida al hogar",
      image: accesoVehicularImg,
      subtitle: "Grand Entrance & Internal Ramp",
      bullets: [
        "Vía de desaceleración para máxima seguridad vial",
        "Cómoda rampa de acceso interna a 3 niveles de parqueaderos cubiertos",
        "Diseño paisajístico con vegetación endémica y palmeras tropicales",
        "Recepción majestuosa con lobby de espera y control de seguridad"
      ],
      highlights: "Ingreso exclusivo diseñado para garantizar privacidad, fluidez vial y el máximo confort desde el primer instante de ingreso."
    },
    {
      id: 2,
      icon: Waves,
      title: "Wellness Hub",
      desc: "Circuitos de bienestar integrados: Turco, Jacuzzis y salas de Masajes diseñadas para la desconexión total.",
      image: wellnessHubImg,
      image2: saunaInteriorImg,
      imageTitle1: "Spa & Circuitos",
      imageTitle2: "Interior Sauna",
      subtitle: "Spa & Wet Circuits",
      bullets: [
        "Baño Turco de última generación con aromaterapia y cielo estrellado",
        "Jacuzzis climatizados de hidromasaje rodeados de cubiertas de madera noble",
        "Salas de contemplación y masajes terapéuticos profesionales",
        "Duchas sensoriales y zonas de relajación orgánica"
      ],
      highlights: "Un santuario diseñado para resetear mente y cuerpo, rindiendo culto al bienestar y la tranquilidad caribeña."
    },
    {
      id: 3,
      icon: Coffee,
      title: "Lobby & Social",
      desc: "Un corazón social imponente que conecta el acceso principal con las zonas de esparcimiento frente al mar.",
      image: lobbySocialImg,
      image2: lobbySocialTwoImg,
      imageTitle1: "Recepción",
      imageTitle2: "Social Lounge",
      subtitle: "Grand Lobby & Premium Lounges",
      bullets: [
        "Lobby con iluminación natural y doble altura, con revestimientos de maderas finas",
        "Zonas de estar tipo lounge ideales para coworking informal, lectura o tertulia",
        "Estética inspirada en el bienestar costero y el diseño orgánico contemporáneo",
        "Acceso inmediato y vistas directas hacia los jardines y el mar"
      ],
      highlights: "El centro de la vida social del edificio. La perfecta transición entre el exterior, el confort doméstico y la inmensidad del océano."
    },
    {
      id: 4,
      icon: Map,
      title: "Terraza & Playa",
      desc: "Zona de piscina con asoleadoras que fluyen naturalmente hacia nuestra playa privada de 20x7 metros.",
      image: terrazaPlayaImg,
      subtitle: "Infinity Deck & Beach Experience",
      bullets: [
        "Playa privada de 20x7 metros con carpas y asoleadoras exclusivas para residentes",
        "Borde de piscina infinita tipo 'horizonte perdido' que se confunde con el Caribe",
        "Pool Bar integrado con servicio de bebidas y piqueos saludables"
      ],
      highlights: "El escenario definitivo: un espacio donde el lujo arquitectónico se funde directamente con la arena y la brisa marina del Caribe colombiano."
    },
    {
      id: 5,
      icon: Gamepad2,
      title: "Salón de Juegos",
      desc: "Espacio consagrado a la recreación, la diversión y el esparcimiento familiar, elementos esenciales de un estilo de vida pleno.",
      image: cocinaSocialImg,
      subtitle: "Salón de Juegos & Cocina Social",
      bullets: [
        "Áreas integradas para salas de estar y juegos de mesa selectos.",
        "Cocineta social completa con barra tipo bar y acabados en piedra y madera.",
        "Conectividad premium y pantalla de gran formato para disfrutar eventos en vivo.",
        "Mobiliario ergonómico de colección en un ambiente completamente climatizado."
      ],
      highlights: "La recreación y el disfrute del tiempo libre son vitales para la salud mental y la unión de la comunidad, ofreciendo momentos memorables en familia sin salir de casa."
    }
  ];

  return (
    <section id="zonas-comunes-plan" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Maestro de Planta</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">Planta Zonas Comunes</h2>
          <p className="max-w-3xl mx-auto text-lg opacity-60 leading-relaxed font-medium">
            Sincronía perfecta entre playa y arquitectura. Explora la distribución magistral del primer nivel, donde el parqueadero vehicular de 3 pisos te lleva por su recepción y sala de espera a un oasis de bienestar, culminando en una piscina de horizonte perdido, sobre una playa privada, frente al Mar Caribe.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-sand/20 p-3 sm:p-6 md:p-12 shadow-2xl border border-ocean/5"
        >
          <div className="space-y-12 sm:space-y-20 max-w-5xl mx-auto">
            {/* Planta General Primer Piso */}
            <div className="flex flex-col items-center">
              <div 
                onClick={() => setZoomedImg({ src: plantaGeneralZonasComunes, title: "Planta General Zonas Comunes Primer Piso" })}
                className="relative group cursor-zoom-in w-full bg-white rounded-2xl md:rounded-[2rem] p-2 sm:p-4 md:p-8 border border-ocean/5 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img 
                  id="img-planta-general-zonas-comunes"
                  src={plantaGeneralZonasComunes} 
                  alt="Planta General Zonas Comunes ADEMAR 2" 
                  className="w-full h-auto drop-shadow-2xl rounded-xl transition-transform duration-700 group-hover:scale-[1.015]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <p className="text-center mt-6 text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-ocean/60">
                planta general zonas comunes primer piso.
              </p>
            </div>

            {/* Planta Detallada Zonas Comunes Primer Piso */}
            <div className="flex flex-col items-center">
              <div 
                onClick={() => setZoomedImg({ src: plantaDetalladaPrimerPiso, title: "Planta Detallada Zonas Comunes Primer Piso" })}
                className="relative group cursor-zoom-in w-full bg-white rounded-2xl md:rounded-[2rem] p-2 sm:p-4 md:p-8 border border-ocean/5 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img 
                  id="img-planta-detallada-zonas-comunes"
                  src={plantaDetalladaPrimerPiso} 
                  alt="Planta Detallada Zonas Comunes Primer Piso ADEMAR 2" 
                  className="w-full h-auto drop-shadow-2xl rounded-xl transition-transform duration-700 group-hover:scale-[1.015]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <p className="text-center mt-6 text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-ocean/60">
                planta detallada zonas comunes primer piso.
              </p>
            </div>

            {/* Planta General Zonas Comunes Segundo Piso */}
            <div className="flex flex-col items-center">
              <div 
                onClick={() => setZoomedImg({ src: plantaGeneralSegundoPiso, title: "Planta General Zonas Comunes Segundo Piso" })}
                className="relative group cursor-zoom-in w-full bg-white rounded-2xl md:rounded-[2rem] p-2 sm:p-4 md:p-8 border border-ocean/5 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img 
                  id="img-planta-general-segundo-piso"
                  src={plantaGeneralSegundoPiso} 
                  alt="Planta General Zonas Comunes Segundo Piso ADEMAR 2" 
                  className="w-full h-auto drop-shadow-2xl rounded-xl transition-transform duration-700 group-hover:scale-[1.015]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <p className="text-center mt-6 text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-ocean/60">
                planta general zonas comunes segundo piso.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-ocean/10 pt-12">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-xs font-bold uppercase tracking-[0.15em] shadow-sm animate-pulse">
                Haz clic en cualquiera para abrir detalles e imágenes del diseño final
              </span>
            </div>

            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 overflow-x-auto md:overflow-visible hide-scrollbar snap-x snap-mandatory pb-6 px-6 -mx-6 md:mx-0 md:px-0 md:pb-0 pt-4 md:pt-0">
              {zones.map((item, i) => (
                <button
                  key={i}
                  id={`btn-zone-common-${item.id}`}
                  onClick={() => setSelectedZone(item)}
                  className="flex flex-col items-center md:items-start text-center md:text-left p-5 sm:p-6 rounded-2xl border border-gold/20 md:border-transparent hover:border-gold/30 hover:bg-white/80 bg-white/40 md:bg-transparent shadow-sm md:shadow-none transition-all duration-300 group cursor-pointer focus:outline-none min-w-[78vw] sm:min-w-[45vw] md:min-w-0 snap-center md:snap-align-none shrink-0"
                >
                  <div className="bg-sand/40 group-hover:bg-gold/15 p-3.5 sm:p-4 rounded-full transition-colors duration-300 mb-4 sm:mb-5">
                    <item.icon className="text-gold" size={24} strokeWidth={1.5} />
                  </div>
                  <h4 className="text-ocean text-xs font-bold uppercase tracking-wider mb-2 group-hover:text-gold transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-xs text-ocean/70 leading-relaxed font-normal normal-case mb-4">
                    {item.desc}
                  </p>
                  <span className="mt-auto text-[10px] font-bold text-gold uppercase tracking-wider flex items-center gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    Ver diseño final <Sparkles size={11} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            viewport={{ once: true }}
            className="mt-16 relative h-[600px] rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src={jacuzziRender} 
              alt="Outdoor Wellness & Jacuzzis ADEMAR 2" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
          
          <div className="mt-8 flex justify-center">
            <ImageDisclaimer />
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedZone && (
            <div className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center p-0 md:p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedZone(null)}
              className="absolute inset-0 bg-black/60 md:bg-ocean/85 md:backdrop-blur-md"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className={`relative bg-white text-ocean rounded-t-[2.5rem] md:rounded-3xl overflow-hidden ${selectedZone.image2 ? 'max-w-6xl' : 'max-w-5xl'} w-full grid grid-cols-1 lg:grid-cols-12 shadow-2xl border-t md:border border-gold/10 z-[10001] max-h-[90vh] lg:max-h-none overflow-y-auto lg:overflow-visible pb-safe-nav md:pb-0`}
            >
              {/* Drag Indicator */}
              <div className="w-12 h-1.5 bg-neutral-200 rounded-full absolute top-4 left-1/2 -translate-x-1/2 z-[60] shrink-0 md:hidden" />

              {/* Close button */}
              <button
                id="close-zone-modal"
                onClick={() => setSelectedZone(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-20 bg-sand/90 md:bg-ocean/10 hover:bg-gold hover:text-white md:hover:bg-gold/20 md:hover:text-ocean text-ocean p-2 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Cerrar modal"
              >
                <X size={20} />
              </button>

              {/* Image side */}
              <div className={`relative ${selectedZone.image2 ? 'lg:col-span-6 h-[500px] lg:h-auto min-h-[450px]' : 'lg:col-span-5 h-[300px] lg:h-auto min-h-[300px]'}`}>
                {selectedZone.image2 ? (
                  <div className="flex flex-col gap-4 h-full w-full p-4 bg-sand/15">
                    <div 
                      onClick={() => setZoomedImg({ src: selectedZone.image, title: `${selectedZone.title} - ${selectedZone.imageTitle1 || 'Detalle'}` })}
                      className="relative flex-1 overflow-hidden rounded-2xl shadow-md border border-ocean/5 group cursor-zoom-in"
                    >
                      <img
                        src={selectedZone.image}
                        alt={`${selectedZone.title} - ${selectedZone.imageTitle1 || 'Detalle'}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute bottom-3 left-3 bg-ocean/80 backdrop-blur-sm text-gold px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider rounded">
                        {selectedZone.imageTitle1 || 'Vista 1'}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Sparkles size={12} className="text-gold" />
                      </div>
                    </div>
                    <div 
                      onClick={() => setZoomedImg({ src: selectedZone.image2, title: `${selectedZone.title} - ${selectedZone.imageTitle2 || 'Detalle 2'}` })}
                      className="relative flex-1 overflow-hidden rounded-2xl shadow-md border border-ocean/5 group cursor-zoom-in"
                    >
                      <img
                        src={selectedZone.image2}
                        alt={`${selectedZone.title} - ${selectedZone.imageTitle2 || 'Detalle 2'}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute bottom-3 left-3 bg-ocean/80 backdrop-blur-sm text-gold px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider rounded">
                        {selectedZone.imageTitle2 || 'Vista 2'}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Sparkles size={12} className="text-gold" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div 
                    onClick={() => setZoomedImg({ src: selectedZone.image, title: selectedZone.title })}
                    className="relative w-full h-full cursor-zoom-in overflow-hidden group"
                  >
                    <img
                      src={selectedZone.image}
                      alt={selectedZone.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Sparkles size={12} className="text-gold" />
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/80 via-transparent to-transparent lg:hidden pointer-events-none" />
              </div>

              {/* Content side */}
              <div className={`p-8 md:p-12 ${selectedZone.image2 ? 'lg:col-span-6' : 'lg:col-span-7'} flex flex-col justify-center`}>
                <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">
                  {selectedZone.subtitle}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-ocean mb-6 leading-tight">
                  {selectedZone.title}
                </h3>
                <p className="text-sm text-ocean/80 leading-relaxed mb-8 font-medium">
                  {selectedZone.highlights}
                </p>

                <div className="border-t border-ocean/10 pt-6 mb-8">
                  <span className="text-gold text-[10px] uppercase font-bold tracking-widest block mb-4">
                    Características Destacadas
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedZone.bullets.map((bullet: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="bg-sand/30 p-1 rounded-full text-gold mt-0.5">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-ocean/75 leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center bg-sand/15 p-4 rounded-xl">
                  <span className="text-[10px] uppercase tracking-wider font-medium text-ocean/60">
                    Ademar 2 · Coveñas
                  </span>
                  <button
                    onClick={() => setSelectedZone(null)}
                    className="text-xs uppercase tracking-widest font-bold text-gold hover:text-ocean transition-colors duration-200"
                  >
                    Volver a la Página
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoomedImg && (
          <div className="fixed inset-0 z-[11000] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedImg(null)}
              className="absolute inset-0 bg-ocean/90 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-6xl bg-white rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-10 shadow-2xl flex flex-col items-center justify-center overflow-hidden max-h-[92vh] md:max-h-[90vh] z-[11001]"
            >
              <button
                onClick={() => setZoomedImg(null)}
                className="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 md:w-12 md:h-12 bg-sand rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all z-20"
                aria-label="Cerrar pantalla completa"
              >
                <X size={20} />
              </button>
              <div className="w-full flex-grow flex flex-col items-center justify-center min-h-0 overflow-hidden p-2 md:p-6">
                <h3 className="text-xl md:text-2xl font-serif text-ocean mb-4 select-none tracking-wide text-center">
                  {zoomedImg.title}
                </h3>
                <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden rounded-xl bg-sand/10 border border-ocean/5 p-4">
                  <img 
                    src={zoomedImg.src} 
                    alt={zoomedImg.title}
                    className="max-w-full max-h-[70vh] object-contain transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-4 md:mt-6 flex justify-center w-full shrink-0">
                <ImageDisclaimer />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  </section>
);
};

