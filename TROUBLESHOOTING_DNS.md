# 🔍 Troubleshooting DNS - chilopro.com no funciona

## ❓ Diagnóstico

### 1. ¿Qué estado ves en Vercel ahora?

Ve a **Vercel → Settings → Domains** y dime:
- ¿`chilopro.com` todavía dice "Invalid Configuration"?
- ¿O cambió pero el sitio no carga?

---

## 🔧 Soluciones Comunes

### Problema 1: DNS aún no propagados

**Síntoma:** "Invalid Configuration" en Vercel después de 1 hora

**Solución:**
1. Verifica en GoDaddy que los cambios estén guardados:
   - A: `@` → `216.198.79.1`
   - CNAME: `www` → `fa9c87c26f3d31ef.vercel-dns-017.com.`

2. Haz click en **"Refresh"** en Vercel varias veces

3. Espera más tiempo (puede tardar hasta 48 horas)

---

### Problema 2: Registros incorrectos en GoDaddy

**Síntoma:** Los valores no coinciden con Vercel

**Verifica:**
1. Ve a GoDaddy → DNS
2. Confirma que tienes EXACTAMENTE:
   - Tipo A, Nombre `@`, Datos `216.198.79.1`
   - Tipo CNAME, Nombre `www`, Datos `fa9c87c26f3d31ef.vercel-dns-017.com.`

3. Si hay registros A adicionales con `@`, elimínalos (debe haber SOLO UNO)

---

### Problema 3: El sitio carga pero da error

**Síntoma:** El dominio carga pero muestra error o página en blanco

**Solución:**
1. Limpia la caché del navegador (Ctrl+Shift+R o Cmd+Shift+R)
2. Prueba en modo incógnito
3. Verifica que el deploy en Vercel esté en "Ready"

---

### Problema 4: Solo funciona www pero no el dominio raíz

**Síntoma:** `www.chilopro.com` funciona pero `chilopro.com` no

**Solución:**
- Verifica que el registro A con nombre `@` esté correcto
- Asegúrate de que no haya conflictos con otros registros A

---

## 🧪 Verificación Rápida

Abre una terminal y ejecuta:

```bash
# Verificar que los DNS están configurados
nslookup chilopro.com

# O
dig chilopro.com
```

**Debería mostrar:** `216.198.79.1` o una IP de Vercel

---

## 📋 Checklist de Verificación

- [ ] Registro A configurado: `@` → `216.198.79.1` en GoDaddy
- [ ] Registro CNAME configurado: `www` → `fa9c87c26f3d31ef.vercel-dns-017.com.` en GoDaddy
- [ ] Cambios guardados en GoDaddy
- [ ] Esperado más de 30 minutos después de guardar
- [ ] Click en "Refresh" en Vercel múltiples veces
- [ ] Verificado que el deploy en Vercel está "Ready"

---

## 💬 Dime:

1. **¿Qué ves en Vercel ahora?** (Invalid Configuration / Valid Configuration)
2. **¿Cuánto tiempo pasó** desde que guardaste los cambios en GoDaddy?
3. **¿Puedes verificar** en GoDaddy que los registros estén guardados correctamente?
4. **¿Qué mensaje de error ves** si intentas abrir chilopro.com?

Con esta información podré ayudarte mejor.
