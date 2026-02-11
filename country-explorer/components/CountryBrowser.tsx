"use client";

import React, { useMemo, useState, useRef, useEffect } from 'react';
import type { Country } from '../utils/country-api-data';
import CountryList from './CountryList';

type Props = { countries: Country[] };

function CountryBrowser({ countries }: Props) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const [regionOpen, setRegionOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setRegionOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setRegionOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const regions = useMemo(() => {
    const s = new Set<string>();
    countries.forEach((c) => { if (c.region) s.add(c.region); });
    return ['All', ...Array.from(s).sort()];
  }, [countries]);

  const regionColumns = useMemo(() => {
    const perCol = 3;
    const cols = Math.ceil(regions.length / perCol) || 1;
    return Array.from({ length: cols }, (_, i) => regions.slice(i * perCol, i * perCol + perCol));
  }, [regions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter((c) => {
      if (region !== 'All' && (c.region ?? '') !== region) return false;
      if (!q) return true;
      return c.name.common.toLowerCase().includes(q) || (c.cca3 && c.cca3.toLowerCase().includes(q));
    });
  }, [countries, query, region]);

  return (
    <div>
      <div className=" text-black mb-40 flex w-full items-center justify-center gap-6">
        <form className="mx-auto max-w-3xl w-full">
          <div className="flex rounded-3xl">
            <div ref={containerRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={regionOpen}
                onClick={() => setRegionOpen((o) => !o)}
                className="bg-zinc-300 inline-flex items-center rounded-3xl px-5 py-4 text-m text-gray-700 cursor-pointer"
              >
                {region}
                <svg className="ml-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
                </svg>
              </button>

              {regionOpen && (
                <ul role="listbox" className=" absolute left-0 mt-2 w-[min(80vw,320px)] rounded-3xl  bg-zinc-300 shadow-lg max-h-64 overflow-auto z-50">
                  <div
                    className="grid gap-2 p-2"
                    style={{ gridTemplateColumns: `repeat(${regionColumns.length}, minmax(0, 1fr))` }}
                  >
                    {regionColumns.map((col, ci) => (
                      <div key={ci} className="space-y-1">
                        {col.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => { setRegion(r); setRegionOpen(false); }}
                            className={`w-full text-left px-4 py-2 rounded-3xl ${r === region ? 'bg-gray-200' : 'hover:bg-gray-100'} cursor-pointer`}>
                            {r}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </ul>
              )}
            </div>

            <input
              type="search"
              aria-label="Search countries"
              className="bg-zinc-300 w-full rounded-3xl px-4 py-4 text-m ml-2 text-gray-900 placeholder-gray-500  "
              placeholder="Search country name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {/* <button
              type="button"
              aria-label="Search"
              className="inline-flex items-center rounded-3xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 "
            >
              <svg
                className="mr-1.5 h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
              Search
            </button> */}
          </div>
        </form>
      </div>

      <div>
        <p className="mb-4 text-m text-zinc-600">Showing {filtered.length} of {countries.length} countries</p>
        <CountryList countries={filtered} />
      </div>
    </div>
  );
}
export default CountryBrowser;
