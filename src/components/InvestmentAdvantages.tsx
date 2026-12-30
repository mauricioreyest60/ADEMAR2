import React from 'react';
import { motion } from 'motion/react';
import { Waves, TrendingUp, Sparkles, Building2, Plane, MapPin, Leaf, CheckCircle2 } from 'lucide-react';
import { ImageDisclaimer } from './ImageDisclaimer';
import regeneratedImage from '../assets/images/regenerated_image_1779511221589.webp';

export const InvestmentAdvantages = () => {
  const advantages = [
    {
      icon: <Waves className="text-gold" size={24} />,
      title: "Ubicación Privilegiada",
      desc: "El privilegio de salir de tu vivienda y tener playa y mar a pocos pasos, en el sector más exclusivo de la Primera Ensenada."
    },
    {
      icon: <Building2 className="text-gold" size={24} />,
      title: "Alta Rentabilidad",
      desc: "Reglamento de propiedad horizontal con autorización expresa para rentas cortas y alquileres temporales, maximizando tu retorno."
    },
    {
      icon: <TrendingUp className="text-gold" size={24} />,
      title: "Destino Consolidado",
      desc: "Coveñas es un destino turístico por excelencia con ocupaciones en temporadas altas que sobrepasan el 90%."
    },
    {
      icon: <Sparkles className="text-gold" size={24} />,
      title: "Diseño para el Disfrute",
      desc: "Espectaculares acabados y amenidades tipo hotelero diseñadas tanto para el disfrute personal como para facilitar el arriendo premium."
    }
  ];

  const bottomFeatures = [
    {
      icon: <Plane className="text-gold" size={20} />,
      title: "Infraestructura",
      desc: "Aeropuerto de Tolú a 30 min, actualmente en ampliación para convertirse en terminal internacional."
    },
    {
      icon: <MapPin className="text-gold" size={20} />,
      title: "Servicios Premium",
      desc: "A solo 5 minutos de restaurantes, restobares, discotecas y grandes superficies como D1, Olímpica y Ara."
    },
    {
      icon: <Leaf className="text-gold" size={20} />,
      title: "Entorno Ecológico",
      desc: "Rutas ecológicas, ciénagas de Cispatá y la Caimanera, islas de san Bernardo a tu alcance"
    }
  ];

  const amenities = [
    "Recepción tipo hotel & Sala de espera",
    "Piscina con horizonte perdido & Niños",
    "Lounge Bar & Terraza con pérgolas",
    "Playa privada con cerramiento en vidrio",
    "Coworking & Oficina de administración",
    "Sauna, Turco, Jacuzzi & Masajes",
    "Gimnasio & Zonas húmedas con vestier"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden" id="inversion">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block"
          >
            Investment Opportunity
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-serif text-ocean leading-tight uppercase"
          >
            Ventajas de Invertir <br /> en ADEMAR 2
          </motion.h2>
        </header>

        {/* Global Features - Moved up */}
        <div className="mb-24 grid grid-cols-1 md:grid-cols-3 gap-12">
          {bottomFeatures.map((feat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 bg-sand rounded-2xl flex items-center justify-center border border-ocean/5">
                {feat.icon}
              </div>
              <h5 className="text-lg font-serif text-ocean">{feat.title}</h5>
              <p className="text-ocean/60 text-sm leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
              {advantages.map((adv, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    {adv.icon}
                    <h3 className="text-xl font-serif text-ocean">{adv.title}</h3>
                  </div>
                  <p className="text-ocean/70 text-sm leading-relaxed">
                    {adv.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-sand/30 p-10 md:p-14 rounded-[3rem] border border-ocean/5"
            >
              <h4 className="text-2xl font-serif text-ocean mb-8">Amenidades que atraen rentas cortas</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {amenities.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                    <span className="text-sm font-medium text-ocean/80">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 h-full space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden group shadow-2xl"
            >
              <img 
                src={regeneratedImage} 
                alt="Habitación de Lujo con Vista al Mar - Ademar 2" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <p className="text-xl font-serif italic leading-relaxed">
                  "Un activo que se valoriza con cada amanecer."
                </p>
              </div>
            </motion.div>
            <div className="flex justify-end pr-8">
              <ImageDisclaimer />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
