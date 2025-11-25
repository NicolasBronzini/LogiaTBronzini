import Hero from '../components/Hero';
import Card from '../components/Card';
import { FaCalendar, FaUsers, FaHeart, FaBook, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const Activities = () => {
  const activities = [
    {
      title: 'Tenidas Regulares',
      icon: <FaUsers />,
      description: 'Reuniones rituales donde los hermanos trabajan en su perfeccionamiento personal y discuten temas filosóficos y simbólicos.',
      frequency: 'Dos veces al mes',
      day: 'Primer y tercer jueves',
      time: '20:00 hs',
    },
    {
      title: 'Conferencias Públicas',
      icon: <FaBook />,
      description: 'Charlas abiertas a la comunidad sobre filosofía, historia, ética y temas de interés general.',
      frequency: 'Mensual',
      day: 'Último viernes del mes',
      time: '19:00 hs',
    },
    {
      title: 'Actividades Benéficas',
      icon: <FaHeart />,
      description: 'Proyectos de ayuda a la comunidad, campañas solidarias y colaboración con instituciones locales.',
      frequency: 'Continuo',
      day: 'Durante todo el año',
      time: 'Variable',
    },
    {
      title: 'Eventos Especiales',
      icon: <FaCalendar />,
      description: 'Celebraciones masónicas, aniversarios y eventos conmemorativos de la Orden.',
      frequency: 'Ocasional',
      day: 'Fechas especiales',
      time: 'Variable',
    },
  ];

  const upcomingEvents = [
    {
      date: '15',
      month: 'Dic',
      title: 'Tenida Regular',
      description: 'Reunión ordinaria de la logia. Solo para miembros.',
      time: '20:00 hs',
      location: 'Templo Masónico',
      type: 'Privado',
    },
    {
      date: '20',
      month: 'Dic',
      title: 'Conferencia: "Ética y Sociedad Moderna"',
      description: 'Charla abierta al público sobre valores éticos en el mundo contemporáneo.',
      time: '19:00 hs',
      location: 'Salón Principal',
      type: 'Público',
    },
    {
      date: '27',
      month: 'Dic',
      title: 'Campaña Solidaria de Fin de Año',
      description: 'Recolección de alimentos y juguetes para familias necesitadas.',
      time: 'Todo el día',
      location: 'Sede de la Logia',
      type: 'Comunitario',
    },
  ];

  const projects = [
    {
      title: 'Apoyo Educativo',
      description: 'Becas y materiales escolares para estudiantes de familias de bajos recursos.',
      impact: '50+ estudiantes beneficiados',
    },
    {
      title: 'Asistencia a Adultos Mayores',
      description: 'Visitas, acompañamiento y ayuda material a personas de la tercera edad.',
      impact: '30+ adultos mayores asistidos',
    },
    {
      title: 'Biblioteca Comunitaria',
      description: 'Espacio de lectura y estudio abierto a la comunidad con más de 2000 libros.',
      impact: '200+ usuarios mensuales',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        subtitle="Nuestro Trabajo"
        title="Actividades y Eventos"
        description="Conoce las actividades regulares de la logia y nuestros proyectos comunitarios."
        height="medium"
      />

      {/* Actividades Regulares */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-gradient mb-4">Actividades Regulares</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              El trabajo constante de la logia a lo largo del año
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((activity, index) => (
              <Card
                key={index}
                variant="default"
                icon={activity.icon}
                title={activity.title}
                description={activity.description}
                className="hover-lift"
              >
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaCalendar className="mr-2 text-gold-500" />
                    <span className="font-semibold mr-2">Frecuencia:</span>
                    {activity.frequency}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaClock className="mr-2 text-gold-500" />
                    <span className="font-semibold mr-2">Horario:</span>
                    {activity.day} - {activity.time}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Próximos Eventos */}
      <section className="section section-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Próximos Eventos</h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Agenda de actividades para los próximos meses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card
                key={index}
                variant="glass"
                className="text-white"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 text-center">
                    <div className="w-16 h-16 rounded-lg bg-gold-500 flex flex-col items-center justify-center">
                      <div className="text-2xl font-bold text-primary-900">{event.date}</div>
                      <div className="text-xs font-semibold text-primary-900 uppercase">
                        {event.month}
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold-500 text-primary-900 mb-2">
                      {event.type}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                    <p className="text-gray-200 text-sm mb-3">{event.description}</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center text-gray-300">
                        <FaClock className="mr-2 text-gold-500" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <FaMapMarkerAlt className="mr-2 text-gold-500" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Comunitarios */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-primary-900 mb-4">
              <FaHeart className="inline mr-3 text-gold-500" />
              Proyectos Comunitarios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nuestro compromiso con el bienestar de la comunidad
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {projects.map((project, index) => (
              <Card
                key={index}
                variant="default"
                title={project.title}
                description={project.description}
                className="hover-lift text-center"
              >
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-gold-500 font-bold text-lg">{project.impact}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gold-500/30">
              <h3 className="text-2xl font-bold text-primary-900 mb-4">¿Quieres Participar?</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Si estás interesado en participar en nuestras actividades públicas o colaborar con 
                nuestros proyectos comunitarios, no dudes en contactarnos. Siempre estamos abiertos 
                a nuevas iniciativas y colaboraciones.
              </p>
              <a href="/contact" className="btn-gold inline-block">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Información Importante */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="bg-primary-50 border-l-4 border-primary-600 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-primary-900 mb-3">
                Nota Importante
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Las tenidas regulares y algunas actividades son exclusivas para miembros de la logia. 
                Sin embargo, organizamos regularmente eventos abiertos al público donde compartimos 
                conocimientos y valores masónicos.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Si estás interesado en conocer más sobre la Masonería o en asistir a nuestros eventos 
                públicos, te invitamos a contactarnos para recibir información actualizada sobre 
                nuestras actividades.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Activities;
