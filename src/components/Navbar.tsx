import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createPortal } from 'react-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/ADEMAR2%20LOGO_Mesa%20de%20trabajo%201%20(1).png?alt=media&token=664fea06-94a9-482e-aede-d669e13b5b2c";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = React.useState(false);
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: '', email: '', phone: '' });
  
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    const handleOpenContact = () => {
      setIsContactModalOpen(true);
    };
    window.addEventListener('open-contact-modal', handleOpenContact);
    return () => {
      window.removeEventListener('open-contact-modal', handleOpenContact);
    };
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + id);
    } else {
      e.preventDefault();
      const element = document.querySelector(id);
      if (element) {
        const offset = 80; // Navbar height
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-black/5 transition-all duration-300 ${isContactModalOpen ? 'z-[50]' : 'z-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link 
          to="/" 
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center hover:opacity-85 transition-opacity py-2 shrink-0 mr-4 lg:mr-8 xl:mr-10"
        >
          <img 
            src={LOGO_URL} 
            alt="ADEMAR 2" 
            className="h-7 sm:h-8 md:h-9 w-auto object-contain select-none"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {/* Teléfono Móvil: Header superior derecho, visible únicamente en pantallas móviles */}
        <a 
          href="tel:+573502831256"
          className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gold/40 bg-sand/80 text-ocean hover:bg-gold hover:text-white transition-all shadow-xs active:scale-95 shrink-0"
          aria-label="Llamar a ADEMAR 2: 350-2831256"
        >
          <Phone size={13} className="text-gold shrink-0" />
          <span className="font-sans text-[11px] font-bold tracking-tight whitespace-nowrap">350 283 1256</span>
        </a>

        {/* Menú Desktop con proporciones áureas y espaciado arquitectónico refinado */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7 text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap text-ocean">
          <Link to="/historia" className="hover:text-gold transition-colors py-2">
            Historia
          </Link>
          <a href="#ubicacion" onClick={(e) => handleAnchorClick(e, '#ubicacion')} className="hover:text-gold transition-colors py-2">
            Proyecto
          </a>
          <a href="#amenidades" onClick={(e) => handleAnchorClick(e, '#amenidades')} className="hover:text-gold transition-colors py-2">
            Amenidades
          </a>
          <a href="#residencias" onClick={(e) => handleAnchorClick(e, '#residencias')} className="hover:text-gold transition-colors py-2">
            Aptos
          </a>
          <Link to="/inversion" className="hover:text-gold transition-colors py-2">
            Inversión
          </Link>
          <Link 
            to="/precios" 
            className="px-3.5 py-1.5 rounded-full border border-gold/40 bg-gold/10 hover:bg-gold hover:text-white text-ocean font-bold transition-all shadow-xs"
          >
            Lista de Precios
          </Link>
          <Link to="/login" className="hover:text-gold transition-colors py-2">
            Clientes
          </Link>
          <a href="#contacto" onClick={(e) => handleAnchorClick(e, '#contacto')} className="hover:text-gold transition-colors py-2">
            Contacto
          </a>
        </div>
      </div>

      {/* Elegant Solid Full Screen Contact Overlay */}
      <AnimatePresence>
        {isContactModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center bg-black/60 md:bg-sand/90 md:p-8 overflow-y-auto"
            onClick={() => {
              setIsContactModalOpen(false);
              setFormSubmitted(false);
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white text-ocean w-full max-w-xl rounded-t-[2.5rem] md:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 relative border-t border-gold/15 md:border md:border-gold/15 text-left font-sans z-[10001] max-h-[90vh] overflow-y-auto pb-safe-nav md:pb-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile drag indicator */}
              <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mb-6 md:hidden" />

              {/* Close Button */}
              <button
                onClick={() => {
                  setIsContactModalOpen(false);
                  setFormSubmitted(false);
                }}
                className="absolute top-4 right-4 z-50 p-2.5 bg-sand/90 text-ocean rounded-full shadow-md hover:bg-gold hover:text-white hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center cursor-pointer"
                aria-label="Cerrar"
              >
                <X size={16} className="stroke-[2.5]" />
              </button>

              <div className="w-full">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.div
                      key="contact-form-layout"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4 md:space-y-5"
                    >
                      <div>
                        <span className="text-neutral-500 text-[8px] font-bold uppercase tracking-[0.3em] mb-1 block">
                          Formulario de Contacto
                        </span>
                        <h3 className="text-xl sm:text-2xl font-serif text-ocean font-bold tracking-tight">
                          Solicita Información
                        </h3>
                        <p className="text-[10px] text-neutral-600 leading-relaxed mt-1 font-medium">
                          Déjanos tus datos de contacto y un asesor comercial se comunicará contigo de inmediato para presentarte brochure, precios y financiamiento.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[8px] uppercase font-bold tracking-[0.2em] text-neutral-500">
                            Nombre Completo
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Tu nombre"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-sand/40 border border-gold/10 rounded-xl p-2.5 text-xs text-ocean focus:ring-2 focus:ring-gold outline-none transition-all font-medium font-sans"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[8px] uppercase font-bold tracking-[0.2em] text-neutral-500">
                              Celular / WhatsApp
                            </label>
                            <input
                              type="tel"
                              required
                              placeholder="Ej: +57..."
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full bg-sand/40 border border-gold/10 rounded-xl p-2.5 text-xs text-ocean focus:ring-2 focus:ring-gold outline-none transition-all font-medium font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] uppercase font-bold tracking-[0.2em] text-neutral-500">
                              Correo Electrónico
                            </label>
                            <input
                              type="email"
                              required
                              placeholder="email@ejemplo.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-sand/40 border border-gold/10 rounded-xl p-2.5 text-xs text-ocean focus:ring-2 focus:ring-gold outline-none transition-all font-medium font-sans"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-ocean hover:bg-gold text-sand hover:text-white py-3 rounded-xl font-bold uppercase tracking-[0.2em] text-[10px] transition-all cursor-pointer shadow-md text-center flex items-center justify-center gap-2 group mt-2"
                        >
                          <span>Enviar Información</span>
                          <span className="text-gold group-hover:text-white transition-transform group-hover:translate-x-0.5 pointer-events-none">→</span>
                        </button>
                      </form>

                      {/* Alternate Contacts */}
                      <div className="border-t border-neutral-100 pt-3 flex items-center justify-between gap-4">
                        <div className="text-[8px] text-neutral-400 uppercase tracking-widest font-bold">
                          O por canales oficiales:
                        </div>
                        <div className="flex gap-2">
                          <a
                            href="https://wa.me/573502831256"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 p-1 px-2 bg-sand/65 hover:bg-gold/10 text-ocean rounded-lg transition-all"
                          >
                            <Phone size={10} className="text-gold" />
                            <span className="text-[9px] font-bold">WhatsApp</span>
                          </a>
                          <a
                            href="mailto:admin@ademar2.com"
                            className="flex items-center gap-1.5 p-1 px-2 bg-sand/65 hover:bg-gold/10 text-ocean rounded-lg transition-all"
                          >
                            <Mail size={10} className="text-gold" />
                            <span className="text-[9px] font-bold">Email</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-screen-layout"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-4 text-center h-full flex flex-col justify-center items-center py-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center animate-bounce">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>

                      <div>
                        <h4 className="text-lg font-serif text-ocean font-bold tracking-tight">
                          ¡Solicitud Recibida, {formData.name}!
                        </h4>
                        <p className="text-[10px] text-neutral-600 max-w-xs mx-auto mt-2 leading-relaxed">
                          Nuestros asesores de venta de <strong className="text-ocean">Ademar 2</strong> se comunicarán contigo a través del teléfono <strong className="text-ocean">{formData.phone}</strong> o email <strong className="text-ocean">{formData.email}</strong> para enviarte información preferencial.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setIsContactModalOpen(false);
                          setFormSubmitted(false);
                        }}
                        className="bg-ocean hover:bg-gold text-sand hover:text-white py-2.5 px-6 rounded-xl text-[9px] font-bold uppercase tracking-[0.2em] transition-all cursor-pointer shadow-md inline-block"
                      >
                        Volver al Proyecto
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
