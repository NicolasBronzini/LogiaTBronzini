import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import Card from '../components/Card';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock, FaInfoCircle } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        subtitle="Estamos Aquí"
        title="Contacto"
        description="¿Tienes preguntas o deseas conocer más sobre nuestra logia? Contáctanos."
        height="small"
      />

      {/* Información de Contacto y Formulario */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Información */}
            <div className="space-y-6">
              <div>
                <h2 className="heading-3 text-primary-900 mb-6">Información de Contacto</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Estamos siempre dispuestos a responder tus consultas sobre la Masonería, nuestra logia 
                  o cómo puedes unirte a nosotros. No dudes en contactarnos por cualquiera de estos medios.
                </p>
              </div>

              <div className="space-y-4">
                <Card variant="default" className="hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-900 mb-1">Ubicación</h3>
                      <p className="text-gray-600">
                        Mar del Plata<br />
                        Buenos Aires, Argentina
                      </p>
                    </div>
                  </div>
                </Card>

                <Card variant="default" className="hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-900 mb-1">Email</h3>
                      <a
                        href="mailto:contacto@logiatbronzini.com.ar"
                        className="text-gold-500 hover:text-gold-600 transition-colors"
                      >
                        contacto@logiatbronzini.com.ar
                      </a>
                    </div>
                  </div>
                </Card>

                <Card variant="default" className="hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                      <FaPhone className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-900 mb-1">Teléfono</h3>
                      <p className="text-gray-600">+54 9 223 XXX-XXXX</p>
                    </div>
                  </div>
                </Card>

                <Card variant="default" className="hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                      <FaClock className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-900 mb-1">Horarios de Atención</h3>
                      <p className="text-gray-600">
                        Lunes a Viernes: 18:00 - 21:00 hs<br />
                        Sábados: 10:00 - 13:00 hs
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="bg-gold-50 border-l-4 border-gold-500 p-6 rounded-r-lg">
                <div className="flex items-start space-x-3">
                  <FaInfoCircle className="text-gold-500 text-xl flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gold-900 mb-2">Visitas</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Las visitas a nuestra sede se realizan únicamente con cita previa. 
                      Por favor, contáctanos con anticipación para coordinar tu visita.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div>
              <div className="card sticky top-24">
                <h2 className="heading-3 text-primary-900 mb-6">Envíanos un Mensaje</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="heading-2 text-primary-900 mb-4">Nuestra Ubicación</h2>
            <p className="text-xl text-gray-600">
              Encuéntranos en Mar del Plata, Buenos Aires
            </p>
          </div>

          <div className="rounded-xl overflow-hidden shadow-2xl">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <FaMapMarkerAlt className="text-6xl mb-4 mx-auto text-primary-600" />
                <p className="text-lg font-semibold">Mapa de Ubicación</p>
                <p className="text-sm mt-2">Mar del Plata, Buenos Aires, Argentina</p>
                <p className="text-xs mt-4 text-gray-400 max-w-md mx-auto">
                  (Aquí se puede integrar Google Maps con la ubicación exacta de la logia)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="heading-2 text-gradient mb-4">¿Tienes Preguntas?</h2>
              <p className="text-lg text-gray-600">
                Antes de contactarnos, quizás encuentres la respuesta aquí
              </p>
            </div>

            <div className="space-y-4">
              <details className="group bg-gray-50 rounded-lg shadow-sm overflow-hidden">
                <summary className="cursor-pointer p-6 font-bold text-lg text-primary-900 hover:bg-gray-100 transition-colors duration-300 flex justify-between items-center">
                  ¿Cómo puedo unirme a la Masonería?
                  <span className="text-gold-500 text-2xl group-open:rotate-180 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  Para unirte a la Masonería, debes ser mayor de edad, hombre libre y de buenas costumbres. 
                  Puedes contactarnos a través de este formulario expresando tu interés, y un miembro de 
                  la logia se pondrá en contacto contigo para iniciar el proceso de conocimiento mutuo.
                </div>
              </details>

              <details className="group bg-gray-50 rounded-lg shadow-sm overflow-hidden">
                <summary className="cursor-pointer p-6 font-bold text-lg text-primary-900 hover:bg-gray-100 transition-colors duration-300 flex justify-between items-center">
                  ¿Puedo visitar la logia?
                  <span className="text-gold-500 text-2xl group-open:rotate-180 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  Sí, organizamos visitas para personas interesadas en conocer más sobre la Masonería. 
                  Las visitas se realizan con cita previa. Contáctanos para coordinar una fecha y horario.
                </div>
              </details>

              <details className="group bg-gray-50 rounded-lg shadow-sm overflow-hidden">
                <summary className="cursor-pointer p-6 font-bold text-lg text-primary-900 hover:bg-gray-100 transition-colors duration-300 flex justify-between items-center">
                  ¿Cuánto tiempo toma el proceso de iniciación?
                  <span className="text-gold-500 text-2xl group-open:rotate-180 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  El proceso varía según cada caso, pero generalmente incluye un período de conocimiento 
                  mutuo de varios meses. Esto permite que tanto el candidato como la logia se conozcan 
                  y aseguren que existe una verdadera afinidad con los valores masónicos.
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
