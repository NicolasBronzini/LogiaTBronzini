import Hero from '../components/Hero';
import Card from '../components/Card';
import { FaHistory, FaEye, FaBullseye, FaAward } from 'react-icons/fa';

const About = () => {
  const milestones = [
    {
      year: '1950',
      title: 'Fundación',
      description: 'Se funda la Logia Teodoro Bronzini Nº 545 en Mar del Plata.',
    },
    {
      year: '1975',
      title: 'Consolidación',
      description: 'La logia se consolida como referente masónico en la región.',
    },
    {
      year: '2000',
      title: 'Expansión',
      description: 'Ampliación de actividades y proyectos comunitarios.',
    },
    {
      year: '2025',
      title: 'Presente',
      description: 'Continuamos trabajando por los ideales masónicos con renovado compromiso.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        subtitle="Conoce Nuestra Historia"
        title="Logia Teodoro Bronzini Nº 545"
        description="Una tradición de fraternidad, sabiduría y servicio a la comunidad."
        height="medium"
      />

      {/* Sobre Nosotros */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="heading-2 text-gradient">Nuestra Logia</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                La Logia Teodoro Bronzini Nº 545 es una respetable logia masónica ubicada en el Oriente de 
                Mar del Plata, provincia de Buenos Aires, Argentina. Llevamos el nombre de un destacado 
                masón que dedicó su vida a los principios de libertad, igualdad y fraternidad.
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="leading-relaxed">
                Nuestra logia es un espacio de encuentro para hombres libres y de buenas costumbres que 
                buscan trabajar en su perfeccionamiento moral, intelectual y espiritual. A través del 
                método iniciático y simbólico de la Masonería, nuestros miembros se comprometen con el 
                desarrollo personal y el servicio a la comunidad.
              </p>
              <p className="leading-relaxed">
                Trabajamos bajo los auspicios de la Gran Logia de la Argentina de Libres y Aceptados Masones, 
                manteniendo los más altos estándares de regularidad masónica y compromiso con los valores 
                universales de la Orden.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="section section-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card
              variant="glass"
              icon={<FaBullseye />}
              title="Nuestra Misión"
              description="Promover el perfeccionamiento moral, intelectual y espiritual de nuestros miembros, 
              fomentando los valores de libertad, igualdad y fraternidad, y contribuyendo al progreso y 
              bienestar de la sociedad."
              className="text-white"
            />

            <Card
              variant="glass"
              icon={<FaEye />}
              title="Nuestra Visión"
              description="Ser una logia masónica de referencia en la región, reconocida por su compromiso con 
              los valores masónicos, su contribución al desarrollo comunitario y la formación de hombres 
              íntegros y comprometidos con el bien común."
              className="text-white"
            />
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-primary-900 mb-4">
              <FaHistory className="inline mr-3" />
              Nuestra Historia
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Décadas de tradición masónica en Mar del Plata
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-600 to-gold-500" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 text-center md:text-right">
                    {index % 2 === 0 && (
                      <Card variant="default" className="inline-block max-w-md">
                        <div className="text-4xl font-bold text-gold-500 mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-primary-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </Card>
                    )}
                  </div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-gold-500 flex items-center justify-center shadow-lg">
                      <FaAward className="text-white text-2xl" />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    {index % 2 !== 0 && (
                      <Card variant="default" className="inline-block max-w-md">
                        <div className="text-4xl font-bold text-gold-500 mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-primary-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </Card>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teodoro Bronzini */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-10 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-600 via-gold-500 to-primary-600"></div>
              <div className="text-center mb-8">
                <h2 className="heading-3 mb-4 text-primary-900">Teodoro Bronzini (1888-1981)</h2>
                <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="space-y-6 text-gray-600 leading-relaxed text-left">
                <p>
                  <strong className="text-primary-900">Teodoro Bronzini</strong> fue una figura central en la historia política y social de Mar del Plata. Nacido en el barrio de La Boca en 1888, hijo de inmigrantes italianos, se radicó en nuestra ciudad en 1892. Su vida fue un ejemplo de superación personal, pasando de vendedor de periódicos a convertirse en uno de los intendentes más recordados de la ciudad.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                  <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gold-500">
                    <h4 className="font-bold text-primary-900 mb-2 flex items-center">
                      <FaAward className="mr-2 text-gold-500" />
                      Carrera Política
                    </h4>
                    <p className="text-sm">
                      Afiliado al Partido Socialista en 1915, fundó el semanario "El Trabajo". En 1920 se convirtió en el <strong>primer intendente socialista de América</strong>. Ejerció la intendencia en múltiples períodos (1920-1921, 1924-1925, 1928-1929, 1958-1963) y fue diputado provincial y constituyente, dejando una huella imborrable en la gestión pública.
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-primary-600">
                    <h4 className="font-bold text-primary-900 mb-2 flex items-center">
                      <FaEye className="mr-2 text-primary-600" />
                      Trayectoria Masónica
                    </h4>
                    <p className="text-sm">
                      Iniciado en la Logia "7 de Junio de 1891" en 1910, llegó a ser Venerable Maestro en 1940. Defensor incansable del laicismo y los valores liberales, su vida masónica fue tan prolífica como su vida pública, presidiendo también la "Liga Masónica".
                    </p>
                  </div>
                </div>

                <p>
                  Nuestra logia lleva con orgullo su nombre como homenaje a este masón ejemplar que dedicó su vida a los ideales de <strong>Libertad, Igualdad y Fraternidad</strong>. Su compromiso con el servicio desinteresado a la comunidad y su integridad moral son el faro que guía el trabajo de todos nuestros miembros.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
