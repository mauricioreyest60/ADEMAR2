import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ZoomIn, X, Waves, Palmtree, GlassWater, Dumbbell, Wind, Laptop, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ImageDisclaimer } from '../components/ImageDisclaimer';

// 6 Amenities luxury assets
const PISCINA_ADEMAR_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/Piscina%20Ademar.png?alt=media&token=9e3982e7-1b48-411f-98d0-91f2930de206";
import accesoPlaya from '../assets/images/acceso_playa_privada_1779393715409.webp';
import poolBar from '../assets/images/pool_bar_social_deck_1779393730577.webp';
import gimnasioLujo from '../assets/images/GIMNASIO PRIMER PISO.webp';
import spaZonasHumedas from '../assets/images/RENDER IA BANO TURCO MAYO 2026.webp';
import coworkingEjecutivo from '../assets/images/RENDER COWORKING MAYO 2026.webp';

// Common Areas floor plans
import plantaGeneralZonasComunes from '../assets/images/regenerated_image_1788193709265.webp';
import plantaDetalladaPrimerPiso from '../assets/images/planta_detallada_zonas_comunes_primer_piso.webp';
import plantaZonasComunesSegundoPiso from '../assets/images/planta_general_zonas_comunes_segundo_piso.webp';

interface AmenityItem {
  id: string;
  name: string;
  category: string;
  tag: string;
  image: string;
  icon: React.ElementType;
}

const amenitiesData: AmenityItem[] = [
  {
    id: 'piscina-infinita',
    name: 'Piscina Infinita',
    category: 'Amenidad',
    tag: 'Frente al Mar',
    image: PISCINA_ADEMAR_URL,
    icon: Waves,
  },
  {
    id: 'club-de-playa',
    name: 'Club de Playa',
    category: 'Amenidad',
    tag: 'Playa Privada 20x7m',
    image: accesoPlaya,
    icon: Palmtree,
  },
  {
    id: 'pool-bar',
    name: 'Pool Bar & Social Deck',
    category: 'Amenidad',
    tag: 'Terraza & Pérgola',
    image: poolBar,
    icon: GlassWater,
  },
  {
    id: 'gimnasio-lujo',
    name: 'Gimnasio de Lujo',
    category: 'Amenidad',
    tag: 'Fitness de Alta Gama',
    image: gimnasioLujo,
    icon: Dumbbell,
  },
  {
    id: 'spa-humedas',
    name: 'Spa con Zonas Húmedas',
    category: 'Amenidad',
    tag: 'Sauna & Turco',
    image: spaZonasHumedas,
    icon: Wind,
  },
  {
    id: 'coworking-ejecutivo',
    name: 'Coworking Ejecutivo',
    category: 'Amenidad',
    tag: 'Business & Conectividad',
    image: coworkingEjecutivo,
    icon: Laptop,
  },
];

const floorPlansData: AmenityItem[] = [
  {
    id: 'planta-general',
    name: 'Planta Primer Piso · Zonas Comunes y Club de Playa',
    category: 'Planta Zonas Comunes',
    tag: 'Primer Piso · Playa & Piscina',
    image: plantaGeneralZonasComunes,
    icon: Map,
  },
  {
    id: 'planta-detallada',
    name: 'Planta Detallada Primer Piso · Zonas Comunes y Lobby',
    category: 'Planta Zonas Comunes',
    tag: 'Primer Piso · Detallada',
    image: plantaDetalladaPrimerPiso,
    icon: Map,
  },
  {
    id: 'planta-segundo-piso',
    name: 'Planta Segundo Piso · Circuito Spa & Wellness',
    category: 'Planta Zonas Comunes',
    tag: 'Segundo Piso · Wellness',
    image: plantaZonasComunesSegundoPiso,
    icon: Map,
  },
];

export const AmenitiesPage = () => {
  const [fullscreenImage, setFullscreenImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEO 
        title="Amenidades y Plantas de Zonas Comunes | ADEMAR 2 Coveñas"
        description="Conoce las 6 amenidades de lujo y las 3 plantas de zonas comunes en ADEMAR 2 Coveñas: Piscina Infinita, Club de Playa, Pool Bar, Gimnasio, Spa y Coworking."
        canonicalPath="/amenidades"
      />

      <div className="min-h-screen bg-sand pt-24 sm:pt-28 pb-32 sm:pb-36 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header Navigation */}
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ocean/70 hover:text-gold transition-colors py-2 px-3 rounded-full bg-white/70 border border-gold/15 shadow-xs"
            >
              <ArrowLeft size={16} />
              <span>Volver al Inicio</span>
            </Link>
            <span className="text-[11px] uppercase font-bold tracking-widest text-ocean/60 bg-white/70 px-3 py-1.5 rounded-full border border-gold/15">
              6 Amenidades • 3 Plantas
            </span>
          </div>

          {/* Section Title */}
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-gold text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
              Bienestar & Estilo de Vida
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ocean font-medium leading-tight">
              Amenidades y Zonas Comunes
            </h1>
            <p className="text-xs sm:text-sm text-ocean/70 mt-2 max-w-lg mx-auto font-medium">
              Explora las 6 amenidades exclusivas y las 3 plantas arquitectónicas de zonas comunes. Toca cualquier imagen para verla en pantalla completa.
            </p>
          </div>

          {/* Quick Navigation Pills */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center flex-nowrap">
            <button
              onClick={() => scrollToSection('sec-amenidades')}
              className="shrink-0 text-[11px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full bg-ocean text-white border border-gold/30 shadow-2xs whitespace-nowrap active:scale-95 cursor-pointer"
            >
              6 Amenidades
            </button>
            <button
              onClick={() => scrollToSection('sec-plantas-comunes')}
              className="shrink-0 text-[11px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full bg-white border border-gold/25 text-ocean/80 hover:bg-gold hover:text-white transition-all shadow-2xs whitespace-nowrap active:scale-95 cursor-pointer"
            >
              3 Plantas Zonas Comunes
            </button>
          </div>

          {/* SECTION 1: 6 AMENITIES */}
          <div id="sec-amenidades" className="scroll-mt-24 mb-14">
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-ocean/10">
              <h2 className="text-xl sm:text-2xl font-serif text-ocean font-bold">
                6 Amenidades Exclusivas
              </h2>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 px-3 py-1 rounded-full">
                Diseñadas para el Bienestar
              </span>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {amenitiesData.map((item, index) => (
                <motion.article
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="bg-white rounded-3xl border border-gold/20 shadow-md p-4 sm:p-6 overflow-hidden scroll-mt-24"
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <item.icon size={16} />
                      </div>
                      <h3 className="text-lg sm:text-2xl font-serif text-ocean font-bold tracking-tight">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-ocean text-white border border-gold/40 shrink-0">
                      {item.tag}
                    </span>
                  </div>

                  {/* Image Container with Tap to Zoom */}
                  <div 
                    onClick={() => setFullscreenImage({ src: item.image, title: item.name })}
                    className="relative group cursor-pointer bg-neutral-900/5 rounded-2xl overflow-hidden border border-ocean/5 flex items-center justify-center min-h-[240px] sm:min-h-[360px] max-h-[500px] hover:border-gold/30 transition-all"
                    title="Toca para ampliar imagen"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full max-h-[480px] object-cover sm:object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    <div className="absolute bottom-3 right-3 bg-ocean/90 text-white backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-md border border-gold/30 group-hover:bg-gold transition-colors">
                      <ZoomIn size={14} />
                      <span>Ampliar imagen</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* SECTION 2: 3 COMMON AREAS FLOOR PLANS */}
          <div id="sec-plantas-comunes" className="scroll-mt-24">
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-ocean/10">
              <h2 className="text-xl sm:text-2xl font-serif text-ocean font-bold">
                Plantas Arquitectónicas de Zonas Comunes
              </h2>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 px-3 py-1 rounded-full">
                Planos Arquitectónicos
              </span>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {floorPlansData.map((plan, index) => (
                <motion.article
                  key={plan.id}
                  id={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-3xl border border-gold/20 shadow-md p-4 sm:p-6 overflow-hidden scroll-mt-24"
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                        <plan.icon size={16} />
                      </div>
                      <h3 className="text-lg sm:text-2xl font-serif text-ocean font-bold tracking-tight">
                        {plan.name}
                      </h3>
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-ocean text-white border border-gold/40 shrink-0">
                      {plan.tag}
                    </span>
                  </div>

                  {/* Floor Plan Image Container with Tap to Zoom */}
                  <div 
                    onClick={() => setFullscreenImage({ src: plan.image, title: plan.name })}
                    className="relative group cursor-pointer bg-neutral-50 rounded-2xl p-2 sm:p-4 border border-ocean/5 overflow-hidden flex items-center justify-center min-h-[250px] sm:min-h-[380px] hover:border-gold/30 transition-all"
                    title="Toca para ampliar el plano"
                  >
                    <img
                      src={plan.image}
                      alt={plan.name}
                      className="w-full max-h-[550px] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    <div className="absolute bottom-3 right-3 bg-ocean/90 text-white backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-md border border-gold/30 group-hover:bg-gold transition-colors">
                      <ZoomIn size={14} />
                      <span>Ampliar plano</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <ImageDisclaimer />
          </div>
        </div>
      </div>

      {/* Fullscreen High-Resolution Image Modal */}
      {fullscreenImage && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 flex flex-col items-center justify-center p-3 sm:p-6 select-none touch-manipulation"
            onClick={() => setFullscreenImage(null)}
          >
            {/* Top Bar with Title and Close Button */}
            <div 
              className="w-full max-w-5xl flex items-center justify-between text-white mb-2 px-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-left">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold block">
                  ADEMAR 2 • Zonas Comunes
                </span>
                <h3 className="text-base sm:text-xl font-serif font-bold text-white line-clamp-1">
                  {fullscreenImage.title}
                </h3>
              </div>

              <button
                onClick={() => setFullscreenImage(null)}
                className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-gold text-white transition-all shadow-lg active:scale-90"
                aria-label="Cerrar imagen"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Image */}
            <div 
              className="relative w-full max-w-5xl max-h-[85vh] flex items-center justify-center p-2 sm:p-4 overflow-auto bg-white/5 rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={fullscreenImage.src}
                alt={fullscreenImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            <p className="text-[11px] text-white/60 mt-3 text-center">
              Toca fuera o presiona la X para cerrar
            </p>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};
