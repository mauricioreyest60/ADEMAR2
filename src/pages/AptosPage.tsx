import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Residences } from '../components/Residences';

export const AptosPage: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-sand text-ocean pt-20 md:pt-28 pb-20">
      <SEO
        title="Tipologías y Planos Arquitectónicos Oficiales | ADEMAR 2 Coveñas"
        description="Explora las tipologías de apartamentos en ADEMAR 2 Coveñas: desde apartaestudios de 34.50 m² hasta residencias familiares y penthouses frente al mar y la ciénaga."
        canonicalPath="/aptos"
      />

      <div className="max-w-7xl mx-auto px-6 mb-4">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-ocean/60 hover:text-gold transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Volver al Inicio
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-8 text-center sm:text-left">
        <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] block mb-2">
          Arquitectura Costera
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif text-ocean mb-3">
          Residencias y Planos Oficiales
        </h1>
        <p className="text-ocean/70 max-w-2xl text-sm md:text-base leading-relaxed">
          Diseño bioclimático concebido para maximizar la ventilación cruzada y capturar la serenidad del mar y la ciénaga en Coveñas.
        </p>
      </div>

      <Residences />

      <div className="max-w-7xl mx-auto px-6 text-center mt-8">
        <Link
          to="/precios"
          className="inline-flex items-center gap-2 bg-ocean hover:bg-gold text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all shadow-md group"
        >
          <span>Ver Precios y Disponibilidad por Piso</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-gold group-hover:text-white" />
        </Link>
      </div>
    </div>
  );
};
