const COUNTRIES_ENDPOINT = "https://api.first.org/data/v1/countries?limit=300";

const CACHE_KEY = "wemaware-country-options-v1";

export interface CountryOption {
  id: string;
  label: string;
}

interface FirstCountry {
  country: string;
  region: string;
}

interface FirstCountriesResponse {
  status?: string;
  data?: Record<string, FirstCountry>;
}

function readCachedCountries(): CountryOption[] | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);

    if (!cached) return null;

    const parsed = JSON.parse(cached) as unknown;

    if (!Array.isArray(parsed)) return null;

    const validCountries = parsed.filter(
      (item): item is CountryOption =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CountryOption).id === "string" &&
        typeof (item as CountryOption).label === "string"
    );

    return validCountries.length > 0 ? validCountries : null;
  } catch {
    return null;
  }
}

function cacheCountries(countries: CountryOption[]): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(countries));
  } catch {
    // The form can continue without session storage.
  }
}

export async function fetchCountries(
  signal?: AbortSignal
): Promise<CountryOption[]> {
  const cached = readCachedCountries();

  if (cached) return cached;

  const response = await fetch(COUNTRIES_ENDPOINT, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Country API returned ${response.status}.`);
  }

  const result = (await response.json()) as FirstCountriesResponse;

  if (!result.data || typeof result.data !== "object") {
    throw new Error("Country API returned an invalid response.");
  }

  const countries = Object.entries(result.data)
    .filter(
      ([countryCode, country]) =>
        /^[A-Z]{2}$/.test(countryCode) &&
        typeof country.country === "string" &&
        country.country.trim().length > 0
    )
    .map(([countryCode, country]) => ({
      id: countryCode,
      label: country.country.trim(),
    }))
    .sort((a, b) =>
      a.label.localeCompare(b.label, "en", {
        sensitivity: "base",
      })
    );

  if (countries.length === 0) {
    throw new Error("No countries were returned.");
  }

  cacheCountries(countries);

  return countries;
}
