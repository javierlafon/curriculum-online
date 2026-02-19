# 📸 Guía: Cómo Agregar Tu Foto de Perfil

## ✅ Ya está configurado

He agregado un espacio para tu foto de perfil en la sección **"Sobre mí"**. Ahora solo necesitas seguir estos pasos:

---

## 📁 Paso 1: Preparar tu foto

### Recomendaciones:
- ✅ **Formato**: JPG o PNG
- ✅ **Tamaño**: Entre 500KB - 1MB (no muy pesada)
- ✅ **Dimensiones**: Mínimo 600x600px (cuadrada o vertical)
- ✅ **Calidad**: Profesional, bien iluminada
- ✅ **Fondo**: Preferible neutro o desenfocado

### Herramientas para optimizar tu foto:
- [TinyPNG](https://tinypng.com) - Comprimir sin perder calidad
- [Remove.bg](https://remove.bg) - Quitar fondo si quieres
- [Squoosh](https://squoosh.app) - Redimensionar y optimizar

---

## 📂 Paso 2: Colocar tu foto en el proyecto

### Opción A: Foto Local (Recomendado)

1. **Coloca tu foto** en la carpeta `public/`:
   ```
   curriculum-online/
   └── public/
       └── perfil.jpg    ← Aquí va tu foto
   ```

2. **Nombra tu archivo**:
   - `perfil.jpg` (si es JPG)
   - `perfil.png` (si es PNG)

3. **¡Listo!** La foto ya está configurada en `About.jsx`:
   ```jsx
   <img src="/perfil.jpg" alt="Foto de perfil" />
   ```

### Opción B: Usar URL externa (Imgur, Cloudinary, etc.)

1. **Sube tu foto** a un servicio de hosting:
   - [Imgur](https://imgur.com) - Gratis, fácil
   - [Cloudinary](https://cloudinary.com) - Profesional
   - [ImgBB](https://imgbb.com) - Simple

2. **Copia la URL directa** de la imagen

3. **Edita** `src/components/About.jsx` línea ~35:
   ```jsx
   <img 
     src="https://tu-url-aqui.com/tu-foto.jpg"
     alt="Foto de perfil"
   />
   ```

---

## 🎨 Ubicación de la Foto

Tu foto aparecerá en la **sección "Sobre mí"**, con:
- ✨ Borde redondeado elegante
- ✨ Efecto de brillo azul (glow)
- ✨ Gradiente oscuro en la parte inferior
- ✨ Animación al cargar

---

## 🖼️ Otras Ubicaciones Opcionales

### 📍 Opción 2: Foto en el Hero (inicio)

Si prefieres tu foto al principio, puedo modificar el componente `Hero.jsx` para incluirla arriba con tu nombre.

### 📍 Opción 3: Foto circular pequeña

Si quieres una foto más pequeña y circular (estilo avatar), puedo ajustar el diseño.

---

## 🔧 Personalizar el Estilo de la Foto

Si quieres cambiar cómo se ve tu foto, edita `src/components/About.jsx`:

### Foto circular en lugar de rectangular:
```jsx
<div className="relative h-80 rounded-full overflow-hidden shadow-2xl">
  <img 
    src="/perfil.jpg"
    alt="Foto de perfil"
    className="w-full h-full object-cover"
  />
</div>
```

### Cambiar el tamaño:
```jsx
<div className="relative h-96 rounded-2xl ...">  {/* h-96 en lugar de h-80 */}
```

### Quitar el efecto de brillo:
Elimina estas líneas (~47-48):
```jsx
{/* Decorative border */}
<div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl -z-10 opacity-50 blur-lg"></div>
```

---

## ✅ Checklist Rápido

- [ ] Tengo una foto profesional lista
- [ ] La foto está optimizada (menos de 1MB)
- [ ] Coloqué la foto en `public/perfil.jpg`
- [ ] Ejecuté `npm run dev` para ver los cambios
- [ ] La foto se ve bien en mobile y desktop

---

## 🆘 Solución de Problemas

### ❌ La foto no aparece
1. Verifica que el archivo esté en `public/perfil.jpg`
2. Revisa el nombre del archivo (sensible a mayúsculas/minúsculas)
3. Recarga el navegador con Ctrl + Shift + R

### ❌ La foto se ve distorsionada
- Usa `object-cover` para mantener proporciones
- Asegúrate de que la foto sea al menos 600x600px

### ❌ La foto pesa mucho y tarda en cargar
- Comprime con [TinyPNG](https://tinypng.com)
- Usa formato JPG en lugar de PNG
- Redimensiona a máximo 1000x1000px

---

## 💡 Tips Profesionales

### Para la foto:
1. 📷 **Iluminación natural** (cerca de una ventana)
2. 👔 **Vestimenta profesional** pero cómoda
3. 😊 **Sonrisa natural** (no forzada)
4. 🎯 **Mirada a la cámara** (genera confianza)
5. 📐 **Encuadre**: de los hombros hacia arriba

### Fondos recomendados:
- ✅ Fondo liso (blanco, gris, azul)
- ✅ Espacio de trabajo limpio
- ✅ Exterior desenfocado
- ❌ Evitar fondos desordenados
- ❌ Evitar fotos casuales/sociales

---

## 🎨 Ejemplo de Código Completo

Así se ve la sección con tu foto en `About.jsx`:

```jsx
{/* Profile Photo */}
<div className="relative mx-auto max-w-sm animate-slide-in">
  <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
    <img 
      src="/perfil.jpg"
      alt="Foto de perfil"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-accent-900/80 via-transparent to-transparent"></div>
  </div>
  {/* Decorative border */}
  <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl -z-10 opacity-50 blur-lg"></div>
</div>
```

---

## 📱 Vista en Diferentes Dispositivos

Tu foto se verá:
- 📱 **Mobile**: Centrada arriba de los destacados
- 💻 **Desktop**: A la derecha del texto "Sobre mí"
- 📊 **Tablet**: Adaptada automáticamente

---

## 🚀 Resultado Final

Una vez agregues tu foto, la sección "Sobre mí" mostrará:
1. Tu descripción (izquierda)
2. Tu foto profesional (derecha arriba) ← **NUEVO**
3. Tus destacados (derecha abajo)

Todo con animaciones suaves y diseño elegante.

---

**¿Prefieres la foto en otra ubicación?** ¡Avísame y la muevo! 🎨
