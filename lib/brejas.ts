// Reads the public, already-projected batch list that Brejas serves from its own cache.
// That endpoint never calls Brewfather, so a daily revalidate keeps us at one cheap call per day.
const BATCHES_URL = 'https://brejas.hugo.dev.br/api/batches'
const REVALIDATE_SECONDS = 60 * 60 * 24
const CARBONATION_DAYS = 10
const DAY_MS = 24 * 60 * 60 * 1000

type BatchStatus = 'Planning' | 'Brewing' | 'Fermenting' | 'Conditioning' | 'Completed' | 'Archived'

interface BrejasBatch {
  _id: string
  status: BatchStatus
  brewDate: number
  fermentationStartDate: number
  bottlingDate: number
  recipe: {
    name: string
    style: { name: string }
    abv: number
    ibu: number
    og: number
    fg: number
    color: number
  }
}

export interface Beer {
  id: string
  name: string
  style: string
  abv: number
  ibu: number
  og: number
  fg: number
  srm: number
  readyAt: number
  /** 1-based day since fermentation started, and the total days until ready. */
  day: number
  totalDays: number
}

export interface BrewMenu {
  fetchedAt: number
  onTap: Beer[]
  inProgress: Beer[]
}

// Same cleanup Brejas applies: drops "v2.1", "[pending]", "(Batch #25)".
function displayName(recipeName: string) {
  return recipeName
    .replace(/\[[^\]]*\]|\([^)]*\)/g, '')
    .replace(/\bv\d+(\.\d+)*\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function toBeer(batch: BrejasBatch, now: number): Beer {
  const readyAt = batch.bottlingDate + CARBONATION_DAYS * DAY_MS
  return {
    id: batch._id,
    name: displayName(batch.recipe.name),
    style: batch.recipe.style.name,
    abv: batch.recipe.abv,
    ibu: batch.recipe.ibu,
    og: batch.recipe.og,
    fg: batch.recipe.fg,
    srm: batch.recipe.color,
    readyAt,
    day: Math.floor((now - batch.fermentationStartDate) / DAY_MS) + 1,
    totalDays: Math.ceil((readyAt - batch.fermentationStartDate) / DAY_MS),
  }
}

export async function fetchBrewMenu(): Promise<BrewMenu> {
  const response = await fetch(BATCHES_URL, { next: { revalidate: REVALIDATE_SECONDS } })
  if (!response.ok) {
    throw new Error(`Brejas responded ${response.status}`)
  }
  const batches: BrejasBatch[] = await response.json()
  const now = Date.now()
  const menu: BrewMenu = {
    fetchedAt: Number(response.headers.get('X-Menu-Fetched-At')),
    onTap: [],
    inProgress: [],
  }
  for (const batch of batches) {
    const beer = toBeer(batch, now)
    if (batch.status === 'Conditioning' && now >= beer.readyAt) {
      menu.onTap.push(beer)
    } else if (batch.status === 'Brewing' || batch.status === 'Fermenting' || batch.status === 'Conditioning') {
      menu.inProgress.push(beer)
    }
  }
  menu.inProgress.sort((a, b) => a.readyAt - b.readyAt)
  return menu
}
