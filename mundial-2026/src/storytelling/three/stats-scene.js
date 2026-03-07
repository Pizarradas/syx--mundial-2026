/**
 * STATS SCENE — Three.js para la sección de estadísticas
 * ================================================
 * Partículas doradas flotando sobre el fondo oscuro de la sección
 * "By the Numbers". El efecto es más sutil y contemplativo que
 * el antiguo hero — acento atmosférico sin protagonismo.
 *
 * Características:
 *  - 600 partículas distribuidas en campo amplio
 *  - Movimiento ondulante vertical muy lento (como polvo dorado)
 *  - Rotación horizontal pausada
 *  - Respeta prefers-reduced-motion (no anima, solo muestra estático)
 */

import * as THREE from 'three'

export class StatsScene {
  constructor(canvas) {
    this.canvas  = canvas
    this.animId  = null
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

          this._initRenderer()
          this._initScene()
          this._initCamera()
          this._initParticles()
          this._bindResize()
          this._bindVisibility()

          if (!this.reduced) {
            this._animate()
          } else {
            // Solo renderizar un frame estático
            this.renderer.render(this.scene, this.camera)
          }
        }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas:    this.canvas,
      antialias: false,
      alpha:     true,
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    this.renderer.setSize(this.canvas.offsetWidth, this.canvas.offsetHeight)
    this.renderer.setClearColor(0x000000, 0)
  }

  _initScene() {
    this.scene = new THREE.Scene()
  }

  _initCamera() {
    const w = this.canvas.offsetWidth
    const h = this.canvas.offsetHeight
    this.camera = new THREE.PerspectiveCamera(65, w / h, 0.1, 100)
    this.camera.position.z = 4
  }

  _initParticles() {
    const COUNT = 700
    const geo   = new THREE.BufferGeometry()

    const positions  = new Float32Array(COUNT * 3)
    const baseY      = new Float32Array(COUNT)   // posición Y original para ondulación
    const phaseShift = new Float32Array(COUNT)   // desfase individual de ondulación

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * 14
      const y = (Math.random() - 0.5) * 7
      const z = (Math.random() - 0.5) * 5

      positions[i * 3]     = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      baseY[i]      = y
      phaseShift[i] = Math.random() * Math.PI * 2
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    this._positions  = positions
    this._baseY      = baseY
    this._phaseShift = phaseShift
    this._count      = COUNT

    const mat = new THREE.PointsMaterial({
      size:            0.025,
      color:           0xd4a853,
      transparent:     true,
      opacity:         0.35,
      sizeAttenuation: true,
    })

    this.points = new THREE.Points(geo, mat)
    this.scene.add(this.points)
  }

          _bindResize() {
            this._onResize = () => {
              const w = this.canvas.offsetWidth
              const h = this.canvas.offsetHeight
              this.camera.aspect = w / h
              this.camera.updateProjectionMatrix()
              this.renderer.setSize(w, h)
            }
            window.addEventListener('resize', this._onResize)
          }

          // Pausar el loop cuando la sección no está visible → libera GPU
          _bindVisibility() {
            if (this.reduced) return

            const io = new IntersectionObserver(([entry]) => {
              if (entry.isIntersecting) {
                if (!this.animId) this._animate()
              } else {
                if (this.animId) {
                  cancelAnimationFrame(this.animId)
                  this.animId = null
                }
              }
            }, { rootMargin: '100px 0px' })

            io.observe(this.canvas)
            this._io = io
          }

  _animate() {
    this.animId = requestAnimationFrame(() => this._animate())

    const t = Date.now() * 0.0004

    // Ondulación vertical orgánica — cada partícula en su fase
    const pos = this._positions
    for (let i = 0; i < this._count; i++) {
      pos[i * 3 + 1] = this._baseY[i] + Math.sin(t + this._phaseShift[i]) * 0.12
    }
    this.points.geometry.attributes.position.needsUpdate = true

    // Rotación horizontal muy lenta
    this.points.rotation.y = t * 0.04

    this.renderer.render(this.scene, this.camera)
  }

          destroy() {
            if (this.animId) cancelAnimationFrame(this.animId)
            if (this._io) this._io.disconnect()
            window.removeEventListener('resize', this._onResize)
            this.renderer.dispose()
          }
}

/**
 * Inicializa la escena de partículas en el canvas de stats.
 * Retorna la instancia o null si el canvas no existe.
 */
export function initStatsScene() {
  const canvas = document.querySelector('.stats-showcase__canvas')
  if (!canvas) return null

  try {
    return new StatsScene(canvas)
  } catch (err) {
    console.warn('[StatsScene] Three.js init failed', err)
    canvas.style.display = 'none'
    return null
  }
}
