/**
 * Live numbers, refreshed daily by a script on Nick's Mac Mini and published
 * next to his GitHub profile. The site re-reads them hourly, so no redeploy is needed.
 */
const LIVE_URL = "https://raw.githubusercontent.com/nickaurino/nickaurino/main/live.json"

/** `updated` is left out when the date is too old to be worth showing. */
export type LiveFact = { fact: string; updated?: string }
export type LiveFacts = Record<string, LiveFact>

function isFact(value: unknown): value is LiveFact {
  const entry = value as LiveFact | null
  return (
    typeof entry?.fact === "string" &&
    entry.fact.length <= 80 &&
    (entry.updated === undefined || /^\d{4}-\d{2}-\d{2}$/.test(entry.updated))
  )
}

/** Returns {} when the numbers can't be read: the pages are complete without them. */
export async function getLiveFacts(): Promise<LiveFacts> {
  try {
    const response = await fetch(LIVE_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return {}
    const { facts } = await response.json()
    return Object.fromEntries(
      Object.entries(facts ?? {}).filter((entry): entry is [string, LiveFact] => isFact(entry[1]))
    )
  } catch {
    return {}
  }
}

export function formatUpdated(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}
