import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

// Imagen de la memoria familiar de ADEMAR: La canoa / lancha de pesca
import lanchaPescaImg from '../assets/images/lancha_pesca_ademar_1794085479537.webp';

export const HistoryPage: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-sand text-ocean pt-24 md:pt-32 pb-24 selection:bg-gold selection:text-white">
      <SEO
        title="La Historia de ADEMAR — Familia Pérez Martínez | ADEMAR 2 Coveñas"
        description="Conoce la historia de la casa de playa de la familia Pérez Martínez en Coveñas desde 1954. Luis Simón Pérez y Adeba, cuatro generaciones frente al mar."
        canonicalPath="/historia"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Navigation back */}
        <div className="mb-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-ocean/60 hover:text-gold transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Volver al Inicio
          </Link>
        </div>

        {/* Title */}
        <header className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-ocean mb-4 leading-tight">
              La Historia de ADEMAR
            </h1>
            <div className="h-[2px] w-16 bg-gold/50 mx-auto" />
          </motion.div>
        </header>

        {/* Text Part 1: Origen y Luis Simón & Adeba */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6 text-base sm:text-lg md:text-xl text-ocean/90 leading-relaxed font-serif max-w-3xl mx-auto mb-14"
        >
          <p>
            ADEMAR 2 es la continuación natural de un sueño que comenzó frente a este mismo mar. Todo nació con Ademar, la entrañable casa de playa de la familia Pérez Martinez que vio pasar cuatro generaciones, entrelazando historias y risas bajo el sol de Coveñas.
          </p>

          <p>
            Fue construida con devoción por Luis Simón Pérez, quien la levantó como un tributo vivo para su esposa, Adeba. De esa unión de amor nació el nombre: Ademar, fusionando el alma de Adeba con la inmensidad del mar que tanto amaban.
          </p>
        </motion.div>

        {/* Text Part 2: Almendros, Icaco, Lancha y Juegos de Mesa */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-base sm:text-lg md:text-xl text-ocean/90 leading-relaxed font-serif max-w-3xl mx-auto mb-14"
        >
          <p>
            Para nosotros, Ademar no era solo una estructura; era la casa en el árbol de almendros donde el tiempo no existía, y el palo de Icaco —ese rincón sagrado al que la abuela Adeba siempre acudía con paso lento para saborear sus frutos dulces directamente de la rama.
          </p>

          <p>
            Es el eco de la lancha regresando cargada tras la pesca, el refugio seguro donde aprendimos a nadar y el escenario de años nuevos tranquilos que se fundían en amaneceres compartidos. Entre sus paredes, los juegos de mesa nunca tenían final y la relajación era un escape total del ruido del mundo.
          </p>
        </motion.div>

        {/* ÚNICA FOTO: La Canoa / Lancha de Pesca */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto mb-16 rounded-3xl overflow-hidden shadow-2xl border border-white/80 bg-white group"
        >
          <img 
            src={lanchaPescaImg} 
            alt="El eco de la lancha regresando tras la pesca artesanal en Coveñas — Memoria de ADEMAR" 
            className="w-full h-auto object-cover max-h-[560px] group-hover:scale-102 transition-transform duration-700"
            loading="lazy"
          />
        </motion.div>

        {/* Text Part 3: Evolución a ADEMAR 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-base sm:text-lg md:text-xl text-ocean/90 leading-relaxed font-serif max-w-3xl mx-auto mb-16"
        >
          <p>
            Hoy, ADEMAR 2 evoluciona para convertirse en un edificio imponente, pero su espíritu permanece enraizado en la misma arena. Es el lugar donde vemos cómo la familia se agranda, donde el legado de los que ya no están físicamente sigue vibrando en la unión inquebrantable de primos, abuelos y las nuevas generaciones que hoy heredan este horizonte.
          </p>
        </motion.div>

        {/* Legacy Badge: 4 Generaciones • 1954 • Luis Simón & Adeba */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-ocean text-sand rounded-3xl p-8 sm:p-12 md:p-14 text-center max-w-3xl mx-auto shadow-xl border border-gold/30 mb-14"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-center">
            <div className="space-y-1">
              <div className="text-5xl md:text-6xl font-serif text-gold font-bold">4</div>
              <div className="text-sm font-serif font-bold uppercase tracking-widest text-white">Generaciones</div>
            </div>

            <div className="space-y-1 sm:border-x sm:border-white/10 sm:px-4">
              <div className="text-5xl md:text-6xl font-serif text-gold font-bold">1954</div>
              <div className="text-sm font-serif font-bold uppercase tracking-widest text-white">Año de Fundación</div>
            </div>

            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-serif text-gold font-bold">Luis Simón & Adeba</div>
              <div className="text-xs font-serif uppercase tracking-widest text-white/80">El Origen de Ademar</div>
            </div>
          </div>
        </motion.div>

        {/* Buttons / Calls to Action */}
        <div className="text-center flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/precios"
            className="w-full sm:w-auto py-4 px-8 bg-ocean text-white hover:bg-gold rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Ver Residencias Disponibles</span>
            <ArrowRight size={15} />
          </Link>

          <a
            href="https://wa.me/573502831256?text=Hola,%20le%C3%AD%20la%20historia%20de%20ADEMAR%20y%20Luis%20Sim%C3%B3n%20y%20Adeba.%20Quiero%20conocer%20m%C3%A1s%20detalles."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto py-4 px-8 bg-white hover:bg-gold hover:text-white text-ocean rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all border border-ocean/10 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle size={15} className="text-gold" />
            <span>Contactar Asesor por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
