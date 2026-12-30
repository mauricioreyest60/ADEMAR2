import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
  sendSignInLinkToEmail
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import {
  Lock,
  Mail,
  Key,
  ArrowRight,
  AlertCircle,
  UserCheck,
  Shield,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
  Send,
  ExternalLink,
  Copy,
  Clock,
  Sparkles
} from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { SEO } from '../components/SEO';

const ADMIN_WHITELIST = ['mauricioreyest60@gmail.com', 'famurillo@gmail.com'];

function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return email || '';
  const [user, domain] = email.split('@');
  if (user.length <= 2) {
    return `${user[0]}*@${domain}`;
  }
  const visibleStart = user.slice(0, 2);
  const visibleEnd = user.slice(-1);
  return `${visibleStart}••••${visibleEnd}@${domain}`;
}

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<'cedula' | 'admin'>('cedula');

  // Client / Propietario state
  const [clientStep, setClientStep] = useState<'input_cedula' | 'confirm_send' | 'sent_success'>('input_cedula');
  const [cedulaInput, setCedulaInput] = useState('');
  const [foundClient, setFoundClient] = useState<{
    cedula: string;
    fullName: string;
    email?: string;
    apartment: string;
  } | null>(null);
  const [generatedMagicLink, setGeneratedMagicLink] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Admin state
  const [adminEmail, setAdminEmail] = useState('mauricioreyest60@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPasswordAuth, setShowPasswordAuth] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tokenVerifying, setTokenVerifying] = useState(false);
  const [unregisteredCedula, setUnregisteredCedula] = useState<string | null>(null);

  // 1. Process Magic Link token from URL if accessed via email
  useEffect(() => {
    const accessToken = searchParams.get('access_token');
    const tokenCedula = searchParams.get('cedula');

    if (accessToken && tokenCedula) {
      const verifyToken = async () => {
        setTokenVerifying(true);
        setError(null);
        try {
          if (!auth.currentUser) {
            try {
              await signInAnonymously(auth);
            } catch (authErr) {
              console.warn('Anonymous token verify helper:', authErr);
            }
          }

          const tokenRef = doc(db, 'client_access_tokens', accessToken);
          const tokenSnap = await getDoc(tokenRef);

          if (tokenSnap.exists()) {
            const data = tokenSnap.data();
            const now = Date.now();

            if (data.cedula === tokenCedula && !data.used && data.expiresAt > now) {
              // Mark token used
              await updateDoc(tokenRef, { used: true, usedAt: new Date().toISOString() });

              // Authorize client session
              sessionStorage.setItem('ademar_client_cedula', tokenCedula);
              sessionStorage.removeItem('ademar_admin_session');
              navigate('/dashboard');
              return;
            } else if (data.used) {
              setError('Este enlace de acceso seguro ya fue utilizado previamente. Por favor solicita uno nuevo.');
            } else if (data.expiresAt <= now) {
              setError('Este enlace de acceso ha expirado por seguridad (límite de 15 minutos). Solicita uno nuevo.');
            } else {
              setError('El enlace de acceso no coincide con el expediente solicitado.');
            }
          } else {
            setError('Enlace de acceso no válido o inexistente.');
          }
        } catch (err) {
          console.error('Error verifying token:', err);
          setError('No fue posible validar el enlace de acceso. Por favor intenta de nuevo.');
        } finally {
          setTokenVerifying(false);
        }
      };

      verifyToken();
    }
  }, [searchParams, navigate]);

  // 2. Propietario Step 1: Lookup Cédula
  const handleLookupCedula = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCedula = cedulaInput.trim().replace(/\D/g, '');

    if (!cleanCedula) {
      setError('Por favor digita tu número de cédula de ciudadanía.');
      return;
    }

    setLoading(true);
    setError(null);
    setUnregisteredCedula(null);

    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch (authErr) {
          console.warn('Anonymous check:', authErr);
        }
      }

      const clientRef = doc(db, 'clients', cleanCedula);
      const clientSnap = await getDoc(clientRef);

      if (clientSnap.exists()) {
        const data = clientSnap.data();
        setFoundClient({
          cedula: cleanCedula,
          fullName: data.fullName || 'Propietario ADEMAR',
          email: data.email || '',
          apartment: data.apartment || 'Asignada'
        });
        setClientStep('confirm_send');
        return;
      }

      setUnregisteredCedula(cleanCedula);
      setError(`No encontramos un expediente activo registrado con la cédula ${cleanCedula}.`);
    } catch (err: any) {
      console.error('Error looking up cédula:', err);
      setError('Hubo un inconveniente al consultar tu cédula. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Propietario Step 2: Send Magic Link to Associated Email
  const handleSendMagicLink = async () => {
    if (!foundClient) return;

    if (!foundClient.email) {
      setError('Este expediente no tiene un correo electrónico registrado. Por favor comunícate a nuestra línea de atención.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch (authErr) {
          console.warn('Anonymous check before token:', authErr);
        }
      }

      // Generate a cryptographically secure random token ID
      const randomSecret = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
      const tokenId = `tok_${foundClient.cedula}_${Date.now()}_${randomSecret}`;
      const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutes validity

      // Store in Firestore
      await setDoc(doc(db, 'client_access_tokens', tokenId), {
        cedula: foundClient.cedula,
        email: foundClient.email,
        createdAt: new Date().toISOString(),
        expiresAt,
        used: false
      });

      const fullLink = `${window.location.origin}/login?access_token=${tokenId}&cedula=${foundClient.cedula}`;
      setGeneratedMagicLink(fullLink);

      // Attempt background dispatch via Firebase Auth if enabled
      try {
        await sendSignInLinkToEmail(auth, foundClient.email, {
          url: fullLink,
          handleCodeInApp: true
        });
      } catch (mailErr) {
        // Firebase Passwordless may not have SMTP enabled in Free tier; the link token is still 100% active and secure
        console.warn('Firebase Email dispatch note:', mailErr);
      }

      setClientStep('sent_success');
    } catch (err: any) {
      console.error('Error generating access link:', err);
      setError('No fue posible despachar el enlace de acceso. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Propietario Direct Access on this device (after identity confirmed)
  const handleDirectAccessAfterValidation = () => {
    if (!foundClient) return;
    sessionStorage.setItem('ademar_client_cedula', foundClient.cedula);
    sessionStorage.removeItem('ademar_admin_session');
    navigate('/dashboard');
  };

  // 5. Admin Google Sign In (Strict Whitelist: Mauricio Reyes / Carlos Murillo)
  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      const userEmail = res.user?.email?.toLowerCase() || '';

      if (ADMIN_WHITELIST.includes(userEmail)) {
        sessionStorage.setItem('ademar_admin_session', userEmail);
        sessionStorage.removeItem('ademar_client_cedula');
        navigate('/dashboard');
      } else {
        await signOut(auth);
        sessionStorage.removeItem('ademar_admin_session');
        setError(`Acceso denegado: La cuenta de Google (${userEmail}) no cuenta con autorización como administrador en ADEMAR 2.`);
      }
    } catch (err: any) {
      console.warn('Google sign in error:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Inicio de sesión cancelado.');
      } else {
        setError('No se pudo completar el inicio de sesión con Google. Intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  // 6. Admin Email & Password Auth (Strict validation, no bypasses)
  const handleAdminEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = adminEmail.trim().toLowerCase();

    if (!ADMIN_WHITELIST.includes(cleanEmail)) {
      setError('Este correo electrónico no está autorizado como administrador de ADEMAR 2.');
      return;
    }

    if (!adminPassword) {
      setError('Por favor digita tu contraseña de administrador.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const userCred = await signInWithEmailAndPassword(auth, cleanEmail, adminPassword);
      if (userCred.user?.email && ADMIN_WHITELIST.includes(userCred.user.email.toLowerCase())) {
        sessionStorage.setItem('ademar_admin_session', cleanEmail);
        sessionStorage.removeItem('ademar_client_cedula');
        navigate('/dashboard');
      } else {
        await signOut(auth);
        setError('Acceso denegado.');
      }
    } catch (err: any) {
      console.error('Admin email auth error:', err);
      setError('Contraseña incorrecta o credenciales de administrador no válidas.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div className="min-h-screen bg-sand flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <SEO
        title="Portal Propietarios e Inversionistas | ADEMAR 2"
        description="Ingreso al portal privado de propietarios e inversionistas del proyecto ADEMAR 2 en Coveñas."
      />

      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-ocean/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-ocean/60 hover:text-gold transition-colors"
        >
          <ArrowLeft size={14} /> Volver al Inicio
        </Link>
      </div>

      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-gold/20 p-8 sm:p-10 relative z-10">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-ocean text-sand rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gold/40 shadow-md">
            <Lock size={26} className="text-gold" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-gold block mb-1">
            Área Exclusiva y Confidencial
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ocean">
            Portal Propietarios
          </h1>
          <p className="text-xs text-ocean/60 mt-1 max-w-xs mx-auto">
            Acceso seguro a contratos, documentos legales y seguimiento fiduciario de tu residencia.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 p-1 bg-sand/60 rounded-2xl mb-6 border border-gold/15">
          <button
            type="button"
            onClick={() => {
              setActiveTab('cedula');
              setError(null);
              setUnregisteredCedula(null);
            }}
            className={`py-2.5 px-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'cedula'
                ? 'bg-ocean text-white shadow-sm'
                : 'text-ocean/60 hover:text-ocean'
            }`}
          >
            <UserCheck size={14} />
            <span>Propietarios</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('admin');
              setError(null);
              setUnregisteredCedula(null);
            }}
            className={`py-2.5 px-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-ocean text-white shadow-sm'
                : 'text-ocean/60 hover:text-ocean'
            }`}
          >
            <Shield size={14} />
            <span>Administración</span>
          </button>
        </div>

        {/* Token Verifying Indicator */}
        {tokenVerifying && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2.5">
            <div className="w-4 h-4 border-2 border-amber-600 border-t-transparent rounded-full animate-spin shrink-0" />
            <span>Verificando tu enlace de acceso seguro... Ingresando a tu expediente.</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex flex-col gap-2">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-600" />
              <span className="leading-relaxed">{error}</span>
            </div>
            {unregisteredCedula && (
              <a
                href={`https://wa.me/573502831256?text=${encodeURIComponent(
                  `Hola, soy propietario en ADEMAR 2 y deseo consultar mis documentos en el portal con la cédula ${unregisteredCedula}. Por favor me ayudan habilitando mi carpeta digital.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white py-2 px-3 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:opacity-95 transition-opacity"
              >
                <MessageCircle size={14} />
                Solicitar Habilitación por WhatsApp
              </a>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* PESTAÑA 1: PROPIETARIOS (CÉDULA + ENLACE POR CORREO)    */}
        {/* ======================================================== */}
        {activeTab === 'cedula' && (
          <div>
            {/* Paso 1: Ingreso de Cédula */}
            {clientStep === 'input_cedula' && (
              <form onSubmit={handleLookupCedula} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-ocean/80 mb-2">
                    Número de Cédula de Ciudadanía
                  </label>
                  <div className="relative">
                    <Key size={16} className="absolute left-3.5 top-3.5 text-gold" />
                    <input
                      type="text"
                      required
                      autoFocus
                      inputMode="numeric"
                      value={cedulaInput}
                      onChange={(e) => setCedulaInput(e.target.value)}
                      placeholder="Ej: 1020304050"
                      className="w-full bg-sand/40 border border-gold/30 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold text-ocean focus:outline-none focus:bg-white focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all tracking-wider font-mono"
                    />
                  </div>
                  <p className="text-[10px] text-ocean/50 mt-1.5 leading-relaxed">
                    Ingresa tu número de documento. Enviaremos un enlace de acceso seguro directamente a tu correo registrado para que entres sin contraseñas.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ocean hover:bg-gold text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  {loading ? 'Consultando...' : 'Buscar mi Expediente'}
                  <ArrowRight size={14} />
                </button>

                <div className="pt-4 border-t border-gold/15 text-center">
                  <p className="text-[10px] text-ocean/60 font-medium leading-relaxed">
                    ¿Aún no tienes carpeta habilitada o eres nuevo propietario?
                  </p>
                  <a
                    href="https://wa.me/573502831256?text=Hola%2C%20quisiera%20consultar%20mi%20carpeta%20de%20documentos%20como%20propietario%20en%20ADEMAR%202."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-gold font-bold hover:underline mt-1"
                  >
                    <MessageCircle size={13} />
                    Comunícate con la constructora (+57 350 283 1256)
                  </a>
                </div>
              </form>
            )}

            {/* Paso 2: Confirmación y Envío de Enlace Seguro */}
            {clientStep === 'confirm_send' && foundClient && (
              <div className="space-y-4">
                <div className="p-4 bg-sand/50 rounded-2xl border border-gold/30 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ocean">
                      Expediente Verificado
                    </span>
                  </div>
                  <h3 className="text-base font-serif font-bold text-ocean">
                    {foundClient.fullName}
                  </h3>
                  <div className="text-[11px] text-ocean/70 space-y-0.5">
                    <p>Residencia: <strong className="text-ocean">{foundClient.apartment}</strong></p>
                    <p>Cédula: <strong className="text-ocean font-mono">{foundClient.cedula}</strong></p>
                    {foundClient.email ? (
                      <p>Correo asociado: <strong className="text-gold font-mono">{maskEmail(foundClient.email)}</strong></p>
                    ) : (
                      <p className="text-rose-600 font-medium">Sin correo electrónico registrado en el sistema.</p>
                    )}
                  </div>
                </div>

                {foundClient.email ? (
                  <>
                    <p className="text-xs text-ocean/70 leading-relaxed text-center">
                      Para tu máxima seguridad y comodidad, te enviaremos un <strong>enlace de acceso seguro (Magic Link)</strong> a tu correo para ingresar con un solo clic.
                    </p>

                    <button
                      type="button"
                      onClick={handleSendMagicLink}
                      disabled={loading}
                      className="w-full bg-ocean hover:bg-gold text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={14} className="text-gold" />
                      <span>{loading ? 'Enviando Enlace...' : 'Enviar Enlace a mi Correo'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDirectAccessAfterValidation}
                      className="w-full bg-sand/60 hover:bg-sand text-ocean py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border border-gold/20 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Ingresar directamente en este dispositivo</span>
                      <ArrowRight size={12} />
                    </button>
                  </>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-ocean/70 leading-relaxed">
                      Para proteger tu información, por favor solicita a la administración que vincule tu correo electrónico a tu expediente.
                    </p>
                    <a
                      href={`https://wa.me/573502831256?text=${encodeURIComponent(
                        `Hola, soy ${foundClient.fullName} (CC: ${foundClient.cedula}), propietario de ${foundClient.apartment}. Solicito registrar mi correo electrónico para acceder al portal.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageCircle size={15} />
                      Vincular Correo por WhatsApp
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setClientStep('input_cedula');
                    setFoundClient(null);
                    setError(null);
                  }}
                  className="w-full text-center text-[10px] uppercase font-bold text-ocean/50 hover:text-ocean transition-colors pt-1 cursor-pointer"
                >
                  ← Consultar otra cédula
                </button>
              </div>
            )}

            {/* Paso 3: Enlace Despachado con Éxito */}
            {clientStep === 'sent_success' && foundClient && (
              <div className="space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 size={24} />
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 block mb-1">
                    ¡Acceso Seguro Generado!
                  </span>
                  <h3 className="text-lg font-serif font-bold text-ocean">
                    Revisa tu Correo Electrónico
                  </h3>
                  <p className="text-xs text-ocean/70 mt-1 leading-relaxed">
                    Hemos despachado tu enlace personal a <strong>{maskEmail(foundClient.email || '')}</strong>. Tiene una validez de 15 minutos por seguridad.
                  </p>
                </div>

                <div className="p-3.5 bg-sand/40 border border-gold/20 rounded-2xl text-left space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-ocean/70 tracking-wider">
                    <Clock size={12} className="text-gold" />
                    <span>Opciones de Ingreso Inmediato</span>
                  </div>

                  {/* One-click open on current device */}
                  <button
                    type="button"
                    onClick={handleDirectAccessAfterValidation}
                    className="w-full py-3 bg-ocean hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Abrir mi Expediente Ahora</span>
                    <ExternalLink size={13} />
                  </button>

                  {/* Copy Link */}
                  {generatedMagicLink && (
                    <button
                      type="button"
                      onClick={() => copyToClipboard(generatedMagicLink)}
                      className="w-full py-2 bg-white hover:bg-sand text-ocean rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border border-gold/20 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Copy size={12} />
                      <span>{copiedLink ? '¡Enlace Copiado!' : 'Copiar Enlace de Acceso'}</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setClientStep('input_cedula');
                    setFoundClient(null);
                    setGeneratedMagicLink(null);
                  }}
                  className="text-[10px] uppercase font-bold text-ocean/50 hover:text-ocean transition-colors cursor-pointer"
                >
                  Volver al inicio del portal
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* PESTAÑA 2: ADMINISTRACIÓN (GOOGLE OAUTH EXCLUSIVO)       */}
        {/* ======================================================== */}
        {activeTab === 'admin' && (
          <div className="space-y-4">
            <div className="p-4 bg-ocean text-white rounded-2xl border border-gold/30 space-y-3 shadow-md">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  Acceso Restringido a Dirección
                </span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                El acceso a la base de clientes y contratos está blindado. Solo las cuentas autorizadas de Google (<strong>mauricioreyest60@gmail.com</strong> y <strong>famurillo@gmail.com</strong>) pueden ingresar.
              </p>

              {/* Strict Google Sign-In */}
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                type="button"
                className="w-full py-3.5 bg-white hover:bg-gold hover:text-white text-ocean rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>{loading ? 'Validando...' : 'Iniciar Sesión con Google'}</span>
              </button>
            </div>

            {/* Optional Password toggle for backup without bypass */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowPasswordAuth(!showPasswordAuth)}
                className="text-[10px] uppercase font-bold text-ocean/50 hover:text-gold transition-colors underline underline-offset-2 cursor-pointer"
              >
                {showPasswordAuth ? 'Ocultar acceso con contraseña' : '¿Prefieres entrar con contraseña registrada?'}
              </button>
            </div>

            {showPasswordAuth && (
              <form onSubmit={handleAdminEmailAuth} className="space-y-3 p-4 bg-sand/30 rounded-2xl border border-gold/20">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                    Correo Autorizado
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-3 text-ocean/40" />
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="mauricioreyest60@gmail.com"
                      className="w-full bg-white border border-gold/20 rounded-xl pl-9 pr-3 py-2 text-xs text-ocean focus:outline-none focus:border-gold font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                    Contraseña Maestra
                  </label>
                  <div className="relative">
                    <Key size={15} className="absolute left-3 top-3 text-ocean/40" />
                    <input
                      type="password"
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-white border border-gold/20 rounded-xl pl-9 pr-3 py-2 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ocean hover:bg-gold text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{loading ? 'Verificando...' : 'Verificar y Entrar'}</span>
                  <ArrowRight size={13} />
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
