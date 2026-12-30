import React from 'react';
import { Lock, FileText, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';

export const LegalPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand text-ocean py-12 md:py-20 px-4 sm:px-6">
      <SEO
        title="Términos Legales y Aviso de Privacidad | ADEMAR 2"
        description="Aviso de privacidad, protección de datos y términos de preventa fiduciaria del proyecto inmobiliario ADEMAR 2 en Coveñas, Sucre."
      />

      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl border border-gold/15 shadow-sm space-y-8">
        <div>
          <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] block mb-2">
            Transparencia y Normatividad
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-ocean">
            Aviso de Privacidad & Términos Legales
          </h1>
          <p className="text-xs text-ocean/60 mt-1">
            Última actualización: Enero 2026 • ADEMAR 2 Coveñas, Sucre.
          </p>
        </div>

        <section className="space-y-4 text-xs sm:text-sm text-ocean/80 leading-relaxed">
          <h2 className="text-lg font-serif font-bold text-ocean flex items-center gap-2">
            <Lock size={18} className="text-gold" />
            1. Tratamiento de Datos Personales (Ley 1581 de 2012)
          </h2>
          <p>
            En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia, ADEMAR 2 informa que los datos personales recolectados a través de este portal web, formularios de contacto, vallas publicitarias o canales de mensajería instantánea serán tratados bajo estrictas medidas de confidencialidad y seguridad.
          </p>
          <p>
            Las finalidades del tratamiento incluyen: envío de cotizaciones comerciales, fichas técnicas, memorias de planos, contacto de asesores inmobiliarios, actualización del estado fiduciario y trámites contractuales de promesa de compraventa.
          </p>
        </section>

        <section className="space-y-4 text-xs sm:text-sm text-ocean/80 leading-relaxed">
          <h2 className="text-lg font-serif font-bold text-ocean flex items-center gap-2">
            <FileText size={18} className="text-gold" />
            2. Condiciones de Preventa & Fiducia
          </h2>
          <p>
            Los precios, áreas construidas y privadas, acabados y especificaciones técnicas son ilustrativos y están sujetos a las condiciones de la promesa de compraventa suscrita y a las autorizaciones urbanísticas de la Curaduría Urbana o Secretaría de Planeación de Coveñas, Sucre.
          </p>
          <p>
            Los pagos realizados durante la fase de preventa son administrados a través de fiducia mercantil con entidad vigilada por la Superintendencia Financiera de Colombia, garantizando la custodia de los aportes hasta el cumplimiento de las condiciones de punto de equilibrio.
          </p>
        </section>

        <section className="space-y-4 text-xs sm:text-sm text-ocean/80 leading-relaxed">
          <h2 className="text-lg font-serif font-bold text-ocean flex items-center gap-2">
            <ShieldCheck size={18} className="text-gold" />
            3. Ejercicio de Derechos ARCO
          </h2>
          <p>
            Cualquier titular puede conocer, actualizar, rectificar o solicitar la supresión de sus datos personales enviando un correo a{' '}
            <strong>admin@ademar2.com</strong> indicando su nombre completo, número de identificación y la solicitud específica.
          </p>
        </section>
      </div>
    </div>
  );
};
