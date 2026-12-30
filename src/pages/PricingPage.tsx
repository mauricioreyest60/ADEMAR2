import React from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { createPortal } from 'react-dom';
import { Filter, Check, X, ShieldCheck, Info, ArrowUpDown, ArrowUp, ArrowDown, ArrowLeft, Printer, Share2, Copy, Send, Download } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ImageDisclaimer } from '../components/ImageDisclaimer';
import { SEO } from '../components/SEO';
import residenceTipo1Img from '../assets/images/planta_apto_tipo_1_110m2.webp';
import residenceTipo2Img from '../assets/images/planta_apto_tipo_2_65m2.webp';
import residenceTipo3Img from '../assets/images/planta_apto_tipo_3_227m2.webp';
import residenceTipo4Img from '../assets/images/planta_apto_tipo_4_95m2.webp';
import residenceTipo5Img from '../assets/images/planta_apto_tipo_5_34m2.webp';
import duplexTipo6Img from '../assets/images/planta_tipo_6_duplex_completo.webp';
import duplexTipo7Img from '../assets/images/planta_tipo_7_duplex_completo.webp';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/integral-runway-9b34d.firebasestorage.app/o/ADEMAR2%20LOGO_Mesa%20de%20trabajo%201%20(1).png?alt=media&token=664fea06-94a9-482e-aede-d669e13b5b2c";

interface PaymentDetails {
  separation: number;
  presalesMonthly: number;
  workMonthly: number;
  delivery: number;
}

interface Unit {
  id: string;
  number: string;
  view: 'Playa' | 'Ciénaga' | 'Playa/Duplex P.H.' | 'Ciénaga/Duplex P.H.' | 'Playa/Duplex';
  area: number;
  priceM2: number;
  price: number;
  bedrooms: number;
  floor: number;
  floorLabel?: string;
  isPH?: boolean;
  status: 'Disponible' | 'Reservado' | 'Vendido';
  paymentPlan: PaymentDetails;
  layoutImg: string;
}

const getUnitTitle = (unit: Unit) => {
  if (unit.number === '1301') return 'RESIDENCIA DÚPLEX 1301';
  if (unit.number === '1302') return 'RESIDENCIA DÚPLEX 1302';
  if (unit.isPH === false) return `Residencia ${unit.number}`;
  if (unit.isPH === true) return `Unidad P.H. ${unit.number}`;
  return unit.view.includes('P.H.') ? `Unidad P.H. ${unit.number}` : `Residencia ${unit.number}`;
};

const getLayoutImg = (unit: Partial<Unit>) => {
  if (unit.view?.includes('Duplex')) {
    return unit.area === 226.10 || unit.view.includes('Playa')
      ? duplexTipo6Img
      : duplexTipo7Img;
  }
  if (unit.area === 110.30) return residenceTipo1Img;
  if (unit.area === 95.80 || unit.number === '03A') return residenceTipo4Img;
  if (unit.area === 65.15) return residenceTipo2Img;
  if (unit.area === 34.50) return residenceTipo5Img;
  if (unit.area === 227.20) return residenceTipo3Img;
  return residenceTipo2Img;
};

const generatePaymentPlan = (total: number): PaymentDetails => ({
  separation: total * 0.10,
  presalesMonthly: (total * 0.24) / 12,
  workMonthly: (total * 0.36) / 18,
  delivery: total * 0.30,
});

const units: Unit[] = [
  // Floor 2
  { id: '201', number: '201', view: 'Playa', area: 110.30, priceM2: 7550000, price: 832765000, bedrooms: 3, floor: 2, status: 'Disponible', paymentPlan: generatePaymentPlan(832765000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '202', number: '202', view: 'Playa', area: 110.30, priceM2: 7550000, price: 832765000, bedrooms: 3, floor: 2, status: 'Disponible', paymentPlan: generatePaymentPlan(832765000), layoutImg: getLayoutImg({ area: 110.30 }) },
  
  // Floor 3
  { id: '301', number: '301', view: 'Playa', area: 110.30, priceM2: 7575000, price: 835522500, bedrooms: 3, floor: 3, status: 'Disponible', paymentPlan: generatePaymentPlan(835522500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '302', number: '302', view: 'Playa', area: 110.30, priceM2: 7575000, price: 835522500, bedrooms: 3, floor: 3, status: 'Disponible', paymentPlan: generatePaymentPlan(835522500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '305', number: '303', view: 'Ciénaga', area: 65.15, priceM2: 7550000, price: 491882500, bedrooms: 1, floor: 3, status: 'Disponible', paymentPlan: generatePaymentPlan(491882500), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '306', number: '304', view: 'Ciénaga', area: 65.15, priceM2: 7550000, price: 491882500, bedrooms: 1, floor: 3, status: 'Disponible', paymentPlan: generatePaymentPlan(491882500), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Floor 4
  { id: '401', number: '401', view: 'Playa', area: 110.30, priceM2: 7600000, price: 838280000, bedrooms: 3, floor: 4, status: 'Disponible', paymentPlan: generatePaymentPlan(838280000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '402', number: '402', view: 'Playa', area: 110.30, priceM2: 7600000, price: 838280000, bedrooms: 3, floor: 4, status: 'Disponible', paymentPlan: generatePaymentPlan(838280000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '405', number: '403', view: 'Ciénaga', area: 95.80, priceM2: 7575000, price: 725685000, bedrooms: 2, floor: 4, status: 'Disponible', paymentPlan: generatePaymentPlan(725685000), layoutImg: getLayoutImg({ area: 95.80, number: '03A' }) },
  { id: '406', number: '404', view: 'Ciénaga', area: 34.50, priceM2: 7575000, price: 261337500, bedrooms: 1, floor: 4, status: 'Vendido', paymentPlan: generatePaymentPlan(261337500), layoutImg: getLayoutImg({ area: 34.50 }) },

  // Floor 5
  { id: '501', number: '501', view: 'Playa', area: 110.30, priceM2: 7625000, price: 841037500, bedrooms: 3, floor: 5, status: 'Disponible', paymentPlan: generatePaymentPlan(841037500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '502', number: '502', view: 'Playa', area: 110.30, priceM2: 7625000, price: 841037500, bedrooms: 3, floor: 5, status: 'Vendido', paymentPlan: generatePaymentPlan(841037500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '505', number: '503', view: 'Ciénaga', area: 95.80, priceM2: 7600000, price: 728080000, bedrooms: 2, floor: 5, status: 'Disponible', paymentPlan: generatePaymentPlan(728080000), layoutImg: getLayoutImg({ area: 95.80, number: '03A' }) },
  { id: '506', number: '504', view: 'Ciénaga', area: 34.50, priceM2: 7600000, price: 262200000, bedrooms: 1, floor: 5, status: 'Vendido', paymentPlan: generatePaymentPlan(262200000), layoutImg: getLayoutImg({ area: 34.50 }) },

  // Floor 6
  { id: '601', number: '601', view: 'Playa', area: 110.30, priceM2: 7650000, price: 843795000, bedrooms: 3, floor: 6, status: 'Disponible', paymentPlan: generatePaymentPlan(843795000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '602', number: '602', view: 'Playa', area: 110.30, priceM2: 7650000, price: 843795000, bedrooms: 3, floor: 6, status: 'Vendido', paymentPlan: generatePaymentPlan(843795000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '605', number: '603', view: 'Ciénaga', area: 95.80, priceM2: 7625000, price: 730475000, bedrooms: 2, floor: 6, status: 'Disponible', paymentPlan: generatePaymentPlan(730475000), layoutImg: getLayoutImg({ area: 95.80, number: '03A' }) },
  { id: '606', number: '604', view: 'Ciénaga', area: 34.50, priceM2: 7625000, price: 263062500, bedrooms: 1, floor: 6, status: 'Vendido', paymentPlan: generatePaymentPlan(263062500), layoutImg: getLayoutImg({ area: 34.50 }) },

  // Floor 7
  { id: '701', number: '701', view: 'Playa', area: 110.30, priceM2: 7675000, price: 846552500, bedrooms: 3, floor: 7, status: 'Disponible', paymentPlan: generatePaymentPlan(846552500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '702', number: '702', view: 'Playa', area: 110.30, priceM2: 7675000, price: 846552500, bedrooms: 3, floor: 7, status: 'Disponible', paymentPlan: generatePaymentPlan(846552500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '705', number: '703', view: 'Ciénaga', area: 95.80, priceM2: 7650000, price: 732870000, bedrooms: 2, floor: 7, status: 'Disponible', paymentPlan: generatePaymentPlan(732870000), layoutImg: getLayoutImg({ area: 95.80, number: '03A' }) },
  { id: '706', number: '704', view: 'Ciénaga', area: 34.50, priceM2: 7650000, price: 263925000, bedrooms: 1, floor: 7, status: 'Vendido', paymentPlan: generatePaymentPlan(263925000), layoutImg: getLayoutImg({ area: 34.50 }) },

  // Floor 8
  { id: '801', number: '801', view: 'Playa', area: 110.30, priceM2: 7700000, price: 849310000, bedrooms: 3, floor: 8, status: 'Disponible', paymentPlan: generatePaymentPlan(849310000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '802', number: '802', view: 'Playa', area: 110.30, priceM2: 7700000, price: 849310000, bedrooms: 3, floor: 8, status: 'Disponible', paymentPlan: generatePaymentPlan(849310000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '805', number: '803', view: 'Ciénaga', area: 65.15, priceM2: 7675000, price: 500026250, bedrooms: 1, floor: 8, status: 'Vendido', paymentPlan: generatePaymentPlan(500026250), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '806', number: '804', view: 'Ciénaga', area: 65.15, priceM2: 7675000, price: 500026250, bedrooms: 1, floor: 8, status: 'Vendido', paymentPlan: generatePaymentPlan(500026250), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Floor 9
  { id: '901', number: '901', view: 'Playa', area: 110.30, priceM2: 7725000, price: 852067500, bedrooms: 3, floor: 9, status: 'Disponible', paymentPlan: generatePaymentPlan(852067500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '902', number: '902', view: 'Playa', area: 110.30, priceM2: 7725000, price: 852067500, bedrooms: 3, floor: 9, status: 'Disponible', paymentPlan: generatePaymentPlan(852067500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '905', number: '903', view: 'Ciénaga', area: 65.15, priceM2: 7700000, price: 501655000, bedrooms: 1, floor: 9, status: 'Vendido', paymentPlan: generatePaymentPlan(501655000), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '906', number: '904', view: 'Ciénaga', area: 65.15, priceM2: 7700000, price: 501655000, bedrooms: 1, floor: 9, status: 'Disponible', paymentPlan: generatePaymentPlan(501655000), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Floor 10
  { id: '1001', number: '1001', view: 'Playa', area: 110.30, priceM2: 7750000, price: 854825000, bedrooms: 3, floor: 10, status: 'Disponible', paymentPlan: generatePaymentPlan(854825000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1002', number: '1002', view: 'Playa', area: 110.30, priceM2: 7750000, price: 854825000, bedrooms: 3, floor: 10, status: 'Disponible', paymentPlan: generatePaymentPlan(854825000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1005', number: '1003', view: 'Ciénaga', area: 65.15, priceM2: 7725000, price: 503283750, bedrooms: 1, floor: 10, status: 'Disponible', paymentPlan: generatePaymentPlan(503283750), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '1006', number: '1004', view: 'Ciénaga', area: 65.15, priceM2: 7725000, price: 503283750, bedrooms: 1, floor: 10, status: 'Disponible', paymentPlan: generatePaymentPlan(503283750), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Floor 11
  { id: '1101', number: '1101', view: 'Playa', area: 110.30, priceM2: 7775000, price: 857582500, bedrooms: 3, floor: 11, status: 'Vendido', paymentPlan: generatePaymentPlan(857582500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1102', number: '1102', view: 'Playa', area: 110.30, priceM2: 7775000, price: 857582500, bedrooms: 3, floor: 11, status: 'Disponible', paymentPlan: generatePaymentPlan(857582500), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1105', number: '1103', view: 'Ciénaga', area: 65.15, priceM2: 7750000, price: 504912500, bedrooms: 1, floor: 11, status: 'Disponible', paymentPlan: generatePaymentPlan(504912500), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '1106', number: '1104', view: 'Ciénaga', area: 65.15, priceM2: 7750000, price: 504912500, bedrooms: 1, floor: 11, status: 'Disponible', paymentPlan: generatePaymentPlan(504912500), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Floor 12
  { id: '1201', number: '1201', view: 'Playa', area: 110.30, priceM2: 7800000, price: 860340000, bedrooms: 3, floor: 12, status: 'Vendido', paymentPlan: generatePaymentPlan(860340000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1202', number: '1202', view: 'Playa', area: 110.30, priceM2: 7800000, price: 860340000, bedrooms: 3, floor: 12, status: 'Vendido', paymentPlan: generatePaymentPlan(860340000), layoutImg: getLayoutImg({ area: 110.30 }) },
  { id: '1205', number: '1203', view: 'Ciénaga', area: 65.15, priceM2: 7775000, price: 506541250, bedrooms: 1, floor: 12, status: 'Vendido', paymentPlan: generatePaymentPlan(506541250), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '1206', number: '1204', view: 'Ciénaga', area: 65.15, priceM2: 7775000, price: 506541250, bedrooms: 1, floor: 12, status: 'Disponible', paymentPlan: generatePaymentPlan(506541250), layoutImg: getLayoutImg({ area: 65.15 }) },

  // Higher Floors & Duplex
  { id: '1301', number: '1301', view: 'Playa/Duplex', area: 226.10, priceM2: 7875000, price: 1780537500, bedrooms: 4, floor: 13, floorLabel: 'Piso 13 y 14', isPH: false, status: 'Disponible', paymentPlan: generatePaymentPlan(1780537500), layoutImg: getLayoutImg({ area: 226.10, view: 'Playa/Duplex' }) },
  { id: '1302', number: '1302', view: 'Playa/Duplex', area: 226.10, priceM2: 7875000, price: 1780537500, bedrooms: 4, floor: 13, floorLabel: 'Piso 13 y 14', isPH: false, status: 'Disponible', paymentPlan: generatePaymentPlan(1780537500), layoutImg: getLayoutImg({ area: 226.10, view: 'Playa/Duplex' }) },
  { id: '1303', number: '1303', view: 'Ciénaga', area: 65.15, priceM2: 7800000, price: 508170000, bedrooms: 1, floor: 13, status: 'Disponible', paymentPlan: generatePaymentPlan(508170000), layoutImg: getLayoutImg({ area: 65.15 }) },
  { id: '1304', number: '1304', view: 'Ciénaga', area: 65.15, priceM2: 7800000, price: 508170000, bedrooms: 1, floor: 13, status: 'Disponible', paymentPlan: generatePaymentPlan(508170000), layoutImg: getLayoutImg({ area: 65.15 }) },
  
  { id: '1403', number: '1403', view: 'Ciénaga/Duplex P.H.', area: 134.90, priceM2: 7850000, price: 1058965000, bedrooms: 3, floor: 14, floorLabel: 'Piso 14 y 15', isPH: true, status: 'Disponible', paymentPlan: generatePaymentPlan(1058965000), layoutImg: getLayoutImg({ area: 134.90, view: 'Ciénaga/Duplex P.H.' }) },
  { id: '1404', number: '1404', view: 'Ciénaga/Duplex P.H.', area: 134.90, priceM2: 7850000, price: 1058965000, bedrooms: 3, floor: 14, floorLabel: 'Piso 14 y 15', isPH: true, status: 'Disponible', paymentPlan: generatePaymentPlan(1058965000), layoutImg: getLayoutImg({ area: 134.90, view: 'Ciénaga/Duplex P.H.' }) },

  { id: '1501', number: '1501', view: 'Playa', area: 227.20, priceM2: 7836873, price: 1780537500, bedrooms: 4, floor: 15, status: 'Vendido', paymentPlan: generatePaymentPlan(1780537500), layoutImg: getLayoutImg({ area: 227.20 }) },
];

interface PaymentPlanModalProps {
  unit: Unit;
  onClose: () => void;
  formatPrice: (price: number) => string;
}

const PaymentPlanModal = ({ unit, onClose, formatPrice }: PaymentPlanModalProps) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  
  // useScroll with a container ref can sometimes be finicky if the ref is not yet assigned.
  // We ensure it's handled safely.
  const { scrollYProgress } = useScroll({
    container: scrollRef,
  });

  const scrollScaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Use a fallback for dot position transformations
  const dotY = useTransform(scrollYProgress, [0, 1], [0, 420]);
  const dotOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center p-0 md:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 md:bg-ocean/40 md:backdrop-blur-sm"
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative w-full max-w-2xl h-[90vh] md:h-[80vh] bg-white rounded-t-[2.5rem] md:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col z-[10001] pb-safe-nav md:pb-0"
      >
        <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mt-4 shrink-0 md:hidden" />
        <div ref={scrollRef} className="p-6 sm:p-10 md:p-16 overflow-y-auto h-full scroll-smooth">
          <div className="flex justify-between items-start mb-6 md:mb-12 gap-4">
            <div>
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-2 md:mb-4 block italic">Cálculo de Inversión</span>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-ocean">{getUnitTitle(unit)}</h2>
                {unit.status === 'Vendido' && (
                  <span className="bg-red-600 text-white text-[10px] sm:text-xs font-black tracking-widest px-3 py-1 rounded-full uppercase shadow-xs">
                    VENDIDO
                  </span>
                )}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 mt-1 md:mt-2">Área: {unit.area.toFixed(2)} m² | Vista {unit.view}</p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-sand rounded-full flex items-center justify-center hover:bg-gold hover:text-white transition-all underline decoration-transparent shrink-0 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div className="flex justify-between items-center pb-4 md:pb-6 border-b border-ocean/5">
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">Valor Total</span>
              <span className="text-xl sm:text-2xl md:text-3xl font-serif text-ocean">{formatPrice(unit.price)}</span>
            </div>

            <div className="relative space-y-0 pb-8">
              {/* Timeline Line */}
              <div className="absolute left-4 sm:left-6 top-4 bottom-4 w-px bg-ocean/5 overflow-hidden">
                <motion.div 
                  style={{ scaleY: scrollScaleY }}
                  className="w-full bg-gold/40 origin-top h-full"
                />
              </div>

              {/* Traveling Dot */}
              <motion.div
                style={{ 
                  top: dotY,
                  opacity: dotOpacity
                }}
                className="absolute left-[12.5px] sm:left-[20.5px] w-2.5 h-2.5 bg-gold rounded-full border-2 border-white shadow-[0_0_10px_rgba(212,175,55,0.5)] z-[20] pointer-events-none"
              />

              {/* Step 1: Separation */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative pl-12 sm:pl-20 pb-8 md:pb-12 group"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="absolute left-2.5 sm:left-4 top-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gold border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform" 
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold block mb-1 underline decoration-gold/20 underline-offset-4">Paso 1: Separación (10%)</span>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-1 sm:gap-0">
                    <div>
                      <h4 className="text-lg sm:text-xl font-serif text-ocean">Firma Opción de Compra</h4>
                      <p className="text-[10px] uppercase font-bold opacity-30 mt-0.5 sm:mt-1">Bloqueo inmediato de la unidad</p>
                    </div>
                    <div className="text-left sm:text-right mt-1 sm:mt-0">
                      <div className="text-base sm:text-lg font-serif text-ocean">{formatPrice(unit.paymentPlan.separation)}</div>
                      <p className="text-[10px] uppercase font-bold opacity-30">Pago Único</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Step 2: Presales */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative pl-12 sm:pl-20 pb-8 md:pb-12 group"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="absolute left-3.5 sm:left-5 top-1 w-2 h-2 rounded-full bg-ocean/20 z-10 group-hover:bg-gold transition-colors" 
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-1">Paso 2: Etapa de Preventas (24%)</span>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-1 sm:gap-0">
                    <div>
                      <h4 className="text-lg sm:text-xl font-serif text-ocean">12 Mensualidades</h4>
                      <p className="text-[10px] uppercase font-bold opacity-30 mt-0.5 sm:mt-1">Durante primer año de trámites</p>
                    </div>
                    <div className="text-left sm:text-right mt-1 sm:mt-0">
                      <div className="text-base sm:text-lg font-serif text-ocean">{formatPrice(unit.paymentPlan.presalesMonthly)}</div>
                      <p className="text-[10px] uppercase font-bold opacity-30">Por Mes (x12)</p>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-sand rounded-xl inline-block">
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Subtotal Etapa: {formatPrice(unit.paymentPlan.presalesMonthly * 12)}</span>
                  </div>
                </div>
              </motion.div>

              {/* Step 3: Work */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="relative pl-12 sm:pl-20 pb-8 md:pb-12 group"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute left-3.5 sm:left-5 top-1 w-2 h-2 rounded-full bg-ocean/20 z-10 group-hover:bg-gold transition-colors" 
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-1">Paso 3: Etapa de Obra (36%)</span>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-1 sm:gap-0">
                    <div>
                      <h4 className="text-lg sm:text-xl font-serif text-ocean">18 Mensualidades</h4>
                      <p className="text-[10px] uppercase font-bold opacity-30 mt-0.5 sm:mt-1">Durante la construcción del edificio</p>
                    </div>
                    <div className="text-left sm:text-right mt-1 sm:mt-0">
                      <div className="text-base sm:text-lg font-serif text-ocean">{formatPrice(unit.paymentPlan.workMonthly)}</div>
                      <p className="text-[10px] uppercase font-bold opacity-30">Por Mes (x18)</p>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-sand rounded-xl inline-block">
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Subtotal Etapa: {formatPrice(unit.paymentPlan.workMonthly * 18)}</span>
                  </div>
                </div>
              </motion.div>

              {/* Step 4: Final Delivery */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="relative pl-12 sm:pl-20 group"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, type: "spring" }}
                  className="absolute left-2.5 sm:left-4 top-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-ocean border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform" 
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-ocean block mb-1 underline decoration-ocean/20 underline-offset-4">Paso 4: Entrega Final (30%)</span>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-1 sm:gap-0">
                    <div>
                      <h4 className="text-lg sm:text-xl font-serif text-ocean">Escrituración</h4>
                      <p className="text-[10px] uppercase font-bold opacity-30 mt-0.5 sm:mt-1">Saldo final / Crédito Hipotecario</p>
                    </div>
                    <div className="text-left sm:text-right mt-1 sm:mt-0">
                      <div className="text-base sm:text-lg font-serif text-ocean">{formatPrice(unit.paymentPlan.delivery)}</div>
                      <p className="text-[10px] uppercase font-bold opacity-30">Al Recibir Unidad</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Summary Footer */}
            <div className="mt-12 p-8 bg-ocean text-white rounded-3xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-1">Inversión Final de la Residencia</span>
                <h4 className="text-3xl font-serif">Total {formatPrice(unit.price)}</h4>
              </div>
              <ShieldCheck size={40} className="opacity-20" />
            </div>

            <div className="mt-12 bg-gold/5 p-8 rounded-2xl border border-gold/10 flex items-start gap-4">
              <Info size={20} className="text-gold shrink-0 mt-1" />
              <p className="text-[10px] font-medium uppercase tracking-widest opacity-60 leading-relaxed italic">
                *Los valores son informativos y pueden variar. La disponibilidad debe ser confirmada con un asesor comercial. No incluye gastos notariales ni de registro.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button 
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-4 bg-sand text-ocean hover:bg-gold hover:text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer border border-ocean/10"
              >
                <Printer size={15} />
                <span>Imprimir / Guardar</span>
              </button>

              {unit.status === 'Vendido' ? (
                <div className="flex-[2] py-4 bg-red-600/10 text-red-700 border border-red-600/30 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-center flex items-center justify-center">
                  Unidad Vendida
                </div>
              ) : (
                <button 
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      window.dispatchEvent(new CustomEvent('open-contact-modal'));
                    }, 300);
                  }}
                  className="flex-[2] py-4 bg-ocean text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold transition-all text-center block cursor-pointer shadow-lg"
                >
                  Separar esta Unidad
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export const PricingPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filters from URL parameters if present
  const initialBedroom = () => {
    const p = searchParams.get('hab') || searchParams.get('habitaciones') || searchParams.get('bedrooms');
    if (p && ['1', '2', '3', '4'].includes(p)) return parseInt(p);
    return 'all';
  };

  const initialView = () => {
    const p = searchParams.get('vista') || searchParams.get('view');
    if (p) {
      if (p.toLowerCase().includes('playa') || p.toLowerCase().includes('mar')) return 'Playa';
      if (p.toLowerCase().includes('ciena') || p.toLowerCase().includes('cienaga')) return 'Ciénaga';
    }
    return 'all';
  };

  const initialStatus = () => {
    const p = searchParams.get('estado') || searchParams.get('status');
    if (p) {
      if (p.toLowerCase().includes('disp')) return 'Disponible';
      if (p.toLowerCase().includes('res')) return 'Reservado';
      if (p.toLowerCase().includes('vend')) return 'Vendido';
    }
    return 'all';
  };

  const initialSort = () => {
    const p = searchParams.get('orden') || searchParams.get('sort');
    if (p === 'asc' || p === 'desc') return p;
    return 'none';
  };

  const [bedroomFilter, setBedroomFilter] = React.useState<number | 'all'>(initialBedroom);
  const [viewFilter, setViewFilter] = React.useState<'all' | 'Playa' | 'Ciénaga'>(initialView);
  const [statusFilter, setStatusFilter] = React.useState<'all' | 'Disponible' | 'Vendido' | 'Reservado'>(initialStatus);
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc' | 'none'>(initialSort);

  const [selectedUnit, setSelectedUnit] = React.useState<Unit | null>(null);
  const [fullscreenUnit, setFullscreenUnit] = React.useState<Unit | null>(null);
  const [copiedLink, setCopiedLink] = React.useState(false);

  const [whatsappInquiry, setWhatsappInquiry] = React.useState<{ unit: Unit; action: 'separar' | 'preguntar' } | null>(null);
  const [inquiryName, setInquiryName] = React.useState('');
  const [isSavingInquiry, setIsSavingInquiry] = React.useState(false);

  // Close modals on Escape key press
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullscreenUnit) setFullscreenUnit(null);
        else if (selectedUnit) setSelectedUnit(null);
        else if (whatsappInquiry) setWhatsappInquiry(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenUnit, selectedUnit, whatsappInquiry]);

  // Sync state changes with URL query parameters so copying the link preserves the active view
  const updateUrlParams = (
    newBed: number | 'all',
    newView: 'all' | 'Playa' | 'Ciénaga',
    newStatus: 'all' | 'Disponible' | 'Vendido' | 'Reservado',
    newSort: 'asc' | 'desc' | 'none'
  ) => {
    const params: Record<string, string> = {};
    if (newView !== 'all') params.vista = newView;
    if (newBed !== 'all') params.hab = newBed.toString();
    if (newStatus !== 'all') params.estado = newStatus;
    if (newSort !== 'none') params.orden = newSort;
    setSearchParams(params, { replace: true });
  };

  const handleBedroomChange = (val: number | 'all') => {
    setBedroomFilter(val);
    updateUrlParams(val, viewFilter, statusFilter, sortOrder);
  };

  const handleViewChange = (val: 'all' | 'Playa' | 'Ciénaga') => {
    setViewFilter(val);
    updateUrlParams(bedroomFilter, val, statusFilter, sortOrder);
  };

  const handleStatusChange = (val: 'all' | 'Disponible' | 'Vendido' | 'Reservado') => {
    setStatusFilter(val);
    updateUrlParams(bedroomFilter, viewFilter, val, sortOrder);
  };

  const handleSortChange = () => {
    const nextSort = sortOrder === 'none' ? 'asc' : sortOrder === 'asc' ? 'desc' : 'none';
    setSortOrder(nextSort);
    updateUrlParams(bedroomFilter, viewFilter, statusFilter, nextSort);
  };

  const handleCopyShareLink = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }).catch(() => {
      // Fallback
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    });
  };

  const handleShareWhatsApp = () => {
    const filterDesc = [
      viewFilter !== 'all' ? `Vista ${viewFilter}` : null,
      bedroomFilter !== 'all' ? `${bedroomFilter} Habitaciones` : null,
      statusFilter !== 'all' ? `Estado ${statusFilter}` : null,
    ].filter(Boolean).join(' - ');

    const text = `Hola, te comparto la lista de unidades disponibles en *ADEMAR 2 Coveñas* ${filterDesc ? `(${filterDesc})` : ''}:\n${window.location.href}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappInquiry || !inquiryName.trim()) return;
    setIsSavingInquiry(true);

    const targetUnit = whatsappInquiry.unit;
    const actionType = whatsappInquiry.action;
    const unitDesignator = getUnitTitle(targetUnit);

    const inquiryDetails = {
      name: inquiryName.trim(),
      unitNumber: targetUnit.number,
      unitPrice: targetUnit.price,
      unitView: targetUnit.view,
      action: actionType,
      createdAt: serverTimestamp()
    };

    // Save to Firestore asynchronously so network lag/offline issues don't block the WhatsApp redirect
    addDoc(collection(db, 'unit_inquiries'), inquiryDetails).catch((error) => {
      console.warn("PricingPage: failed to log unit inquiry to firestore:", error);
    });

    const rawMessage = `Hola, soy ${inquiryName.trim()}, estoy interesado en la ${unitDesignator}. Quiero más información.`;
    const encodedMessage = encodeURIComponent(rawMessage);
    const whatsappUrl = `https://wa.me/573502831256?text=${encodedMessage}`;

    try {
      const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappUrl;
      }
    } catch (err) {
      window.location.href = whatsappUrl;
    }

    setInquiryName('');
    setWhatsappInquiry(null);
    setIsSavingInquiry(false);
  };

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredUnits = units.filter(unit => {
    const matchBedrooms = bedroomFilter === 'all' || unit.bedrooms === bedroomFilter;
    const matchView = viewFilter === 'all' || unit.view.includes(viewFilter as string);
    const matchStatus = statusFilter === 'all' || unit.status === statusFilter;
    return matchBedrooms && matchView && matchStatus;
  }).sort((a, b) => {
    if (sortOrder === 'none') return 0;
    return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getLayoutTransform = (number: string, floor: number): string => {
    // Specifically handle Residencia 1301 and 1302 (Dúplex Tipo 6)
    if (number === '1302') {
      return '';
    }
    if (number === '1301') {
      return '-scale-y-100';
    }

    // Explicitly handle 03A, 403, 503, 603, 703 and 1501 in original orientation
    if (number === '03A' || number === '403' || number === '503' || number === '603' || number === '703') {
      return '';
    }
    if (number === '1501') {
      return '';
    }

    // Specifically swap Residencia 1303 and 1304 layouts on floor 13
    if (number === '1303' && floor === 13) {
      return '';
    }
    if (number === '1304' && floor === 13) {
      return '-scale-x-100 rotate-180';
    }
    if (number === '04A' || number === '404' || number === '504' || number === '604' || number === '704') {
      return '';
    }
    if (number.endsWith('04') && floor >= 3 && floor <= 12) {
      return '-scale-x-100 rotate-180';
    }

    // For floors 2 to 12, Playa view residences ending in 01 and 02
    const isFloor2To12 = floor >= 2 && floor <= 12;
    
    // Check if it is a Playa view residence (ending with 01 or 02)
    const isPlayaResidence = number.endsWith('01') || number.endsWith('02');
    
    if (isFloor2To12 && isPlayaResidence) {
      if (number.endsWith('02')) {
        // Mirrored and rotated 180 degrees
        return '-scale-x-100 rotate-180';
      } else {
        // Normal (no rotation, no scale flip) for 01
        return '';
      }
    }
    
    // Default logic: even number numbers get flipped horizontally
    const numVal = parseInt(number);
    return (!isNaN(numVal) && numVal % 2 === 0) ? '-scale-x-100' : '';
  };

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-32 pb-20">
      <SEO 
        title="Tipologías, Distribución y Precios | ADEMAR 2 Coveñas"
        description="Consulta las tipologías de apartamentos de lujo de ADEMAR 2 en Coveñas. Áreas desde 34.5m² hasta Penthouse Duplex de 226m² con vista al mar y playa privada. ¡Tu inversión ideal en el Caribe!"
        keywords="precios apartamentos coveñas, tipologias ademar coveñas, comprar duplex coveñas, planta apartamentos coveñas, apartamentos con vista al mar"
        canonicalPath="/precios"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 md:mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-ocean/60 hover:text-gold transition-colors group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Volver al Inicio
          </Link>
        </div>
        <header className="mb-8 md:mb-16">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.4em] mb-3 md:mb-4 block">Invierte en Exclusividad</span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-ocean mb-4 md:mb-6">Lista de Precios</h1>
          <p className="text-sm sm:text-base md:text-lg opacity-60 leading-relaxed font-medium max-w-2xl">
            Explora las unidades disponibles en ADEMAR 2. Encuentra el refugio perfecto adaptado a tus necesidades y disfruta del Caribe como nunca antes.
          </p>
        </header>

        {/* 3 Step Separation Process */}
        <div className="bg-ocean rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 md:p-12 mb-8 md:mb-12 shadow-lg text-white">
          <div className="text-center mb-8 md:mb-10">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] block mb-2 md:mb-3">Tu Inversión</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif">Puedes separar tu apartamento en 3 simples pasos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
            <div className="hidden md:block absolute top-[28px] left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0" />
            
            <div className="relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-0 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-sand text-ocean flex items-center justify-center font-serif text-xl md:text-2xl shrink-0 md:mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500 border border-gold/20">1</div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gold mb-1.5 md:mb-3">Firma de Opción</h3>
                <p className="text-xs text-white/70 leading-relaxed max-w-[250px]">
                  Leer y firmar la opción de compra, y subirla al portal de clientes o enviarla por WhatsApp o al correo <a href="mailto:contratos@ademar2.com" className="text-gold hover:underline">contratos@ademar2.com</a>.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-0 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-sand text-ocean flex items-center justify-center font-serif text-xl md:text-2xl shrink-0 md:mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500 border border-gold/20">2</div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gold mb-1.5 md:mb-3">Encargo Fiduciario</h3>
                <p className="text-xs text-white/70 leading-relaxed max-w-[250px]">
                  Una vez la constructora Ademar firme el documento y lo retorne, abrir un encargo fiduciario individual en Alianza Fiduciaria y compartir la evidencia por nuestros canales.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-0 group">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-sand text-ocean flex items-center justify-center font-serif text-xl md:text-2xl shrink-0 md:mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500 border border-gold/20">3</div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gold mb-1.5 md:mb-3">Depósito</h3>
                <p className="text-xs text-white/70 leading-relaxed max-w-[250px]">
                  Depositar el valor de la separación en el encargo fiduciario una vez esté activo y listo.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-10 shadow-sm mb-6 md:mb-8 flex flex-col xl:flex-row gap-4 sm:gap-6 xl:gap-12 items-start xl:items-center no-print">
          <div className="flex items-center gap-3 md:gap-4 bg-sand/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl w-full xl:w-auto shrink-0">
            <Filter size={18} className="text-gold shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 whitespace-nowrap">Filtros</span>
          </div>

          <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
            <div className="space-y-2 sm:space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Habitaciones</p>
              <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 -mx-1 px-1 md:pb-0 md:mx-0 md:px-0">
                {['all', 1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleBedroomChange(num as any)}
                    className={`shrink-0 min-h-[40px] px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                      bedroomFilter === num ? 'bg-ocean text-white shadow-lg' : 'bg-sand hover:bg-ocean/10'
                    }`}
                  >
                    {num === 'all' ? 'Todas' : `${num} Hab`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 sm:space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Vista</p>
              <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 -mx-1 px-1 md:pb-0 md:mx-0 md:px-0">
                {['all', 'Playa', 'Ciénaga'].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleViewChange(val as any)}
                    className={`shrink-0 min-h-[40px] px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                      viewFilter === val ? 'bg-ocean text-white shadow-lg' : 'bg-sand hover:bg-ocean/10'
                    }`}
                  >
                    {val === 'all' ? 'Todas' : val}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 sm:space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Estado</p>
              <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 -mx-1 px-1 md:pb-0 md:mx-0 md:px-0">
                {['all', 'Disponible', 'Reservado', 'Vendido'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status as any)}
                    className={`shrink-0 min-h-[40px] px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                      statusFilter === status ? 'bg-ocean text-white shadow-lg' : 'bg-sand hover:bg-ocean/10'
                    }`}
                  >
                    {status === 'all' ? 'Todos' : status}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 sm:space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Ordenar</p>
              <button
                onClick={handleSortChange}
                className={`flex items-center justify-center gap-3 w-full min-h-[40px] px-4 sm:px-6 py-2 sm:py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] transition-all border cursor-pointer ${
                  sortOrder !== 'none' ? 'bg-gold text-white border-gold shadow-lg shadow-gold/20' : 'bg-sand text-gold border-gold/10 hover:bg-gold/10'
                }`}
              >
                <span>Precio</span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={sortOrder}
                    initial={{ opacity: 0, rotateX: -90, y: 5 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: 90, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {sortOrder === 'none' ? <ArrowUpDown size={14} /> : 
                     sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Action Toolbar (Imprimir, Copiar enlace, WhatsApp) */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 md:px-6 md:py-4 mb-6 md:mb-8 border border-ocean/5 flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4 no-print shadow-xs">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ocean">
              {filteredUnits.length} {filteredUnits.length === 1 ? 'Unidad encontrada' : 'Unidades encontradas'}
            </span>
            {(viewFilter !== 'all' || bedroomFilter !== 'all' || statusFilter !== 'all') && (
              <span className="text-[10px] font-medium text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                Filtro activo
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 bg-sand hover:bg-gold hover:text-white text-ocean rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border border-ocean/5 shadow-xs min-h-[44px]"
              title="Imprimir o guardar en PDF"
            >
              <Printer size={14} className="text-gold group-hover:text-white shrink-0" />
              <span>Imprimir</span>
            </button>

            <button
              onClick={handleCopyShareLink}
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 bg-sand hover:bg-gold hover:text-white text-ocean rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border border-ocean/5 shadow-xs min-h-[44px]"
              title="Copiar enlace con filtros actuales"
            >
              {copiedLink ? <Check size={14} className="text-green-600 shrink-0" /> : <Copy size={14} className="text-gold shrink-0" />}
              <span>{copiedLink ? '¡Copiado!' : 'Copiar enlace'}</span>
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border border-[#25D366]/20 shadow-xs min-h-[44px]"
              title="Compartir por WhatsApp"
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.003 21c-1.74 0-3.41-.49-4.86-1.4l-.35-.22-3.61.95.96-3.52-.24-.38c-1-1.58-1.53-3.41-1.53-5.3 0-5.59 4.54-10.13 10.13-10.13 2.7 0 5.25 1.05 7.16 2.96 1.91 1.91 2.97 4.46 2.97 7.17 0 5.59-4.54 10.13-10.13 10.13zm8.01-14.7c-2.14-2.14-4.99-3.32-8.01-3.32-6.24 0-11.33 5.09-11.33 11.33 0 2 .52 3.95 1.52 5.67l-1.62 5.92 6.06-1.59c1.66.91 3.51 1.39 5.37 1.39 6.24 0 11.33-5.09 11.33-11.33 0-3.02-1.18-5.87-3.32-8.01z"/>
              </svg>
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Print Only Executive Header */}
        <div className="print-only mb-8 border-b-2 border-gold/30 pb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-serif font-bold text-ocean">ADEMAR 2</h1>
              <p className="text-xs uppercase tracking-widest text-gold font-bold">Primera Ensenada - Coveñas, Sucre</p>
            </div>
            <div className="text-right text-xs text-ocean/80">
              <p className="font-bold">Ficha de Disponibilidad y Precios</p>
              <p className="text-[10px] opacity-60">{new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          <div className="flex gap-4 text-xs font-semibold text-ocean/80 bg-sand/40 p-3 rounded-lg">
            <span>Filtro: {viewFilter !== 'all' ? `Vista ${viewFilter}` : 'Todas las vistas'}</span>
            <span>•</span>
            <span>{bedroomFilter !== 'all' ? `${bedroomFilter} Habitaciones` : 'Todas las habitaciones'}</span>
            <span>•</span>
            <span>Estado: {statusFilter !== 'all' ? statusFilter : 'Todos'}</span>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredUnits.length > 0 ? (
              filteredUnits.map((unit) => (
                <motion.div
                  key={unit.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`relative overflow-hidden rounded-2xl sm:rounded-[2rem] p-5 sm:p-6 md:p-8 border transition-all flex flex-col md:flex-row items-stretch justify-between gap-6 md:gap-8 group ${
                    unit.status === 'Vendido'
                      ? 'bg-gradient-to-br from-white via-[#faf8f5] to-red-50/15 border-red-300/70 shadow-xs'
                      : 'bg-white border-ocean/5 hover:shadow-xl'
                  }`}
                >
                  {/* Watermark & Ribbon Overlays for Sold Residences */}
                  {unit.status === 'Vendido' && (
                    <>
                      {/* Diagonal Corner Ribbon (Desktop/Tablet) */}
                      <div className="absolute -top-10 -right-10 w-36 h-36 pointer-events-none z-20 overflow-hidden hidden sm:block select-none">
                        <div className="absolute transform rotate-45 bg-red-600 text-white text-[10px] font-black tracking-[0.25em] py-1.5 w-48 text-center top-10 -right-6 shadow-md uppercase">
                          VENDIDO
                        </div>
                      </div>

                      {/* Prominent Diagonal Watermark across the residence card/tab */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none overflow-hidden p-2 sm:p-6">
                        <div className="transform -rotate-[14deg] sm:-rotate-[12deg] border-4 sm:border-[6px] border-dashed border-red-600/35 sm:border-red-600/40 rounded-2xl sm:rounded-3xl px-6 py-2.5 sm:px-14 sm:py-5 bg-red-600/[0.04] backdrop-blur-[0.5px] shadow-sm flex items-center justify-center max-w-[95%]">
                          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[0.25em] sm:tracking-[0.35em] text-red-600/35 sm:text-red-600/40 uppercase font-sans whitespace-nowrap pl-2 sm:pl-4">
                            VENDIDO
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex flex-col xs:flex-row items-start xs:items-center gap-4 md:gap-8 w-full md:w-auto relative z-10">
                    <div 
                      onClick={() => setFullscreenUnit(unit)}
                      className="relative w-full xs:w-32 xs:h-40 md:w-40 md:h-48 h-40 shrink-0 bg-sand rounded-xl sm:rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-ocean/5 group-hover:border-gold/30 transition-all flex items-center justify-center p-3 md:p-4 cursor-zoom-in"
                    >
                      <motion.img 
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        src={unit.layoutImg} 
                        alt={`Plano Unidad ${unit.number}`}
                        className={`w-full h-full object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-all ${getLayoutTransform(unit.number, unit.floor)}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] font-bold tracking-widest text-ocean border border-ocean/5 z-10 transition-all group-hover:bg-gold group-hover:text-white group-hover:border-gold pointer-events-none">
                        {unit.number === '1301' || unit.number === '1302' ? `DÚPLEX ${unit.number}` : unit.number}
                      </div>
                      <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                      {/* Diagonal Stamp Badge on Layout Thumbnail */}
                      {unit.status === 'Vendido' && (
                        <div className="absolute inset-0 bg-white/45 backdrop-blur-[0.5px] flex items-center justify-center pointer-events-none z-20 select-none">
                          <span className="transform -rotate-12 border-2 border-red-600/80 text-red-700 font-black text-[10px] md:text-xs tracking-widest px-3 py-1 rounded-md bg-white/95 shadow-md uppercase">
                            VENDIDO
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow min-w-0 w-full">
                      <div className="flex items-center gap-2 md:gap-3 mb-1.5 md:mb-2">
                        <span className={`px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-[8px] md:text-[9px] font-bold uppercase tracking-widest border transition-colors ${
                          unit.status === 'Disponible' ? 'bg-green-50 text-green-700 border-green-100' : 
                          unit.status === 'Reservado' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 'bg-red-600 text-white border-red-600 shadow-xs'
                        }`}>
                          {unit.status}
                        </span>
                        <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest text-gold/60 italic">{unit.floorLabel || `Piso ${unit.floor}`}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 md:mb-4">
                        <h3 className="text-lg sm:text-xl md:text-3xl font-serif text-ocean">{getUnitTitle(unit)}</h3>
                        {unit.status === 'Vendido' && (
                          <span className="text-[10px] sm:text-xs font-black tracking-widest text-white bg-red-600 px-3 py-1 rounded-full uppercase shadow-xs inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            VENDIDO
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:flex md:flex-wrap gap-x-4 md:gap-x-8 gap-y-2 md:gap-y-4">
                        <div className="space-y-0.5 md:space-y-1">
                          <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider md:tracking-widest opacity-30">Área Construida</p>
                          <span className="text-[11px] md:text-xs font-bold text-ocean flex items-center gap-2">
                            {unit.area.toFixed(2)} m²
                          </span>
                        </div>
                        <div className="space-y-0.5 md:space-y-1">
                          <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider md:tracking-widest opacity-30">Configuración</p>
                          <span className="text-[11px] md:text-xs font-bold text-ocean flex items-center gap-2">
                            {unit.number === '04A' || unit.area === 34.50 
                              ? 'Apartaestudio' 
                              : (unit.number === '1301' || unit.number === '1302')
                                ? 'Dúplex 4 Alcobas'
                                : `${unit.bedrooms} ${unit.bedrooms === 1 ? 'Alcoba' : 'Alcobas'}`}
                          </span>
                        </div>
                        <div className="space-y-0.5 md:space-y-1 col-span-2 md:col-span-1">
                          <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider md:tracking-widest opacity-30">Panorámica</p>
                          <span className="text-[11px] md:text-xs font-bold text-ocean flex items-center gap-2">
                            Vista {unit.view}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end justify-between w-full md:w-auto gap-4 md:gap-8 pt-4 md:pt-0 border-t md:border-t-0 border-ocean/5 relative z-10">
                    <div className="text-left md:text-right">
                      <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-0.5 md:mb-1">Precio de Inversión</span>
                      <span className="text-xl sm:text-2xl md:text-4xl font-serif text-ocean block break-normal">{formatPrice(unit.price)}</span>
                      <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gold mt-0.5 md:mt-2 block italic">
                        {formatPrice(unit.priceM2)} / m²
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 w-full md:w-auto items-stretch sm:items-center">
                      <button
                        id={`btn-plan-pagos-${unit.id}`}
                        onClick={() => setSelectedUnit(unit)}
                        className="flex-grow sm:flex-initial min-h-[44px] px-4 sm:px-5 py-3 bg-sand text-ocean rounded-xl text-[9px] font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all border border-ocean/5 cursor-pointer text-center flex items-center justify-center"
                      >
                        Plan de Pagos
                      </button>
                      {unit.status === 'Vendido' ? (
                        <span className="flex-grow sm:flex-initial min-h-[44px] px-4 sm:px-5 py-3 bg-red-600/10 text-red-700 font-extrabold rounded-xl text-[9px] tracking-widest border border-red-600/30 text-center select-none flex items-center justify-center uppercase shadow-xs">
                          Unidad Vendida
                        </span>
                      ) : (
                        <button 
                          id={`btn-separar-${unit.id}`}
                          onClick={() => navigate('/login')}
                          className="flex-grow sm:flex-initial min-h-[44px] px-4 sm:px-5 py-3 bg-ocean text-white hover:bg-gold rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all text-center cursor-pointer flex items-center justify-center"
                        >
                          Separar Unidad
                        </button>
                      )}
                      <button 
                        id={`btn-preguntar-${unit.id}`}
                        onClick={() => setWhatsappInquiry({ unit, action: 'preguntar' })}
                        className="flex-grow sm:flex-initial min-h-[44px] px-4 sm:px-5 py-3 bg-gold text-white hover:bg-ocean rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all text-center cursor-pointer flex items-center justify-center"
                      >
                        Preguntar por esta unidad
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 sm:py-32 bg-white rounded-2xl sm:rounded-[3rem] border border-dashed border-ocean/10 p-6"
              >
                <Info size={48} className="mx-auto mb-6 opacity-20" />
                <h3 className="text-2xl font-serif mb-4">No encontramos unidades con estos filtros</h3>
                <p className="text-xs font-bold uppercase tracking-widest opacity-40">Intenta con otros criterios de búsqueda</p>
                <button 
                  onClick={() => { setBedroomFilter('all'); setViewFilter('all'); setStatusFilter('all'); }}
                  className="mt-8 text-gold text-[10px] font-bold uppercase tracking-[0.3em] hover:underline cursor-pointer"
                >
                  Limpiar todos los filtros
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {filteredUnits.length > 0 && (
          <div className="mt-8 flex justify-center">
            <ImageDisclaimer />
          </div>
        )}

        {/* Payment Plan Modal */}
        <AnimatePresence>
          {selectedUnit && (
            <PaymentPlanModal 
              unit={selectedUnit} 
              onClose={() => setSelectedUnit(null)} 
              formatPrice={formatPrice}
            />
          )}
        </AnimatePresence>

        {/* WhatsApp Inquiry Modal */}
        <AnimatePresence>
          {whatsappInquiry && (
            <div className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center p-0 md:p-4 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setWhatsappInquiry(null)}
                className="absolute inset-0 bg-black/60 md:bg-ocean/70 md:backdrop-blur-sm cursor-pointer z-0"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-white text-ocean w-full max-w-md rounded-t-[2.5rem] md:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-t border-gold/15 md:border md:border-gold/15 text-left font-sans z-[10001] animate-fade-in pb-safe-nav md:pb-10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Drag Indicator */}
                <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mb-6 shrink-0 md:hidden" />

                {/* Close Button */}
                <button
                  onClick={() => setWhatsappInquiry(null)}
                  className="absolute top-4 right-4 p-2 bg-sand text-ocean hover:bg-gold hover:text-white rounded-full transition-all cursor-pointer flex items-center justify-center"
                >
                  <X size={14} className="stroke-[2.5]" />
                </button>

                <div className="space-y-6">
                  {/* Title */}
                  <div>
                    <span className="text-gold text-[8px] font-bold uppercase tracking-[0.3em] block mb-1">
                      {whatsappInquiry.action === 'separar' ? 'Proceso de Separación' : 'Consulta Personalizada'}
                    </span>
                    <h3 className="text-2xl font-serif font-semibold text-ocean">
                      {getUnitTitle(whatsappInquiry.unit)}
                    </h3>
                    <p className="text-[10px] text-neutral-400 mt-1.5 leading-relaxed">
                      Para continuar a WhatsApp y contactar con el constructor, por favor déjanos tu nombre.
                    </p>
                  </div>

                  {/* Info details inside the modal */}
                  <div className="p-4 bg-sand/30 rounded-2xl border border-gold/5 space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-medium font-sans">
                      <span className="text-ocean/60">Área Privada:</span>
                      <span className="font-bold text-ocean">{whatsappInquiry.unit.area} m²</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-medium font-sans">
                      <span className="text-ocean/60">Vista / Tipología:</span>
                      <span className="font-bold text-ocean">{whatsappInquiry.unit.view}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-medium font-sans">
                      <span className="text-ocean/60">Precio Total:</span>
                      <span className="font-serif font-black text-gold text-sm">{formatPrice(whatsappInquiry.unit.price)}</span>
                    </div>
                  </div>

                  {/* Submit Form */}
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-ocean/60 block font-sans">
                        Tu Nombre Completo
                      </label>
                      <input
                        type="text"
                        required
                        autoFocus
                        placeholder="Ej: Mauricio Reyes"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full bg-[#FAF7F2] border border-ocean/10 rounded-xl p-3.5 text-xs text-ocean focus:bg-white focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all font-semibold"
                      />
                    </div>

                    <button
                      id="btn-whatsapp-inquiry-confirm"
                      type="submit"
                      disabled={isSavingInquiry}
                      className="w-full mt-2 bg-ocean hover:bg-gold text-white font-bold py-4 px-6 rounded-xl text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
                    >
                      <span>Abrir WhatsApp</span>
                      <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                        <path d="M12.003 21c-1.74 0-3.41-.49-4.86-1.4l-.35-.22-3.61.95.96-3.52-.24-.38c-1-1.58-1.53-3.41-1.53-5.3 0-5.59 4.54-10.13 10.13-10.13 2.7 0 5.25 1.05 7.16 2.96 1.91 1.91 2.97 4.46 2.97 7.17 0 5.59-4.54 10.13-10.13 10.13zm8.01-14.7c-2.14-2.14-4.99-3.32-8.01-3.32-6.24 0-11.33 5.09-11.33 11.33 0 2 .52 3.95 1.52 5.67l-1.62 5.92 6.06-1.59c1.66.91 3.51 1.39 5.37 1.39 6.24 0 11.33-5.09 11.33-11.33 0-3.02-1.18-5.87-3.32-8.01z"/>
                      </svg>
                    </button>
                    <p className="text-[9px] text-ocean/40 font-medium tracking-wide text-center mt-1">
                      Se abrirá una nueva ventana redirigiendo a WhatsApp Web o App oficial.
                    </p>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Fullscreen Layout Viewer */}
        <AnimatePresence>
          {fullscreenUnit && (
            <div className="fixed inset-0 z-[11000] flex items-center justify-center p-3 sm:p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFullscreenUnit(null)}
                className="absolute inset-0 bg-ocean/90 backdrop-blur-md cursor-zoom-out"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-6xl xl:max-w-7xl h-[92vh] max-h-[94vh] bg-white rounded-2xl md:rounded-[2.5rem] p-4 sm:p-6 md:p-8 shadow-2xl flex flex-col justify-between z-[11001] overflow-hidden"
              >
                {/* Header with Title and Close Button */}
                <div className="w-full flex items-center justify-between pb-3 sm:pb-4 border-b border-ocean/10 shrink-0 gap-4">
                  <div className="min-w-0">
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-gold block">
                      Plano Arquitectónico Detallado
                    </span>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-ocean truncate">
                      {getUnitTitle(fullscreenUnit)}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-ocean/60 font-medium uppercase tracking-wider mt-0.5">
                      <span>{fullscreenUnit.floorLabel || `Piso ${fullscreenUnit.floor}`}</span>
                      <span>•</span>
                      <span>{fullscreenUnit.area.toFixed(2)} m²</span>
                      <span>•</span>
                      <span>Vista {fullscreenUnit.view}</span>
                      <span>•</span>
                      <span className={fullscreenUnit.status === 'Disponible' ? 'text-green-700 font-bold' : fullscreenUnit.status === 'Reservado' ? 'text-yellow-700 font-bold' : 'text-red-700 font-bold'}>
                        {fullscreenUnit.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setFullscreenUnit(null)}
                    className="w-10 h-10 md:w-12 md:h-12 bg-sand/80 hover:bg-gold hover:text-white text-ocean rounded-full flex items-center justify-center transition-all z-10 cursor-pointer shrink-0 shadow-sm"
                    aria-label="Cerrar plano"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Plan Image Container - completely visible without cropping */}
                <div className="w-full flex-1 min-h-0 flex items-center justify-center relative p-2 sm:p-4 my-auto overflow-hidden">
                  <img 
                    src={fullscreenUnit.layoutImg} 
                    alt={`Plano extendido ${getUnitTitle(fullscreenUnit)}`}
                    className={`max-w-full max-h-full w-auto h-auto object-contain select-none transition-transform duration-300 ${getLayoutTransform(fullscreenUnit.number, fullscreenUnit.floor)}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {fullscreenUnit.status === 'Vendido' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none p-4">
                      <div className="transform -rotate-[14deg] border-4 sm:border-8 border-dashed border-red-600/40 rounded-3xl px-8 py-3 sm:px-16 sm:py-6 bg-red-600/[0.04] backdrop-blur-[0.5px]">
                        <span className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.3em] text-red-600/40 uppercase font-sans whitespace-nowrap pl-4">
                          VENDIDO
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer disclaimer */}
                <div className="pt-2 flex justify-center w-full shrink-0">
                  <ImageDisclaimer />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Finance Info */}
        <section className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-ocean text-white p-12 rounded-[3rem] relative overflow-hidden group">
            <ShieldCheck className="absolute -top-6 -right-6 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform duration-1000" />
            <h4 className="text-2xl font-serif mb-6 italic">Inversión Segura</h4>
            <p className="text-sm opacity-70 leading-relaxed font-medium uppercase tracking-widest">
              Proyecto respaldado por fiducia garantizando la transparencia y el cumplimiento de cada etapa de desarrollo.
            </p>
          </div>
          <div className="col-span-1 md:col-span-2 bg-white p-12 rounded-[3rem] shadow-sm border border-ocean/5 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-md text-left">
              <h4 className="text-2xl font-serif mb-4 italic">Plán de Pagos Personalizado</h4>
              <p className="text-xs font-medium uppercase tracking-widest opacity-60 leading-relaxed">
                Separación del 10%, durante las preventas, 12 cuotas iguales correspondientes al 24%, 18 cuotas iguales correspondientes al 36%, y contra entrega el 30% con recursos propios o mediante crédito hipotecario.
              </p>
            </div>
            <button 
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-contact-modal'));
              }}
              className="px-12 py-5 bg-gold text-white rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-ocean transition-all shadow-xl whitespace-nowrap cursor-pointer"
            >
              Hablemos de tu Plan
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
