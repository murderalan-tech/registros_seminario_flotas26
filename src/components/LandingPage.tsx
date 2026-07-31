import React, { useState } from 'react';
import { Calendar, MapPin, Utensils, CheckCircle2, ExternalLink, Mail, Phone, Globe, Flame, Loader2, Sparkles } from 'lucide-react';
import logo from '../assets/logo.png';
import map from '../assets/map.png';
import parrillada from '../assets/parrillada.jpg';
import hero from '../assets/hero.png';
import mobilLogo from '../assets/mobil_logo.png';

// Reemplaza esta URL con la URL de tu aplicación web de Google Apps Script
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwrBk42m5Pmavksg2TRHPVai3NiTkWZVavEFca10hK2lsHY5QsHNFoQ078ClVe6T59mRA/exec';

interface LandingPageProps {
  onNavigateToTracker: () => void;
}

export default function LandingPage({ onNavigateToTracker }: LandingPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    jobTitle: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      setSuccess(true);
      setFormData({ fullName: '', company: '', email: '', phone: '', jobTitle: '' });
    } catch (err) {
      console.error('Error registering for seminar:', err);
      setError('Ocurrió un error al registrar tu asistencia. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface font-sans overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b-2 border-gray-200 shadow-sm">
        <div className="flex justify-between items-center h-20 px-4 md:px-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Alchisa Logo" className="h-12 w-auto object-contain" />
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-6">
              <a className="text-gray-700 hover:text-primary transition-colors font-medium text-sm" href="#seminario">Charla</a>
              <a className="text-gray-700 hover:text-primary transition-colors font-medium text-sm" href="#ubicacion">Ubicación</a>
              <a className="text-gray-700 hover:text-primary transition-colors font-medium text-sm" href="#parrillada">Parrillada Mobil™</a>
            </div>
            <a className="bg-primary hover:bg-primary-container text-black font-extrabold px-6 py-2.5 font-bold uppercase tracking-wider text-xs rounded-lg active:scale-95 transition-all shadow-md" href="#registro">
              Registrarse
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden" id="seminario">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Charla Técnica Mobil Industrial" 
              className="w-full h-full object-cover brightness-[0.45]" 
              src={hero} 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 py-20">
            <div className="md:col-span-8 flex flex-col justify-center gap-6 text-left bg-black/50 backdrop-blur-md p-6 md:p-10 rounded-2xl border border-white/10 shadow-2xl">
              <div className="inline-block py-1 px-3 bg-secondary text-white font-mono text-xs font-bold self-start rounded">
                EVENTO TÉCNICO EXCLUSIVO
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight">
                Menos Fallas, Mayor Confiabilidad en tu Flota
              </h1>
              <p className="text-lg md:text-xl text-primary-fixed max-w-2xl font-light">
                Principales causas de falla y estrategias de mitigación. Únete a los expertos de Mobil para elevar la eficiencia operativa de tu flota.
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <a className="bg-primary text-black font-extrabold px-8 py-4 font-bold text-sm rounded industrial-shadow hover:bg-primary-container transition-all uppercase tracking-wider" href="#registro">
                  REGISTRARSE AHORA
                </a>
                <a className="border-2 border-white text-white px-8 py-4 font-bold text-sm rounded hover:bg-white/10 transition-all uppercase tracking-wider" href="#detalles">
                  VER DETALLES
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Event Quick Info */}
        <section className="bg-surface-container-low py-16" id="detalles">
          <div className="max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Info Card 1 */}
            <div className="bg-surface border border-outline-variant p-8 accent-border industrial-shadow rounded-lg text-left">
              <div className="flex items-center gap-4 mb-4 text-primary">
                <Calendar className="w-10 h-10" />
                <h3 className="font-display text-xl font-bold">Fecha</h3>
              </div>
              <p className="text-lg text-on-surface font-bold">Jueves 6 de Agosto 2026</p>
              <p className="text-on-surface-variant mt-1 text-sm">Horario: 18:30 hrs.</p>
            </div>
            {/* Info Card 2 */}
            <div className="bg-surface border border-outline-variant p-8 accent-border industrial-shadow rounded-lg text-left">
              <div className="flex items-center gap-4 mb-4 text-primary">
                <MapPin className="w-10 h-10" />
                <h3 className="font-display text-xl font-bold">Lugar</h3>
              </div>
              <p className="text-lg text-on-surface font-bold">Holz Art & Grill - PATIO HOLZ</p>
              <p className="text-on-surface-variant mt-1 text-sm">Av. Glandorf 4101, San Felipe I Etapa, 31203 Chihuahua, Chih.</p>
            </div>
            {/* Info Card 3 */}
            <div className="bg-surface border border-outline-variant p-8 accent-border-red industrial-shadow rounded-lg text-left">
              <div className="flex items-center gap-4 mb-4 text-secondary">
                <Utensils className="w-10 h-10" />
                <h3 className="font-display text-xl font-bold">After Event</h3>
              </div>
              <p className="text-lg text-on-surface font-bold">Parrillada Mobil™</p>
              <p className="text-on-surface-variant mt-1 text-sm">Networking & "Parrillando con la Raza".</p>
            </div>
          </div>
        </section>

        {/* Registration Form & Content Section */}
        <section className="bg-white text-gray-900 py-24" id="registro">
          <div className="max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            {/* Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-primary mb-4">Soluciones de Clase Mundial. Sin importar el reto.</h2>
                <div className="w-24 h-1 bg-secondary mb-6"></div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  En esta charla técnica, abordaremos los desafíos más críticos que enfrentan los trenes motrices en flotas comerciales. Aprenda de ingenieros expertos cómo prevenir el tiempo de inactividad no planificado y optimizar el rendimiento de sus lubricantes Mobil™.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-display font-semibold text-primary">Lo que aprenderás:</h3>
                <ul className="zebra-list border border-gray-200 rounded-lg overflow-hidden divide-y divide-gray-200">
                  <li className="p-4 flex gap-4 items-start bg-white">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Componentes críticos del tren motriz</p>
                      <p className="text-gray-600 text-sm mt-0.5">Análisis de motor, transmisión y diferenciales en flotas.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-gray-50">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Principales causas de falla</p>
                      <p className="text-gray-600 text-sm mt-0.5">Identificación de desgastes y fallas mecánicas comunes.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-white">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Lubricación como estrategia de confiabilidad</p>
                      <p className="text-gray-600 text-sm mt-0.5">Cómo la lubricación correcta previene paros no planificados.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-gray-50">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Monitoreo de condición</p>
                      <p className="text-gray-600 text-sm mt-0.5">Análisis de aceite usado y mantenimiento predictivo.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-white">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Optimización de intervalos de drenado</p>
                      <p className="text-gray-600 text-sm mt-0.5">Maximización de la vida útil del lubricante de forma segura.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-gray-50">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Selección de lubricantes de alto desempeño</p>
                      <p className="text-gray-600 text-sm mt-0.5">Criterios para elegir el lubricante Mobil™ adecuado.</p>
                    </div>
                  </li>
                  <li className="p-4 flex gap-4 items-start bg-white">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Caso de éxito</p>
                      <p className="text-gray-600 text-sm mt-0.5">Resultados reales de ahorro y eficiencia en operaciones de transporte.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Registration Form */}
            <div className="lg:col-span-5">
              <div className="bg-gray-50 border-2 border-primary p-8 industrial-shadow rounded-lg sticky top-28 text-gray-900">
                <h3 className="text-2xl font-display font-bold text-primary mb-6">Asegura tu lugar</h3>
                
                {success ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-emerald-800">¡Registro Exitoso!</h4>
                    <p className="text-sm text-gray-600">Tu lugar ha sido reservado. Te enviaremos un correo de confirmación con los detalles del evento.</p>
                    <button 
                      onClick={() => setSuccess(false)}
                      className="mt-4 text-sm font-semibold text-primary hover:underline"
                    >
                      Registrar a otra persona
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">NOMBRE COMPLETO</label>
                      <input 
                        required
                        type="text"
                        value={formData.fullName}
                        onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-white border-b-2 border-gray-300 focus:border-primary focus:ring-0 px-4 py-3 transition-colors outline-none font-medium text-sm text-gray-900" 
                        placeholder="Ej. Juan Pérez" 
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">EMPRESA</label>
                      <input 
                        required
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-white border-b-2 border-gray-300 focus:border-primary focus:ring-0 px-4 py-3 transition-colors outline-none font-medium text-sm text-gray-900" 
                        placeholder="Tu organización" 
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">PUESTO</label>
                      <input 
                        required
                        type="text"
                        value={formData.jobTitle}
                        onChange={e => setFormData({ ...formData, jobTitle: e.target.value })}
                        className="w-full bg-white border-b-2 border-gray-300 focus:border-primary focus:ring-0 px-4 py-3 transition-colors outline-none font-medium text-sm text-gray-900" 
                        placeholder="Ej. Gerente de Mantenimiento" 
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">CORREO</label>
                        <input 
                          required
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white border-b-2 border-gray-300 focus:border-primary focus:ring-0 px-4 py-3 transition-colors outline-none font-medium text-sm text-gray-900" 
                          placeholder="email@empresa.com" 
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">TELÉFONO</label>
                        <input 
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white border-b-2 border-gray-300 focus:border-primary focus:ring-0 px-4 py-3 transition-colors outline-none font-medium text-sm text-gray-900" 
                          placeholder="10 dígitos" 
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded border border-red-200">
                        {error}
                      </div>
                    )}

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary py-4 text-black font-extrabold text-lg rounded-lg active:scale-[0.98] transition-all shadow-md hover:bg-primary-container flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Procesando...</span>
                        </>
                      ) : (
                        <span>CONFIRMAR ASISTENCIA</span>
                      )}
                    </button>
                    <p className="text-center font-mono text-[10px] text-gray-400">Cupo Limitado</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Special Guest / Parrillada Section */}
        <section className="bg-surface-container py-24 text-on-surface overflow-hidden relative" id="parrillada">
          <div className="max-w-7xl mx-auto px-4 md:px-16 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-16 text-left">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center bg-surface-container-low shadow-md">
                    <Flame className="w-8 h-8 text-primary" />
                  </div>
                  <span className="font-display text-xl uppercase tracking-wider font-extrabold text-primary">Invitados Especiales</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
                  ¡Te esperamos! Parrillada Mobil™
                </h2>
                <p className="text-lg text-on-surface-variant font-light leading-relaxed">
                  Después de la sesión técnica, relájate y conecta con otros líderes de la industria en nuestra exclusiva convivencia. Disfruta de una experiencia gastronómica única con una <strong>Clase Parrillera</strong> impartida por <strong>"Parrillando con la Raza"</strong>.
                </p>

              </div>
              <div className="flex-1 w-full max-w-lg aspect-square">
                <div className="w-full h-full rounded-2xl overflow-hidden industrial-shadow border-4 border-primary">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Parrillada Networking"
                    src={parrillada} 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="bg-white text-gray-900 py-24" id="ubicacion">
          <div className="max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
            <div className="space-y-6">
              <h2 className="text-3xl font-display font-bold text-primary">Sede del Evento</h2>
              <div className="p-8 border border-gray-200 bg-gray-50 industrial-shadow accent-border rounded-lg">
                <p className="font-display text-2xl font-bold mb-2 text-primary">Holz Art & Grill - PATIO HOLZ</p>
                <p className="text-base flex items-start gap-2 text-gray-600 font-medium">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  Av. Glandorf 4101, San Felipe I Etapa, 31203 Chihuahua, Chih.
                </p>
                <div className="mt-8 pt-8 border-t border-gray-200 flex justify-between items-center">
                  <div>
                    <p className="font-mono text-[10px] text-gray-500">ESTACIONAMIENTO</p>
                    <p className="font-bold text-sm">Privado & Gratuito</p>
                  </div>
                  <a 
                    className="text-primary font-bold hover:underline flex items-center gap-1.5 text-sm" 
                    href="https://share.google/jI41OWRb3ngeoxaU5"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
            <div className="h-[450px] w-full rounded-xl overflow-hidden industrial-shadow border border-gray-200">
              <iframe
                title="Mapa Sede Holz Art & Grill"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Holz+Art+%26+Grill+-+PATIO+HOLZ%2C+Av.+Glandorf+4101%2C+San+Felipe+I+Etapa%2C+31203+Chihuahua%2C+Chih.&t=&z=16&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900">
        <div className="flex flex-col md:flex-row justify-between items-center py-12 px-4 md:px-16 max-w-7xl mx-auto gap-8 text-left md:text-center">
          <div className="flex flex-col gap-2 items-start">
            <img src={mobilLogo} alt="Mobil Logo" className="h-28 w-auto object-contain" />
          </div>
          <div className="text-left md:text-right space-y-2">
            <div className="flex justify-start md:justify-end gap-4">
              <a href="mailto:contacto@alchisa.com" className="text-primary hover:scale-110 transition-transform" title="Enviar correo">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:6141858500" className="text-primary hover:scale-110 transition-transform" title="Llamar">
                <Phone className="w-5 h-5" />
              </a>
              <a href="https://www.alchisa.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:scale-110 transition-transform" title="Visitar Sitio Web">
                <Globe className="w-5 h-5" />
              </a>
            </div>
            <p className="font-mono text-[10px] text-gray-400">
              © 2026 Alchisa Distribuidor Autorizado Mobil. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/526142472089" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 bg-[#25d366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer" 
        title="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.859-4.42 9.863-9.864.002-2.637-1.023-5.117-2.884-6.98-1.862-1.862-4.343-2.885-6.984-2.887-5.441 0-9.864 4.42-9.869 9.865-.002 1.798.482 3.55 1.398 5.093l-.952 3.473 3.566-.936zm11.367-7.312c-.29-.145-1.713-.846-1.978-.942-.266-.097-.459-.145-.653.146-.193.29-.749.942-.919 1.134-.17.194-.341.217-.63.073-.29-.145-1.229-.453-2.34-1.444-.864-.772-1.448-1.725-1.618-2.016-.17-.29-.018-.447.127-.59.13-.13.29-.34.435-.508.145-.17.193-.29.29-.483.097-.193.048-.363-.024-.508-.073-.145-.653-1.573-.895-2.153-.235-.567-.475-.49-.653-.49-.17 0-.363-.016-.557-.016-.193 0-.507.073-.772.363-.266.29-1.015.992-1.015 2.417s1.039 2.798 1.184 2.993c.145.193 2.044 3.12 4.952 4.378.692.3 1.232.478 1.652.612.695.221 1.328.19 1.828.115.556-.08 1.713-.7 1.953-1.378.24-.678.24-1.258.17-1.378-.073-.12-.266-.193-.556-.338z"/>
        </svg>
      </a>
    </div>
  );
}
