import React from 'react';
import { motion } from 'motion/react';
import { ImageDisclaimer } from './ImageDisclaimer';
import duplexPiso14Img from '../assets/images/planta_piso_13_maquete.webp';
import duplexPiso15Img from '../assets/images/planta_piso_quince_duplex_1779504376068.webp';
import duplexPiso15Apto3Img from '../assets/images/planta_piso_15_maquete.webp';

export const DuplexFloorPlan = () => {
  return (
    <section id="planta-duplex" className="py-16 md:py-32 bg-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif mb-4 md:mb-6 leading-tight">PLANTAS GENERALES DUPLEX</h2>
          <p className="max-w-2xl mx-auto text-sm md:text-lg opacity-60 leading-relaxed font-medium">
            Ingeniería de espacios. Visualiza la distribución de nuestras exclusivas unidades dúplex, donde la fluidez entre niveles crea un hogar que se siente como una villa en las alturas.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-white p-4 sm:p-8 md:p-12 lg:p-20 shadow-xl md:shadow-2xl border border-ocean/5"
        >
          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-4xl bg-white rounded-xl md:rounded-2xl drop-shadow-xl md:drop-shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center p-2 sm:p-4">
                <img 
                  src={duplexPiso14Img} 
                  alt="Planta General Duplex ADEMAR 2 - Piso 13" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 md:mt-6 text-center">
                <p className="text-ocean font-serif text-xs sm:text-sm md:text-base tracking-[0.12em] uppercase font-semibold">
                  PLANTA PISO 13, PRIMER NIVEL RESIDENCIAS DUPLEX DE PLAYA
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-ocean/10 max-w-4xl mx-auto" />

            <div className="flex flex-col items-center">
              <div className="w-full max-w-4xl bg-white rounded-xl md:rounded-2xl drop-shadow-xl md:drop-shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center p-2 sm:p-4">
                <img 
                  src={duplexPiso15Img} 
                  alt="Planta General Duplex ADEMAR 2 - Piso 14" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 md:mt-6 text-center">
                <p className="text-ocean font-serif text-xs sm:text-sm md:text-base tracking-[0.12em] uppercase font-semibold">
                  PLANTA PISO 14, SEGUNDO NIVEL DUPLEX DE PLAYA Y PRIMER NIVEL DUPLEX DE CIÉNAGA
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-ocean/10 max-w-4xl mx-auto" />

            <div className="flex flex-col items-center">
              <div className="w-full max-w-4xl bg-white rounded-xl md:rounded-2xl drop-shadow-xl md:drop-shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center p-2 sm:p-4">
                <img 
                  src={duplexPiso15Apto3Img} 
                  alt="Planta General Duplex ADEMAR 2 - Piso 15" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 md:mt-6 text-center">
                <p className="text-ocean font-serif text-xs sm:text-sm md:text-base tracking-[0.12em] uppercase font-semibold">
                  PLANTA PISO 15, APTO. TIPO 3 Y SEGUNDO NIVEL DUPLEX DE CIÉNAGA
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 border-t border-ocean/10 pt-8 md:pt-12 items-start md:items-end">
            {[
              { title: "4 Unidades", desc: "Exclusividad garantizada en el nivel superior." },
              { title: "Altura", desc: "Techos altos que expanden la percepción espacial." },
              { title: "Terrazas", desc: "Zonas exteriores privadas con barandas en vidrios, con vista directa al mar caribe o a la cienaga." },
              { title: "Área Social", desc: "Cocinas amplias integradas a la zona social." }
            ].map((feature, i) => (
              <div key={i} className="text-center p-2">
                <h4 className="text-gold text-[10px] sm:text-[11px] font-bold uppercase tracking-widest mb-1 md:mb-2">{feature.title}</h4>
                <p className="text-[10px] sm:text-xs opacity-60 leading-relaxed font-medium uppercase tracking-tighter">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <ImageDisclaimer />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
