# 🎨 Currículum Online Junior - Versión Oscura

## ✨ Cambios Realizados

### 🎨 Diseño Visual
- **Paleta de colores oscura y masculina**:
  - Fondo principal: Gris carbón muy oscuro (#0a0f1a)
  - Fondo de secciones: Grises oscuros alternados
  - Color primario: Azul slate profesional (#5a7aa8)
  - Acentos: Tonos azules y grises
  
- **Tema completamente oscuro** en todos los componentes
- **Contraste alto** para mejor legibilidad
- **Bordes sutiles** para definir secciones sin ser intrusivos

### 📝 Contenido Simplificado

#### ✅ Perfil Junior Friendly
- Experiencia adaptada para desarrollador junior/entry-level
- Énfasis en aprendizaje autodidacta y proyectos personales
- Tono más humilde pero entusiasta
- Proyectos más realistas para nivel junior

#### 🗑️ Sección Eliminada
- **Skills/Habilidades técnicas**: Removida completamente
  - Las tecnologías ahora se muestran solo en experiencia y proyectos
  - Enfoque más práctico que teórico

#### ✂️ Simplificaciones
- **Experiencia profesional**: Diseño más simple y limpio
  - Sin timeline visual complejo
  - Sin logros detallados con bullets
  - Descripción directa con tecnologías usadas
  
- **Contacto**: Solo información esencial
  - Eliminado el formulario de envío
  - Cards de información de contacto
  - Botones de redes sociales
  - CTA simple de email

### 🎯 Estructura Final

```
✅ Hero (Presentación)
✅ Sobre mí
✅ Experiencia (simplificada)
✅ Educación
✅ Proyectos
❌ Skills (eliminada)
✅ Contacto (sin formulario)
✅ Footer
```

### 🔧 Cambios Técnicos

- **Paleta de colores** actualizada en `tailwind.config.js`
- **Componentes** actualizados con tema oscuro:
  - Header con fondo transparente/oscuro
  - Cards con fondo gris oscuro y bordes sutiles
  - Textos en blanco/gris claro para contraste
  - Hover effects con colores primarios

- **Datos de ejemplo** para perfil junior en `data.js`:
  - Freelance y proyectos personales
  - Bootcamp y autoaprendizaje
  - Proyectos más modestos pero bien ejecutados
  - Sin años de experiencia senior

### 💡 Personalización Rápida

Edita `src/data.js` con tu información:

```javascript
export const personalInfo = {
  name: "Tu Nombre",           // ← Cambia aquí
  title: "Desarrollador Web Junior",
  email: "tu@email.com",
  // ... resto de datos
};
```

### 🎨 Paleta de Colores

**Oscuros (Backgrounds)**
- `#0a0f1a` - Negro azulado (body)
- `#111827` - Gris muy oscuro (footer)
- `#1f2937` - Gris oscuro (secciones)
- `#374151` - Gris medio oscuro (cards)

**Primarios (Acentos)**
- `#5a7aa8` - Azul slate (botones, links)
- `#47628c` - Azul slate oscuro (hover)
- `#7a96bf` - Azul claro (highlights)

**Texto**
- `#ffffff` - Blanco (títulos)
- `#d1d5db` - Gris claro (texto body)
- `#9ca3af` - Gris medio (texto secundario)

### 📦 Contenido del Paquete

```
curriculum-online/
├── src/
│   ├── components/
│   │   ├── Header.jsx       (✓ tema oscuro)
│   │   ├── Hero.jsx         (✓ tema oscuro)
│   │   ├── About.jsx        (✓ tema oscuro)
│   │   ├── Experience.jsx   (✓ simplificado + oscuro)
│   │   ├── Education.jsx    (✓ tema oscuro)
│   │   ├── Projects.jsx     (✓ tema oscuro)
│   │   ├── Contact.jsx      (✓ sin formulario + oscuro)
│   │   └── Footer.jsx       (✓ tema oscuro)
│   ├── data.js              (✓ contenido junior)
│   ├── App.jsx              (✓ sin Skills)
│   └── index.css            (✓ estilos oscuros)
├── tailwind.config.js       (✓ paleta oscura)
└── index.html               (✓ meta tags actualizados)
```

### 🚀 Inicio Rápido

```bash
# 1. Descomprimir
unzip curriculum-online-junior-dark.zip
cd curriculum-online

# 2. Instalar
npm install

# 3. Personalizar
# Edita src/data.js con tu información

# 4. Ejecutar
npm run dev
# Abre http://localhost:5173

# 5. Compilar
npm run build
```

### 🎯 Ventajas del Tema Oscuro

✅ **Menos cansancio visual** al revisar
✅ **Aspecto más moderno y profesional**
✅ **Mejor para mostrar proyectos** (las imágenes destacan más)
✅ **Distintivo** - no es el típico portfolio blanco
✅ **Enfoque masculino** sin ser agresivo

### 📱 Responsive

- ✅ Mobile optimizado
- ✅ Tablet friendly
- ✅ Desktop pulido
- ✅ Navegación adaptativa

### ⚡ Performance

- ✅ Sin imágenes pesadas
- ✅ Fuentes optimizadas de Google
- ✅ CSS minimal con Tailwind
- ✅ Animaciones suaves con CSS puro

---

## 🎨 Comparación Rápida

| Característica | Versión Original | Versión Junior Dark |
|----------------|------------------|---------------------|
| Tema | Claro (beige/dorado) | Oscuro (gris/azul) |
| Experiencia | Senior (5+ años) | Junior (1-2 años) |
| Sección Skills | ✅ Incluida | ❌ Eliminada |
| Formulario Contacto | ✅ Incluido | ❌ Eliminado |
| Timeline Experiencia | ✅ Complejo | ✅ Simple |
| Paleta | Cálida/femenina | Fría/masculina |
| Logros detallados | ✅ Muchos bullets | ❌ Descripción simple |

---

## 💼 Ideal Para

- 👨‍💻 Desarrolladores junior buscando primer empleo
- 🎓 Recién graduados de bootcamps
- 🚀 Autodidactas con proyectos personales
- 💡 Desarrolladores cambiando de carrera
- 🌱 Perfiles en crecimiento

---

**¡Listo para personalizar y desplegar!** 🚀
