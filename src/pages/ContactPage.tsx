import React from 'react';
import { Send, Mail, MapPin } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ContactForm } from '../components/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand text-ocean">
      <SEO
        title="Contacto y Sala de Ventas | ADEMAR 2 Coveñas"
        description="Ponte en contacto con nuestro equipo comercial de ADEMAR 2 Coveñas. Asesoría personalizada por WhatsApp, correo y visitas a sala de ventas."
      />

      <div className="bg-ocean text-sand py-16 px-6 border-b border-gold/20 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] block mb-2">
            Estamos a tu Servicio
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold mb-4">
            Contáctanos
          </h1>
          <p className="text-sand/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Nuestro equipo te brindará asesoría técnica, jurídica y financiera en cada paso de tu inversión en el Caribe.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-gold/15 text-gold rounded-full flex items-center justify-center mb-4">
              <Send size={22} />
            </div>
            <h4 className="font-serif font-bold text-base text-ocean mb-1">
              Teléfono & WhatsApp
            </h4>
            <p className="text-xs text-ocean/60 mb-3">
              Atención inmediata los 7 días de la semana
            </p>
            <a
              href="https://wa.me/573502831256"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm font-bold text-ocean hover:text-gold transition-colors"
            >
              +57 350 283 1256
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-gold/15 text-gold rounded-full flex items-center justify-center mb-4">
              <Mail size={22} />
            </div>
            <h4 className="font-serif font-bold text-base text-ocean mb-1">
              Correo Electrónico
            </h4>
            <p className="text-xs text-ocean/60 mb-3">
              Envío de memorias técnicas y dossiers
            </p>
            <a
              href="mailto:admin@ademar2.com"
              className="font-mono text-xs font-bold text-ocean hover:text-gold transition-colors"
            >
              admin@ademar2.com
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-gold/15 text-gold rounded-full flex items-center justify-center mb-4">
              <MapPin size={22} />
            </div>
            <h4 className="font-serif font-bold text-base text-ocean mb-1">
              Ubicación del Proyecto
            </h4>
            <p className="text-xs text-ocean/60 mb-3">
              Sector La Coquerita / Primera Ensenada
            </p>
            <span className="text-xs font-semibold text-ocean">
              Coveñas, Sucre — Colombia
            </span>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
};
