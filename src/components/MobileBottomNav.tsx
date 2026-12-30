import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Bed, Banknote, Martini, BookOpen } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export const MobileBottomNav = () => {
  const [activeTab, setActiveTab] = useState('Inicio');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === '/historia') {
      setActiveTab('Historia');
      return;
    }
    if (location.pathname === '/precios') {
      setActiveTab('Precios');
      return;
    }
    if (location.pathname === '/aptos' || location.pathname === '/residencias') {
      setActiveTab('Aptos');
      return;
    }
    if (location.pathname === '/amenidades' || location.pathname === '/amenities') {
      setActiveTab('Amenidades');
      return;
    }

    const handleScrollTab = () => {
      const residencias = document.getElementById('residencias');
      const amenidades = document.getElementById('amenidades');
      const scrollMid = window.scrollY + window.innerHeight / 2;
      
      if (residencias && scrollMid >= residencias.offsetTop - 100) {
        setActiveTab('Aptos');
      } else if (amenidades && scrollMid >= amenidades.offsetTop - 100) {
        setActiveTab('Amenidades');
      } else {
        setActiveTab('Inicio');
      }
    };

    handleScrollTab(); // Initial check

    window.addEventListener('scroll', handleScrollTab, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollTab);
  }, [location.pathname]);

  const navItems = [
    { label: 'Inicio', icon: Home, path: '/', action: () => {
        if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
        else navigate('/');
    }},
    { label: 'Historia', icon: BookOpen, path: '/historia', action: () => {
        navigate('/historia');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }},
    { label: 'Amenidades', icon: Martini, path: '/amenidades', action: () => {
        navigate('/amenidades');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }},
    { label: 'Aptos', icon: Bed, path: '/aptos', action: () => {
        navigate('/aptos');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }},
    { label: 'Precios', icon: Banknote, path: '/precios', action: () => navigate('/precios') }
  ];

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-[100] md:hidden pb-[env(safe-area-inset-bottom,16px)] pointer-events-none">
        <div className="mx-3 sm:mx-4 mb-3 sm:mb-4 bg-white/90 backdrop-blur-xl border border-ocean/5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] px-1.5 sm:px-2 py-2 sm:py-3 flex justify-between items-center relative overflow-hidden pointer-events-auto">
          {/* Subtle inner glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />
          
          {navItems.map((item, index) => {
            const isActive = activeTab === item.label;
            
            return (
              <button
                key={index}
                onClick={item.action}
                className="relative flex flex-col items-center justify-center w-full h-11 sm:h-12 gap-0.5 sm:gap-1 touch-manipulation outline-none"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`relative p-1.5 sm:p-2 rounded-xl transition-colors ${
                    isActive ? 'text-gold' : 'text-ocean/60'
                  }`}
                >
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-gold/10 rounded-xl -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.div>
                <span className={`text-[8px] sm:text-[9px] font-bold tracking-wider whitespace-nowrap ${isActive ? 'text-ocean' : 'text-ocean/60'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/+573502831256"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-[90] md:hidden shadow-[0_8px_30px_rgb(37,211,102,0.3)] bg-[#25D366] text-white rounded-full p-3.5 sm:p-4 flex items-center justify-center bottom-[calc(env(safe-area-inset-bottom,16px)+76px)] sm:bottom-[calc(env(safe-area-inset-bottom,16px)+84px)] right-4"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="fill-current stroke-none"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </motion.a>
    </>
  );
};

