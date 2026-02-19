import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education } from '../data';

const Education = () => {
  return (
    <section id="education" className="py-24 bg-accent-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 font-medium mb-4">
            Formación
          </p>
          <h2 className="section-title">
            Educación
          </h2>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className="card hover:shadow-2xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="p-4 bg-primary-500/10 rounded-xl">
                    <GraduationCap className="text-primary-400" size={32} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-semibold text-white mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-lg font-medium text-primary-400 mb-3">
                    {edu.institution}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
