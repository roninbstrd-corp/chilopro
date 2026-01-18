# 📁 Estructura de Datos - ChiloPro

## 🔐 Credenciales de Programador

**Email:** `admin@chilopro.com`  
**Password:** `admin123`  
**Tipo:** Programador (acceso completo)

## 📂 Organización de Datos

Los datos se organizan por mes en la carpeta `storage/`:

```
data/
├── storage/
│   ├── 2024-01/          # Enero 2024
│   │   ├── gimnasios.json
│   │   └── ejercicios.json
│   ├── 2024-02/          # Febrero 2024
│   │   ├── gimnasios.json
│   │   └── ejercicios.json
│   └── ...
├── usuarios/
│   └── usuarios.json     # Base de datos de usuarios
```

## 🔧 Panel de Administración

1. Inicia sesión con las credenciales de programador
2. Ve a `/admin` en el navegador
3. Puedes crear, editar y eliminar gimnasios y ejercicios
4. Los cambios se guardan automáticamente por mes

## 📝 Formato de Datos

### Gimnasios
```json
{
  "id": "gimnasios_1234567890",
  "nombre": "Nombre del Gimnasio",
  "ubicacion": "Dirección completa",
  "rating": 4.8,
  "precio": "$500/mes",
  "chiloScore": 95,
  "fechaCreacion": "2024-01-15T10:30:00.000Z"
}
```

### Ejercicios
```json
{
  "id": "ejercicios_1234567890",
  "nombre": "Nombre del Ejercicio",
  "categoria": "Pecho",
  "nivel": "Principiante",
  "fechaCreacion": "2024-01-15T10:30:00.000Z"
}
```
