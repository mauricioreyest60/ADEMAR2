import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import heroBeachImg from '../assets/images/acceso_playa_privada_1779393715409.webp';

export const BillboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ocean text-sand flex flex-col justify-between p-6 relative overflow-hidden font-sans">
      <SEO
        title="Escaneo Valla Publicitaria | ADEMAR 2 Coveñas"
        description="Bienvenido al proyecto residencial ADEMAR 2 en Coveñas. Consulta precios inmediatos, planos y contacta a un asesor."
      />

      <div className="max-w-md mx-auto w-full flex flex-col items-center my-auto space-y-8 z-10 text-center">
        <div>
          <span className="text-gold text-[10px] font-bold uppercase tracking-[0.35em] block mb-2">
            Proyecto Exclusivo en Coveñas
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black tracking-tight uppercase text-sand mb-2">
            ADEMAR 2
          </h1>
          <p className="text-xs uppercase tracking-widest text-gold font-semibold flex items-center justify-center gap-1.5">
            <MapPin size={12} className="text-gold" />
            Primera Línea de Playa • Sucre
          </p>
        </div>

        <div className="w-full h-52 rounded-3xl overflow-hidden shadow-2xl border border-gold/30 relative">
          <img src={heroBeachImg} alt="ADEMAR 2" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean/90 via-transparent to-transparent flex items-end p-4">
            <div className="text-left">
              <span className="text-[10px] text-gold uppercase tracking-wider font-bold">
                Lanzamiento
              </span>
              <p className="text-xs font-serif font-bold text-sand">
                Residencias desde $262.200.000 COP
              </p>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          <a
            href="https://wa.me/573502831256?text=Hola!%20Vi%20la%20valla%20publicitaria%20de%20ADEMAR%202%20y%20quiero%20conocer%20precios%20y%20disponibilidad."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <MessageSquare size={16} />
            Hablar por WhatsApp Ahora
          </a>
          <Link
            to="/precios"
            className="w-full py-3.5 rounded-2xl bg-gold hover:bg-gold-light text-ocean font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 transition-all"
          >
            Ver Lista de Precios y Planos
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="text-[10px] text-sand/50 tracking-wider uppercase">
          Fiducia garantizada por Fiduciaria Alianza • Coveñas, Sucre
        </div>
      </div>
    </div>
  );
};
