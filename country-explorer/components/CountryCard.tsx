"use client";

import type { Country } from '../utils/country-api-data';
import Image from 'next/image';

type Props = { country: Country };

function CountryCard({ country }: Props) {
  const flag = country.flags?.png ?? country.flags?.svg;

  return (
    <article className="items-center rounded-3xl p-5 bg-zinc-100 shadow-sm hover:shadow-2xl hover:scale-101 transform transition duration-200 ease-in-out">
      {flag ? (
        <figure className="">
          <Image src={flag} width={100} height={50} alt={country.flags?.alt ?? country.name.common} className="h-50 w-120 rounded-sm object-fill" />
          {country.flags?.alt ? (
            <figcaption className="mt-5 text-m text-black ">{country.flags.alt}</figcaption>
          ) : null}
        </figure>
      ) : (
        <div className="h-12 w-16 flex-none rounded-m bg-zinc-100" />
      )}
      <div>
        <h3 className="text-lg font-bold">{country.name.common}</h3>
        <p className="text-m  text-black"><span className='font-bold'>Region:</span>{country.region ?? '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Subregion:</span>{country.subregion ?? '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Capital:</span>{country.capital?.[0] ?? '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Population:</span>{country.population ? country.population.toLocaleString() : '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Currencies:</span>{country.currencies ? Object.entries(country.currencies).map(([code, c]) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ') : '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Languages:</span>{country.languages ? Object.values(country.languages).join(', ') : '—'}</p>
        <p className="text-m text-black"><span className='font-bold'>Codes:</span>{country.cca2 ?? '—'} / {country.cca3}</p>
      </div>
    </article>
  );
}
export default CountryCard;
