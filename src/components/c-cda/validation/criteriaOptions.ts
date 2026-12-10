// Server-side helpers that load the C-CDA validator dropdown options (USCDI V1/V3/V4) from the
// ccda-uscdi-certification-testdata GitHub repo through the GitHub contents API.

export type CriteriaOption = {
  name: string
  url: string
}

export type ScenarioOption = {
  name: string
  url: string
  download_url: string
}

type GitHubContentItem = {
  name: string
  url: string
  download_url: string | null
  type: string
}

// Only the ONC GitHub repos may be fetched. The scenario URL comes from the browser through a server action,
// so without this check the server could be made to fetch any URL (and send the GitHub token along).
const ALLOWED_GITHUB_API_PREFIX = 'https://api.github.com/repos/onc-healthit/'

// Cache GitHub listings for an hour. Unauthenticated GitHub API calls are limited to 60 per hour per server IP.
const GITHUB_CACHE_SECONDS = 3600

export const GITHUB_LOAD_ERROR_MESSAGE = 'The options could not be loaded at this time. Please try again later.'

const getGitHubHeaders = (): HeadersInit => {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' }
  // Optional: a GitHub token raises the API limit from 60 to 5,000 requests per hour
  const token = process.env.GITHUB_API_TOKEN
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

export const isAllowedGitHubUrl = (url: string): boolean => url.startsWith(ALLOWED_GITHUB_API_PREFIX)

// Returns the folder listing, or throws with the GitHub status so callers can log it
export async function fetchGitHubContents(url: string): Promise<GitHubContentItem[]> {
  if (!isAllowedGitHubUrl(url)) {
    throw new Error(`Refusing to fetch a URL outside ${ALLOWED_GITHUB_API_PREFIX}: ${url}`)
  }
  const res = await fetch(url, { headers: getGitHubHeaders(), next: { revalidate: GITHUB_CACHE_SECONDS } })
  if (!res.ok) {
    const rateLimitRemaining = res.headers.get('x-ratelimit-remaining')
    throw new Error(`GitHub API returned ${res.status} for ${url} (rate limit remaining: ${rateLimitRemaining})`)
  }
  const items = await res.json()
  if (!Array.isArray(items)) {
    throw new Error(`GitHub API did not return a folder listing for ${url}`)
  }
  return items
}

// Matches the criterion code in folder names such as "170.315_b2_CIRI_Amb" -> "b2"
const CRITERIA_CODE_PATTERN = /^170\.315_([a-z]\d+)_/i

// Comma-separated criterion codes to hide from the dropdown, e.g. "b2,b7,b9".
// The folders stay in the test data repo; they are only hidden in the UI.
const getExcludedCriteriaCodes = (): string[] =>
  (process.env.CCDA_VALIDATOR_EXCLUDED_CRITERIA || '')
    .split(',')
    .map((code) => code.trim().toLowerCase())
    .filter(Boolean)

const isExcludedCriteria = (name: string, excludedCodes: string[]): boolean => {
  const code = name.match(CRITERIA_CODE_PATTERN)?.[1]?.toLowerCase()
  return code !== undefined && excludedCodes.includes(code)
}

// "Select validation criteria" options. Returns an empty list if GitHub can't be reached,
// so the page still renders; the form then tells the user the options could not be loaded.
export async function getCriteriaOptions(githubUrl: string): Promise<CriteriaOption[]> {
  try {
    const items = await fetchGitHubContents(githubUrl)
    const excludedCodes = getExcludedCriteriaCodes()
    return items
      .filter((item) => item.type === 'dir' && !isExcludedCriteria(item.name, excludedCodes))
      .map(({ name, url }) => ({ name, url }))
  } catch (error) {
    console.error('Failed to load C-CDA validation criteria:', error)
    return []
  }
}

// "Select scenario file" options for one criterion folder (files only)
export async function getScenarioFiles(criteriaUrl: string): Promise<ScenarioOption[]> {
  const items = await fetchGitHubContents(criteriaUrl)
  return items
    .filter((item) => item.type === 'file' && item.download_url)
    .map(({ name, url, download_url }) => ({ name, url, download_url: download_url as string }))
}
