import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Globe } from 'lucide-react';
import { personalInfo } from '../data';

const Contact = () => {
  const contactInfo = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Teléfono', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Ubicación', value: personalInfo.location, href: null },
    { icon: Globe, label: 'Website', value: personalInfo.website, href: `https://${personalInfo.website}` },
  ];

  const socialLinks = [
    { 
      icon: Linkedin, 
      name: 'LinkedIn', 
      url: personalInfo.social.linkedin,
      color: 'hover:bg-blue-600' 
    },
    { 
      icon: Github, 
      name: 'GitHub', 
      url: personalInfo.social.github,
      color: 'hover:bg-gray-700' 
    },
    { 
      icon: Twitter, 
      name: 'Twitter', 
      url: personalInfo.social.twitter,
      color: 'hover:bg-blue-400' 
    },
  ];

  return (
    <section id="contact" className="py-24 bg-accent-800">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-400 font-medium mb-4">
            Contacto
          </p>
          <h2 className="section-title">
            Hablemos
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mt-4">
            Siempre estoy abierto a nuevas oportunidades y colaboraciones. 
            No dudes en contactarme.
          </p>
        </div>

        <div className="space-y-8">
          {/* Contact Information */}
          <div className="animate-slide-in">
            <div className="card">
              <h3 className="font-serif text-2xl font-semibold text-white mb-6 text-center">
                Información de contacto
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                {contactInfo.map((item, index) => {
                  const IconComponent = item.icon;
                  const content = (
                    <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-primary-500/5 transition-colors">
                      <div className="p-3 bg-primary-500/10 rounded-lg">
                        <IconComponent className="text-primary-400" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-400 mb-1">
                          {item.label}
                        </p>
                        <p className="text-white font-medium text-sm">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a key={index} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={index}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <div className="card">
              <h3 className="font-serif text-2xl font-semibold text-white mb-6 text-center">
                Encuéntrame en
              </h3>
              
              <div className="flex flex-wrap justify-center gap-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 px-6 py-3 bg-primary-600 text-white rounded-lg ${social.color} transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl`}
                    >
                      <IconComponent size={20} />
                      <span className="font-medium">{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12 animate-slide-in" style={{ animationDelay: '0.4s' }}>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-block px-8 py-4 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Envíame un email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
