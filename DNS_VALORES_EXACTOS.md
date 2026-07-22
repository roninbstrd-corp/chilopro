# ✅ Configuración DNS - Valores EXACTOS de Vercel

## 📋 Registros DNS que Necesitas Configurar

Vercel te está pidiendo estos valores EXACTOS:

### Para chilopro.com:
```
Tipo:    A
Nombre:  @
Valor:   216.198.79.1
```

### Para www.chilopro.com:
```
Tipo:    CNAME
Nombre:  www
Valor:   fa9c87c26f3d31ef.vercel-dns-017.com.
```

---

## 🔧 Pasos en GoDaddy (CON ESTOS VALORES EXACTOS)

### PASO 1: Editar el Registro A

1. En la tabla de DNS de GoDaddy, encuentra:
   - Tipo: `a`
   - Nombre: `@`
   - Datos: `WebsiteBuilder Site`

2. Haz click en **"Editar"**

3. Cambia **"Datos"** de `WebsiteBuilder Site` a: **`216.198.79.1`**

4. Click en **"Guardar"**

### PASO 2: Editar el CNAME de www

1. En la tabla, encuentra:
   - Tipo: `cname`
   - Nombre: `www`
   - Datos: `chilopro.com.`

2. Haz click en **"Editar"**

3. Cambia **"Datos"** de `chilopro.com.` a: **`fa9c87c26f3d31ef.vercel-dns-017.com.`**

4. Click en **"Guardar"**

---

## ✅ Verificación

Después de guardar, tu configuración en GoDaddy debe verse así:

| Tipo  | Nombre | Datos                                    |
|-------|--------|------------------------------------------|
| A     | @      | 216.198.79.1                             |
| CNAME | www    | fa9c87c26f3d31ef.vercel-dns-017.com.    |

---

## ⏰ Siguiente Paso

1. **Espera 30-60 minutos** (propagación DNS)

2. Ve a **Vercel → Settings → Domains**

3. Haz click en **"Refresh"** junto a cada dominio

4. El estado debe cambiar a **"Valid Configuration"** ✅

---

## 🌐 URLs que Funcionarán

Una vez configurado correctamente:
- ✅ `https://chilopro.com` 
- ✅ `https://www.chilopro.com`
- ✅ `https://chilopro.vercel.app` (ya funciona)

---

**¡Listo!** Con estos valores exactos debería funcionar perfectamente.
