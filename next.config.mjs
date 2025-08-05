/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // Comentado para desarrollo
  // distDir: './dist', // Comentado para desarrollo
  trailingSlash: true, // Compatibilidad con hosting estático
  images: {
    unoptimized: true // Necesario para export estático
  },
  // Preservar assets existentes
  assetPrefix: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Configuración para mantener compatibilidad
  
  // Webpack config para mantener assets actuales
  webpack: (config, { isServer }) => {
    // Mantener compatibilidad con archivos existentes
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': './src',
      '@/assets': './assets',
      '@/data': './data',
      '@/books': './books'
    }
    
    // Configuración para archivos multimedia
    config.module.rules.push({
      test: /\.(wav|mp3|ogg|m4a|aac)$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/audio/[name][ext]'
      }
    })

    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg|webp|ico)$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/images/[name][ext]'
      }
    })
    
    return config
  }
}

export default nextConfig