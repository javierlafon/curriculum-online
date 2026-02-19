// 📝 EDITA ESTE ARCHIVO CON TU INFORMACIÓN PERSONAL
// Todos los datos del currículum están centralizados aquí

export const personalInfo = {
  name: "Javier Lafon",
  title: "Desarrollador Web Junior",
  tagline: "Apasionado por crear experiencias web modernas y funcionales",
  email: "jlafon.work@gmail.com",
  phone: "+54 11 1234-5678",
  location: "La Rioja - Capital, Argentina",
  website: "www.juanperez.dev",

  // URLs de redes sociales
  social: {
    linkedin: "https://linkedin.com/in/juanperez",
    github: "https://github.com/juanperez",
    twitter: "https://twitter.com/juanperez",
    // Agrega o elimina redes según necesites
  },

  // URL de tu CV en PDF (opcional - deja vacío si no tienes)
  cvPdfUrl: "/cv-juan-perez.pdf",
};

export const about = {
  description: `Soy un desarrollador web junior entusiasta y autodidacta, con una gran pasión por 
  la tecnología y el aprendizaje continuo. Me especializo en desarrollo frontend con React y 
  estoy constantemente expandiendo mis habilidades en backend y otras tecnologías modernas.
  
  Aunque estoy comenzando mi carrera profesional, he invertido tiempo en proyectos personales 
  y cursos que me han permitido construir una base sólida. Busco oportunidades donde pueda 
  contribuir con mi entusiasmo y seguir creciendo como desarrollador.`,

  highlights: [
    "Fuerte base en HTML, CSS, JavaScript y React",
    "Aprendizaje rápido y adaptabilidad",
    "Experiencia con Git y metodologías ágiles",
    "Proyectos personales que demuestran iniciativa",
  ],
};

export const experience = [
  {
    id: 1,
    title: "Desarrollador Frontend (Freelance)",
    company: "Proyectos Personales",
    location: "Remoto",
    period: "2023 - Presente",
    description:
      "Desarrollo de sitios web y aplicaciones para clientes pequeños y proyectos propios, enfocándome en crear interfaces limpias y funcionales.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Git", "Vite"],
  },
  {
    id: 2,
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
    degree: "Bootcamp Full Stack Web Development",
    institution: "Coding Academy / Platzi / freeCodeCamp",
    location: "Online",
    period: "2022 - 2023",
    description:
      "Programa intensivo enfocado en tecnologías web modernas, desarrollo frontend y backend, y mejores prácticas de programación.",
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
];

export const projects = [
  {
    id: 1,
    title: "Portfolio Personal",
    description:
      "Mi primer portfolio web construido desde cero, donde muestro mis proyectos y habilidades. Diseño responsive y moderno implementado con React y Tailwind CSS.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    technologies: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    liveUrl: "https://ejemplo-portfolio.com",
    githubUrl: "https://github.com/usuario/portfolio",
    highlights: [
      "Diseño 100% responsive",
      "Animaciones suaves con CSS",
      "Código limpio y organizado",
    ],
  },
  {
    id: 2,
    title: "To-Do App",
    description:
      "Aplicación de lista de tareas con funcionalidades CRUD completas. Permite agregar, editar, eliminar y marcar tareas como completadas, con persistencia en localStorage.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    technologies: ["React", "CSS Modules", "LocalStorage", "React Hooks"],
    liveUrl: "https://ejemplo-todo.com",
    githubUrl: "https://github.com/usuario/todo-app",
    highlights: [
      "Gestión de estado con hooks",
      "Persistencia de datos local",
      "Interfaz intuitiva y limpia",
    ],
  },
  {
    id: 3,
    title: "Clon de Landing Page",
    description:
      "Recreación pixel-perfect de una landing page moderna como práctica de maquetación. Enfoque en responsive design y buenas prácticas de HTML/CSS.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    liveUrl: "https://ejemplo-landing.com",
    githubUrl: "https://github.com/usuario/landing-clone",
    highlights: [
      "Maquetación semántica",
      "CSS Grid y Flexbox",
      "Optimizada para performance",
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
