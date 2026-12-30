import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';

const acabados = [
  "Ventanería en aluminio",
  "Muros en bloque con pañete, estuco y pintura",
  "Piso de todo el apartamento en porcelanato gran formato o similar",
  "Muros de duchas enchapados en cerámica Corona o similar",
  "Divisiones de ducha en vidrio templado",
  "Aparatos sanitarios Corona o similar",
  "Mesón de cocina en granito con poceta de lavaplatos en acero",
  "Espaldar de cocina en cerámica Corona o similar",
  "Electro y gasodomésticos Challenger o similar",
  "Lavadero en fibra de vidrio, con mueble",
  "Griferías Grival o similar",
  "barandas de balcones en vidrio templado y alumino o acero",
  "Iluminación tipo LED",
  "Carpintería en melamina",
  "Cerraduras aceradas tipo pala",
  "Puerta de entrada metálica de seguridad"
];

export const Finishes = () => {
  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-8 md:mb-12 uppercase tracking-tighter">Acabados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-4 md:gap-y-6">
              {acabados.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="mt-1 shrink-0">
                    <Check size={14} className="text-gold" />
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] uppercase font-bold tracking-widest opacity-60 leading-tight">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
              <ImageDisclaimer />
            </div>
          </div>
          
          <div className="space-y-4 mt-6 lg:mt-0">
            {/* Mobile Layout (< md): Curated Bento Grid perfectly sized for phones */}
            <div className="grid grid-cols-2 gap-3 md:hidden">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="col-span-2 relative rounded-2xl overflow-hidden shadow-md border border-ocean/5 aspect-[16/10]"
              >
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.25.37%E2%80%AFPM.png?alt=media&token=6d580e0e-c177-49b6-9647-f710b9f804d2" 
                  className="w-full h-full object-cover" 
                  alt="Cocina y Materiales Exclusivos" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
                <div className="absolute bottom-2.5 left-2.5 bg-ocean/85 backdrop-blur-md text-white text-[8px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10">
                  Cocina & Materialidad
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="col-span-1 relative rounded-xl overflow-hidden shadow-sm border border-ocean/5 aspect-square"
              >
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.31.40%E2%80%AFPM.png?alt=media&token=a5bed580-72ea-484c-bbfb-5db580a3ebe8" 
                  className="w-full h-full object-cover" 
                  alt="Espacios de Coworking" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 bg-ocean/85 backdrop-blur-md text-white text-[7.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/10">
                  Coworking
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                viewport={{ once: true }}
                className="col-span-1 relative rounded-xl overflow-hidden shadow-sm border border-ocean/5 aspect-square"
              >
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.29.40%E2%80%AFPM.png?alt=media&token=de9e6926-a516-4117-95b9-6b222f76ba69" 
                  className="w-full h-full object-cover" 
                  alt="Salas de Estar y Lounge" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 bg-ocean/85 backdrop-blur-md text-white text-[7.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/10">
                  Salón Lounge
                </div>
              </motion.div>
            </div>

            {/* Desktop Layout (>= md): Elegant Staggered Masonry */}
            <div className="hidden md:grid md:grid-cols-2 gap-4">
              <div className="space-y-4 flex flex-col justify-center">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.31.40%E2%80%AFPM.png?alt=media&token=a5bed580-72ea-484c-bbfb-5db580a3ebe8" 
                  className="rounded-2xl shadow-lg aspect-square object-cover w-full hover:scale-[1.02] transition-transform duration-500" 
                  alt="Acabados Interiores ADEMAR 2" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.29.40%E2%80%AFPM.png?alt=media&token=de9e6926-a516-4117-95b9-6b222f76ba69" 
                  className="rounded-2xl shadow-lg aspect-[4/5] object-cover w-full hover:scale-[1.02] transition-transform duration-500" 
                  alt="Detalles de Materialidad" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
              </div>
              <div className="pt-12 space-y-4 flex items-center">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0948653485.firebasestorage.app/o/Screenshot%202026-04-22%20at%2010.25.37%E2%80%AFPM.png?alt=media&token=6d580e0e-c177-49b6-9647-f710b9f804d2" 
                  className="rounded-2xl shadow-lg aspect-[4/5] object-cover w-full hover:scale-[1.02] transition-transform duration-500" 
                  alt="Fachada y Materiales Exclusivos" 
                  referrerPolicy="no-referrer" 
                  loading="lazy"
                />
              </div>
            </div>
            
            <p className="text-[10px] sm:text-[11px] text-ocean/50 font-sans text-center lg:text-right mt-2 font-medium tracking-wide">
              Imagen de referencia, el diseño final puede cambiar. Para más información contacte con nosotros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
