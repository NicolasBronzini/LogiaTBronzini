import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nuestra Logia', path: '/about' },
    { name: 'Masonería', path: '/masonry' },
    { name: 'Actividades', path: '/activities' },
    { name: 'Contacto', path: '/contact' },
  ];

  return (
    <footer className="gradient-primary text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10">
                <img 
                  src="/images/logo.png" 
                  alt="Logo Logia" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-tight">
                  Logia T. Bronzini
                </span>
                <span className="text-gold-500 text-xs font-medium">
                  Nº 545
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Oriente de Mar del Plata, Argentina. Trabajando por la fraternidad, 
              la libertad y el progreso de la humanidad.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-gold-500">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-gold-500 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-gold-500">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Mar del Plata, Buenos Aires, Argentina
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-gold-500 flex-shrink-0" />
                <a
                  href="mailto:contacto@logiatbronzini.com.ar"
                  className="text-gray-300 hover:text-gold-500 transition-colors duration-300 text-sm"
                >
                  contacto@logiatbronzini.com.ar
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-gold-500 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  +54 9 223 XXX-XXXX
                </span>
              </li>
            </ul>
          </div>

          {/* Redes sociales */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-gold-500">
              Síguenos
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="mailto:contacto@logiatbronzini.com.ar"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <FaEnvelope className="text-xl" />
              </a>
            </div>
            <p className="text-gray-300 text-sm mt-4 leading-relaxed">
              Mantente conectado con nuestras actividades y eventos.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Logia Teodoro Bronzini Nº 545. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Libertad • Igualdad • Fraternidad
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
