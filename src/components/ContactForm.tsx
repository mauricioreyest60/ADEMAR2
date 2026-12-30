import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const messageData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: 'Interesado en recibir el brochure exclusivo (Formulario de Pie de Página)',
      createdAt: serverTimestamp()
    };

    try {
      await addDoc(collection(db, 'contact_messages'), messageData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '' });
      setTimeout(() => setSubmitted(false), 5 * 1000); // clear message after 5 seconds
    } catch (error) {
      console.warn("Firestore contact form save failed or was offline:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-32 bg-ocean text-sand relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">Sé parte de la comunidad</h2>
            <p className="text-lg opacity-70 mb-12 leading-relaxed max-w-md italic">
              Estamos construyendo más que un edificio; estamos curando una comunidad de visionarios. Deja tus datos para recibir el brochure exclusivo.
            </p>
            
            <div className="space-y-8">
              <a href="https://wa.me/573502831256" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="bg-white/10 p-4 rounded-full group-hover:bg-gold/20 transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-1">WhatsApp / Teléfono</div>
                  <div className="text-xl font-medium">+57 350 283 1256</div>
                </div>
              </a>
              
              <a href="mailto:admin@ademar2.com" className="flex items-center gap-6 group">
                <div className="bg-white/10 p-4 rounded-full group-hover:bg-gold/20 transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-1">Email</div>
                  <div className="text-xl font-medium lowercase whitespace-nowrap">admin@ademar2.com</div>
                </div>
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl text-ocean"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-60">Nombre Completo</label>
                <input 
                  type="text" 
                  required
                  placeholder="Tu nombre" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-sand/50 border-none rounded-2xl p-5 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-60">Correo Electrónico</label>
                <input 
                  type="email" 
                  required
                  placeholder="email@ejemplo.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-sand/50 border-none rounded-2xl p-5 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-60">Teléfono</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+57..." 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-sand/50 border-none rounded-2xl p-5 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                />
              </div>

              {submitted && (
                <p className="text-sm text-green-600 font-bold tracking-wide">
                  ¡Gracias! Tus datos han sido guardados con éxito para recibir el brochure exclusivo.
                </p>
              )}

              <button type="submit" disabled={loading} className="w-full bg-ocean text-sand py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:gap-6 transition-all disabled:opacity-50 cursor-pointer">
                {loading ? 'Enviando...' : 'Enviar Información'} <ArrowRight size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
