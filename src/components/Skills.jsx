import { Code2, Database, Cloud, Users } from 'lucide-react';
import { skills } from '../data';

const Skills = () => {
  // Icons for skill categories
  const categoryIcons = {
    'Frontend': Code2,
    'Backend': Code2,
    'Bases de Datos': Database,
    'DevOps & Tools': Cloud,
    'Soft Skills': Users,
  };

  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-600 font-medium mb-4">
            Competencias
          </p>
          <h2 className="section-title">
            Habilidades técnicas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Tecnologías y herramientas con las que trabajo diariamente
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillList], index) => {
            const IconComponent = categoryIcons[category] || Code2;
            
            return (
              <div
                key={category}
                className="card hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <IconComponent className="text-primary-600" size={24} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-gray-900">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 bg-gradient-to-r from-primary-50 to-primary-100 text-primary-800 text-sm font-medium rounded-lg border border-primary-200 hover:border-primary-400 hover:shadow-sm transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional certifications or languages section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* You can uncomment these if you want to show certifications and languages */}
          {/* 
          <div className="card">
            <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-4">
              Certificaciones
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className="border-l-2 border-primary-400 pl-4">
                  <p className="font-medium text-gray-900">{cert.name}</p>
                  <p className="text-sm text-gray-600">{cert.issuer} • {cert.date}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-4">
              Idiomas
            </h3>
            <div className="space-y-3">
              {languages.map((lang, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{lang.language}</span>
                  <span className="text-sm text-gray-600 bg-primary-100 px-3 py-1 rounded-full">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
          */}
        </div>
      </div>
    </section>
  );
};

export default Skills;
