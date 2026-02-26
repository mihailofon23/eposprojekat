/**
 * GeoStražar - Build-time disaster scraper
 * 
 * Ova skripta se pokreće ručno sa: npx tsx scripts/scrape-disasters.ts
 * Generiše src/data/globalDisasters.json sa aktuelnim incidentima.
 * 
 * Koristi cheerio za parsiranje javno dostupnih izvora.
 * Ako scraping ne uspe, prethodni JSON ostaje kao fallback.
 */

// NOTE: Za pokretanje instalirajte: npm install -D cheerio tsx
// Pokretanje: npx tsx scripts/scrape-disasters.ts

import * as fs from 'fs';
import * as path from 'path';

interface GlobalDisaster {
  id: string;
  datum: string;
  lokacija: string;
  zemlja: string;
  tip: string;
  kratak_opis: string;
  link: string;
}

const OUTPUT_PATH = path.resolve(__dirname, '../src/data/globalDisasters.json');

async function scrapeReliefWeb(): Promise<GlobalDisaster[]> {
  const results: GlobalDisaster[] = [];

  try {
    // ReliefWeb API - javno dostupan, bez autentifikacije
    const response = await fetch(
      'https://api.reliefweb.int/v1/disasters?appname=geostrazar-demo&limit=10&fields[include][]=name&fields[include][]=date&fields[include][]=country&fields[include][]=type&fields[include][]=url&sort[]=date:desc'
    );

    if (!response.ok) {
      throw new Error(`ReliefWeb API error: ${response.status}`);
    }

    const data = await response.json();

    for (const item of data.data || []) {
      const fields = item.fields;
      const countries = fields.country?.map((c: any) => c.name).join(', ') || 'Nepoznato';
      const types = fields.type?.map((t: any) => t.name).join(', ') || 'Nepoznato';
      const date = fields.date?.created ? new Date(fields.date.created).toISOString().split('T')[0] : 'N/A';

      // Map disaster type
      let tip = 'ostalo';
      const typeLower = types.toLowerCase();
      if (typeLower.includes('fire') || typeLower.includes('wildfire')) tip = 'požar';
      else if (typeLower.includes('earthquake')) tip = 'potres';
      else if (typeLower.includes('flood')) tip = 'poplava';
      else if (typeLower.includes('storm') || typeLower.includes('cyclone')) tip = 'oluja';

      results.push({
        id: `rw-${item.id}`,
        datum: date,
        lokacija: countries,
        zemlja: countries.split(',')[0].trim(),
        tip,
        kratak_opis: fields.name || 'Bez opisa',
        link: fields.url || `https://reliefweb.int/disaster/${item.id}`,
      });
    }

    console.log(`✅ Prikupljeno ${results.length} incidenata sa ReliefWeb-a`);
  } catch (error) {
    console.error('❌ Greška pri prikupljanju sa ReliefWeb:', error);
  }

  return results;
}

async function main() {
  console.log('🔍 GeoStražar Scraper - pokretanje...\n');

  const disasters = await scrapeReliefWeb();

  if (disasters.length === 0) {
    console.log('\n⚠️  Nema novih podataka. Prethodni JSON fajl ostaje nepromenjen (fallback).');
    return;
  }

  try {
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(disasters, null, 2), 'utf-8');
    console.log(`\n✅ Uspešno sačuvano ${disasters.length} incidenata u ${OUTPUT_PATH}`);
  } catch (error) {
    console.error('❌ Greška pri čuvanju fajla:', error);
  }
}

main();
