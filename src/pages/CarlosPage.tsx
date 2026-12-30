import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import heroBeachImg from '../assets/images/acceso_playa_privada_1779393715409.webp';

export const CarlosPage: React.FC = () => {
  const advisorName = "Carlos";

  return (
    <div className="min-h-screen bg-sand text-ocean py-12 px-4 flex flex-col justify-center items-center">
      <SEO
        title={`Asesoría con ${advisorName} | ADEMAR 2 Coveñas`}
        description={`Contacta directamente a ${advisorName}, asesor comercial especializado en el proyecto residencial ADEMAR 2 Coveñas.`}
      />

      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gold/20 shadow-xl text-center space-y-6">
        <div className="w-20 h-20 bg-ocean text-sand rounded-full flex items-center justify-center mx-auto border-2 border-gold shadow-md font-serif text-2xl font-bold">
          C
        </div>

        <div>
          <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] block mb-1">
            Asesor Comercial Oficial
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ocean">
            {advisorName} • ADEMAR 2
          </h1>
          <p className="text-xs text-ocean/70 mt-2">
            Especialista en estructuración de inversiones patrimoniales y rentas en el Golfo de Morrosquillo.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden h-40 relative shadow-sm border border-gold/15">
          <img src={heroBeachImg} alt="ADEMAR 2" className="w-full h-full object-cover" />
        </div>

        <div className="space-y-3 pt-2">
          <a
            href="https://wa.me/573502831256?text=Hola%20Carlos!%20Estoy%20interesado%20en%20el%20proyecto%20ADEMAR%202%20y%20me%20gustar%C3%ADa%20recibir%20tu%20asesor%C3%ADa%20personalizada."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <MessageSquare size={16} />
            Escribir a {advisorName} por WhatsApp
          </a>

          <Link
            to="/precios"
            className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-ocean font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
          >
            Ver Precios y Plan de Pagos
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
