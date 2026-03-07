/**
 * VIDEO BACKGROUNDS
 * ================================================
 * Gestiona vídeos de fondo en secciones editoriales.
 *
 * Comportamiento:
 *  - Autoplay muted loop (estándar para backgrounds)
 *  - Respeta prefers-reduced-motion (no reproduice si hay preferencia)
 *  - Lazy loading para vídeos debajo del fold con IntersectionObserver
 *  - Fallback al poster (imagen Unsplash) si el vídeo no puede reproducirse
 *  - Pausa automática cuando la pestaña queda oculta
 *  - Fade-in suave cuando el vídeo empieza a reproducirse
 *
 * Uso en HTML:
 *  <video data-video-bg autoplay muted loop playsinline
 *    poster="https://images.unsplash.com/...">
 *    <source src="video.mp4" type="video/mp4">
 *  </video>
 *
 *  Para vídeos lazy (below the fold), añadir data-video-lazy:
 *  <video data-video-bg data-video-lazy ...>
 *    <source data-src="video.mp4" type="video/mp4">
 *  </video>
 */

/**
 * @param {object} [opts]
 * @param {boolean} [opts.skipBackground=false] - Si true, omite los vídeos de fondo
 *   (data-video-bg) que NO son el hero principal. Útil en mobile o conexión lenta.
 *   El hero (primer vídeo del documento) siempre se intenta reproducir.
 */
export function initVideoBg({ skipBackground = false } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const allVideos = document.querySelectorAll('video[data-video-bg]')
  if (!allVideos.length) return

  // En mobile/lento: solo el primer vídeo (hero above-the-fold) se activa.
  // Los demás muestran solo el poster estático para ahorrar banda.
  const heroVideo = allVideos[0]

  allVideos.forEach((video, index) => {
    const isHero = video === heroVideo

    // Vídeos de fondo en mobile/lento: solo mostrar el poster
    if (skipBackground && !isHero) {
      video.removeAttribute('autoplay')
      video.pause()
      // Quitar sources para no disparar ninguna descarga
      video.querySelectorAll('source').forEach(s => s.remove())
      if (video.src) video.removeAttribute('src')
      video.classList.add('is-poster-only')
      return
    }

    // Respeto a reduced-motion: mostrar solo el poster estático
    if (reduced) {
      video.removeAttribute('autoplay')
      video.pause()
      // El poster sigue visible en el video element — se muestra bien con object-fit: cover
      video.classList.add('is-poster-only')
      return
    }

    const isLazy = video.hasAttribute('data-video-lazy')

    if (isLazy) {
      // Observar cuando el vídeo se acerca al viewport antes de cargar
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return

        // Activar sources lazy: data-src → src
        video.querySelectorAll('source[data-src]').forEach(src => {
          src.setAttribute('src', src.dataset.src)
          src.removeAttribute('data-src')
        })

        video.load()

        // Mostrar poster mientras carga
        video.classList.add('is-poster-only')

        video.addEventListener('canplaythrough', () => {
          const playPromise = video.play()
          if (playPromise) {
            playPromise
              .then(() => {
                video.classList.remove('is-poster-only')
                video.classList.add('is-playing')
              })
              .catch(() => {
                // Autoplay bloqueado — poster visible con is-poster-only
              })
          }
        }, { once: true })

        io.disconnect()
      }, { rootMargin: '600px 0px' })

      io.observe(video)
    } else {
      // Hero y secciones above-the-fold: reproducir inmediatamente
      // Mostrar el poster inmediatamente para evitar negro inicial
      video.classList.add('is-poster-only')

      const playPromise = video.play()
      if (playPromise) {
        playPromise
          .then(() => {
            video.classList.remove('is-poster-only')
            video.classList.add('is-playing')
          })
          .catch(() => {
            // Autoplay bloqueado — el poster permanece visible con is-poster-only
          })
      }
    }

    // Pausar / reanudar según visibilidad de la pestaña
    const handleVisibility = () => {
      if (document.hidden) {
        video.pause()
      } else if (!reduced) {
        video.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    // Limpieza si el vídeo se elimina del DOM
    video.addEventListener('disconnectedCallback', () => {
      document.removeEventListener('visibilitychange', handleVisibility)
    })
  })
}
