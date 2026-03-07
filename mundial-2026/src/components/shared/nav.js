/**
 * NAVIGATION
 * Comportamiento del header global: hamburger, active link, ESC key.
 */

export function initNav() {
  const nav        = document.querySelector('.site-nav')
  const hamburger  = document.querySelector('.site-nav__hamburger')
  const mobileMenu = document.querySelector('.site-nav__mobile')

  if (!nav) return

  // Marcar link activo basado en la URL actual
  const currentPath = window.location.pathname.split('/').pop() || 'index.html'
  nav.querySelectorAll('.site-nav__link a, .site-nav__mobile a').forEach(link => {
    const href = link.getAttribute('href')
    if (href && currentPath.startsWith(href.replace('.html', ''))) {
      link.classList.add('is-active')
    }
  })

  // Scroll: añadir clase is-scrolled al nav
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 8)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // Mobile menu toggle
  if (!hamburger || !mobileMenu) return

  // Inyectar botón de cierre dentro del menú mobile
  const closeBtn = document.createElement('button')
  closeBtn.className = 'site-nav__close'
  closeBtn.setAttribute('aria-label', 'Cerrar menú')
  closeBtn.innerHTML = '<span></span><span></span>'
  mobileMenu.appendChild(closeBtn)

  const openMenu = () => {
    mobileMenu.classList.add('is-open')
    hamburger.setAttribute('aria-expanded', 'true')
    document.body.style.overflow = 'hidden'
    // Foco al botón de cierre para accesibilidad
    closeBtn.focus()
  }

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open')
    hamburger.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('is-open')
    isOpen ? closeMenu() : openMenu()
  })

  closeBtn.addEventListener('click', () => {
    closeMenu()
    hamburger.focus()
  })

  // Cerrar al hacer click en un link del mobile menu
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu)
  })

  // Cerrar con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu()
      hamburger.focus()
    }
  })
}
