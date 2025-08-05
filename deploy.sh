#!/bin/bash

echo "🚀 Preparando deploy de StarBooks..."

# 1. Limpiar build anterior
echo "🧹 Limpiando builds anteriores..."
rm -rf .next
rm -rf dist

# 2. Verificar que todos los assets estén en public
echo "📁 Verificando assets..."
if [ ! -d "public/assets" ]; then
  echo "⚠️  Copiando assets..."
  mkdir -p public/assets
  cp -r assets/* public/assets/
fi

if [ ! -d "public/data" ]; then
  echo "⚠️  Copiando datos..."
  mkdir -p public/data
  cp -r data/* public/data/
fi

if [ ! -d "public/books" ]; then
  echo "⚠️  Copiando libros..."
  mkdir -p public/books
  cp -r books/* public/books/
fi

if [ ! -d "public/audio" ]; then
  echo "⚠️  Copiando audio..."
  mkdir -p public/audio
  cp -r audio/* public/audio/ 2>/dev/null || echo "No hay archivos de audio para copiar"
fi

# 3. Activar export para producción
echo "⚙️ Configurando para producción..."
sed -i 's|// output: '\''export'\''|output: '\''export'\''|g' next.config.mjs
sed -i 's|// distDir: '\''./dist'\''|distDir: '\''./dist'\''|g' next.config.mjs

# 4. Build de Next.js
echo "🔨 Construyendo aplicación..."
npm run build

# 4. Verificar que el build fue exitoso
if [ $? -eq 0 ]; then
  echo "✅ Build completado exitosamente!"
  echo ""
  echo "📦 Archivos listos para deploy en: ./dist/"
  echo ""
  echo "🌐 Para subir a Hostinger:"
  echo "1. Comprimir la carpeta 'dist' en un ZIP"
  echo "2. Subir y extraer en el directorio público de tu hosting"
  echo "3. Asegurarte de que el .htaccess esté configurado correctamente"
  echo ""
  echo "🔧 Archivos importantes:"
  echo "- dist/index.html (página principal)"
  echo "- dist/assets/ (JavaScript y CSS compilados)"
  echo "- dist/books/ (contenido de libros)"
  echo "- dist/data/ (datos JSON)"
  echo "- dist/audio/ (archivos de audio)"
else
  echo "❌ Error en el build. Revisa los errores arriba."
  exit 1
fi