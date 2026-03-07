/**
 * THREE.JS HERO SCENE
 * Escena 3D de acento para el hero de la Home.
 * Esfera estadio animada con partículas flotantes.
 * Se usa como fondo del editorial-hero — si falla, el HTML muestra la imagen fallback.
 */

import * as THREE from 'three'

export class HeroScene {
  constructor(canvas) {
    this.canvas    = canvas
    this.animId    = null
    this.particles = null

    this._initRenderer()
    this._initScene()
    this._initCamera()
    this._initLights()
    this._initParticles()
    this._initSphere()
    this._bindResize()
    this._animate()
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas:     this.canvas,
      antialias:  true,
      alpha:      true,
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.setClearColor(0x000000, 0)
  }

  _initScene() {
    this.scene = new THREE.Scene()
  }

  _initCamera() {
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    this.camera.position.set(0, 0, 5)
  }

  _initLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.2)
    this.scene.add(ambient)

    // Luz dorada principal — coherente con el acento editorial
    const point1 = new THREE.PointLight(0xd4a853, 2.5, 22)
    point1.position.set(4, 4, 4)
    this.scene.add(point1)

    // Luz dorada cálida complementaria
    const point2 = new THREE.PointLight(0xf5c842, 1.8, 20)
    point2.position.set(-4, -2, 3)
    this.scene.add(point2)
  }

  _initParticles() {
    const count    = 1200
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const r     = 2.5 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Partículas doradas — coherentes con el acento editorial
    const material = new THREE.PointsMaterial({
      size:        0.012,
      color:       0xd4a853,
      transparent: true,
      opacity:     0.45,
      sizeAttenuation: true,
    })

    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
  }

  _initSphere() {
    // Esfera wireframe central — estadio abstracto
    // Esfera wireframe en dorado apagado — acento editorial
    const geo = new THREE.IcosahedronGeometry(1.8, 2)
    const mat = new THREE.MeshStandardMaterial({
      color:       0xd4a853,
      wireframe:   true,
      transparent: true,
      opacity:     0.10,
      emissive:    0xd4a853,
      emissiveIntensity: 0.2,
    })
    this.sphere = new THREE.Mesh(geo, mat)
    this.scene.add(this.sphere)

    // Esfera interior sólida
    const innerGeo = new THREE.SphereGeometry(1.4, 32, 32)
    const innerMat = new THREE.MeshStandardMaterial({
      color:       0x0a0e1a,
      roughness:   0.7,
      metalness:   0.3,
      transparent: true,
      opacity:     0.6,
    })
    this.innerSphere = new THREE.Mesh(innerGeo, innerMat)
    this.scene.add(this.innerSphere)
  }

  _bindResize() {
    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', this._onResize)

    // Mouse parallax sutil
    this._onMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 0.3
      const y = (e.clientY / window.innerHeight - 0.5) * 0.3
      this.camera.position.x += (x - this.camera.position.x) * 0.05
      this.camera.position.y += (-y - this.camera.position.y) * 0.05
      this.camera.lookAt(0, 0, 0)
    }
    window.addEventListener('mousemove', this._onMouseMove)
  }

  _animate() {
    this.animId = requestAnimationFrame(() => this._animate())

    const t = Date.now() * 0.001

    if (this.sphere)       this.sphere.rotation.y       = t * 0.08
    if (this.sphere)       this.sphere.rotation.x       = t * 0.04
    if (this.innerSphere)  this.innerSphere.rotation.y  = -t * 0.05
    if (this.particles)    this.particles.rotation.y    = t * 0.02

    this.renderer.render(this.scene, this.camera)
  }

  destroy() {
    if (this.animId) cancelAnimationFrame(this.animId)
    window.removeEventListener('resize', this._onResize)
    window.removeEventListener('mousemove', this._onMouseMove)
    this.renderer.dispose()
  }
}

/**
 * Inicializa la escena en el canvas del hero.
 * Retorna la instancia o null si el canvas no existe.
 */
export function initHeroScene() {
  const canvas = document.querySelector('.editorial-hero__canvas')
  if (!canvas) return null

  try {
    return new HeroScene(canvas)
  } catch (err) {
    console.warn('[HeroScene] Three.js init failed — falling back to image', err)
    canvas.style.display = 'none'
    return null
  }
}
