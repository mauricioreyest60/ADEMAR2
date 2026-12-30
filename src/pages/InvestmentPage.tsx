import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, TrendingUp, ShieldCheck, CheckCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

export const InvestmentPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand text-ocean py-12 md:py-20 px-4 sm:px-6">
      <SEO
        title="Oportunidad de Inversión y Rentabilidad | ADEMAR 2 Coveñas"
        description="Invierte en finca raíz costera en Coveñas. Alta valorización patrimonial, fiducia mercantil y potencial de rentas turísticas de lujo."
      />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] block mb-2">
            Plusvalía en el Caribe
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold text-ocean mb-4">
            Por Qué Invertir en ADEMAR 2
          </h1>
          <p className="text-ocean/70 text-sm md:text-base leading-relaxed">
            Una inversión que combina disfrute vacacional familiar con retorno financiero tangible a través de valorización y rentas turísticas de alto estándar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-gold/15 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-gold/15 text-gold rounded-2xl flex items-center justify-center mb-6">
                <Plane size={24} />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3 text-ocean">
                Ampliación Aeropuerto Golfo de Morrosquillo
              </h3>
              <p className="text-xs text-ocean/70 leading-relaxed mb-4">
                La modernización de la pista y terminal en Tolú recibe vuelos directos desde Bogotá y Medellín, disparando la conectividad y la demanda turística de alto poder adquisitivo.
              </p>
            </div>
            <div className="text-[11px] font-bold text-gold uppercase tracking-wider">
              Conectividad Aérea Directa
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gold/15 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-gold/15 text-gold rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp size={24} />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3 text-ocean">
                Valorización por Etapas de Construcción
              </h3>
              <p className="text-xs text-ocean/70 leading-relaxed mb-4">
                Comprar en precios de lanzamiento y preventa permite capturar hasta un 25% a 30% de valorización patrimonial proyectada desde el inicio de obra hasta la entrega final.
              </p>
            </div>
            <div className="text-[11px] font-bold text-gold uppercase tracking-wider">
              Plusvalía Proyectada 25%+
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gold/15 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-gold/15 text-gold rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3 text-ocean">
                Fiducia Completa y Seguridad Jurídica
              </h3>
              <p className="text-xs text-ocean/70 leading-relaxed mb-4">
                Administración de recursos mediante Fiduciaria Alianza. Los dineros de cuotas iniciales no se desembolsan a obra hasta alcanzar el punto de equilibrio y cumplir las condiciones contractuales.
              </p>
            </div>
            <div className="text-[11px] font-bold text-gold uppercase tracking-wider">
              100% Blindaje Fiduciario
            </div>
          </div>
        </div>

        <div className="bg-ocean text-sand rounded-3xl p-8 sm:p-12 mb-16 border border-gold/20 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-gold text-xs font-bold uppercase tracking-widest block mb-2">
                Flexibilidad Total
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
                Modelo Mixto: Uso Personal & Rentas Cortas
              </h2>
              <p className="text-sand/80 text-sm leading-relaxed mb-6">
                El reglamento de propiedad horizontal de ADEMAR 2 está concebido para permitir rentas turísticas a través de plataformas (Airbnb, Vrbo, Booking) con administración opcional, permitiendo que tu apartamento genere ingresos pasivos cuando no lo estés ocupando.
              </p>
              <ul className="space-y-3 text-xs text-sand/90">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-gold shrink-0" />
                  <span>Recepción y conserjería 24/7 para control de huéspedes.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-gold shrink-0" />
                  <span>Cerraduras electrónicas y acceso sistematizado a zonas comunes.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-gold shrink-0" />
                  <span>Alta ocupación en temporadas de mitad y fin de año, Semana Santa y puentes.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-gold/30 text-center">
              <span className="text-[11px] uppercase tracking-widest text-gold font-bold block mb-2">
                Simulación Promedio
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-extrabold text-sand mb-1">
                8% – 12% E.A.
              </div>
              <p className="text-xs text-sand/70 mb-6">
                Rentabilidad esperada por combinación de arriendos y apreciación
              </p>
              <Link
                to="/precios"
                className="w-full inline-block bg-gold hover:bg-gold-light text-ocean font-bold text-xs uppercase tracking-widest py-3 rounded-full transition-all shadow-md"
              >
                Consultar Precios de Unidades
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
