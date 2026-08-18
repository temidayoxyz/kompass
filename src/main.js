import './style.css'

/* ── Kompass — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The idea', href: 'index.html' },
  { key: 'routes', label: 'Routes', href: 'routes.html' },
  { key: 'journal', label: 'Journal', href: 'journal.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/kompass/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/kompass/index.html" aria-label="Kompass — home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span class="brand-name">Kompass<sup>Copenhagen</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-amber" href="/kompass/routes.html">The routes</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/kompass/index.html" aria-label="Kompass — home">
            <span class="brand-mark" aria-hidden="true"></span>
            <span class="brand-name">Kompass<sup>Copenhagen</sup></span>
          </a>
          <p class="footer-tag">Slow rail journeys through Europe — sleeper trains, small stations, and the places in between.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The office</h4>
            <ul>
              <li><a href="/kompass/index.html">The idea</a></li>
              <li><a href="/kompass/routes.html">The routes</a></li>
              <li><a href="/kompass/journal.html">The journal</a></li>
              <li><a href="/kompass/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/kompass/contact.html">Lille Kongensgade 14, København</a></li>
              <li><a href="mailto:hej@kompassrejser.dk">hej@kompassrejser.dk</a></li>
              <li><a href="tel:+4533120980">+45 33 12 09 80</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Remember</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">No flights. No hurry. No regret.</span></li>
              <li><span style="color:var(--ink-soft)">One book for every night</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Kompass rejser. The journey is the destination's best friend.</span>
        <span class="rail">Next departure: CPH → Verona, 19:22</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — we read everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Tak, ${name}. Your letter is on the map table — expect a route within three days.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
