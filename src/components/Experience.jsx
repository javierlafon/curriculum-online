import { MapPin, Calendar, Code2 } from 'lucide-react';
import { experience } from '../data';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-accent-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 font-medium mb-4">
            Trayectoria
          </p>
          <h2 className="section-title">
            Experiencia
          </h2>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {experience.map((exp, index) => (
            <div 
              key={exp.id} 
              className="card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-500/10 rounded-lg flex-shrink-0">
                  <Code2 className="text-primary-400" size={24} />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-white mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-lg font-medium text-primary-400 mb-3">
                    {exp.company}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-medium rounded-full border border-primary-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
