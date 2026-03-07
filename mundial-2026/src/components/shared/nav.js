/**
 * NAVIGATION
 * Comportamiento del header global: hamburger, active link.
 */

export function initNav() {
  const nav        = document.querySelector('.site-nav')
  const hamburger  = document.querySelector('.site-nav__hamburger')
  const mobileMenu = document.querySelector('.site-nav__mobile')

  if (!nav) return

  // Marcar link activo basado en la URL actual
  const currentPath = window.location.pathname.split('/').pop() || 'index.html'
  nav.querySelectorAll('.site-nav__link a').forEach(link => {
    const href = link.getAttribute('href')
    if (href && currentPath.startsWith(href.replace('.html', ''))) {
      link.classList.add('is-active')
    }
  })

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open')
      hamburger.setAttribute('aria-expanded', isOpen)
      document.body.style.overflow = isOpen ? 'hidden' : ''
    })

    // Cerrar al hacer click en un link del mobile menu
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open')
        document.body.style.overflow = ''
      })
    })
  }
}
