# 🌐 Configuración de Dominio chilopro.com en Vercel + GoDaddy

## 📋 Paso a Paso Completo

### PASO 1: Agregar Dominio en Vercel

1. Ve a tu proyecto en Vercel: **https://vercel.com/dashboard**
2. Selecciona tu proyecto **chilopro**
3. Ve a la pestaña **"Settings"** (Configuración)
4. Click en **"Domains"** en el menú lateral
5. En el campo **"Add Domain"**, escribe:
   - `chilopro.com`
   - Click en **"Add"**
   - Luego agrega también: `www.chilopro.com`
   - Click en **"Add"** de nuevo

### PASO 2: Obtener Registros DNS de Vercel

Después de agregar el dominio, Vercel te mostrará algo como:

```
To configure chilopro.com, add these DNS records:
Type: A
Name: @
Value: 76.76.21.21

Type: A  
Name: @
Value: 76.223.126.88

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**⚠️ IMPORTANTE:** Copia estos valores exactos que Vercel te muestre (pueden variar).

### PASO 3: Configurar DNS en GoDaddy

1. Inicia sesión en **GoDaddy.com**
2. Ve a **"My Products"** (Mis Productos)
3. Busca `chilopro.com` y haz click en el botón **"DNS"** (o **"Manage DNS"**)

4. En la sección de **"Records"**, necesitas:

   **a) Configurar registros A para el dominio raíz:**
   - Si ya existe un registro A con nombre `@`, edítalo
   - Si no existe, haz click en **"Add"** → Selecciona **Type: A**
   - **Name:** `@` (o deja en blanco/déjalo vacío)
   - **Value:** `76.76.21.21` (usa la IP que te dio Vercel)
   - **TTL:** 600 segundos (o 1 hora)
   - Click en **"Save"**

   - Repite para agregar el segundo registro A:
   - **Name:** `@`
   - **Value:** `76.223.126.88` (segunda IP de Vercel)
   - **TTL:** 600 segundos
   - Click en **"Save"**

   **b) Configurar CNAME para www:**
   - Busca si existe un registro CNAME con nombre `www`
   - Si existe, edítalo. Si no, haz click en **"Add"** → **Type: CNAME**
   - **Name:** `www`
   - **Value:** `cname.vercel-dns.com` (o el valor que te dio Vercel)
   - **TTL:** 600 segundos
   - Click en **"Save"**

5. Elimina cualquier registro A o CNAME antiguo que apunte a otras IPs o dominios

### PASO 4: Esperar Propagación DNS

- Los cambios DNS pueden tardar **15 minutos a 48 horas** en propagarse
- Normalmente toma **1-2 horas**
- Puedes verificar el estado en Vercel: **Settings → Domains**

### PASO 5: Verificar en Vercel

1. Regresa a Vercel → Settings → Domains
2. Verás el estado del dominio:
   - ⏳ **"Validating"** = Aún configurando
   - ✅ **"Valid Configuration"** = ¡Funcionando!
   - ❌ **"Invalid Configuration"** = Revisa los DNS

### PASO 6: SSL Automático

Vercel configura SSL automáticamente una vez que los DNS estén configurados. En unas horas tendrás:
- ✅ `https://chilopro.com` funcionando
- ✅ `https://www.chilopro.com` funcionando

---

## 🔍 Verificación Rápida

Para verificar que los DNS se propagaron correctamente:

```bash
# Verifica la IP del dominio
dig chilopro.com

# O en terminal Mac:
nslookup chilopro.com
```

Debería mostrar las IPs de Vercel (76.76.21.21 o 76.223.126.88)

---

## ❓ Troubleshooting

### "Invalid Configuration" en Vercel
- Verifica que los registros A y CNAME estén correctos
- Asegúrate de que no haya registros A duplicados con valores incorrectos
- Espera más tiempo (a veces tarda)

### El sitio no carga después de 24 horas
- Verifica en GoDaddy que los DNS estén guardados
- Revisa que no haya registros conflictivos
- Contacta soporte de Vercel si persiste

### ¿Necesito agregar la organización en GoDaddy?
No es obligatorio para conectar el dominio. Solo es útil si gestionas el dominio para una organización legal.

---

## ✅ Checklist Final

- [ ] Dominio agregado en Vercel (chilopro.com)
- [ ] Dominio www agregado en Vercel (www.chilopro.com)
- [ ] Registros A configurados en GoDaddy (2 registros A con las IPs de Vercel)
- [ ] Registro CNAME configurado en GoDaddy (www → cname.vercel-dns.com)
- [ ] Estado "Valid Configuration" en Vercel
- [ ] Sitio accesible en https://chilopro.com

---

**¿Necesitas ayuda?** La documentación oficial: https://vercel.com/docs/concepts/projects/domains
