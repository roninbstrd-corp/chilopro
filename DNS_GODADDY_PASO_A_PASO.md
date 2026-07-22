# 🔧 Configuración DNS en GoDaddy - Paso a Paso ESPECÍFICO

## 🔴 Lo que Tienes Actualmente (INCORRECTO):

```
Tipo    Nombre    Datos
A       @         WebsiteBuilder Site    ← ❌ ESTE ES EL PROBLEMA
CNAME   www       chilopro.com.         ← ❌ ESTE TAMBIÉN
```

## ✅ Lo que Necesitas (CORRECTO):

```
Tipo    Nombre    Datos
A       @         76.76.21.21           ← ✅ Primera IP de Vercel
A       @         76.223.126.88         ← ✅ Segunda IP de Vercel
CNAME   www       cname.vercel-dns.com  ← ✅ Debe apuntar a Vercel
```

**⚠️ IMPORTANTE:** Primero obtén las IPs exactas en Vercel:
1. Ve a Vercel → Settings → Domains
2. Click en "Learn more" junto a `chilopro.com`
3. Copia las 2 IPs exactas que te muestra

---

## 📝 PASOS EXACTOS EN GODADDY:

### Paso 1: Editar el Registro A Existente

1. En la tabla de DNS, encuentra la fila con:
   - Tipo: `a`
   - Nombre: `@`
   - Datos: `WebsiteBuilder Site`

2. Haz click en **"Editar"** (o el ícono de editar)

3. Cambia el campo **"Datos"** de `WebsiteBuilder Site` a la **primera IP de Vercel** (ej: `76.76.21.21`)

4. Deja **TTL: 1 Hora**

5. Click en **"Guardar"** (o "Save")

### Paso 2: Agregar el Segundo Registro A

1. Haz click en **"Agrega un registro nuevo"** (botón arriba de la tabla)

2. Selecciona **Tipo: A**

3. **Nombre/Host:** `@`

4. **Datos/Points to:** La **segunda IP de Vercel** (ej: `76.223.126.88`)

5. **TTL:** 1 Hora

6. Click en **"Guardar"**

### Paso 3: Editar el CNAME de www

1. En la tabla, encuentra la fila con:
   - Tipo: `cname`
   - Nombre: `www`
   - Datos: `chilopro.com.`

2. Haz click en **"Editar"**

3. Cambia el campo **"Datos"** de `chilopro.com.` a `cname.vercel-dns.com`

4. Click en **"Guardar"**

---

## ✅ Resultado Final en GoDaddy:

Después de hacer estos cambios, tu tabla debería verse así:

```
Tipo    Nombre    Datos
A       @         76.76.21.21           ← ✅ Primera IP de Vercel
A       @         76.223.126.88         ← ✅ Segunda IP de Vercel
CNAME   www       cname.vercel-dns.com  ← ✅ Apunta a Vercel
```

**Los otros registros (NS, SOA, TXT, etc.) NO los toques.**

---

## ⏰ Después de Guardar:

1. **Espera 30-60 minutos** para la propagación DNS

2. Ve a **Vercel → Settings → Domains**

3. Haz click en **"Refresh"** junto a `chilopro.com`

4. El estado debería cambiar de "Invalid Configuration" a **"Valid Configuration"** ✅

---

## ❓ Preguntas Frecuentes

**P: ¿Puedo eliminar el registro A en lugar de editarlo?**
R: Sí, si puedes eliminarlo, hazlo y luego agrega los 2 registros A nuevos.

**P: ¿Los valores 76.76.21.21 son correctos?**
R: Usa los valores EXACTOS que te muestra Vercel. Pueden ser diferentes.

**P: ¿Qué pasa con los registros NS, SOA, TXT?**
R: NO los toques. Solo modifica el A y el CNAME de www.

**P: ¿Cuánto tarda?**
R: 30-60 minutos normalmente. Puede tardar hasta 48 horas máximo.

---

## ✅ Checklist Final:

- [ ] Obtuve las IPs exactas de Vercel (click en "Learn more")
- [ ] Edité el registro A que decía "WebsiteBuilder Site"
- [ ] Agregué el segundo registro A con la segunda IP
- [ ] Edité el CNAME de www de `chilopro.com.` a `cname.vercel-dns.com`
- [ ] Guardé todos los cambios en GoDaddy
- [ ] Esperé 30-60 minutos
- [ ] Hice "Refresh" en Vercel
- [ ] Estado cambió a "Valid Configuration" ✅
