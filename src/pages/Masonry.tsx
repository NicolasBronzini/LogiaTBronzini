import Hero from '../components/Hero';
import Card from '../components/Card';
import { FaQuestion, FaCompass, FaBook, FaHandsHelping, FaGlobe, FaGraduationCap } from 'react-icons/fa';

const Masonry = () => {
  const principles = [
    {
      icon: <FaCompass />,
      title: 'Método Iniciático',
      description: 'La Masonería utiliza un sistema de grados y rituales simbólicos para transmitir sus enseñanzas.',
    },
    {
      icon: <FaBook />,
      title: 'Búsqueda del Conocimiento',
      description: 'Fomentamos el estudio, la reflexión y el desarrollo intelectual constante.',
    },
    {
      icon: <FaHandsHelping />,
      title: 'Servicio a la Humanidad',
      description: 'Trabajamos por el bienestar de la sociedad y el progreso de la humanidad.',
    },
    {
      icon: <FaGlobe />,
      title: 'Fraternidad Universal',
      description: 'Promovemos la hermandad entre todos los seres humanos, sin distinción.',
    },
  ];

  const faqs = [
    {
      question: '¿Qué es la Masonería?',
      answer: 'La Masonería es una institución iniciática, filosófica, filantrópica y progresista que tiene como objetivo el perfeccionamiento del ser humano y el progreso de la humanidad. Se basa en los principios de libertad, igualdad y fraternidad.',
    },
    {
      question: '¿Quiénes pueden ser masones?',
      answer: 'Pueden ser masones los hombres libres y de buenas costumbres, mayores de edad, que crean en un Ser Supremo (sin importar la religión específica) y que busquen trabajar en su perfeccionamiento personal y contribuir al bien de la sociedad.',
    },
    {
      question: '¿Qué hacen los masones?',
      answer: 'Los masones se reúnen en logias para trabajar en su desarrollo moral, intelectual y espiritual a través del estudio de símbolos y alegorías. También realizan obras de beneficencia y proyectos comunitarios, siempre respetando los valores de la Orden.',
    },
    {
      question: '¿La Masonería es una religión?',
      answer: 'No, la Masonería no es una religión. Es una institución que respeta todas las creencias religiosas y requiere que sus miembros crean en un Ser Supremo, pero no impone ningún dogma religioso específico. Se prohíben las discusiones político-partidarias y religiosas en las logias.',
    },
    {
      question: '¿Es la Masonería una sociedad secreta?',
      answer: 'No, la Masonería no es una sociedad secreta, sino una sociedad discreta. Sus principios, valores y objetivos son públicos. Lo que se mantiene en reserva son los métodos de reconocimiento entre masones y algunos aspectos rituales.',
    },
    {
      question: '¿Cómo puedo unirme a la Masonería?',
      answer: 'Para unirte a la Masonería, debes ser propuesto por un masón o solicitar tu ingreso directamente a una logia. Luego pasarás por un proceso de conocimiento mutuo y, si eres aceptado, serás iniciado en los misterios de la Orden.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        subtitle="Conoce la Orden"
        title="¿Qué es la Masonería?"
        description="Una institución milenaria dedicada al perfeccionamiento del ser humano y el progreso de la humanidad."
        height="medium"
      />

      {/* Introducción */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="heading-2 text-gradient mb-6">
                La Masonería: Una Tradición Milenaria
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed font-serif italic">
                "Ciencia, Justicia y Trabajo"
              </p>
            </div>
            
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
              <p className="leading-relaxed">
                La Masonería, también conocida como Francmasonería, es una institución <strong>iniciática, filosófica, filantrópica y progresista</strong>. Sus orígenes operativos se remontan a las corporaciones de constructores de catedrales de la Edad Media, pero su forma especulativa moderna se estableció formalmente en el siglo XVIII.
              </p>

              <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-600 my-8">
                <h3 className="text-xl font-bold text-primary-900 mb-2">Regularidad Masónica</h3>
                <p className="text-base">
                  La Logia Teodoro Bronzini Nº 545 trabaja bajo los auspicios de la <strong>Gran Logia de la Argentina de Libres y Aceptados Masones</strong>, garantizando su regularidad y reconocimiento internacional. Practicamos el Rito Escocés Antiguo y Aceptado, manteniendo vivas las tradiciones y antiguos linderos de la Orden.
                </p>
              </div>

              <p className="leading-relaxed">
                Su objetivo fundamental es el perfeccionamiento del ser humano y la construcción de una sociedad más justa, fraterna y progresista. A través de símbolos y alegorías tomados de la arquitectura, la Masonería transmite enseñanzas morales que invitan a sus miembros a trabajar en su propio "templo interior".
              </p>

              <p className="leading-relaxed">
                La Masonería <strong>no es una religión</strong> ni un partido político. Respeta todas las creencias religiosas y políticas de sus miembros, prohibiendo expresamente las discusiones sectarias en sus reuniones para preservar la armonía y la fraternidad universal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principios */}
      <section className="section section-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Principios Fundamentales</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Los pilares sobre los que se construye la Masonería
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => (
              <Card
                key={index}
                variant="glass"
                icon={principle.icon}
                title={principle.title}
                description={principle.description}
                className="text-center text-white"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Los Tres Pilares */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-primary-900 mb-4">Los Tres Grandes Pilares</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Libertad, Igualdad y Fraternidad
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              variant="default"
              className="text-center hover-lift"
            >
              <div className="text-6xl font-bold text-gold-500 mb-4">L</div>
              <h3 className="text-2xl font-bold text-primary-900 mb-4">Libertad</h3>
              <p className="text-gray-600 leading-relaxed">
                La Masonería defiende la libertad de pensamiento, conciencia y expresión. Cada masón 
                es libre de pensar y creer según su conciencia, sin imposiciones dogmáticas.
              </p>
            </Card>

            <Card
              variant="default"
              className="text-center hover-lift"
            >
              <div className="text-6xl font-bold text-gold-500 mb-4">I</div>
              <h3 className="text-2xl font-bold text-primary-900 mb-4">Igualdad</h3>
              <p className="text-gray-600 leading-relaxed">
                Todos los seres humanos son iguales en dignidad y derechos. En la logia, no existen 
                diferencias de clase social, raza, religión o nacionalidad.
              </p>
            </Card>

            <Card
              variant="default"
              className="text-center hover-lift"
            >
              <div className="text-6xl font-bold text-gold-500 mb-4">F</div>
              <h3 className="text-2xl font-bold text-primary-900 mb-4">Fraternidad</h3>
              <p className="text-gray-600 leading-relaxed">
                La fraternidad masónica une a todos los masones del mundo en lazos de hermandad, 
                solidaridad y ayuda mutua, más allá de las fronteras.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Símbolos */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 text-gradient mb-4">
                <FaGraduationCap className="inline mr-3" />
                Símbolos y Enseñanzas
              </h2>
              <p className="text-xl text-gray-600">
                La Masonería utiliza símbolos para transmitir sus enseñanzas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border-2 border-gold-500 rounded-lg">
                <h3 className="text-xl font-bold text-primary-900 mb-3">La Escuadra y el Compás</h3>
                <p className="text-gray-600 leading-relaxed">
                  Los símbolos más reconocidos de la Masonería. La escuadra representa la rectitud 
                  y la moral, mientras que el compás simboliza la medida y los límites de nuestras acciones.
                </p>
              </div>

              <div className="p-6 border-2 border-gold-500 rounded-lg">
                <h3 className="text-xl font-bold text-primary-900 mb-3">La Letra G</h3>
                <p className="text-gray-600 leading-relaxed">
                  Representa múltiples conceptos: Geometría (base del arte de la construcción), 
                  Gnosis (conocimiento), y el Gran Arquitecto del Universo (concepto masónico de la divinidad).
                </p>
              </div>

              <div className="p-6 border-2 border-gold-500 rounded-lg">
                <h3 className="text-xl font-bold text-primary-900 mb-3">El Templo</h3>
                <p className="text-gray-600 leading-relaxed">
                  El templo masónico representa el universo y también el templo interior que cada 
                  masón debe construir en sí mismo a través del trabajo constante.
                </p>
              </div>

              <div className="p-6 border-2 border-gold-500 rounded-lg">
                <h3 className="text-xl font-bold text-primary-900 mb-3">Las Herramientas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Cada herramienta de construcción tiene un significado moral: el mazo (voluntad), 
                  el cincel (educación), la plomada (rectitud), el nivel (igualdad).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-primary-900 mb-4">
              <FaQuestion className="inline mr-3" />
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Respuestas a las dudas más comunes sobre la Masonería
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-lg shadow-md overflow-hidden"
              >
                <summary className="cursor-pointer p-6 font-bold text-lg text-primary-900 hover:bg-gray-50 transition-colors duration-300 flex justify-between items-center">
                  {faq.question}
                  <span className="text-gold-500 text-2xl group-open:rotate-180 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Masonry;
