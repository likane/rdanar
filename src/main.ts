import './style.css'
import { discography, roleNames, type Release, type Role } from './data/discography'

const COLLAPSED_COUNT = 15

type Filter = 'all' | Role

const state = {
  filter: 'all' as Filter,
  query: '',
  expanded: false,
}

const $ = <T extends Element>(sel: string) => {
  const el = document.querySelector<T>(sel)
  if (!el) throw new Error(`Missing element: ${sel}`)
  return el
}

const tbody = $<HTMLTableSectionElement>('#disco-rows')
const search = $<HTMLInputElement>('#disco-search')
const status = $<HTMLParagraphElement>('#disco-status')
const toggle = $<HTMLButtonElement>('#disco-toggle')
const empty = $<HTMLParagraphElement>('#disco-empty')
const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
const total = $<HTMLElement>('#disco-total')

total.textContent = String(discography.length)

function matches(release: Release): boolean {
  if (state.filter !== 'all' && !release.roles.includes(state.filter)) return false
  const q = state.query.trim().toLowerCase()
  if (!q) return true
  return `${release.artist} ${release.record} ${release.label}`.toLowerCase().includes(q)
}

function row(release: Release): HTMLTableRowElement {
  const tr = document.createElement('tr')
  tr.className = 'border-t border-paper-line'
  const cells: [string, string][] = [
    [release.artist, 'py-4 pr-4 font-semibold'],
    [release.record, 'p-4 text-[#3a3732]'],
    [release.roles.map((k) => roleNames[k]).join(' · '), 'p-4 font-mono text-[13px] whitespace-nowrap'],
    [release.label, 'py-4 pl-4 text-stone'],
  ]
  for (const [text, cls] of cells) {
    const td = document.createElement('td')
    td.className = cls
    td.textContent = text
    tr.append(td)
  }
  return tr
}

function render(): void {
  const results = discography.filter(matches)
  const searching = state.query.trim() !== ''
  const visible = state.expanded || searching ? results : results.slice(0, COLLAPSED_COUNT)

  tbody.replaceChildren(...visible.map(row))
  empty.hidden = results.length > 0
  status.textContent = `Showing ${visible.length} of ${results.length}`

  const canToggle = !searching && results.length > COLLAPSED_COUNT
  toggle.hidden = !canToggle
  toggle.textContent = state.expanded ? 'Show fewer' : `Show all ${results.length}`
  toggle.setAttribute('aria-expanded', String(state.expanded))

  filterButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === state.filter))
  })
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter as Filter
    render()
  })
})

search.addEventListener('input', () => {
  state.query = search.value
  render()
})

toggle.addEventListener('click', () => {
  const wasExpanded = state.expanded
  state.expanded = !state.expanded
  render()
  if (wasExpanded) $('#discography').scrollIntoView({ block: 'start' })
})

// YouTube: click-to-load facade, so the page doesn't pull ~1 MB of player JS up front.
document.querySelectorAll<HTMLButtonElement>('[data-youtube]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.youtube!
    const iframe = document.createElement('iframe')
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
    iframe.title = btn.getAttribute('aria-label') ?? 'YouTube video'
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
    iframe.allowFullscreen = true
    iframe.className = 'absolute inset-0 h-full w-full'
    btn.replaceWith(iframe)
  })
})

$('#year').textContent = String(new Date().getFullYear())

render()
