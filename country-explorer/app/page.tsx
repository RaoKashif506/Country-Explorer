import CountryBrowser from '../components/CountryBrowser';
import { fetchAllCountries } from '../utils/country-api-data';

export default async function Home() {
  const countries = await fetchAllCountries();

  return (
    <div className="text-black min-h-screen bg-white p-8">
      <main className="mx-auto max-w-8xl">
        <h1 className="text-3xl font-bold mb-6">Explorer The World</h1>
        <CountryBrowser countries={countries} />
      </main>
    </div>
  );
}
