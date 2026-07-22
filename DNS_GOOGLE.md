# 🔧 Configuración DNS en GoDaddy para chilopro.com

## 📋 Registros DNS que necesitas en GoDaddy

Vercel te mostrará exactamente estos registros cuando hagas click en "Learn more" o "Edit". Normalmente son:

### Registros A (para chilopro.com):
```
Tipo: A
Nombre: @
Valor: 76.76.21.21
TTL: 600 segundos

Tipo: A  
Nombre: @
Valor: 76.223.126.88
TTL: 600 segundos
```

### Registro CNAME (para www.chilopro.com):
```
Tipo: CNAME
Nombre: www
Valor: cname.vercel-dns.com
TTL: 600 segundos
```

---

## ✅ Pasos en GoDaddy

### Paso 1: Acceder a DNS en GoDaddy

1. Inicia sesión en **GoDaddy.com**
2. Ve a **"My Products"** (Mis Productos)
3. Busca `chilopro.com` en la lista
4. Haz click en el botón **"DNS"** (o "Manage DNS")

### Paso 2: Eliminar registros antiguos (si existen)

**IMPORTANTE:** Antes de agregar los nuevos, elimina registros A y CNAME antiguos:

- Busca registros tipo **A** con nombre `@` que NO sean de Vercel
- Busca registros tipo **CNAME** con nombre `www` que NO sean de Vercel
- Elimínalos haciendo click en los tres puntos (...) → Delete

### Paso 3: Agregar los 2 registros A

1. Haz click en **"Add"** (Agregar)
2. Selecciona **Type: A**
3. **Name/Host:** `@` (o déjalo vacío - significa el dominio raíz)
4. **Value/Points to:** `76.76.21.21` (usa la PRIMERA IP de Vercel)
5. **TTL:** 600 segundos (o 1 hora)
6. Click en **"Save"** (Guardar)

**Repite para el segundo registro A:**
1. Click en **"Add"** de nuevo
2. **Type: A**
3. **Name:** `@`
4. **Value:** `76.223.126.88` (usa la SEGUNDA IP de Vercel)
5. **TTL:** 600 segundos
6. **Save**

### Paso 4: Agregar el registro CNAME

1. Haz click en **"Add"** (Agregar)
2. Selecciona **Type: CNAME**
3. **Name/Host:** `www`
4. **Value/Points to:** `cname.vercel-dns.com` (o el valor exacto de Vercel)
5. **TTL:** 600 segundos
6. Click en **"Save"**

### Paso 5: Verificar en GoDaddy

Tu configuración DNS debería verse así:

| Tipo  | Nombre | Valor              |
|-------|--------|--------------------|
| A     | @      | 76.76.21.21        |
| A     | @      | 76.223.126.88      |
| CNAME | www    | cname.vercel-dns.com|

---

## ⏰ Después de Guardar en GoDaddy

1. **Espera 15 minutos - 2 horas** (normalmente toma 30-60 minutos)
2. Ve a Vercel → Settings → Domains
3. Haz click en **"Refresh"** junto a `chilopro.com`
4. El estado debería cambiar de "Invalid Configuration" a **"Valid Configuration"** ✅

---

## 🔍 Verificar que Funcionó

Después de 30-60 minutos, puedes verificar:

```bash
# En terminal Mac:
nslookup chilopro.com

# O visita directamente:
https://chilopro.com
```

---

## ❓ Preguntas Frecuentes

**P: ¿Los valores que pusiste son correctos?**
R: Usa los valores EXACTOS que te muestra Vercel cuando haces click en "Learn more". Pueden variar.

**P: ¿Debo eliminar TODOS los registros?**
R: Solo elimina los registros A y CNAME que NO sean de Vercel. Deja otros tipos de registros (MX, TXT, etc.) intactos.

**P: ¿Cuánto tarda?**
R: Entre 15 minutos y 48 horas. Normalmente 30-60 minutos.

**P: ¿Necesito hacer algo más?**
R: Solo esperar. Vercel configurará SSL automáticamente cuando los DNS estén listos.

---

## ✅ Checklist

- [ ] Registros A agregados en GoDaddy (2 registros con las IPs de Vercel)
- [ ] Registro CNAME agregado en GoDaddy (www → cname.vercel-dns.com)
- [ ] Registros antiguos eliminados
- [ ] Cambios guardados en GoDaddy
- [ ] Esperado 30-60 minutos
- [ ] Click en "Refresh" en Vercel
- [ ] Estado cambia a "Valid Configuration" ✅
