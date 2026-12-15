import { $, all, icon, swipe, wrap, type Icon } from './ui'
import type { House, Photo, Items } from './house'

const models = {
  orlando: () => import('./model/orlando'),
  lakeside: () => import('./model/lakeside'),
  blue: () => import('./model/blue'),
}
const definitions = import.meta.glob<{ default: House }>('./houses/*.ts')
const slug = document.body.dataset.house!
const { default: house } = await definitions[`./houses/${slug}.ts`]()
const { photos, groups } = house
const gallery = Object.keys(photos)
const photoURL = (key: string) => document.body.dataset.assets + '/photos/' + key + '.webp'
const saveKey = slug === 'orlando' ? 'saved' : 'saved:' + slug

all('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon as Icon)))
all('[data-close]').forEach((el) => (el.onclick = () => el.closest('dialog')!.close()))
function list(selector: string, entries: Items) {
  $(selector).innerHTML = Object.entries(entries)
    .map(([key, value]) => `<li>${icon(key as Icon)}${value}</li>`)
    .join('')
}
list('#features', house.features)
list('#rules', house.rules)
const amenityList = $<HTMLDialogElement>('#amenity-list')
$('.groups').innerHTML = Object.entries(groups)
  .map(
    ([name, items]) =>
      `<section><h3>${name}</h3><ul>${items.map((item) => `<li>${icon('check')}${item}</li>`).join('')}</ul></section>`,
  )
  .join('')
$('#show-amenities').onclick = () => amenityList.showModal()
amenityList.onclick = (e) => {
  const r = amenityList.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    amenityList.close()
}

const lightbox = $<HTMLDialogElement>('#lightbox')
const photo = $<HTMLImageElement>('figure img')
let current = 0
$('#count').textContent = String(gallery.length)
function show(i: number) {
  current = wrap(i, gallery.length)
  const key = gallery[current]
  photo.src = photoURL(key)
  photo.alt = photos[key]
  $('#counter').textContent = `${current + 1} / ${gallery.length}`
  $('figcaption').textContent = photos[key]
  const thumbs = $('.thumbs')
  all('button', thumbs).forEach((thumb, index) => {
    thumb.setAttribute('aria-pressed', String(index === current))
    if (index === current) thumbs.scrollLeft = thumb.offsetLeft - (thumbs.clientWidth - thumb.offsetWidth) / 2
  })
}
function openPhoto(key: Photo) {
  if (!$('.thumbs').children.length) {
    gallery.forEach((p, i) => {
      const thumb = document.createElement('button')
      thumb.innerHTML = `<img alt="${photos[p]}" src="${photoURL(p)}" loading="lazy">`
      thumb.onclick = () => show(i)
      $('.thumbs').append(thumb)
    })
  }
  lightbox.showModal()
  show(gallery.indexOf(key))
}
all('[data-photo]').forEach((el) => (el.onclick = () => openPhoto(el.dataset.photo as Photo)))
$('#previous').onclick = () => show(current - 1)
$('#next').onclick = () => show(current + 1)
swipe($('figure'), (dir) => show(current + dir))
lightbox.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') show(current - 1)
  if (e.key === 'ArrowRight') show(current + 1)
}

let timeout: number
function toast(message: string) {
  $('#toast').textContent = message
  clearTimeout(timeout)
  timeout = window.setTimeout(() => ($('#toast').textContent = ''), 3000)
}
const save = $('#save')
function paintSave(saved: boolean) {
  save.setAttribute('aria-pressed', String(saved))
  $('span', save).textContent = saved ? 'Saved' : 'Save'
  save.setAttribute('aria-label', saved ? 'Saved' : 'Save')
}
try {
  paintSave(localStorage.getItem(saveKey) === 'yes')
} catch {
  /* storage is optional */
}
save.onclick = () => {
  const saved = save.getAttribute('aria-pressed') !== 'true'
  paintSave(saved)
  try {
    localStorage.setItem(saveKey, saved ? 'yes' : 'no')
    toast(saved ? 'Saved on this device' : 'Removed from saved homes')
  } catch {
    toast(saved ? 'Saved for this visit' : 'Removed from saved homes')
  }
}
$('#share').onclick = async () => {
  const url = location.origin + location.pathname
  try {
    if (navigator.share) await navigator.share({ title: document.title, url })
    else {
      await navigator.clipboard.writeText(url)
      toast('Link copied')
    }
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) window.prompt('Copy this link', url)
  }
}
function updateNav() {
  all('nav a').forEach((a) => {
    if (a.getAttribute('href') === (location.hash || '#overview')) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  })
}
updateNav()
window.addEventListener('hashchange', updateNav)

const explorer = $<HTMLDialogElement>('#explorer')
all('[data-tour]').forEach(
  (el) =>
    (el.onclick = async () => {
      explorer.showModal()
      if (!explorer.querySelector('canvas')) {
        explorer.innerHTML =
          '<div class="loading"><span role="status">Building the house…</span><button class="outline">Back to the house</button></div>'
        $('button', explorer).onclick = () => explorer.close()
      }
      try {
        const [{ openTour }, { build }] = await Promise.all([import('./tour'), models[house.model]()])
        if (explorer.open) openTour(explorer, openPhoto, house, photoURL, build)
      } catch (error) {
        console.error(error)
        explorer.innerHTML = `<div class="loading"><h2>3D view unavailable</h2><p>This tour needs WebGL 2. Try a browser with hardware acceleration or explore the home in photos.</p><button class="outline">View photos</button><button class="outline">Back to the house</button></div>`
        const [photos, close] = all('button', explorer)
        close.onclick = () => explorer.close()
        photos.onclick = () => {
          explorer.close()
          openPhoto(gallery[0])
        }
        photos.focus()
      }
    }),
)

if (
  /^#(?:tour|3d|explore)$/.test(location.hash) ||
  ['tour', '3d', 'explore'].some((key) => new URLSearchParams(location.search).has(key))
) {
  $('.launch').click()
}
