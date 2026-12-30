import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home, Compass, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { AdemarLogo } from '../components/AdemarLogo';

export const NotFoundPage = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-sand text-ocean pt-24 md:pt-36 pb-20 px-6 flex flex-col justify-center relative overflow-hidden">
      <SEO 
        title="404 — Página no encontrada | ADEMAR 2 Coveñas"
        description="La página que buscas no existe o ha sido trasladada. Explora las residencias exclusivas frente al mar en ADEMAR 2 Coveñas, Sucre."
        canonicalPath="/404"
      />

      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-ocean/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="p-3 bg-white/70 backdrop-blur-md rounded-2xl shadow-sm border border-ocean/5 inline-flex">
            <AdemarLogo className="h-10 sm:h-12 w-auto" />
          </div>
        </motion.div>

        {/* 404 Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative inline-block mb-4"
        >
          <span className="text-7xl sm:text-9xl md:text-[11rem] font-serif font-bold text-ocean/15 tracking-tighter select-none block leading-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.5em] text-gold px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm border border-gold/20">
              Coordenada no encontrada
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif text-ocean mb-4 leading-tight">
            El horizonte que buscas no está disponible
          </h1>
          <p className="text-sm sm:text-base md:text-lg opacity-70 max-w-xl mx-auto mb-10 leading-relaxed font-medium">
            Es posible que el enlace haya cambiado de ruta o que la dirección contenga algún error de tipeo. Todo el inventario y la información oficial de ADEMAR 2 siguen completamente seguros y disponibles.
          </p>
        </motion.div>

        {/* Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14"
        >
          <Link
            to="/"
            className="w-full sm:w-auto py-4 px-8 bg-ocean text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg group cursor-pointer"
          >
            <Home size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Volver al Inicio</span>
          </Link>

          <Link
            to="/precios"
            className="w-full sm:w-auto py-4 px-8 bg-white text-ocean hover:bg-gold hover:text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 shadow-md border border-ocean/10 cursor-pointer"
          >
            <Compass size={16} />
            <span>Ver Lista de Precios</span>
          </Link>

          <a
            href="https://wa.me/573502831256?text=Hola,%20estaba%20navegando%20en%20ademar2.com%20y%20deseo%20asistencia%20personalizada."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto py-4 px-8 bg-gold/15 text-ocean hover:bg-gold hover:text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 border border-gold/30 cursor-pointer"
          >
            <MessageCircle size={16} className="text-gold group-hover:text-white" />
            <span>Asistencia por WhatsApp</span>
          </a>
        </motion.div>

        {/* Quick directory / safe routes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 max-w-2xl mx-auto border border-ocean/5 shadow-sm text-left"
        >
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-ocean/5">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ocean/50">
              Accesos Directos Verificados
            </span>
            <div className="flex items-center gap-1.5 text-emerald-600 text-[10px] font-bold uppercase tracking-widest">
              <ShieldCheck size={14} />
              <span>Conexión Segura</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium">
            <Link 
              to="/residencias" 
              className="p-3 rounded-xl bg-sand/60 hover:bg-ocean hover:text-white transition-all flex items-center justify-between group"
            >
              <span>Tipologías de Apartamentos</span>
              <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link 
              to="/amenidades" 
              className="p-3 rounded-xl bg-sand/60 hover:bg-ocean hover:text-white transition-all flex items-center justify-between group"
            >
              <span>Playa Privada & Amenidades</span>
              <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link 
              to="/historia" 
              className="p-3 rounded-xl bg-sand/60 hover:bg-ocean hover:text-white transition-all flex items-center justify-between group"
            >
              <span>El Legado Familiar Pérez</span>
              <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link 
              to="/inversion" 
              className="p-3 rounded-xl bg-sand/60 hover:bg-ocean hover:text-white transition-all flex items-center justify-between group"
            >
              <span>Ventajas y Retorno de Inversión</span>
              <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
