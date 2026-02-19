# 📄 Currículum Online Personal

Un currículum online moderno, minimalista y completamente responsive construido con React, Vite y Tailwind CSS. Diseñado para ser fácilmente personalizable y desplegable como sitio estático.

## ✨ Características

- **Diseño Moderno y Minimalista**: Estética editorial con tipografía refinada y espaciado generoso
- **Completamente Responsive**: Optimizado para mobile, tablet y desktop
- **Fácil de Personalizar**: Todos los datos centralizados en un solo archivo (`src/data.js`)
- **Animaciones Suaves**: Transiciones y efectos que mejoran la experiencia del usuario
- **SEO Optimizado**: Meta tags configurados para mejor posicionamiento
- **Sin Backend**: Sitio completamente estático, fácil de desplegar
- **Navegación Intuitiva**: Scroll suave entre secciones
- **Formulario de Contacto**: Integración con cliente de email

## 🎨 Secciones Incluidas

1. **Hero/Presentación**: Nombre, título profesional y llamada a la acción
2. **Sobre mí**: Descripción profesional y destacados
3. **Experiencia**: Timeline de experiencia laboral con logros
4. **Educación**: Formación académica
5. **Proyectos**: Portfolio de proyectos destacados con imágenes
6. **Habilidades**: Tecnologías organizadas por categorías
7. **Contacto**: Información de contacto y formulario
8. **Footer**: Enlaces y copyright

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 16+ instalado
- npm o yarn

### Instalación

1. **Clona o descarga el proyecto**
   ```bash
   cd curriculum-online
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Personaliza tu información**
   Edita el archivo `src/data.js` con tus datos personales:
   - Información personal (nombre, email, teléfono, etc.)
   - Descripción "Sobre mí"
   - Experiencia laboral
   - Educación
   - Proyectos
   - Habilidades técnicas
   - Enlaces de redes sociales

4. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

5. **Abre en tu navegador**
   Ve a `http://localhost:5173`

## 🛠️ Comandos Disponibles

```bash
# Desarrollo local con hot reload
npm run dev

# Compilar para producción
npm run build

# Vista previa de la versión de producción
npm run preview
```

## 📝 Personalización

### Editar Contenido

Todo el contenido del sitio está centralizado en `src/data.js`. Simplemente edita este archivo para cambiar:

- Información personal y de contacto
- Descripción profesional
- Lista de experiencias laborales
- Proyectos destacados
- Habilidades técnicas
- Educación

### Cambiar Colores

Los colores están definidos en `tailwind.config.js`. Puedes personalizar la paleta de colores modificando las secciones `primary` y `accent`.

### Modificar Tipografía

Las fuentes se cargan desde Google Fonts en `index.html`. Actualmente usa:
- **Cormorant Garamond** (serif) para títulos
- **Karla** (sans-serif) para texto del cuerpo

Para cambiar las fuentes, modifica:
1. Los enlaces en `index.html`
2. La configuración `fontFamily` en `tailwind.config.js`

### Agregar Tu CV en PDF

1. Coloca tu archivo PDF en la carpeta `public/` (ej: `public/cv-ana-garcia.pdf`)
2. En `src/data.js`, actualiza el campo `cvPdfUrl` con la ruta correcta

## 🌐 Despliegue

Este proyecto genera un sitio estático que puede ser desplegado en cualquier servicio de hosting:

### Compilar para Producción

```bash
npm run build
```

Esto genera una carpeta `dist/` con todos los archivos estáticos listos para desplegar.

### Opciones de Despliegue

#### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

#### Netlify
1. Sube la carpeta `dist/` a Netlify
2. O conecta tu repositorio de GitHub

#### GitHub Pages
1. Instala gh-pages: `npm install gh-pages --save-dev`
2. Agrega a `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Ejecuta: `npm run deploy`

#### Otras Opciones
- **Render**: Conecta tu repo y despliega automáticamente
- **Firebase Hosting**: `firebase deploy`
- **AWS S3 + CloudFront**: Sube la carpeta `dist/`

## 📱 Responsive Design

El sitio está optimizado para todas las pantallas:
- 📱 Mobile: 320px - 768px
- 📱 Tablet: 768px - 1024px
- 💻 Desktop: 1024px+

## 🎨 Paleta de Colores

### Colores Principales (Primary)
- Beige claro para fondos suaves
- Tonos dorados/marrones para acentos
- Diseñados para transmitir elegancia y profesionalismo

### Colores de Acento (Accent)
- Grises azulados para contraste sutil
- Usado en elementos secundarios

## 🔧 Tecnologías Utilizadas

- **React 18**: Biblioteca de interfaz de usuario
- **Vite**: Build tool ultra-rápido
- **Tailwind CSS**: Framework de CSS utility-first
- **Lucide React**: Iconos modernos y consistentes
- **Google Fonts**: Tipografías de alta calidad

## 📄 Estructura del Proyecto

```
curriculum-online/
├── public/              # Archivos estáticos (favicon, CV PDF, etc.)
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data.js         # ⭐ ARCHIVO PRINCIPAL PARA EDITAR
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Punto de entrada
│   └── index.css       # Estilos globales
├── index.html          # HTML principal
├── tailwind.config.js  # Configuración de Tailwind
├── vite.config.js      # Configuración de Vite
├── postcss.config.js   # Configuración de PostCSS
└── package.json        # Dependencias y scripts
```

## 🎯 Consejos de Personalización

1. **Imágenes de Proyectos**: Reemplaza las URLs de Unsplash en `data.js` con tus propias imágenes
2. **Links Funcionales**: Asegúrate de actualizar todos los enlaces de redes sociales y proyectos
3. **Meta Tags**: Actualiza los meta tags en `index.html` con tu información
4. **Favicon**: Reemplaza el favicon en la carpeta `public/`
5. **Analytics**: Agrega Google Analytics u otra herramienta en `index.html`

## 🐛 Solución de Problemas

### El sitio no carga
- Verifica que todas las dependencias estén instaladas: `npm install`
- Limpia la caché: `rm -rf node_modules package-lock.json` y reinstala

### Errores de compilación
- Asegúrate de usar Node.js 16 o superior
- Verifica que no haya errores de sintaxis en `data.js`

### Las imágenes no se muestran
- Verifica las URLs de las imágenes en `data.js`
- Si usas imágenes locales, colócalas en `public/` y referéncialas con rutas relativas

## 📧 Soporte

Si encuentras algún problema o tienes preguntas:
1. Revisa la documentación
2. Verifica que `data.js` esté correctamente configurado
3. Consulta los logs de la consola del navegador

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

## 🙏 Créditos

- **Imágenes**: Unsplash (imágenes de ejemplo)
- **Iconos**: Lucide React
- **Fuentes**: Google Fonts (Cormorant Garamond & Karla)

---

Hecho con ❤️ usando React, Vite y Tailwind CSS
