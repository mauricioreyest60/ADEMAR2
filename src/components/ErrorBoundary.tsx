import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RefreshCw, Home, MessageCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ADEMAR 2 Runtime Error caught by ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-sand text-ocean flex items-center justify-center p-6 selection:bg-gold selection:text-white">
          <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-ocean/10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gold/40 via-gold to-gold/40" />
            
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-sand rounded-full flex items-center justify-center mx-auto mb-6 text-gold">
              <ShieldAlert size={36} />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold block mb-2">ADEMAR 2 — Coveñas</span>
            <h1 className="text-2xl sm:text-3xl font-serif text-ocean mb-4">Experiencia Protegida</h1>
            <p className="text-sm opacity-70 mb-8 leading-relaxed font-medium">
              Hemos detectado una interrupción temporal en la visualización. Tu navegación está segura y la información de las residencias se encuentra protegida.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="py-3.5 px-6 bg-ocean text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <RefreshCw size={15} />
                <span>Recargar Página</span>
              </button>

              <a
                href="/"
                className="py-3.5 px-6 bg-sand text-ocean hover:bg-ocean/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
              >
                <Home size={15} />
                <span>Volver al Inicio</span>
              </a>

              <a
                href="https://wa.me/573502831256?text=Hola,%20estoy%20navegando%20en%20ADEMAR%202%20y%20deseo%20asistencia%20comercial."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 border border-ocean/20 text-ocean hover:bg-gold hover:text-white hover:border-gold rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Asistencia WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
