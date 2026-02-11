const API_BASE = 'https://restcountries.com/v3.1';

export type Country = {
	cca3: string;
	cca2?: string;
	name: {
		common: string;
		official?: string;
	};
	flags: {
		svg?: string;
		png?: string;
		alt?: string;
	};
	region?: string;
	subregion?: string;
	capital?: string[];
	population?: number;
	latlng?: [number, number];
	currencies?: Record<string, { name: string; symbol?: string }>;
	languages?: Record<string, string>;
	borders?: string[];
	alt?: string[];
};

async function fetchJson(url: string) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
	return res.json();
}

function mapApiCountry(raw: any): Country {
	return {
		cca3: raw.cca3,
		cca2: raw.cca2,
		name: {
			common: raw.name?.common ?? raw.name,
			official: raw.name?.official,
		},
		flags: {
			svg: raw.flags?.svg,
			png: raw.flags?.png,
			alt: raw.flags?.alt,
		},
		region: raw.region,
		subregion: raw.subregion,
		capital: raw.capital,
		population: raw.population,
		latlng: raw.latlng,
		currencies: raw.currencies,
		languages: raw.languages,
		borders: raw.borders,
		alt: raw.alt,
	};
}

//fetch all independent countries and return a mapped `country[]`

export async function fetchAllCountries(): Promise<Country[]> {
	const fields = [
		'cca3',
		'cca2',
		'name',
		'flags',
		'region',
		'subregion',
		'capital',
		'population',
		'latlng',
		'currencies',
		'languages',
		'borders',
		'alt',
	].join(',');

	const url = `${API_BASE}/independent?status=true&fields=${fields}`;
	const data = await fetchJson(url);
	if (!Array.isArray(data)) return [];
	return data.map(mapApiCountry);
}

//Fetch a single country by its `cca3` code.

export async function fetchCountryByCCA3(cca3: string): Promise<Country | null> {
	if (!cca3) return null;
	const fields = ['cca3', 'cca2', 'name', 'flags', 'region', 'capital', 'population', 'latlng', 'borders', 'subregion', 'currencies', 'languages', 'alt'].join(',');
	const url = `${API_BASE}/alpha/${encodeURIComponent(cca3)}?fields=${fields}`;
	try {
		const data = await fetchJson(url);
		const raw = Array.isArray(data) ? data[0] : data;
		if (!raw) return null;
		return mapApiCountry(raw);
	} catch (err) {
		return null;
	}
}


