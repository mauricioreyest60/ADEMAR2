import React from 'react';
import { Info } from 'lucide-react';

interface ImageDisclaimerProps {
  className?: string;
}

export const ImageDisclaimer: React.FC<ImageDisclaimerProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-start gap-2 text-[11px] text-ocean/60 bg-sand/60 p-3 rounded-xl border border-gold/15 ${className}`}>
      <Info size={14} className="text-gold shrink-0 mt-0.5" />
      <span>
        Las imágenes y planos son representaciones artísticas y arquitectónicas ilustrativas sujetas a posibles variaciones técnicas y de diseño durante el desarrollo del proyecto.
      </span>
    </div>
  );
};
