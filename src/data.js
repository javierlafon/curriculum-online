// 📝 EDITA ESTE ARCHIVO CON TU INFORMACIÓN PERSONAL
// Todos los datos del currículum están centralizados aquí

export const personalInfo = {
  name: "Javier Lafon",
  title: "Desarrollador Web Junior",
  tagline: "Apasionado por la tecnología y el aprendizaje continuo",
  email: "jlafon.work@gmail.com",
  phone: "+54 9 3804-540042",
  location: "La Rioja - Capital, Argentina",
  website: "www.",

  // URLs de redes sociales
  social: {
    github: "https://github.com/javierlafon",
    twitter: "https://x.com/",
    // Agrega o elimina redes según necesites
  },

  // URL de tu CV en PDF (opcional - deja vacío si no tienes)
  cvPdfUrl: "/javi.pdf"
};

export const about = {
  description: `Soy un desarrollador web junior entusiasta y autodidacta, con una gran pasión por 
  la tecnología y el aprendizaje continuo. Me especializo en desarrollo frontend con React y 
  estoy constantemente expandiendo mis habilidades en backend y otras tecnologías modernas.
  
  Aunque estoy comenzando mi carrera profesional, he invertido tiempo en proyectos personales 
  y cursos que me han permitido construir una base sólida. Busco oportunidades donde pueda 
  contribuir con mi entusiasmo y seguir creciendo como desarrollador.`,

  highlights: [
    "Fuerte base en HTML, CSS, JavaScript, Atro y React",
    "Diseño y desarrollo ecommerce en Tienda nube",
    "Aprendizaje rápido y adaptabilidad",
    "Experiencia con Git y metodologías ágiles",
    "Proyectos personales que demuestran iniciativa",
  ],
};

export const experience = [
  {
    id: 1,
    title: "Diseño y desarrollo Ecommerce en Tienda nube (Freelance)",
    company: "Proyectos Personales",
    location: "Remoto",
    period: "2023 - Presente",
    description:
      "Desarrollo y diseño de tiendas online en Tienda Nube, integrando medios de envío, SEO y métodos de pago para crear eCommerce funcionales y optimizados.",
    technologies: ["Tienda Nube", "HTML", "CSS", "JavaScript", "SEO", "Integraciones API"],
  },

  {
    id: 2,
    title: "Desarrollador Frontend (Freelance)",
    company: "Proyectos Personales",
    location: "Remoto",
    period: "2024 - Presente",
    description:
      "Desarrollo de sitios web sencillos, landing pages y aplicaciones básicas para clientes y proyectos propios, priorizando interfaces claras, funcionales y buenas prácticas de desarrollo.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Git", "Vite", "Astro", "HTML", "CSS"],
  },

  {
    id: 3,
    title: "Estudiante de Desarrollo Web",
    company: "Bootcamp Online / Autoaprendizaje",
    location: "Online",
    period: "2022 - 2023",
    description:
      "Completé un bootcamp intensivo de desarrollo web full stack y continué con autoaprendizaje mediante cursos en línea, proyectos prácticos y documentación oficial.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: "Tec. Analista en Sistemas de Información Médica",
    institution: "Instituto Universitario de Ciencias de la Salud Fundación H. A. Barceló",
    location: "Online",
    period: "2020 - 2022",
    description:
      "Formación técnica en informática aplicada a la salud orientada al análisis, implementación y gestión de sistemas de información médica, incluyendo historias clínicas digitales.",
  },

  
  
  
  {
    id: 2,
    degree: "Certificaciones y Cursos Online",
    institution: "Udemy, YouTube, Documentación Oficial",
    location: "Online",
    period: "2021 - Presente",
    description:
      "Aprendizaje continuo a través de múltiples plataformas: JavaScript avanzado, React, Git, algoritmos y estructuras de datos.",
  },

  {
    id: 3,
    degree: "Data Analyst",
    institution: "Digital House",
    location: "Online",
    period: "2025 - Presente",
    description:
      "Carrera de Data Analyst en Digital House, enfocada en recolectar, limpiar, analizar, interpretar y visualizar datos utilizando herramientas como Python, SQL, Excel, Power BI.",
  },

];

export const projects = [
  {
    id: 1,
    title: "Generador de contraseñas",
    description:
      "Generador de contraseñas creado para aplicar algunos conocimientos y porque estaba cansado de utilizar generadores que estaban llenos de publicidad.",
    image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?w=800&q=80",
    technologies: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    liveUrl: "https://password-randomm.netlify.app/",
    githubUrl: "",
    highlights: [
      "Diseño 100% responsive",
      "Animaciones suaves con CSS",
      "Código limpio y organizado",
    ],
  },
  {
    id: 2,
    title: "Generador de QR",
    description:
      "Aplicación de generación de códigos QR para descargar y utilizar.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    technologies: ["Html", "CSS", "JavaScript"],
    liveUrl: "https://queeregenerator.netlify.app/",
    githubUrl: "https://github.com/javierlafon/qrGenerator",
    highlights: [
      "HTML puro",
      "Vanilla JavaScript",
      "Css moderno y responsive",

    ],
  },
  
];

// Información adicional (puedes agregar más secciones según necesites)
export const certifications = [
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2023",
  },
  {
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
  },
];

export const languages = [
  { language: "Español", level: "Nativo" },
  { language: "Inglés", level: "Intermedio (B1)" },
];
