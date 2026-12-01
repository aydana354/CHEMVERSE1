/**
 * Собирает реальные фотографии элементов из Wikipedia/Wikimedia Commons
 * пакетными запросами (prop=pageimages). Запуск: node scripts/fetch-photos.mjs
 */
import { writeFile, mkdir, readFile } from 'node:fs/promises';

const ELEMENTS = {
  H: 'Hydrogen', He: 'Helium', Li: 'Lithium', Be: 'Beryllium', B: 'Boron', C: 'Carbon',
  N: 'Nitrogen', O: 'Oxygen', F: 'Fluorine', Ne: 'Neon', Na: 'Sodium', Mg: 'Magnesium',
  Al: 'Aluminium', Si: 'Silicon', P: 'Phosphorus', S: 'Sulfur', Cl: 'Chlorine', Ar: 'Argon',
  K: 'Potassium', Ca: 'Calcium', Sc: 'Scandium', Ti: 'Titanium', V: 'Vanadium', Cr: 'Chromium',
  Mn: 'Manganese', Fe: 'Iron', Co: 'Cobalt', Ni: 'Nickel', Cu: 'Copper', Zn: 'Zinc',
  Ga: 'Gallium', Ge: 'Germanium', As: 'Arsenic', Se: 'Selenium', Br: 'Bromine', Kr: 'Krypton',
  Rb: 'Rubidium', Sr: 'Strontium', Y: 'Yttrium', Zr: 'Zirconium', Nb: 'Niobium', Mo: 'Molybdenum',
  Tc: 'Technetium', Ru: 'Ruthenium', Rh: 'Rhodium', Pd: 'Palladium', Ag: 'Silver', Cd: 'Cadmium',
  In: 'Indium', Sn: 'Tin', Sb: 'Antimony', Te: 'Tellurium', I: 'Iodine', Xe: 'Xenon',
  Cs: 'Caesium', Ba: 'Barium', La: 'Lanthanum', Ce: 'Cerium', Pr: 'Praseodymium', Nd: 'Neodymium',
  Pm: 'Promethium', Sm: 'Samarium', Eu: 'Europium', Gd: 'Gadolinium', Tb: 'Terbium', Dy: 'Dysprosium',
  Ho: 'Holmium', Er: 'Erbium', Tm: 'Thulium', Yb: 'Ytterbium', Lu: 'Lutetium', Hf: 'Hafnium',
  Ta: 'Tantalum', W: 'Tungsten', Re: 'Rhenium', Os: 'Osmium', Ir: 'Iridium', Pt: 'Platinum',
  Au: 'Gold', Hg: 'Mercury (element)', Tl: 'Thallium', Pb: 'Lead', Bi: 'Bismuth', Po: 'Polonium',
  At: 'Astatine', Rn: 'Radon', Fr: 'Francium', Ra: 'Radium', Ac: 'Actinium', Th: 'Thorium',
  Pa: 'Protactinium', U: 'Uranium', Np: 'Neptunium', Pu: 'Plutonium', Am: 'Americium', Cm: 'Curium',
  Bk: 'Berkelium', Cf: 'Californium', Es: 'Einsteinium', Fm: 'Fermium', Md: 'Mendelevium',
  No: 'Nobelium', Lr: 'Lawrencium', Rf: 'Rutherfordium', Db: 'Dubnium', Sg: 'Seaborgium',
  Bh: 'Bohrium', Hs: 'Hassium', Mt: 'Meitnerium', Ds: 'Darmstadtium', Rg: 'Roentgenium',
  Cn: 'Copernicium', Nh: 'Nihonium', Fl: 'Flerovium', Mc: 'Moscovium', Lv: 'Livermorium',
  Ts: 'Tennessine', Og: 'Oganesson',
};

const byTitle = new Map();
for (const [sym, title] of Object.entries(ELEMENTS)) byTitle.set(title.toLowerCase(), sym);

let previous = {};
try {
  previous = JSON.parse(await readFile('src/data/elementPhotos.json', 'utf8'));
} catch {}

const out = { ...previous };
const titles = Object.values(ELEMENTS);

async function batch(list) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2' +
    '&prop=pageimages&piprop=thumbnail|original&pithumbsize=900&pilicense=any&redirects=1&titles=' +
    encodeURIComponent(list.join('|'));
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'CHEMVERSE/1.0 (educational)' } });
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 2500));
        continue;
      }
      if (!res.ok) throw new Error(String(res.status));
      const json = await res.json();
      const q = json.query || {};
      const redirects = new Map((q.redirects || []).map((r) => [r.to.toLowerCase(), r.from.toLowerCase()]));
      const normalized = new Map((q.normalized || []).map((n) => [n.to.toLowerCase(), n.from.toLowerCase()]));

      for (const page of q.pages || []) {
        const title = (page.title || '').toLowerCase();
        let sym = byTitle.get(title);
        if (!sym) {
          const norm = normalized.get(title);
          if (norm) sym = byTitle.get(norm);
        }
        if (!sym) {
          const redir = redirects.get(title);
          if (redir) sym = byTitle.get(redir);
        }
        if (!sym || !(page.original || page.thumbnail)) continue;
        const original = (page.original?.source || page.thumbnail.source).replace(/^http:/, 'https:');
        const thumb = (page.thumbnail?.source || original).replace(/^http:/, 'https:');
        out[sym] = {
          img: original,
          thumb,
          page: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
          credit: 'Wikimedia Commons',
        };
      }
      return;
    } catch (err) {
      await new Promise((r) => setTimeout(r, 1200));
    }
  }
}

for (let i = 0; i < titles.length; i += 20) {
  const chunk = titles.slice(i, i + 20);
  await batch(chunk);
  process.stdout.write(`пакет ${i / 20 + 1}: ${Object.keys(out).length}/118\n`);
  await new Promise((r) => setTimeout(r, 700));
}

await mkdir('src/data', { recursive: true });
await writeFile('src/data/elementPhotos.json', JSON.stringify(out, null, 1));
const missing = Object.keys(ELEMENTS).filter((s) => !out[s]);
console.log(`Итого ${Object.keys(out).length}/118. Без фото: ${missing.join(', ') || '—'}`);
