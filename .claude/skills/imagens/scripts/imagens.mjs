#!/usr/bin/env node
// imagens.mjs: fotos para landing pages. Sem dependências obrigatórias (Node 18+).
// Comandos: plan | search | fetch | local | manifest
// Chaves opcionais por variável de ambiente: PEXELS_API_KEY, UNSPLASH_ACCESS_KEY. Wikimedia funciona sem chave.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NICHOS = path.join(HERE, '..', 'nichos');
const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const k = rest[i].slice(2);
    const v = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
    args[k] = v;
  }
}
const MANIFEST = args.manifest || 'imagens-manifest.json';
const die = (m) => { console.error('erro: ' + m); process.exit(1); };
const readManifest = () => (fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : { imagens: [] });
const writeManifest = (m) => fs.writeFileSync(MANIFEST, JSON.stringify(m, null, 2));
const loadNicho = (n) => {
  const f = path.join(NICHOS, `${n}.json`);
  return JSON.parse(fs.readFileSync(fs.existsSync(f) ? f : path.join(NICHOS, 'generico.json'), 'utf8'));
};
const strip = (s) => String(s || '').replace(/<[^>]*>/g, '').trim();

async function getJson(url, headers = {}) {
  const r = await fetch(url, { headers: { 'User-Agent': 'imagens-skill/1.0', ...headers } });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText} em ${new URL(url).host}`);
  return r.json();
}

async function pexels(q, per, orient) {
  const key = process.env.PEXELS_API_KEY; if (!key) return [];
  const u = `https://api.pexels.com/v1/search?${new URLSearchParams({ query: q, per_page: per, ...(orient && { orientation: orient }) })}`;
  const j = await getJson(u, { Authorization: key });
  return (j.photos || []).map((p) => ({ id: `pexels-${p.id}`, provider: 'pexels', url: p.src.large2x || p.src.original, thumb: p.src.medium, width: p.width, height: p.height, author: p.photographer, license: 'Pexels License', page: p.url, alt: p.alt || '' }));
}
async function unsplash(q, per, orient) {
  const key = process.env.UNSPLASH_ACCESS_KEY; if (!key) return [];
  const u = `https://api.unsplash.com/search/photos?${new URLSearchParams({ query: q, per_page: per, ...(orient && { orientation: orient }) })}`;
  const j = await getJson(u, { Authorization: `Client-ID ${key}` });
  return (j.results || []).map((p) => ({ id: `unsplash-${p.id}`, provider: 'unsplash', url: p.urls.regular, thumb: p.urls.small, width: p.width, height: p.height, author: p.user?.name, license: 'Unsplash License', page: p.links?.html, alt: p.alt_description || '', downloadPing: p.links?.download_location }));
}
const OK_LIC = /^(cc0|cc[ -]by(-sa)?[ -]\d|public domain|pd\b|pdm)/i;
async function wikimedia(q, per) {
  const u = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrsearch: `${q} filetype:bitmap`, gsrlimit: String(per), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '2000', origin: '*' })}`;
  const j = await getJson(u);
  const out = [];
  for (const p of Object.values(j.query?.pages || {})) {
    const ii = p.imageinfo?.[0]; if (!ii || ii.mime !== 'image/jpeg' || ii.width < 1600) continue;
    const m = ii.extmetadata || {}; const lic = strip(m.LicenseShortName?.value);
    if (!OK_LIC.test(lic) || /\b(nc|nd)\b/i.test(lic)) continue;
    out.push({ id: `commons-${p.pageid}`, provider: 'wikimedia', url: ii.thumburl || ii.url, thumb: ii.thumburl || ii.url, width: ii.width, height: ii.height, author: strip(m.Artist?.value) || 'Autor desconhecido', license: lic, page: ii.descriptionurl, alt: strip(m.ObjectName?.value) });
  }
  return out;
}

async function download(url, file) {
  const r = await fetch(url, { headers: { 'User-Agent': 'imagens-skill/1.0' } });
  if (!r.ok) throw new Error(`download falhou: ${r.status}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
}
// Otimiza com sharp se existir (npm i -D sharp); senão copia o arquivo como está.
async function optimize(src, outBase, widths = [640, 1280, 1920]) {
  let sharp; try { sharp = (await import('sharp')).default; } catch { sharp = null; }
  fs.mkdirSync(path.dirname(outBase), { recursive: true });
  if (!sharp) { const ext = path.extname(src) || '.jpg'; fs.copyFileSync(src, outBase + ext); return { files: [outBase + ext], otimizado: false }; }
  const files = [];
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    if (meta.width && w > meta.width && w !== widths[0]) continue;
    for (const fmt of ['avif', 'webp']) {
      const f = `${outBase}-${w}.${fmt}`;
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true })[fmt]({ quality: fmt === 'avif' ? 55 : 78 }).toFile(f);
      files.push(f);
    }
  }
  return { files, otimizado: true };
}

const cmds = {
  async plan() {
    const n = loadNicho(args.nicho || 'generico');
    console.log(JSON.stringify(n, null, 2));
  },
  async search() {
    const q = args.q; const per = Number(args.per || 8); const orient = args.orientation;
    if (!q) die('use --q "busca em inglês"');
    const provs = { pexels, unsplash, wikimedia };
    const wanted = args.provider ? [args.provider] : ['pexels', 'unsplash', 'wikimedia'];
    const found = []; const avisos = [];
    for (const p of wanted) {
      if (p === 'pexels' && !process.env.PEXELS_API_KEY) { avisos.push('pexels: sem PEXELS_API_KEY, pulado'); continue; }
      if (p === 'unsplash' && !process.env.UNSPLASH_ACCESS_KEY) { avisos.push('unsplash: sem UNSPLASH_ACCESS_KEY, pulado'); continue; }
      try { found.push(...(await provs[p](q, per, orient))); } catch (e) { avisos.push(`${p}: ${e.message}`); }
    }
    if (args.thumbs) {
      for (const c of found) { try { await download(c.thumb, path.join(args.thumbs, `${c.id}.jpg`)); c.thumbFile = path.join(args.thumbs, `${c.id}.jpg`); } catch (e) { avisos.push(`thumb ${c.id}: ${e.message}`); } }
    }
    console.log(JSON.stringify({ query: q, candidatos: found, avisos }, null, 2));
  },
  async fetch() {
    // --candidate '<json de um candidato>' --slot hero --out public/img/hero --alt "texto"
    const c = args.candidate ? JSON.parse(args.candidate) : die('use --candidate (JSON de um candidato do search)');
    if (!args.slot || !args.out || !args.alt) die('use --slot, --out e --alt');
    const tmp = path.join('.imagens-tmp', `${c.id}.jpg`);
    await download(c.url, tmp);
    if (c.downloadPing && process.env.UNSPLASH_ACCESS_KEY) { try { await getJson(c.downloadPing, { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }); } catch {} }
    const o = await optimize(tmp, args.out);
    const m = readManifest();
    m.imagens = m.imagens.filter((i) => i.slot !== args.slot);
    m.imagens.push({ slot: args.slot, origem: 'banco', substituir: true, id: c.id, provider: c.provider, autor: c.author, licenca: c.license, pagina: c.page, alt: args.alt, arquivos: o.files, otimizado: o.otimizado });
    writeManifest(m);
    console.log(JSON.stringify(m.imagens.at(-1), null, 2));
  },
  async local() {
    // --dir negocios/x/fotos --out public/img : fotos do próprio negócio
    if (!args.dir || !args.out) die('use --dir e --out');
    const exts = /\.(jpe?g|png|webp|avif|heic)$/i;
    const files = fs.readdirSync(args.dir).filter((f) => exts.test(f)).sort();
    if (!files.length) die(`nenhuma foto em ${args.dir}`);
    const m = readManifest();
    for (const [i, f] of files.entries()) {
      const slug = `cliente-${String(i + 1).padStart(2, '0')}`;
      const o = await optimize(path.join(args.dir, f), path.join(args.out, slug));
      m.imagens = m.imagens.filter((x) => x.slot !== slug);
      m.imagens.push({ slot: slug, origem: 'cliente', substituir: false, arquivo_original: f, alt: '', arquivos: o.files, otimizado: o.otimizado });
    }
    writeManifest(m);
    console.log(`${files.length} foto(s) do cliente registradas. Escreva o alt de cada uma no manifesto depois de olhar a imagem.`);
  },
  async manifest() {
    const m = readManifest();
    const bancos = m.imagens.filter((i) => i.origem === 'banco');
    console.log(`Imagens: ${m.imagens.length} (cliente: ${m.imagens.length - bancos.length}, banco: ${bancos.length})`);
    console.log('\nSubstituir pela foto real do cliente:');
    for (const i of m.imagens.filter((x) => x.substituir)) console.log(`- ${i.slot}: ${i.provider}, ${i.autor}, ${i.licenca}, ${i.pagina}`);
    console.log('\nCréditos (usar no rodapé onde a licença exigir; Wikimedia exige):');
    for (const i of bancos.filter((x) => x.provider === 'wikimedia')) console.log(`- ${i.autor}, ${i.licenca}, ${i.pagina}`);
    const semAlt = m.imagens.filter((i) => !i.alt); if (semAlt.length) console.log(`\nAtenção: ${semAlt.length} imagem(ns) sem alt: ${semAlt.map((i) => i.slot).join(', ')}`);
  },
};
if (!cmds[cmd]) die('comandos: plan --nicho X | search --q "..." [--thumbs pasta] | fetch --candidate JSON --slot S --out base --alt "..." | local --dir D --out O | manifest');
await cmds[cmd]();
