import { Heart } from 'lucide-react';
import { personalInfo } from '../data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-accent-900 text-gray-300 py-12 border-t border-accent-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left side */}
          <div className="text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="font-serif text-2xl font-semibold text-white hover:text-primary-400 transition-colors mb-2"
            >
              {personalInfo.name}
            </button>
            <p className="text-sm text-gray-400">
              {personalInfo.title}
            </p>
          </div>

          {/* Center - Made with love */}
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Hecho con</span>
            <Heart className="text-primary-500 fill-primary-500" size={16} />
            <span>usando React & Tailwind CSS</span>
          </div>

          {/* Right side */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-400">
              © {currentYear} {personalInfo.name}
            </p>
            <p className="text-sm text-gray-500">
              Todos los derechos reservados
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-8 border-t border-accent-800">
          <p className="text-center text-xs text-gray-500">
            Diseñado y desarrollado como portfolio personal · Actualizado {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
