import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ExternalLink } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';

const LOCATION_IMAGE_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/Ubicacio%CC%81n%20Ademar%202%20(1).png?alt=media&token=821ecf06-2b4b-4f60-b368-6ba1c2381863";
const GOOGLE_MAPS_URL = "https://www.google.com/maps/d/edit?mid=1rlv7baIcT2DLXiVt6U6h-q0HMd2Gpuo&usp=sharing";

export const Location = () => {
  const [showArrow, setShowArrow] = React.useState(false);

  React.useEffect(() => {
    if (window.location.hash === '#ubicacion') {
      setShowArrow(true);
      const timer = setTimeout(() => setShowArrow(false), 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <section id="ubicacion" className="py-24 md:py-32 bg-white relative">
      <AnimatePresence>
        {showArrow && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          >
            <span className="text-[9px] font-bold uppercase tracking-widest text-gold bg-white px-3 py-1 rounded-full shadow-md border border-gold/20">Explora el Proyecto</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <MapPin size={20} className="text-gold" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Map Image Section */}
          <div className="relative flex flex-col">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-2xl md:rounded-3xl shadow-xl block border border-sand/40 bg-sand/10 transition-transform duration-500 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img 
                src={LOCATION_IMAGE_URL} 
                alt="Ubicación estratégica ADEMAR 2 - Coveñas, Sucre" 
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-ocean/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 text-ocean text-xs font-bold uppercase tracking-wider shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <MapPin size={15} className="text-gold" />
                  <span>Ver en Google Maps</span>
                  <ExternalLink size={13} className="text-gold" />
                </span>
              </div>
            </a>

            {/* Clean Single Action Link */}
            <div className="mt-4 flex items-center justify-between">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-ocean hover:text-gold transition-colors group"
              >
                <MapPin size={15} className="text-gold group-hover:scale-110 transition-transform" />
                <span className="underline underline-offset-4 decoration-gold/50 group-hover:decoration-gold">Explorar mapa interactivo</span>
                <ExternalLink size={13} className="opacity-70 group-hover:opacity-100" />
              </a>

              <span className="text-[11px] text-ocean/50 font-medium">
                Punta de Piedra, Coveñas
              </span>
            </div>

            <ImageDisclaimer className="mt-3" />
          </div>

          {/* Text & Highlights */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand/30 border border-sand/50 text-gold text-[11px] font-bold uppercase tracking-[0.25em] mb-4">
              <MapPin size={13} />
              <span>Ubicación Privilegiada</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-ocean mb-6 leading-tight">
              Coveñas, Sucre <br />
              <span className="text-gold italic font-light text-3xl md:text-4xl lg:text-5xl">Caribe Colombiano</span>
            </h2>
            
            <p className="text-sm md:text-base text-ocean/70 leading-relaxed mb-8">
              Situado en el sector más exclusivo y de mayor valorización del Golfo de Morrosquillo, con acceso inmediato al mar y a minutos de los principales atractivos de la región.
            </p>

            <ul className="space-y-4 text-sm mb-6">
              {[
                "Privilegiada ubicación en primera línea de playa, frente al Mar Caribe.",
                "Exclusiva zona de 20x7 metros de playa privada a tus pies.",
                "El corazón de la Primera Ensenada, sector estratégico de Punta de Piedra.",
                "Entorno de alto nivel, a pasos de los prestigiosos hoteles Ciela y El Poblado.",
                "A solo 30 minutos del Aeropuerto Golfo de Morrosquillo (Tolú), con conexión aérea directa.",
                "Cercanía estratégica a la Ciénaga de la Caimanera y zona gastronómica.",
                "Vecindario selecto rodeado de los mejores hoteles y restaurantes del sector."
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0 group-hover:scale-150 transition-transform" />
                  <span className="text-ocean/80 leading-relaxed font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>

            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-ocean/40 leading-relaxed mt-6">
              * Imagen de referencia, el diseño final puede cambiar. Para más información contacte con nosotros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

