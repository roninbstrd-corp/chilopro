# 📋 Especificaciones Detalladas - ChiloPro

## 🎯 Análisis de Búsquedas y Comportamiento del Usuario

### Búsquedas Principales Identificadas:
1. **"¿Un gym chilo?"** - Búsqueda de gimnasios modernos/cool
2. **"¿Conoces uno chilo?"** - Recomendaciones de la comunidad
3. **"¿Está chilo el tuyo?"** - Validación social
4. **Comentarios "pro"** - Búsqueda de ejercicios profesionales, técnicas avanzadas

### Insights:
- La juventud busca **autenticidad** y **estilo**
- Valor en la **comunidad** y **recomendaciones**
- Interés en contenido **profesional** y **técnico**
- Prefieren **experiencias visuales** (videos, GIFs)

---

## 🏗️ Arquitectura del Sistema

### Módulos Principales:

#### 1. **Búsqueda de Gimnasios**
```
Funcionalidades:
- Mapas integrados (Google Maps/Mapbox)
- Filtros: ubicación, precio, horarios, servicios
- Sistema de reseñas y ratings
- Favoritos guardados
- "Chilo Score" basado en reviews y popularidad
```

#### 2. **Biblioteca de Ejercicios**
```
Estructura de cada ejercicio:
- Nombre y categoría (pecho, piernas, etc.)
- Imágenes (múltiples ángulos)
- Videos (tutorial completo)
- GIFs animados (forma correcta)
- Descripción escrita detallada
- Músculos trabajados
- Nivel de dificultad
- Equipamiento necesario

Funcionalidades:
- Búsqueda avanzada (por músculo, equipo, nivel)
- Guardar ejercicios favoritos
- Crear playlists/rutinas personalizadas
- Compartir rutinas en red social
```

#### 3. **Sistema de Cuentas y Suscripciones**

**Cuenta Gratuita:**
- Acceso básico a ejercicios
- Búsqueda de gimnasios
- Ver red social (sin contactar)

**Cuenta PRO (Pago único o mensual):**
- Todas las funciones gratuitas +
- Rutinas adaptativas inteligentes
- Acceso a contenido premium
- Estadísticas avanzadas
- Sin publicidad

**Pro Lite (Pago adicional a PRO):**
- Funciones de PRO +
- Contactar gente en red social
- Matches/conexiones (estilo Tinder)
- Mensajería directa

#### 4. **Calendario y Notificaciones**

**Integración:**
- Calendar API (iOS/Android)
- Permisos de acceso al calendario

**Notificaciones:**
- **Tipo 1**: Antes de que termine el día (usuario configura hora, ej: 8 PM)
  - Recordatorio: "¿Hiciste ejercicio hoy?"
  
- **Tipo 2**: 2 horas antes del horario programado
  - Ejemplo: Si entrenas a las 6 PM → notificación a las 4 PM
  - Mensaje: "Tu entrenamiento es en 2 horas a las 6 PM"

**Adaptación Inteligente (solo PRO):**
- Si el usuario no entrena el día programado:
  - Al día siguiente, la rutina se ajusta
  - Incorpora ejercicios del día faltante
  - Mantiene el progreso sin perder efectividad

#### 5. **Biblioteca de Conocimiento**
```
Secciones:
- Anatomía Humana
  - Músculos principales
  - Sistema esquelético
  - Cómo funcionan en los ejercicios
  
- Fitness y Entrenamiento
  - Principios de entrenamiento
  - Periodización
  - Técnicas avanzadas
  
- Nutrición y Dietas
  - Macros y micros
  - Planes de alimentación
  - Suplementación (educación, no venta)
  
Formato:
- Artículos escritos
- Infografías
- Videos explicativos
- Enlaces externos verificados
```

#### 6. **Red Social**
```
Características (estilo Instagram simplificado):

Post:
- Texto
- Foto/video
- Etiquetas (#gym, #fitness, etc.)

Interacción:
- Likes
- Comentarios
- Compartir

Usuarios:
- Seguir/Aceptar
- Perfil público con:
  - Foto
  - Bio
  - Logros/Rutinas compartidas

Pro Lite (Contactar):
- Sistema de "conexiones"
- Mensajería directa
- Filtros de búsqueda avanzados
- Notificaciones de nuevos matches
```

#### 7. **Gym On - Entrenamiento en Vivo** 🎧

**Activación:**
- Usuario entra a sección "Gym On"
- Selecciona rutina/playlist
- Activa modo entrenamiento

**Funcionalidades con Audífonos:**
- **Guía por audio**: "Siguiente ejercicio: Press de banca, 3 series de 12 repeticiones"
- **Contador de tiempo**: "Tienes 1 minuto de descanso"
- **Técnica**: "Recuerda mantener la espalda recta"

**Interactividad en Pantalla (Celular):**
- **Control manual**: Usuario puede marcar "Ya voy a iniciar las 12 repeticiones"
- **Timer personalizado**: Se ajusta automáticamente o manualmente
- **Información en pantalla**:
  - Ejercicio actual
  - Repeticiones/Series restantes
  - Tiempo transcurrido
  - Indicador de respiración (inspira/espira)
  - **Calorías quemadas** (función de pago PRO)
  
**Personalización (PRO):**
- Widgets/apps layout en pantalla
- Arrastra y organiza elementos:
  - Timer grande
  - Calorías
  - Siguiente ejercicio
  - Técnica/respiración
- Similar a widgets de iPhone: personalizable, apilable

**Medición:**
- Tiempo aproximado por ejercicio (basado en datos)
- Tiempo real si usuario interactúa
- Historial de entrenamientos
- Progreso a largo plazo

---

## 💾 Estructura de Datos Sugerida

### Usuarios
```javascript
{
  id, email, nombre, foto,
  tipoCuenta: 'free' | 'pro' | 'pro_lite',
  fechaRegistro,
  preferencias: { horaNotificacion, idioma },
  calendarioConfig: { horariosEntrenamiento }
}
```

### Ejercicios
```javascript
{
  id, nombre, categoria,
  imagenes: [urls],
  videos: [urls],
  gifs: [urls],
  descripcion, musculosTrabajados,
  nivelDificultad, equipamiento
}
```

### Rutinas
```javascript
{
  id, nombre, usuarioId,
  ejercicios: [{ ejercicioId, series, repeticiones }],
  duracionAprox,
  fechaCreacion
}
```

### Gimnasios
```javascript
{
  id, nombre, direccion, coordenadas,
  horarios, precios, servicios: [],
  rating: number, reviews: []
}
```

---

## 🎨 Consideraciones de Diseño

- **Paleta de colores**: Moderna, energética (naranjas, negros, blancos)
- **Tipografía**: Sans-serif moderna, legible en móvil
- **Iconografía**: Minimalista, clara
- **Animaciones**: Suaves, que guíen la atención
- **Responsive**: Prioridad móvil, luego desktop

---

## 🔐 Seguridad y Privacidad

- Autenticación segura (JWT, OAuth)
- Datos de pago encriptados (Stripe/PayPal)
- Permisos claros para calendario/notificaciones
- Política de privacidad transparente
- Control de datos del usuario

---

## 📱 Prioridades de Desarrollo

**Fase 1 (MVP):**
1. Autenticación y cuentas
2. Biblioteca básica de ejercicios
3. Búsqueda de gimnasios

**Fase 2:**
4. Sistema de calendario y notificaciones
5. Guardar ejercicios y playlists
6. Red social básica

**Fase 3:**
7. Gym On con guía básica
8. Sistema de pagos
9. Adaptación inteligente de rutinas

**Fase 4:**
10. Gym On avanzado (audio, widgets)
11. Pro Lite y funciones sociales premium
12. Biblioteca de conocimiento completa

---

**Última actualización**: Inicio del proyecto
**Estado**: Especificaciones iniciales completadas
