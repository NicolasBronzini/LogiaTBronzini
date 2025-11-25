import Hero from '../components/Hero';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { FaHandshake, FaLightbulb, FaUsers, FaHeart, FaArrowRight, FaBook, FaCalendar } from 'react-icons/fa';

const Home = () => {
  const values = [
    {
      icon: <FaLightbulb />,
      title: 'Sabiduría',
      description: 'Buscamos el conocimiento y la verdad a través del estudio y la reflexión constante.',
    },
    {
      icon: <FaHandshake />,
      title: 'Fraternidad',
      description: 'Cultivamos lazos de hermandad basados en el respeto mutuo y la solidaridad.',
    },
    {
      icon: <FaHeart />,
      title: 'Filantropía',
      description: 'Trabajamos por el bienestar de la comunidad y el progreso de la humanidad.',
    },
    {
      icon: <FaUsers />,
      title: 'Unión',
      description: 'Promovemos la unidad en la diversidad, respetando todas las creencias y culturas.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        subtitle="Oriente de Mar del Plata"
        title="Logia Teodoro Bronzini Nº 545"
        description="Una fraternidad dedicada al perfeccionamiento moral, intelectual y espiritual del ser humano."
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Link to="/about" className="btn-gold">
            Conocer Más
            <FaArrowRight className="inline ml-2" />
          </Link>
          <Link to="/contact" className="btn-outline">
            Contactar
          </Link>
        </div>
      </Hero>

      {/* Bienvenida */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="heading-2 text-gradient">
              Bienvenidos a Nuestra Logia
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              La Logia Teodoro Bronzini Nº 545 es un espacio de encuentro para hombres libres y de buenas costumbres 
              que buscan trabajar en su perfeccionamiento personal y contribuir al progreso de la sociedad.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Fundada en el Oriente de Mar del Plata, nuestra logia honra el legado de Teodoro Bronzini, 
              un destacado masón que dedicó su vida a los ideales de libertad, igualdad y fraternidad.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section section-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Nuestros Valores</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Los pilares fundamentales que guían nuestro trabajo masónico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                variant="glass"
                icon={value.icon}
                title={value.title}
                description={value.description}
                className="text-center text-white"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Principios Masónicos */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="heading-2 text-primary-900">
                Principios Masónicos
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                La Masonería es una institución iniciática, filosófica y filantrópica que tiene como objetivo 
                el perfeccionamiento del ser humano y el progreso de la humanidad.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">L</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary-900 mb-1">Libertad</h3>
                    <p className="text-gray-600">
                      Libertad de pensamiento, conciencia y expresión como base del desarrollo humano.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">I</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary-900 mb-1">Igualdad</h3>
                    <p className="text-gray-600">
                      Todos los seres humanos son iguales en dignidad y derechos, sin distinción alguna.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">F</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary-900 mb-1">Fraternidad</h3>
                    <p className="text-gray-600">
                      Lazos de hermandad que unen a todos los masones del mundo en un ideal común.
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/masonry" className="btn-primary inline-flex items-center space-x-2">
                <FaBook />
                <span>Conocer la Masonería</span>
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl gradient-primary p-8 flex items-center justify-center">
                <div className="text-center text-white space-y-6">
                  <div className="text-8xl mb-4">
                    <div className="relative inline-block">
                      <div className="w-32 h-32 border-4 border-gold-500 transform rotate-45" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-serif font-bold transform -rotate-45">
                          G
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xl font-serif italic">
                    "Libertad, Igualdad, Fraternidad"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gold-500/30 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <FaCalendar className="text-3xl text-gold-500 mr-4" />
                <h3 className="text-2xl font-bold text-primary-900">Próximas Actividades</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Conoce nuestros eventos, tenidas y actividades abiertas a la comunidad.
              </p>
              <Link to="/activities" className="btn-gold inline-flex items-center space-x-2">
                <span>Ver Calendario</span>
                <FaArrowRight />
              </Link>
            </div>

            <Card
              variant="default"
              icon={<FaUsers />}
              title="¿Interesado en Unirte?"
              description="Si buscas un espacio de crecimiento personal y servicio a la comunidad, contáctanos."
            >
              <Link to="/contact" className="btn-primary mt-4 inline-flex items-center space-x-2">
                <span>Contactar</span>
                <FaArrowRight />
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
