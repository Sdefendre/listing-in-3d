import {
  BedDouble,
  Waves,
  Gamepad2,
  ArrowUp,
  ArrowUpRight,
  Box,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  CigaretteOff,
  CookingPot,
  DoorOpen,
  Grid2x2,
  Heart,
  House,
  LampDesk,
  LayoutDashboard,
  Maximize2,
  Minus,
  Moon,
  MoonStar,
  Palmtree,
  PartyPopper,
  PawPrint,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Share,
  Snowflake,
  Sun,
  Sunset,
  Tv,
  Users,
  WashingMachine,
  Wifi,
  X,
  Eye,
  EyeOff,
  type IconNode,
} from 'lucide'

const icons = {
  waves: Waves,
  games: Gamepad2,
  bed: BedDouble,
  home: House,
  palm: Palmtree,
  cube: Box,
  share: Share,
  heart: Heart,
  grid: Grid2x2,
  car: CarFront,
  desk: LampDesk,
  paw: PawPrint,
  close: X,
  arrow: ArrowUpRight,
  up: ArrowUp,
  left: ChevronLeft,
  right: ChevronRight,
  wifi: Wifi,
  kitchen: CookingPot,
  tv: Tv,
  laundry: WashingMachine,
  cool: Snowflake,
  users: Users,
  quiet: MoonStar,
  party: PartyPopper,
  smoke: CigaretteOff,
  check: Check,
  door: DoorOpen,
  plan: LayoutDashboard,
  reset: RotateCcw,
  plus: Plus,
  minus: Minus,
  expand: Maximize2,
  play: Play,
  pause: Pause,
  sun: Sun,
  sunset: Sunset,
  night: Moon,
  eye: Eye,
  hide: EyeOff,
} satisfies Record<string, IconNode>
export type Icon = keyof typeof icons

export function icon(key: Icon) {
  const paths = icons[key]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([name, v]) => `${name}="${v}"`)
          .join(' ')}/>`,
    )
    .join('')
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`
}

export const $ = <T extends HTMLElement = HTMLElement>(query: string, parent: ParentNode = document) =>
  parent.querySelector<T>(query)!
export const all = (query: string, parent: ParentNode = document) =>
  Array.from(parent.querySelectorAll<HTMLElement>(query))
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
export const wrap = (i: number, length: number) => (i + length) % length

export function swipe(el: HTMLElement, move: (direction: number) => void) {
  let start: Touch | undefined
  el.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : undefined
    },
    { passive: true },
  )
  el.addEventListener('touchcancel', () => {
    start = undefined
  })
  el.addEventListener('touchend', (e) => {
    if (!start) return
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1)
    start = undefined
  })
}
