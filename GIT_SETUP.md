# 🔗 Conexión con GitHub - Instrucciones

## ✅ Estado Actual

El repositorio local está configurado y listo. El commit inicial se ha creado exitosamente.

## 📤 Para hacer push a GitHub

Ejecuta estos comandos en tu terminal:

```bash
cd /Users/RoninBastard/Documents/ChiloPro
git push -u origin main
```

### Si te pide autenticación:

**Opción 1: Personal Access Token (Recomendado)**
1. Ve a: https://github.com/settings/tokens
2. Crea un nuevo token (Classic)
3. Dale permisos: `repo`
4. Cuando pida contraseña, usa el token en lugar de tu password

**Opción 2: GitHub CLI**
```bash
gh auth login
git push -u origin main
```

**Opción 3: SSH (Para el futuro)**
```bash
git remote set-url origin git@github.com:roninbstrd-corp/chilopro.git
git push -u origin main
```

## 🔄 Comandos útiles para el futuro

```bash
# Ver estado
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push

# Bajar cambios del repositorio
git pull
```

## 📝 Notas

- Los datos sensibles (`data/storage/` y `data/usuarios/`) están en `.gitignore` y NO se subirán
- El archivo `data/README.md` con credenciales SÍ se subirá (es solo documentación)
