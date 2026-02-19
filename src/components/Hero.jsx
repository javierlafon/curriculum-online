import { ArrowDown } from 'lucide-react';
import { personalInfo } from '../data';

const Hero = () => {
  const handleScrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-accent-900 via-accent-800 to-accent-900">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 text-center z-10">
        {/* Content */}
        <div className="animate-fade-in">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 font-medium mb-6">
            Bienvenido a mi portfolio
          </p>
          
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-light text-white mb-6 leading-tight">
            {personalInfo.name}
          </h1>
          
          <div className="inline-block">
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-primary-300 font-sans font-medium mb-8 animate-slide-up">
              {personalInfo.title}
            </h2>
            <div className="h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent w-full"></div>
          </div>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mt-12 mb-12 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {personalInfo.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={handleScrollToAbout}
              className="px-8 py-4 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Conoce mi trabajo
            </button>
            
            {personalInfo.cvPdfUrl && (
              <a
                href={personalInfo.cvPdfUrl}
                download
                className="px-8 py-4 border-2 border-primary-500 text-primary-400 font-medium rounded-full hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-300 hover:scale-105"
              >
                Descargar CV
              </a>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-primary-400" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
