import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';

import casaPlayaAdemarImg from '../assets/images/casa_playa_ademar_1794085452993.webp';
import paloIcacoImg from '../assets/images/palo_icaco_playa_1794085466521.webp';
import juegosMesaTerrazaImg from '../assets/images/juegos_mesa_terraza_1794085511811.webp';

export const FamilyStory = () => {
  return (
    <section id="historia" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg hover:scale-102 transition-all duration-700"
              >
                <img 
                  src={casaPlayaAdemarImg} 
                  alt="La entrañable casa de playa de Ademar bajo los almendros" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:scale-102 transition-all duration-700 mt-8"
              >
                <img 
                  src={paloIcacoImg} 
                  alt="El palo de Icaco en Coveñas" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden shadow-lg hover:scale-102 transition-all duration-700 mt-2"
              >
                <img 
                  src={juegosMesaTerrazaImg} 
                  alt="La terraza de juegos de mesa y brisa marina" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl z-0" />
            <div className="mt-4 text-left">
              <ImageDisclaimer />
            </div>
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-widest border border-gold/20 mb-6">
              <Heart size={12} className="fill-gold" />
              <span>Historical Memory</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-8 leading-tight text-ocean">
              El Sueño de Luis Simón & Adeba
            </h2>
            
            <div className="space-y-5 text-base md:text-lg opacity-80 leading-relaxed font-normal text-ocean">
              <p>
                ADEMAR 2 es la continuación natural de un sueño que comenzó frente a este mismo mar. Todo nació con <strong className="text-ocean font-semibold">Ademar</strong>, la entrañable casa de playa de la familia <strong className="text-ocean font-semibold">Pérez Martínez</strong> que vio pasar cuatro generaciones, entrelazando historias y risas bajo el sol de Coveñas.
              </p>
              <p>
                Fue construida con devoción por <strong className="text-ocean font-semibold">Luis Simón Pérez</strong> como un tributo vivo para su esposa, <strong className="text-ocean font-semibold">Adeba</strong>. De esa unión de amor nació el nombre: <em>Ademar</em>, fusionando el alma de Adeba con la inmensidad del mar que tanto amaban.
              </p>
              <p className="italic text-ocean/60 font-serif">
                "La casa en el árbol de almendros donde el tiempo no existía, y el palo de Icaco donde saboreábamos sus frutos dulces directamente de la rama."
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8 pt-6 border-t border-ocean/10">
              <div>
                <div className="text-3xl sm:text-4xl font-serif text-gold font-bold">1954</div>
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-50 mt-1">Fundación Original</div>
              </div>
              <div className="w-px h-10 bg-ocean/10" />
              <div>
                <div className="text-3xl sm:text-4xl font-serif text-gold font-bold">4</div>
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-50 mt-1">Generaciones</div>
              </div>
              <div className="w-px h-10 bg-ocean/10" />
              <div>
                <div className="text-lg sm:text-xl font-serif text-ocean font-bold">Luis Simón & Adeba</div>
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-50 mt-1">Adeba + Mar = Ademar</div>
              </div>
            </div>

            <div className="mt-8">
              <Link 
                to="/historia"
                className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-ocean hover:text-gold transition-colors group"
              >
                <span>Leer la historia completa de la casa de playa</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-gold" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
