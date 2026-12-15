import type { House, Photo } from './house'
import type { ModelBuilder } from './model/scene'
import { makeScene } from './model/scene'
import { $, all, icon, wrap, swipe } from './ui'
import './tour.css'

function plan({ places, floors }: House, floor: number) {
  const [left, top, width, depth] = floors[floor].bounds
  return places
    .map(({ name, plan: [x, z, w, d], floor: level = 0, outside }, i) =>
      level !== floor
        ? ''
        : `<button data-stop="${i}" class="${outside ? 'outdoor' : ''}" aria-label="${i + 1} ${name}" title="${name}" style="--left:${(100 * (x - left)) / width}%;--top:${(100 * (z - top)) / depth}%;--width:${(100 * w) / width}%;--height:${(100 * d) / depth}%">${i + 1}</button>`,
    )
    .join('')
}

function buildTour(
  dialog: HTMLDialogElement,
  openPhoto: (photo: Photo) => void,
  house: House,
  photoURL: (key: string) => string,
  build: ModelBuilder,
) {
  const { places, photos, floors } = house
  let floor = 0
  dialog.classList.toggle('multi', floors.length > 1)
  dialog.innerHTML = `
    <div class="stage"><canvas aria-label="House model. Drag to look around, pinch or scroll to zoom. Use arrow keys for rooms."></canvas></div>
    <div class="markers" role="group" aria-label="Explore a place">
      ${places.map(({ name }, i) => `<button data-stop="${i}" title="${name}"><span>${i + 1}</span> <strong>${name}</strong><i></i></button>`).join('')}
    </div>
    <div class="tour-top">
      <div class="tour-name"><button id="leave" class="round frosted" aria-label="Close tour" title="Close tour (Esc)">${icon('close')}</button>
        <div><h2>${$('#title').textContent}</h2><p>Approximate layout</p></div>
      </div>
      <div class="moods frosted" role="group" aria-label="Lighting">
        ${(['sun', 'sunset', 'night'] as const).map((key, i) => `<button aria-pressed="${i === 0}">${icon(key)}${['Day', 'Sunset', 'Night'][i]}</button>`).join('')}
      </div>
      <button id="guide"></button>
    </div>
    <div class="levels frosted" role="group" aria-label="Show floor">${floors.map(({ name }) => `<button>${name}</button>`).join('')}</div>
    <button class="back frosted" hidden>${icon('left')}Overview</button>
    <aside class="detail frosted" aria-label="Room details" hidden>
      <div class="carousel">
        <button id="enlarge" aria-label="Open photo"><img alt="" draggable="false"><span>${icon('expand')}</span></button>
        <button id="prev-image" aria-label="Previous room photo">${icon('left')}</button>
        <button id="next-image" aria-label="Next room photo">${icon('right')}</button>
        <span class="photo-count"></span>
      </div>
      <div class="description" aria-live="polite"><h3></h3><p></p></div>
      <div class="step">
        <button class="round" aria-label="Previous place" title="Previous place (←)">${icon('left')}</button>
        <span></span>
        <button class="round" aria-label="Next place" title="Next place (→)">${icon('right')}</button>
      </div>
    </aside>
    <div class="plans">
      <button class="plan-toggle frosted" aria-label="Floor plan" aria-expanded="false">${icon('plan')}<span>Floor plan</span></button>
      <div class="plan-box frosted">
        <div class="plan-content">${floors.map(({ name }, i) => `<span>${name}</span><div class="plan" role="group" aria-label="${name} rooms">${plan(house, i)}</div>`).join('')}<small>Approximate layout</small></div>
        <div class="plan-list">${places.map(({ name }, i) => `<button data-stop="${i}"><span>${i + 1}</span>${name}</button>`).join('')}</div>
      </div>
    </div>
    <div class="hints frosted"><span>Drag to orbit</span><span class="desktop">Scroll to zoom</span><span class="touch">Pinch to zoom</span><span class="desktop">← → Browse rooms</span></div>
    <div class="tools frosted">
      <button class="round" id="visibility" aria-label="Hide markers"></button>
      <button class="round" id="view" hidden></button>
      <button class="round" id="restore" aria-label="Reset view" title="Reset view">${icon('reset')}</button>
      <button class="round" id="in" aria-label="Zoom in" title="Zoom in">${icon('plus')}</button>
      <button class="round" id="out" aria-label="Zoom out" title="Zoom out">${icon('minus')}</button>
    </div>`

  const canvas = $<HTMLCanvasElement>('canvas', dialog)
  const markers = $('.markers')
  const pins = all('button', markers)
  const card = $('.detail')
  const planToggle = $('.plan-toggle')
  const planPanel = $('.plans')
  const guide = $('#guide')
  const back = $('.back')
  const view = $('#view')
  const markerToggle = $('#visibility')
  let current = -1,
    imageIndex = 0,
    playing = false,
    labels = true
  let timer: number | undefined
  let planOpen = false

  const obstacles = all('.levels, .moods, .plans, .hints, .tools', dialog)
  function positionPins() {
    if (markers.hidden) return
    const occupied: number[][] = []
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    const phone = w <= 700 && h > 540
    const top = phone ? 132 : h <= 540 ? 70 : 84
    for (const el of obstacles) {
      const box = el.getBoundingClientRect()
      if (box.width) occupied.push([box.left - 4, box.top - 4, box.right + 4, box.bottom + 4])
    }
    // Try a short leader first. Move the label, keeping its tip on the room.
    const sizes = pins.map((button) => [button.offsetWidth, button.offsetHeight])
    for (const [i, button] of pins.entries()) {
      if (button.hidden) continue
      const [x, y] = scene.project(places[i].pin)
      const [bw, bh] = sizes[i]
      const radius = bw / 2
      const fit = (dx: number, dy: number) => {
        const cx = x + dx,
          cy = y + dy
        if (cx - radius < 6 || cx + radius > w - 6 || cy - bh / 2 < top || cy + bh / 2 > h - 82) return false
        if (
          occupied.some(
            ([l, t, r, b]) => cx + radius > l && cx - radius < r && cy + bh / 2 > t && cy - bh / 2 < b,
          )
        )
          return false
        occupied.push([cx - radius - 4, cy - bh / 2 - 5, cx + radius + 4, cy + bh / 2 + 5])
        button.style.left = cx - radius + 'px'
        button.style.top = cy - bh / 2 + 'px'
        const leader = button.lastElementChild as HTMLElement
        leader.style.height = Math.hypot(dx, dy) + 'px'
        leader.style.transform = 'rotate(' + Math.atan2(dx, -dy) + 'rad)'
        return true
      }
      const offset = phone ? 26 : 32
      // Dense views need a wider search around the projected point.
      const place = () => {
        if (fit(0, -offset) || fit(0, -offset - 18)) return true
        for (let reach = offset; reach <= 112; reach += 22) {
          if (fit(-radius, -reach) || fit(radius, -reach) || fit(0, reach)) return true
          for (const side of [-1, 1]) {
            const shift = side * (radius + reach / 2)
            if (fit(shift, -reach) || fit(shift, reach) || fit(shift, 0)) return true
          }
        }
        // Landscape phones have space beside the model even when a row is full.
        const dy = Math.min(h - 82 - bh / 2, Math.max(top + bh / 2, y)) - y
        for (let dx = radius + 16; dx <= 220; dx += 16) {
          if (fit(-dx, dy) || fit(dx, dy)) return true
        }
        return false
      }
      const found = x >= 0 && x <= w && y >= 0 && y <= h && place()
      button.style.visibility = found ? 'visible' : 'hidden'
    }
  }
  const scene = makeScene(canvas, house, build, positionPins, () => {
    if (playing) play(false)
  })
  function togglePlan(show: boolean) {
    planOpen = show
    planPanel.classList.toggle('expanded', show)
    planToggle.setAttribute('aria-expanded', String(show))
  }
  function showLabels() {
    markers.hidden = current !== -1 || !labels
    markerToggle.innerHTML = icon(labels ? 'hide' : 'eye')
    markerToggle.title = labels ? 'Hide markers' : 'Show markers'
    markerToggle.setAttribute('aria-label', markerToggle.title)
    if (!markers.hidden) positionPins()
  }
  function photo(i: number) {
    if (current < 0) return
    const images = places[current].photos
    imageIndex = wrap(i, images.length)
    const key = images[imageIndex]
    const img = $<HTMLImageElement>('#enlarge img')
    img.onload = () => img.classList.toggle('wide', img.naturalWidth > img.naturalHeight)
    img.src = photoURL(key)
    img.alt = photos[key]
    $('.carousel').classList.toggle('single', images.length === 1)
    $('.photo-count').textContent = `${imageIndex + 1} / ${images.length}`
  }
  function setView(eyeLevel: boolean) {
    dialog.classList.toggle('eye-level', eyeLevel)
    view.hidden = !places[current]?.lens
    view.innerHTML = icon(eyeLevel ? 'cube' : 'eye')
    view.title = eyeLevel ? 'Show cutaway' : 'Show eye-level view'
    view.setAttribute('aria-label', view.title)
    scene.go(current, eyeLevel, false, floor)
  }
  view.onclick = () => {
    play(false)
    setView(!dialog.classList.contains('eye-level'))
  }
  function select(i: number, auto = false) {
    if (!auto) play(false)
    togglePlan(false)
    current = i
    if (i >= 0) floor = places[i].floor ?? 0
    pins.forEach((pin, n) => (pin.hidden = (places[n].floor ?? 0) !== floor))
    all('.levels button').forEach((button, n) => button.setAttribute('aria-pressed', String(n === floor)))
    const overview = i === -1
    dialog.classList.toggle('in-room', !overview)
    card.hidden = back.hidden = overview
    markerToggle.hidden = !overview
    all('[data-stop]', planPanel).forEach((b) =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.stop) === i)),
    )
    if (!overview) {
      const place = places[i]
      $('.description h3').textContent = place.name
      $('.description p').textContent = place.note
      $('.step span').textContent = `${i + 1} of ${places.length} places`
      photo(0)
    }
    showLabels()
    setView(Boolean(places[i]?.lens))
    // Hiding the active marker or Back button can return focus to the
    // document body, outside the dialog's keyboard handler.
    const active = document.activeElement as HTMLElement | null
    if (!auto && (!active?.offsetWidth || !dialog.contains(active))) {
      $(overview ? '#leave' : '.back').focus({ preventScroll: true })
    }
  }
  all('.levels button').forEach(
    (button, i) =>
      (button.onclick = () => {
        floor = i
        select(-1)
      }),
  )
  function play(start: boolean) {
    if (!start && !playing && guide.firstChild) return
    clearTimeout(timer)
    playing = start
    guide.innerHTML = start ? `${icon('pause')}Pause tour` : `${icon('play')}Guided tour`
    if (!start) return
    if (current < 0)
      select(
        places.findIndex((p) => (p.floor ?? 0) === floor),
        true,
      )
    timer = window.setTimeout(() => {
      if (current === places.length - 1) {
        select(-1)
        return
      }
      select(current + 1, true)
      play(true)
    }, 6300)
  }
  function light(i: number) {
    all('.moods button').forEach((el, n) => el.setAttribute('aria-pressed', String(n === i)))
    dialog.classList.toggle('night', i === 2)
    scene.light(i)
  }
  function step(dir: number) {
    select(wrap(current < 0 && dir < 0 ? -1 : current + dir, places.length))
  }
  const [prev, next] = all('.step button')
  prev.onclick = () => step(-1)
  next.onclick = () => step(1)
  all('[data-stop]', dialog).forEach((el) => (el.onclick = () => select(Number(el.dataset.stop))))
  all('.moods button').forEach((el, i) => (el.onclick = () => light(i)))
  back.onclick = () => select(-1)
  guide.onclick = () => play(!playing)
  markerToggle.onclick = () => {
    labels = !labels
    showLabels()
  }
  $('#restore').onclick = () => setView(dialog.classList.contains('eye-level'))
  $('#in').onclick = () => scene.zoom(1.24)
  $('#out').onclick = () => scene.zoom(1 / 1.24)
  $('#leave').onclick = () => dialog.close()
  planToggle.onclick = () => {
    play(false)
    togglePlan(!planOpen)
  }
  dialog.addEventListener('pointerdown', (e) => {
    if (!planPanel.contains(e.target as Node)) togglePlan(false)
  })
  $('#enlarge').onclick = () => {
    play(false)
    openPhoto(places[current].photos[imageIndex])
  }
  const nextPhoto = (d: number) => {
    play(false)
    photo(imageIndex + d)
  }
  $('#next-image').onclick = () => nextPhoto(1)
  $('#prev-image').onclick = () => nextPhoto(-1)
  swipe($('.carousel'), nextPhoto)
  dialog.onkeydown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') step(e.key === 'ArrowLeft' ? -1 : 1)
    else if (e.key === 'Home') select(-1)
    else if (e.key === '+' || e.key === '=') scene.zoom(1.25)
    else if (e.key === '-') scene.zoom(0.8)
    else return
    e.preventDefault()
  }
  dialog.oncancel = (e) => {
    if (planOpen) {
      e.preventDefault()
      togglePlan(false)
      planToggle.focus()
    }
  }
  dialog.onclose = () => {
    play(false)
    scene.stop()
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) play(false)
  })
  return () => {
    floor = 0
    scene.start()
    labels = true
    light(0)
    select(-1)
    $('#leave').focus()
  }
}
let start: (() => void) | undefined
export function openTour(...args: Parameters<typeof buildTour>) {
  start ??= buildTour(...args)
  start()
}
