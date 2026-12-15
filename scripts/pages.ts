import type { House } from '../src/house'
import orlando from '../src/houses/orlando.ts'
import villa from '../src/houses/lakeside-villa.ts'
import blue from '../src/houses/blue-pool-house.ts'
import { stays } from '../src/catalog.ts'

const homes: Record<string, House> = { orlando, 'lakeside-villa': villa, 'blue-pool-house': blue }
const assets = (slug: string) => (slug === 'orlando' ? '' : '/' + slug)
const icon = (key: string) => `<i data-icon="${key}"></i>`
const arrow =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const cube =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>'

export function picker() {
  return stays
    .map(
      ({ slug, title, facts, description, coverAlt }) => `
    <article>
      <a class="stay" href="/${slug}">
        <div class="cover"><img src="${assets(slug)}/cover.webp" alt="${coverAlt}" /></div>
        <h2>${title}${arrow}</h2>
        <div class="counts">${facts.map((f) => `<span>${f}</span>`).join('')}</div>
        <p>${description}</p>
      </a>
      <a class="quick-tour" href="/${slug}#tour" aria-label="Explore in 3D — ${title}">${cube}Explore in 3D</a>
    </article>`,
    )
    .join('')
}

export function listing(template: string, stay: (typeof stays)[number]) {
  const path = assets(stay.slug)
  const model = path + '/model.webp'
  const { photos, places, floors } = homes[stay.slug]
  for (const key of [...stay.shots, ...places.flatMap((p) => p.photos)]) {
    if (!Object.hasOwn(photos, key)) throw Error('Missing photo in ' + stay.slug + ': ' + key)
  }
  for (const place of places) {
    if (!floors[place.floor ?? 0] || !place.photos.length) throw Error('Incomplete stop: ' + place.name)
  }
  const tokens: Record<string, string> = {
    SLUG: stay.slug,
    TITLE: stay.title,
    LOCATION: stay.location,
    ASSETS: path,
    DESCRIPTION: stay.description + ' Explore the photos and interactive 3D tour.',
    IMAGE: path + '/house.webp',
    ALT: 'Furnished cutaway of ' + stay.title,
    HERO: stay.shots[0],
    ABOUT: stay.about,
    FACTS: stay.facts.map((f) => `<span>${f}</span>`).join(''),
    MODEL: `<img src="${model}" alt="" />`,
    GALLERY: stay.shots
      .map(
        (key, i) => `<button class="${i ? 'small' : 'hero'}" data-photo="${key}">
      <img src="${path}/photos/${key}.webp" alt="${photos[key]}" ${i ? '' : 'fetchpriority="high"'}/>
      ${i ? '' : `<span class="all-photos">${icon('grid')}View all <span id="count">${Object.keys(photos).length}</span> photos</span>`}
    </button>`,
      )
      .join(''),
    HIGHLIGHTS: stay.highlights
      .map(
        ([key, title, detail, short]) =>
          `<div>${icon(key)}<div><h2>${short ? `<span>${title}</span><span>${short}</span>` : title}</h2><p>${detail}</p></div></div>`,
      )
      .join(''),
  }
  return template.replace(/__([A-Z]+)__/g, (_, key) => tokens[key])
}
