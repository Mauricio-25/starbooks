'use client'

import { useEffect, useRef, useState } from 'react'

interface UseBackgroundAudioOptions {
  autoPlay?: boolean
  loop?: boolean
  volume?: number
  fadeIn?: boolean
  fadeInDuration?: number
}

export function useBackgroundAudio(
  src: string, 
  options: UseBackgroundAudioOptions = {}
) {
  const {
    autoPlay = false,
    loop = true,
    volume = 0.3,
    fadeIn = true,
    fadeInDuration = 2000
  } = options

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Crear elemento de audio
    const audio = new Audio()
    audio.src = src.startsWith('/') ? src : `/${src}`
    audio.loop = loop
    audio.volume = fadeIn ? 0 : volume
    audioRef.current = audio

    const handleCanPlayThrough = () => {
      setIsLoaded(true)
      if (autoPlay) {
        playAudio()
      }
    }

    const handleError = () => {
      setError('Error al cargar el audio de fondo')
      setIsLoaded(false)
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('canplaythrough', handleCanPlayThrough)
    audio.addEventListener('error', handleError)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlayThrough)
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.pause()
      audio.src = ''
    }
  }, [src, autoPlay, loop, volume, fadeIn])

  const playAudio = async () => {
    const audio = audioRef.current
    if (!audio || !isLoaded) return

    try {
      await audio.play()
      
      if (fadeIn) {
        // Fade in effect
        let currentVolume = 0
        const fadeStep = volume / (fadeInDuration / 50)
        
        const fadeInterval = setInterval(() => {
          currentVolume += fadeStep
          if (currentVolume >= volume) {
            currentVolume = volume
            clearInterval(fadeInterval)
          }
          audio.volume = currentVolume
        }, 50)
      }
    } catch (err) {
      console.warn('Background audio play prevented:', err)
      setError('Reproducción automática bloqueada')
    }
  }

  const pauseAudio = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
  }

  const setVolumeLevel = (newVolume: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = Math.max(0, Math.min(1, newVolume))
  }

  return {
    isPlaying,
    isLoaded,
    error,
    play: playAudio,
    pause: pauseAudio,
    setVolume: setVolumeLevel
  }
}