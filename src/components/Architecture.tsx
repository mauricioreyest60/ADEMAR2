import React from 'react';
import { motion } from 'motion/react';
import { ImageDisclaimer } from './ImageDisclaimer';
import arquitecturaInteriorImg from '../assets/images/regenerated_image_1779939483118.webp';

export const Architecture = () => {
  return (
    <section id="arquitectura" className="py-32 bg-sand relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ y: -10 }}
                className="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl"
              >
                <img 
                  src={arquitecturaInteriorImg} 
                  alt="Diseño Interior Orgánico" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
              <motion.div 
                whileHover={{ y: 10 }}
                className="mt-12 rounded-3xl overflow-hidden aspect-[4/5] shadow-xl"
              >
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.29.40%E2%80%AFPM.png?alt=media&token=de9e6926-a516-4117-95b9-6b222f76ba69" 
                  alt="Detalle Arquitectónico" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="lg:hidden xl:block rounded-3xl overflow-hidden aspect-[4/5] shadow-xl col-span-2 md:col-span-1 lg:col-span-1"
              >
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.25.37%E2%80%AFPM.png?alt=media&token=6d580e0e-c177-49b6-9647-f710b9f804d2" 
                  alt="ADEMAR 2 Building Render" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-40 mt-6 leading-relaxed text-center lg:text-left">
              * Imagen de referencia, el diseño final puede cambiar. Para más información contacte con nosotros.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] mb-4 block">Materiality</span>
            <h2 className="text-6xl lg:text-7xl font-serif mb-8 leading-[0.9]">Arquitectura que Respira</h2>
            
            <p className="text-lg opacity-70 mb-10 leading-relaxed max-w-xl">
              Descubre una atmósfera donde los límites entre el interior y el horizonte caribeño se desvanecen. Espacios curados con maderas nobles de vetas orgánicas y piedras locales que invitan a la contemplación absoluta.
            </p>
            
            <p className="text-lg opacity-70 mb-12 leading-relaxed max-w-xl">
              Cada rincón es una oda a la luz dorada de los atardeceres de Coveñas, integrando materiales táctiles y una arquitectura que fluye naturalmente con el entorno.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              {["Madera Noble", "Piedra Local", "Tejidos Orgánicos"].map((mat) => (
                <span key={mat} className="px-6 py-3 border border-ocean/10 rounded-full text-[10px] uppercase font-bold tracking-widest bg-white/50 backdrop-blur-sm shadow-sm">
                  {mat}
                </span>
              ))}
            </div>

            <ImageDisclaimer />
          </div>
        </div>
      </div>
    </section>
  );
};
