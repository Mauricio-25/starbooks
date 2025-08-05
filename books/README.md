# 📚 BIBLIOTECA DE LIBROS - STARBIZBOOKS

Esta carpeta contiene todos los archivos organizados por libro para la plataforma STARBIZBOOKS.

## 📁 Estructura de Carpetas

Cada libro tiene su propia carpeta con la siguiente estructura:

```
books/
├── [id-del-libro]/
│   ├── audio/              # Archivos de audio
│   │   ├── intro.mp3       # Audio de introducción
│   │   ├── seccion1.mp3    # Audio de sección 1
│   │   ├── seccion2.mp3    # Audio de sección 2
│   │   └── ...
│   ├── resumes/            # Resúmenes de texto
│   │   ├── seccion1.md     # Resumen sección 1
│   │   ├── seccion2.md     # Resumen sección 2
│   │   └── ...
│   ├── images/             # Imágenes del libro
│   │   ├── cover.jpg       # Portada del libro
│   │   ├── author.jpg      # Foto del autor
│   │   └── graphics/       # Gráficos adicionales
│   └── data/               # Datos estructurados
│       ├── metadata.json   # Metadatos del libro
│       ├── quiz.json       # Preguntas del quiz
│       └── mindmap.json    # Datos del mapa mental
```

## 📖 Libros Disponibles

### 1. Los 7 Hábitos de los Adolescentes Altamente Efectivos
- **ID**: `7-habitos-adolescentes`
- **Autor**: Sean Covey
- **Categoría**: Desarrollo Personal
- **Estado**: ✅ Estructura creada, resúmenes completados

### 2. The Lean Startup
- **ID**: `lean-startup`
- **Autor**: Eric Ries
- **Categoría**: Entrepreneurship
- **Estado**: ✅ Estructura creada

## 🔧 Convenciones de Nomenclatura

### IDs de Libros
- Usar kebab-case (minúsculas con guiones)
- Ejemplo: `7-habitos-adolescentes`, `lean-startup`

### Archivos de Audio
- `intro.mp3` - Introducción del libro
- `seccionX.mp3` - Audio de cada sección
- `contexto.mp3` - Audio de contexto/análisis
- `completo.mp3` - Audio completo del libro

### Archivos de Resúmenes
- `seccionX.md` - Resumen de cada sección
- `resumen-ejecutivo.md` - Resumen general
- `guion-audio.md` - Guión para grabación de audio

### Archivos de Datos
- `metadata.json` - Información del libro
- `quiz.json` - Preguntas y respuestas
- `mindmap.json` - Estructura del mapa mental
- `tactics.json` - Tácticas clave del libro

## 📝 Notas para Desarrolladores

1. **Consistencia**: Mantener la misma estructura para todos los libros
2. **Escalabilidad**: Fácil agregar nuevos libros siguiendo el patrón
3. **Organización**: Separar contenido por tipo (audio, texto, imágenes, datos)
4. **Accesibilidad**: URLs predecibles para cargar recursos dinámicamente