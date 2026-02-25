import { CheckCircle2 } from 'lucide-react';
import { about } from '../data';

const About = () => {
  return (
    <section id="about" className="py-24 bg-accent-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary-400 font-medium mb-4">
                Sobre mí
              </p>
              <h2 className="section-title">
                Mi camino en el desarrollo web
              </h2>
            </div>

            <div className="prose prose-lg text-gray-300 leading-relaxed space-y-4">
              {about.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </div>

          {/* Right side - Photo and Highlights */}
          <div className="space-y-6">
            {/* Profile Photo */}
            <div className="relative mx-auto max-w-sm animate-slide-in">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/Perfil.jpeg"
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent-900/80 via-transparent to-transparent"></div>
              </div>
              {/* Decorative border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl -z-10 opacity-50 blur-lg"></div>
            </div>

            {/* Highlights */}
            <div className="bg-accent-900 rounded-2xl p-8 shadow-lg border border-accent-700 animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-serif text-2xl font-semibold text-white mb-6">
                Destacados
              </h3>
              
              <div className="space-y-4">
                {about.highlights.map((highlight, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="text-primary-500 flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-300 font-medium">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
