# WC 2026 Story Explorer

> Un portfolio técnico de alto impacto con el **FIFA World Cup 2026** como telón de fondo.  
> El Mundial es el contexto. **SYX** es el producto que se está demostrando.

---

## ¿Qué es esto?

Una experiencia editorial interactiva de ocho páginas construida desde cero sobre **SYX**, un sistema de diseño propio por capas atómicas. El proyecto demuestra que arquitectura CSS sólida y experiencia visual avanzada no son mutuamente excluyentes: cada decisión de sistema de diseño da soporte directo a la animación, y cada animación refuerza el relato.

**Demo en vivo → [enlace]**

---

## Highlights técnicos

### Sistema de diseño — SYX Atomic Design
- Arquitectura por capas estrictas: `base → atoms → molecules → organisms → layout → utilities`
- CSS `@layer` para gestión de especificidad sin un solo `!important`
- Tokens semánticos en **OKLCh** (espacio de color perceptualmente uniforme)
- SCSS modular con `@forward` / `@use` — cero CSS monolítico

### Animación y storytelling
- **GSAP + ScrollTrigger**: parallax, reveal por capas, scroll pinned con fases del torneo
- **GSAP SplitText + ScrambleTextPlugin**: el título "Greatest" anima letra a letra a través de las 48 lenguas de las selecciones clasificadas
- Stroke y fill animados en SVG tipográfico del hero
- **Three.js**: escena de partículas en la sección de estadísticas, activada con `IntersectionObserver` para no consumir GPU en background

### Mapa interactivo de sedes
- **Leaflet.js** con 16 pins personalizados (Vancouver, Los Ángeles, Dallas, Nueva York, Miami, Seattle, San Francisco, Kansas City, Houston, Filadelfia, Boston, Atlanta, Guadalajara, Monterrey, Ciudad de México, Toronto)
- Cada pin despliega un panel con estadio, aforo, ciudad, zona horaria, y partidos asignados

### Datos reales
- Integración con **football-data.org** y **TheSportsDB**
- Fallback automático a mock data offline (sin API key necesaria)
- Comparador de selecciones con barras animadas por GSAP
- Calendario completo con filtros por fase y estado del partido

### Performance — Mobile First
- Estrategia **mobile-first** en todas las páginas: diseño optimizado desde 320 px y escalado progresivo hasta desktop
- **Vite** con `manualChunks`: GSAP, Three.js y Leaflet en chunks vendor separados y cacheables entre navegaciones
- Lazy loading de vídeos con `IntersectionObserver`
- CSS inicial < **40 KB gzippeado** en carga
- Resource hints (`modulepreload`, `prefetch`, `dns-prefetch`) por página
- `prefers-reduced-motion` respetado en todas las animaciones
- Banderas de países como SVG reales (no emojis) — 250+ archivos optimizados

---

## Páginas

| Ruta | Contenido |
|------|-----------|
| `index.html` | Hero editorial con vídeo, estadísticas animadas, fases del torneo en scroll pinned, galería alternada vídeo/foto |
| `tournament.html` | Explorador de fases, clasificaciones y partidos por grupo |
| `team.html` | Ficha detallada de selección con stats y resultados |
| `compare.html` | Comparador head-to-head entre dos selecciones |
| `calendar.html` | Calendario completo del torneo con filtros |
| `match.html` | Story de partido individual |
| `venues.html` | Mapa interactivo de sedes con Leaflet.js |
| `architecture.html` | Documentación de la arquitectura SYX del proyecto |

---

## Stack

```
Vite 5          — build tool y dev server con HMR
GSAP 3.12       — ScrollTrigger · SplitText · ScrambleText
Three.js r170   — escena de partículas 3D
Leaflet 1.9     — mapa interactivo de sedes
Sass (Dart)     — preprocesador SCSS
HTML5 semántico — accesibilidad, skip links, aria-labels
```

---

## Arrancar en local

**Requisitos:** Node.js 18+

```bash
# 1. Instalar dependencias
npm install

# 2. Desarrollo con HMR
npm run dev
# → http://localhost:5173

# 3. Build de producción
npm run build

# 4. Previsualizar el build
npm run preview
```

---

## API de datos (opcional)

El proyecto funciona completamente **offline** con mock data. Para activar datos en tiempo real:

```bash
# Crea un archivo .env en la raíz del proyecto:
VITE_FD_API_KEY=tu_clave_aqui
```

Registro gratuito en [football-data.org/client/register](https://www.football-data.org/client/register).  
Sin clave, se usa automáticamente `VITE_DATA_MODE=mock`.

---

## Estructura del proyecto

```
mundial-2026/
├── index.html
├── tournament.html
├── team.html
├── compare.html
├── calendar.html
├── match.html
├── venues.html
├── architecture.html
├── vite.config.js
├── package.json
├── .gitignore
├── public/
│   ├── flags/          # 250+ SVG de banderas ISO
│   ├── icons/          # wc-logo.svg
│   ├── photos/         # photo-01..05.jpg
│   └── videos/         # hero, phases-bg, ball-field, fans, stadium, crowd
└── src/
    ├── app/            # Entrypoints JS por página
    │   ├── home.js
    │   ├── tournament.js
    │   ├── team.js
    │   ├── compare.js
    │   ├── calendar.js
    │   ├── match.js
    │   └── venues.js
    ├── components/
    │   └── shared/     # nav.js, match-card.js
    ├── data/
    │   ├── mock/       # JSON fixtures (equipos, partidos, sedes)
    │   ├── models/     # Team.js, Match.js
    │   ├── normalizers/
    │   ├── cache/      # sessionStorage wrapper
    │   ├── providers/  # mock.provider.js, football-data.js
    │   └── index.js    # API pública de datos
    ├── storytelling/
    │   └── gsap/
    │       ├── reveal.js
    │       ├── parallax.js
    │       ├── timeline-anim.js
    │       ├── tournament-phases.js
    │       └── typography-fx.js
    └── styles/         # SYX SCSS por capas
        ├── base/
        ├── atoms/
        ├── molecules/
        ├── organisms/
        ├── layout/
        ├── utilities/
        └── main.scss   # Entrypoint SCSS
```

---

## Checklist de calidad

- [x] SCSS modular — cero CSS monolítico
- [x] SYX layer structure (tokens → base → atoms → molecules → organisms → utilities)
- [x] Tokens en OKLCh — transiciones de color perceptualmente uniformes
- [x] Ocho pantallas completas y funcionales
- [x] Data layer: providers → models → normalizers → cache
- [x] Mock data fallback (funciona sin API key)
- [x] GSAP: reveals, scroll pinned, parallax, barras comparativas
- [x] GSAP SplitText + ScrambleText: animación tipográfica del hero
- [x] Three.js: escena de partículas (home únicamente)
- [x] Leaflet.js: mapa de sedes con 16 pins enriquecidos
- [x] SVG flags reales en todo el proyecto (no emojis)
- [x] Mobile-first: diseño optimizado desde 320 px en todas las páginas
- [x] Performance: vendor splitting, lazy load vídeos, resource hints
- [x] Accesibilidad: skip links, aria-labels, HTML semántico, `prefers-reduced-motion`
- [x] Build limpio: 0 errores, 0 warnings

---

Built with [SYX Design System](https://pizarradas.github.io/syx/home) · © 2026 José Luis Pizarro Feo · MIT License
