# 🎯 Guía Rápida de Personalización

## 📝 PASO 1: Edita tus datos personales

Abre el archivo `src/data.js` y edita la sección `personalInfo`:

```javascript
export const personalInfo = {
  name: "TU NOMBRE COMPLETO",           // ← Cambia esto
  title: "Tu Título Profesional",        // ← Cambia esto
  tagline: "Tu frase de presentación",   // ← Cambia esto
  email: "tu@email.com",                 // ← Cambia esto
  phone: "+XX XXX XXX-XXXX",            // ← Cambia esto
  location: "Tu Ciudad, País",           // ← Cambia esto
  website: "www.tusitio.com",           // ← Cambia esto (opcional)
  
  social: {
    linkedin: "https://linkedin.com/in/tu-usuario",  // ← Cambia esto
    github: "https://github.com/tu-usuario",          // ← Cambia esto
    twitter: "https://twitter.com/tu-usuario",        // ← Cambia esto o elimínalo
  },
  
  cvPdfUrl: "/tu-cv.pdf",  // ← Si tienes un PDF, ponlo en la carpeta public/
};
```

## 👤 PASO 2: Actualiza tu descripción "Sobre mí"

Edita la sección `about` en el mismo archivo:

```javascript
export const about = {
  description: `
    Escribe aquí tu descripción profesional.
    Puedes usar múltiples párrafos separados por líneas en blanco.
    
    Cuéntale al mundo quién eres, qué haces y qué te apasiona.
  `,
  
  highlights: [
    "Años de experiencia",
    "Tu especialización principal",
    "Algo que te distingue",
    "Un logro importante",
  ]
};
```

## 💼 PASO 3: Agrega tu experiencia laboral

Modifica el array `experience`. Puedes agregar o eliminar trabajos:

```javascript
export const experience = [
  {
    id: 1,  // Número único
    title: "Tu Puesto",
    company: "Nombre de la Empresa",
    location: "Ciudad, País",
    period: "2020 - Presente",
    description: "Descripción de tu rol y responsabilidades",
    achievements: [
      "Logro 1 con métricas concretas",
      "Logro 2 destacable",
      "Logro 3 relevante",
    ],
    technologies: ["React", "Node.js", "etc"]
  },
  // Copia este bloque para agregar más experiencias
];
```

## 🎓 PASO 4: Actualiza tu educación

Edita el array `education`:

```javascript
export const education = [
  {
    id: 1,
    degree: "Título obtenido",
    institution: "Nombre de la institución",
    location: "Ciudad, País",
    period: "2015 - 2020",
    description: "Breve descripción de tu formación",
  },
];
```

## 💻 PASO 5: Lista tus habilidades

Organiza tus habilidades por categorías en el objeto `skills`:

```javascript
export const skills = {
  "Frontend": ["React", "Vue.js", "HTML", "CSS", "etc"],
  "Backend": ["Node.js", "Python", "Django", "etc"],
  "Bases de Datos": ["PostgreSQL", "MongoDB", "etc"],
  "DevOps & Tools": ["Docker", "AWS", "Git", "etc"],
  "Soft Skills": ["Liderazgo", "Trabajo en equipo", "etc"],
};
```

Puedes cambiar los nombres de las categorías o agregar nuevas.

## 🚀 PASO 6: Muestra tus proyectos

Edita el array `projects` con tus proyectos destacados:

```javascript
export const projects = [
  {
    id: 1,
    title: "Nombre del Proyecto",
    description: "Descripción detallada del proyecto y su impacto",
    image: "URL_DE_LA_IMAGEN",  // Puedes usar Unsplash o tu propia imagen
    technologies: ["React", "Node.js", "etc"],
    liveUrl: "https://proyecto-live.com",      // Opcional
    githubUrl: "https://github.com/tu-repo",   // Opcional
    highlights: [
      "Característica destacada 1",
      "Característica destacada 2",
      "Característica destacada 3",
    ]
  },
];
```

## 📸 Consejos para Imágenes de Proyectos

### Opción 1: Usar Unsplash (temporal)
```javascript
image: "https://images.unsplash.com/photo-123456?w=800&q=80"
```

### Opción 2: Usar tus propias imágenes
1. Coloca la imagen en `public/images/`
2. Referénciala así:
```javascript
image: "/images/mi-proyecto.jpg"
```

### Opción 3: Usar capturas de pantalla
- Toma capturas de tu proyecto
- Optimízalas (usa TinyPNG.com)
- Colócalas en `public/images/`

## 📄 PASO 7: Agrega tu CV en PDF (opcional)

1. Exporta tu CV como PDF
2. Nómbralo: `cv-tu-nombre.pdf`
3. Colócalo en la carpeta `public/`
4. Actualiza en `data.js`:
```javascript
cvPdfUrl: "/cv-tu-nombre.pdf"
```

Si no quieres el botón de descarga, déjalo vacío:
```javascript
cvPdfUrl: ""
```

## 🎨 PASO 8: Personaliza los colores (opcional)

Si quieres cambiar la paleta de colores, edita `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Cambia estos valores hexadecimales
    500: '#b08d59',  // Color principal
    600: '#9a7449',  // Color hover
    // etc...
  }
}
```

Usa herramientas como:
- [Coolors.co](https://coolors.co) para generar paletas
- [Tailwind Color Generator](https://uicolors.app) para generar escalas

## 🖋️ PASO 9: Cambia las fuentes (opcional)

Para cambiar las fuentes tipográficas:

1. Ve a [Google Fonts](https://fonts.google.com)
2. Elige tus fuentes
3. Copia el link y pégalo en `index.html`
4. Actualiza `tailwind.config.js`:

```javascript
fontFamily: {
  serif: ['Tu Fuente Serif', 'Georgia', 'serif'],
  sans: ['Tu Fuente Sans', 'system-ui', 'sans-serif'],
}
```

## ✅ Checklist Final

Antes de publicar, verifica:

- [ ] Todos tus datos personales están actualizados
- [ ] Los enlaces de redes sociales son correctos
- [ ] Las URLs de proyectos funcionan
- [ ] Las imágenes cargan correctamente
- [ ] El CV PDF está en la carpeta public/ (si lo usas)
- [ ] Los meta tags en `index.html` están personalizados
- [ ] Has probado el sitio en mobile y desktop

## 🚀 Desplegar tu Sitio

Una vez personalizado, sigue estas instrucciones del README:

```bash
# 1. Compila para producción
npm run build

# 2. Despliega en Vercel (más fácil)
npm install -g vercel
vercel

# O sube la carpeta 'dist/' a:
# - Netlify
# - GitHub Pages
# - Firebase
# - Cualquier hosting estático
```

## 🆘 ¿Necesitas Ayuda?

Si algo no funciona:
1. Revisa que `data.js` no tenga errores de sintaxis
2. Abre la consola del navegador (F12) para ver errores
3. Asegúrate de haber guardado todos los archivos
4. Reinicia el servidor: Ctrl+C y luego `npm run dev`

---

¡Éxito con tu currículum online! 🎉
