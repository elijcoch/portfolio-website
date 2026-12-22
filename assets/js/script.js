const themeButton = document.getElementById('theme')
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
function syncTheme() {
  const choice = document.documentElement.dataset.theme
  const dark = choice ? choice === 'dark' : systemTheme.matches
  themeButton.setAttribute('aria-pressed', String(dark))
  themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
}
syncTheme()
themeButton.hidden = false
systemTheme.addEventListener('change', syncTheme)
themeButton.addEventListener('click', () => {
  const choice = themeButton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark'
  document.documentElement.dataset.theme = choice
  syncTheme()
  try { localStorage.setItem('portfolio-theme', choice) } catch {}
})

// Open the prototype in place when native dialogs are available.
const demo = document.querySelector('.visual[href$=".mp4"]')
if (demo && window.HTMLDialogElement) {
  const modal = document.createElement('dialog')
  modal.setAttribute('aria-label', 'Enginuity prototype walkthrough')
  modal.innerHTML = '<form method="dialog"><button>Close ×</button></form><video controls playsinline muted></video>'
  document.body.append(modal)
  const video = modal.querySelector('video')
  demo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    modal.showModal()
    video.src = demo.href
    video.play().catch(() => {})
  })
  modal.addEventListener('close', () => video.pause())
}
