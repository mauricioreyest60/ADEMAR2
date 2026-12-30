import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Globe, Mail, MapPin, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';

// Import our premium project renders
import piscinaInfinita from '../assets/images/piscina_infinita_frontal_1779393699955.webp';
import accesoPlaya from '../assets/images/acceso_playa_privada_1779393715409.webp';

export const QRPage = () => {
  const phoneNumber = '+573502831256';
  const emailAddress = 'admin@ademar2.com';
  
  // WhatsApp Link with elegant personalized message
  const whatsappUrl = `https://wa.me/573502831256?text=Hola!%20Estoy%20interesado%20en%20el%20proyecto%20Ademar%202.%20Vengo%20de%20la%20valla%20publicitaria%20y%20me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n.`;
  
  // Email Link with subject and body
  const mailtoUrl = `mailto:${emailAddress}?subject=Informaci%C3%B3n%20Ademar%202&body=Hola,%20vi%20la%20valla%20publicitaria%20y%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20el%20proyecto%20Ademar%202.`;

  return (
    <div className="min-h-screen bg-sand flex flex-col justify-between items-center px-4 py-8 relative overflow-hidden font-sans">
      <SEO 
        title="Acceso Digital Valla Publicitaria | ADEMAR 2"
        description="Escanea y conéctate directamente con el proyecto residencial frente al mar ADEMAR 2 en Coveñas. Consulta precios, renders y agenda tu asesoría por WhatsApp de inmediato."
        keywords="valla ademar coveñas, qr ademar 2, contacto inmediato ademar"
        canonicalPath="/qr"
      />
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(197,160,89,0.15),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-ocean/5 to-transparent pointer-events-none" />

      {/* Main card container */}
      <div className="w-full max-w-md mx-auto flex flex-col items-center z-10 space-y-8 my-auto">
        
        {/* Brand Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-1.5 block">BIENVENIDO A</span>
          <h1 className="text-4xl md:text-5xl font-serif tracking-tight font-extrabold uppercase text-ocean mb-2">
            ADEMAR 2
          </h1>
          <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-ocean/50 flex items-center justify-center gap-1.5">
            <Compass size={10} className="text-gold animate-spin-slow" />
            Coveñas, Sucre
          </p>
        </motion.div>

        {/* Immersive Render Display */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="w-full h-48 rounded-[2rem] overflow-hidden shadow-xl border border-gold/10 relative group"
        >
          <img 
            src={piscinaInfinita} 
            alt="Piscina Infinita Frontal - Ademar 2" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean/70 via-ocean/10 to-transparent" />
          <div className="absolute bottom-4 left-6 text-white text-left">
            <span className="text-[8px] uppercase tracking-widest font-bold text-gold">Primera Línea de Playa</span>
            <h3 className="text-lg font-serif italic">Arquitectura que Respira</h3>
          </div>
        </motion.div>

        {/* Call to Actions - Designed for easy thumb tapping */}
        <div className="w-full space-y-4">
          
          {/* Escribir por WhatsApp */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center justify-between p-4.5 bg-ocean hover:bg-gold text-sand hover:text-white rounded-2xl shadow-md transition-all duration-300 border border-gold/15 group cursor-pointer"
            style={{ cursor: 'pointer' }}
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-white/10 group-hover:text-white transition-colors shrink-0">
                <MessageSquare size={20} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-60 group-hover:opacity-100 transition-opacity block">Contacto Inmediato</span>
                <span className="text-sm font-bold tracking-tight">Escribir por WhatsApp</span>
              </div>
            </div>
            <span className="text-gold group-hover:text-white transition-transform group-hover:translate-x-1 font-bold pr-1">→</span>
          </motion.a>

          {/* Llamar directamente */}
          <motion.a
            href={`tel:${phoneNumber}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center justify-between p-4.5 bg-white hover:bg-gold/5 text-ocean rounded-2xl shadow-md transition-all duration-300 border border-gold/5 group cursor-pointer"
            style={{ cursor: 'pointer' }}
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-sand/60 flex items-center justify-center text-gold group-hover:scale-105 transition-transform shrink-0">
                <Phone size={18} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-50 block">Atención Telefónica</span>
                <span className="text-sm font-bold tracking-tight text-ocean">Llamar por Teléfono</span>
              </div>
            </div>
            <span className="text-gold font-bold pr-1 group-hover:translate-x-0.5 transition-transform">→</span>
          </motion.a>

          {/* Visitar página web */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link
              to="/"
              className="flex items-center justify-between p-4.5 bg-white hover:bg-gold/5 text-ocean rounded-2xl shadow-md transition-all duration-300 border border-gold/5 group cursor-pointer"
              style={{ cursor: 'pointer' }}
            >
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-sand/60 flex items-center justify-center text-gold group-hover:scale-105 transition-transform shrink-0">
                  <Globe size={18} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-50 block">Explorar Brochure</span>
                  <span className="text-sm font-bold tracking-tight text-ocean">Visitar la Página Web</span>
                </div>
              </div>
              <span className="text-gold font-bold pr-1 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
          </motion.div>

          {/* Enviar un Correo */}
          <motion.a
            href={mailtoUrl}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-center justify-between p-4.5 bg-white hover:bg-gold/5 text-ocean rounded-2xl shadow-md transition-all duration-300 border border-gold/5 group cursor-pointer"
            style={{ cursor: 'pointer' }}
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-sand/60 flex items-center justify-center text-gold group-hover:scale-105 transition-transform shrink-0">
                <Mail size={18} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-50 block">Correo Oficial</span>
                <span className="text-sm font-bold tracking-tight text-ocean">Enviar Correo Electrónico</span>
              </div>
            </div>
            <span className="text-gold font-bold pr-1 group-hover:translate-x-0.5 transition-transform">→</span>
          </motion.a>

        </div>

        {/* Location Details block */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gold/5 text-center w-full max-w-sm space-y-1.5"
        >
          <div className="flex items-center justify-center gap-1.5 text-gold">
            <MapPin size={12} className="shrink-0" />
            <span className="text-[9px] uppercase tracking-widest font-bold">Ubicación Estratégica</span>
          </div>
          <p className="text-[10px] text-ocean/85 leading-relaxed font-semibold">
            Sector Punta de Piedra, Primera Ensenada, Coveñas.<br />
            <span className="opacity-60 text-[9px] font-normal font-sans block mt-1">A pocos metros del Hotel Poblado.</span>
          </p>
        </motion.div>
      </div>

      {/* Footer info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center z-10 mt-8"
      >
        <p className="text-[8px] uppercase tracking-widest text-ocean/40 font-bold">
          © 2026 ADEMAR 2 • Coveñas, Sucre
        </p>
      </motion.div>
    </div>
  );
};
