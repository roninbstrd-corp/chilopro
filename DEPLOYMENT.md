# 🚀 Deployment de ChiloPro a chilopro.com

## Opción 1: Vercel (Recomendado para Next.js)

### Paso 1: Crear cuenta en Vercel
1. Ve a: **https://vercel.com**
2. Inicia sesión con tu cuenta de GitHub
3. Autoriza a Vercel a acceder a tus repositorios

### Paso 2: Importar Proyecto
1. En Vercel, haz click en **"Add New Project"**
2. Selecciona el repositorio: `roninbstrd-corp/chilopro`
3. Vercel detectará automáticamente que es Next.js
4. Configuración automática (no cambies nada)
5. Click en **"Deploy"**

### Paso 3: Conectar Dominio chilopro.com (GoDaddy)
1. En el dashboard de tu proyecto en Vercel
2. Ve a **Settings** → **Domains**
3. Agrega `chilopro.com` y `www.chilopro.com`
4. Vercel te dará los siguientes registros DNS a configurar en GoDaddy:

**Registros DNS en GoDaddy:**

| Tipo | Nombre | Valor |
|------|--------|-------|
| A | @ | 76.76.21.21 |
| A | @ | 76.223.126.88 |
| CNAME | www | cname.vercel-dns.com |

### Paso 4: Configurar DNS en GoDaddy
1. Inicia sesión en **GoDaddy.com**
2. Ve a **My Products** → **DNS** → Busca `chilopro.com`
3. Agrega/modifica los registros A y CNAME según lo que te dio Vercel
4. Guarda los cambios

**Espera 24-48 horas** para que los DNS se propaguen.

### Paso 5: Verificar SSL
Vercel configura SSL automáticamente una vez que los DNS estén configurados.

---

## Opción 2: Netlify (Alternativa)

1. Ve a: **https://app.netlify.com**
2. **Add new site** → **Import an existing project**
3. Conecta con GitHub y selecciona `roninbstrd-corp/chilopro`
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. En **Domain settings**, agrega `chilopro.com`
6. Netlify te dará los registros DNS para GoDaddy

---

## Opción 3: GitHub Pages (No recomendado para Next.js)

GitHub Pages solo funciona con sitios estáticos. Para Next.js necesitarías usar:
- Export estático (pierdes funcionalidades de servidor)
- GitHub Actions con build automático

**No recomendado** porque perderías las API routes y funcionalidades del servidor.

---

## ✅ Checklist de Deployment

- [ ] Proyecto desplegado en Vercel/Netlify
- [ ] Dominio `chilopro.com` agregado en la plataforma
- [ ] DNS configurados en GoDaddy
- [ ] SSL certificado automáticamente
- [ ] Sitio accesible en `https://chilopro.com`

---

## 🔧 Variables de Entorno (si las necesitas)

Si agregas variables de entorno más adelante:
1. Ve a **Settings** → **Environment Variables** en Vercel
2. Agrega las variables necesarias
3. Redeploy el proyecto

---

## 📝 Notas Importantes

- Los cambios en `main` se despliegan automáticamente
- Los datos en `data/storage/` se reinician en cada deploy (usa base de datos en producción)
- El usuario admin por defecto existe en `data/usuarios/usuarios.json`

---

**¿Necesitas ayuda?** Consulta la documentación de Vercel: https://vercel.com/docs
