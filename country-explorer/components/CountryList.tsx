"use client";

import CountryCard from './CountryCard';
import type { Country } from '../utils/country-api-data';

type Props = { countries: Country[] };

function CountryList({ countries }: Props) {
  if (!countries || countries.length === 0) {
    return <p className="text-sm text-zinc-600">No countries available.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {countries.map((c) => (
        <CountryCard key={c.cca3} country={c} />
      ))}
    </div>
  );
}
export default CountryList;
