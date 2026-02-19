# 🚀 Guía de Despliegue

Esta guía te muestra cómo publicar tu currículum online en diferentes plataformas de hosting gratuitas y de pago.

## 📋 Preparación

Antes de desplegar, asegúrate de:

1. **Compilar el proyecto**
   ```bash
   npm run build
   ```
   Esto crea una carpeta `dist/` con los archivos optimizados.

2. **Probar la versión de producción localmente**
   ```bash
   npm run preview
   ```
   Abre `http://localhost:4173` y verifica que todo funcione.

---

## 🟢 Vercel (Recomendado - Más Fácil)

### Opción 1: Desde la terminal

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel

# Para producción
vercel --prod
```

### Opción 2: Desde GitHub

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Inicia sesión con GitHub
4. Click en "New Project"
5. Importa tu repositorio
6. Click en "Deploy"

**Ventajas:**
- ✅ Gratis para proyectos personales
- ✅ Deploy automático con cada push
- ✅ HTTPS automático
- ✅ Dominio personalizado gratis

---

## 🔵 Netlify

### Opción 1: Arrastrar y soltar

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta `dist/` a la página
3. ¡Listo!

### Opción 2: Desde GitHub

1. Sube tu código a GitHub
2. En Netlify, click "New site from Git"
3. Conecta tu repositorio
4. Configuración:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

### Opción 3: Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Desplegar
netlify deploy

# Para producción
netlify deploy --prod
```

**Ventajas:**
- ✅ Gratis con límites generosos
- ✅ Deploy automático
- ✅ HTTPS automático
- ✅ Formularios nativos

---

## 🟣 GitHub Pages

### Configuración

1. **Instalar gh-pages**
   ```bash
   npm install gh-pages --save-dev
   ```

2. **Actualizar package.json**
   Agrega estos scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://tu-usuario.github.io/nombre-repo"
   }
   ```

3. **Actualizar vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/nombre-repo/', // ← Nombre de tu repositorio
   })
   ```

4. **Desplegar**
   ```bash
   npm run deploy
   ```

5. **Configurar en GitHub**
   - Ve a Settings → Pages
   - Source: gh-pages branch
   - Guarda

**Ventajas:**
- ✅ Gratis
- ✅ Integrado con GitHub
- ✅ Buen control de versiones

**Desventajas:**
- ❌ Configuración más compleja
- ❌ URL incluye el nombre del repo

---

## 🟠 Firebase Hosting

### Configuración

1. **Instalar Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Iniciar sesión**
   ```bash
   firebase login
   ```

3. **Inicializar proyecto**
   ```bash
   firebase init hosting
   ```
   
   Configuración:
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub auto-deploy: `No` (o `Yes` si quieres)

4. **Compilar y desplegar**
   ```bash
   npm run build
   firebase deploy
   ```

**Ventajas:**
- ✅ Gratis con límites generosos
- ✅ CDN global de Google
- ✅ HTTPS automático
- ✅ Muy rápido

---

## 🔴 Render

1. Sube tu código a GitHub
2. Ve a [render.com](https://render.com)
3. Click "New Static Site"
4. Conecta tu repositorio
5. Configuración:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Create Static Site"

**Ventajas:**
- ✅ Gratis
- ✅ Deploy automático
- ✅ HTTPS automático

---

## ⚫ Hostinger / Hosting Tradicional

Si tienes hosting compartido tradicional:

1. **Compilar el proyecto**
   ```bash
   npm run build
   ```

2. **Subir archivos**
   - Conecta por FTP/SFTP
   - Sube TODO el contenido de la carpeta `dist/`
   - Colócalo en `public_html/` o similar

3. **Configurar dominio**
   - Asegúrate de apuntar a la carpeta correcta
   - Configura HTTPS en el panel de control

**Ventajas:**
- ✅ Control total
- ✅ Puedes usar tu dominio propio

**Desventajas:**
- ❌ No hay deploy automático
- ❌ Tienes que subir archivos manualmente

---

## 🌐 Dominio Personalizado

### Comprar un dominio

Proveedores recomendados:
- [Namecheap](https://namecheap.com) - ~$10/año
- [Google Domains](https://domains.google) - ~$12/año
- [Cloudflare](https://cloudflare.com) - ~$9/año
- [GoDaddy](https://godaddy.com) - Varía

### Configurar dominio en Vercel

1. En Vercel, ve a tu proyecto
2. Settings → Domains
3. Agrega tu dominio
4. Sigue las instrucciones para actualizar DNS

### Configurar dominio en Netlify

1. En Netlify, ve a tu sitio
2. Domain settings → Add custom domain
3. Actualiza los registros DNS en tu proveedor

### Registros DNS típicos

Para Vercel:
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

Para Netlify:
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: tu-sitio.netlify.app
```

---

## 🔒 HTTPS / SSL

Todas las plataformas modernas incluyen HTTPS automáticamente:
- ✅ Vercel: Automático
- ✅ Netlify: Automático
- ✅ GitHub Pages: Automático
- ✅ Firebase: Automático
- ✅ Render: Automático

Para hosting tradicional, usa Let's Encrypt (usualmente gratis en el panel de control).

---

## 📊 Analytics (Opcional)

### Google Analytics

1. Crea una cuenta en [analytics.google.com](https://analytics.google.com)
2. Obtén tu ID de medición (G-XXXXXXXXXX)
3. Agrega en `index.html` antes de `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Vercel Analytics

1. En tu proyecto de Vercel
2. Analytics → Enable
3. ¡Ya está! Es automático

---

## ✅ Checklist Post-Despliegue

Después de desplegar, verifica:

- [ ] El sitio carga correctamente
- [ ] Todas las secciones son visibles
- [ ] Los enlaces funcionan (redes sociales, proyectos)
- [ ] Las imágenes cargan
- [ ] El sitio es responsive (prueba en mobile)
- [ ] El formulario de contacto abre el email
- [ ] El botón de descarga de CV funciona
- [ ] HTTPS está activo (candado verde)
- [ ] Los meta tags de SEO están presentes
- [ ] El sitio carga rápido (<3 segundos)

---

## 🐛 Solución de Problemas

### El sitio muestra página en blanco
- Verifica que `base` en `vite.config.js` sea correcto
- Revisa la consola del navegador (F12) para ver errores
- Asegúrate de haber compilado con `npm run build`

### Las imágenes no cargan
- Verifica las URLs en `data.js`
- Si usas imágenes locales, deben estar en `public/`
- Las rutas deben empezar con `/` (ej: `/images/foto.jpg`)

### El CSS no se aplica
- Limpia caché del navegador (Ctrl + Shift + R)
- Verifica que Tailwind esté compilando correctamente
- Revisa que `postcss.config.js` existe

### 404 en rutas
- Configura el servidor para redirigir todo a `index.html`
- En Netlify: crea `public/_redirects`:
  ```
  /*    /index.html   200
  ```

---

## 🚀 Mejoras Post-Despliegue

1. **Comprime imágenes**: Usa [TinyPNG](https://tinypng.com)
2. **Prueba velocidad**: [PageSpeed Insights](https://pagespeed.web.dev)
3. **Verifica SEO**: [Search Console](https://search.google.com/search-console)
4. **Monitorea**: Configura Google Analytics o Vercel Analytics

---

## 📧 Soporte

Si tienes problemas:
- Revisa los logs de la plataforma de despliegue
- Busca el error específico en Google
- Consulta la documentación oficial de la plataforma

---

¡Felicitaciones por desplegar tu currículum online! 🎉
