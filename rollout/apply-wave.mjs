import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const args = { check: false, dryRun: false, step: null, root: path.resolve(__dirname, '..'), stateFile: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') args.check = true;
    else if (a === '--dry-run') args.dryRun = true;
    else if (a === '--step') args.step = Number(argv[++i]);
    else if (a === '--root') args.root = path.resolve(argv[++i]);
    else if (a === '--state') args.stateFile = path.resolve(argv[++i]);
  }
  if (!args.stateFile) args.stateFile = path.join(args.root, 'rollout', 'state.json');
  return args;
}

async function patchTextFile(filePath, replacements) {
  const raw = await fs.readFile(filePath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  let text = raw.replace(/\r\n/g, '\n');

  for (const { target, replacement, alreadyAppliedMarker } of replacements) {
    if (alreadyAppliedMarker && text.includes(alreadyAppliedMarker)) continue;
    if (!text.includes(target)) {
      throw new Error(`Anchor not found in ${filePath}:\n${target.slice(0, 140)}`);
    }
    text = text.replace(target, replacement);
  }
  await fs.writeFile(filePath, text.replace(/\n/g, eol), 'utf8');
}

async function applyPagesPatch(root, routesToApply) {
  const allWaves = JSON.parse(await fs.readFile(path.join(__dirname, 'waves', 'pages-waves.json'), 'utf8'));
  const mergedMeta = {};
  const mergedSections = {};
  for (const wave of Object.values(allWaves)) {
    Object.assign(mergedMeta, wave.meta || {});
    Object.assign(mergedSections, wave.sections || {});
  }

  const pagesPath = path.join(root, 'src', 'data', 'pages.json');
  const pages = JSON.parse(await fs.readFile(pagesPath, 'utf8'));

  for (const route of routesToApply) {
    if (!pages[route]) throw new Error(`Route missing in pages.json: ${route}`);
    const meta = mergedMeta[route];
    if (meta) {
      if (meta.title) pages[route].title = meta.title;
      if (meta.description) pages[route].description = meta.description;
    }
    const section = mergedSections[route];
    if (section) {
      if (!Array.isArray(pages[route].sections)) pages[route].sections = [];
      const idx = pages[route].sections.findIndex(s => s.id === section.id);
      if (idx >= 0) pages[route].sections[idx] = section;
      else pages[route].sections.push(section);
    }
  }

  await fs.writeFile(pagesPath, JSON.stringify(pages, null, 2) + '\n', 'utf8');
}

async function applyStep(root, stepId) {
  switch (stepId) {
    case 1:
      await patchTextFile(path.join(root, 'src', 'components', 'Erklaervideo.astro'), [{
        alreadyAppliedMarker: 'VideoObject',
        target: `const [id,title,duration] = videos[film];\nconst poster = film==='foerdercheck' ? '/foerdercheck.jpg' : '/videos/'+film+'.webp';\n---\n<div class="film" data-film={id}>\n  <strong>{title}</strong>\n  <div class="screen">\n    <img src={poster} width="960" height="540" loading="lazy" decoding="async" alt=""/>`,
        replacement: `const [id,title,duration] = videos[film];\nconst poster = film==='foerdercheck' ? '/foerdercheck.jpg' : '/videos/'+film+'.webp';\nconst [mins,secs] = duration.split(':').map(Number);\nconst isoDuration = \`PT\${mins ? mins + 'M' : ''}\${secs}S\`;\nconst base = 'https://www.dachgeschossausbauhamburg.de';\nconst videoSchema = {\n  '@context': 'https://schema.org',\n  '@type': 'VideoObject',\n  name: title,\n  description: \`\${title} – kurzes Erklärvideo zum Dachgeschossausbau in Hamburg.\`,\n  thumbnailUrl: \`\${base}\${poster}\`,\n  uploadDate: '2026-12-21T09:00:00+01:00',\n  duration: isoDuration,\n  embedUrl: \`https://www.youtube-nocookie.com/embed/\${id}\`,\n  ...(film==='foerdercheck' ? { contentUrl: \`\${base}/foerdercheck.mp4\` } : {}),\n  inLanguage: 'de-DE',\n};\n---\n<script type="application/ld+json" set:html={JSON.stringify(videoSchema)} />\n<div class="film" data-film={id}>\n  <strong>{title}</strong>\n  <div class="screen">\n    <img src={poster} width="960" height="540" loading="lazy" decoding="async" alt={'Vorschaubild zum Erklärvideo: ' + title}/>`,
      }]);
      return;

    case 2: return applyPagesPatch(root, ['/leistungen/dachgeschossausbau/']);

    case 3:
      await patchTextFile(path.join(root, 'src', 'components', 'Fachwahl.astro'), [{
        alreadyAppliedMarker: '3D-Modell aus dem Bereich ',
        target: `<img loading={start?"lazy":"eager"} src={media+image.file+'-960.webp'} width={image.w} height={image.h} alt=""/>`,
        replacement: `<img loading={start?"lazy":"eager"} src={media+image.file+'-960.webp'} width={image.w} height={image.h} alt={'3D-Modell aus dem Bereich ' + labels[entry.category] + ': ' + entry.title}/>`,
      }]);
      return;

    case 4: return applyPagesPatch(root, ['/bezirke/']);

    case 5:
      await patchTextFile(path.join(root, 'src', 'pages', 'foerderrechner.astro'), [
        {
          alreadyAppliedMarker: 'WebApplication',
          target: `<BaseLayout\n  title="Förderrechner Dachgeschossausbau Hamburg – BAFA, KfW & IFB 2026"\n  description="Interaktiver Förderrechner für Dachgeschossausbau in Hamburg: BAFA BEG EM, KfW 261, IFB WSG im Modellvergleich. Eigene Annahmen einsetzen."\n  canonical="/foerderrechner/"\n  currentPath={currentPath}\n>`,
          replacement: `<BaseLayout\n  title="Förderrechner Dachgeschossausbau Hamburg – BAFA, KfW & IFB"\n  description="Interaktiver Förderrechner für Dachgeschossausbau in Hamburg: BAFA BEG EM, KfW 261, IFB WSG im Modellvergleich. Eigene Annahmen einsetzen."\n  canonical="/foerderrechner/"\n  currentPath={currentPath}\n>\n  <script type="application/ld+json" set:html={JSON.stringify({\n    '@context': 'https://schema.org',\n    '@type': 'WebApplication',\n    name: 'Förderrechner Dachgeschossausbau Hamburg',\n    url: 'https://www.dachgeschossausbauhamburg.de/foerderrechner/',\n    description: 'Interaktiver Modellvergleich für IFB Hamburg, BAFA BEG EM und KfW 261 beim Dachausbau und der Dachsanierung in Hamburg.',\n    applicationCategory: 'FinanceApplication',\n    operatingSystem: 'Web',\n    inLanguage: 'de-DE',\n    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },\n  })} />`,
        },
        {
          alreadyAppliedMarker: 'Konditionen für 2027 vor Antrag prüfen',
          target: `<div class="top"><strong>Fördercheck Hamburg</strong><small>Rechenbeispiel · Stand 20. Dezember 2026</small></div>`,
          replacement: `<div class="top"><strong>Fördercheck Hamburg</strong><small>Rechenbeispiel · Stand Ende 2026 (Konditionen für 2027 vor Antrag prüfen)</small></div>`,
        },
      ]);
      return;

    case 6: return applyPagesPatch(root, ['/leistungen/dachgauben/']);
    case 7: return applyPagesPatch(root, ['/ratgeber/foerdermittel/']);

    case 8: {
      const formSource = await fs.readFile(path.join(__dirname, 'waves', 'Projektanfrage.astro'), 'utf8');
      await fs.writeFile(path.join(root, 'src', 'components', 'forms', 'Projektanfrage.astro'), formSource, 'utf8');
      return;
    }

    case 9: return applyPagesPatch(root, ['/genehmigung/']);

    case 10:
      await patchTextFile(path.join(root, 'src', 'pages', 'rechner', 'index.astro'), [{
        alreadyAppliedMarker: 'WebApplication',
        target: `<BaseLayout currentPath="/rechner/" canonical="/rechner/" title="Dachausbau berechnen – Kosten, Miete, Rendite und Dachschrägen" description="Berechnen Sie mit eigenen Werten das Ausbaubudget, die Monatsmiete, die Bruttorendite und den Platz unter der Schräge. Vergleichen Sie zwei Dämmschichten.">`,
        replacement: `<BaseLayout currentPath="/rechner/" canonical="/rechner/" title="Dachausbau berechnen – Kosten, Miete, Rendite und Dachschrägen" description="Berechnen Sie mit eigenen Werten das Ausbaubudget, die Monatsmiete, die Bruttorendite und den Platz unter der Schräge. Vergleichen Sie zwei Dämmschichten.">\n  <script type="application/ld+json" set:html={JSON.stringify({\n    '@context': 'https://schema.org',\n    '@type': 'WebApplication',\n    name: 'Rechner für den Dachausbau in Hamburg',\n    url: 'https://www.dachgeschossausbauhamburg.de/rechner/',\n    description: 'Interaktive Rechner für Ausbaukosten, Monatsmiete, Bruttorendite, Kniestock-Abstand und zweischichtigen U-Wert beim Dachgeschossausbau.',\n    applicationCategory: 'UtilitiesApplication',\n    operatingSystem: 'Web',\n    inLanguage: 'de-DE',\n    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },\n  })} />`,
      }]);
      return;

    case 11: return applyPagesPatch(root, ['/leistungen/dachaufstockung/']);

    case 12:
      await patchTextFile(path.join(root, 'src', 'components', 'Story.astro'), [
        {
          alreadyAppliedMarker: 'FAQPage',
          target: `const base='https://www.dachgeschossausbauhamburg.de';\nconst schema=[\n{'@type':'BreadcrumbList',itemListElement:[{name:'Startseite',url:'/'},...(parent==='/'?[]:[{name:parentLabel,url:parent}]),{name:h1,url:path}].map(({name,url},i)=>({'@type':'ListItem',position:i+1,name,item:base+url}))},\n...(service?[{'@type':'Service',name:h1,description,url:base+path,provider:{'@id':base+'/#betrieb'},areaServed:'Hamburg'}]:[])\n];`,
          replacement: `const base='https://www.dachgeschossausbauhamburg.de';\nconst faqEntries = directoryType === 'Fragen'\n  ? entries.map(e => ({ q: e.label, a: e.body }))\n  : [\n      ...(page.questions || []).map((q: { label: string; body: string }) => ({ q: q.label, a: q.body })),\n      ...faq.map((f: { question: string; answer: string }) => ({ q: f.question, a: f.answer })),\n    ];\nconst stripTags = (s: string) => s.replace(/<[^>]*>/g, ' ').replace(/\\s+/g, ' ').trim();\nconst schema=[\n{'@type':'BreadcrumbList',itemListElement:[{name:'Startseite',url:'/'},...(parent==='/'?[]:[{name:parentLabel,url:parent}]),{name:h1,url:path}].map(({name,url},i)=>({'@type':'ListItem',position:i+1,name,item:base+url}))},\n...(service?[{'@type':'Service',name:h1,description,url:base+path,provider:{'@id':base+'/#betrieb'},areaServed:'Hamburg'}]:[]),\n...(faqEntries.length>0?[{'@type':'FAQPage',mainEntity:faqEntries.map(({q,a})=>({'@type':'Question',name:stripTags(q),acceptedAnswer:{'@type':'Answer',text:stripTags(a)}}))}]:[])\n];`,
        },
        {
          alreadyAppliedMarker: "path==='/leistungen/'?'Beschreiben Sie kurz Ihr Bauvorhaben",
          target: `<aside>{forms.length?<Projektanfrage {...forms[0]}/>:<div class="paper p-8"><h2 class="text-3xl mb-5">Ihr Projekt in Hamburg</h2><p class="mb-6">Beschreiben Sie Ihren Dachraum und Ihre Pläne für die Nutzung.</p><a class="action" href="/kontakt/">Projekt anfragen ↗</a></div>}`,
          replacement: `<aside>{forms.length?<Projektanfrage {...forms[0]}/>:<div class="paper p-8"><h2 class="text-3xl mb-5">Ihr Projekt in Hamburg</h2><p class="mb-6">{path==='/leistungen/'?'Beschreiben Sie kurz Ihr Bauvorhaben, die ungefähren Maße und den gewünschten Umfang.':'Beschreiben Sie Ihren Dachraum und Ihre Pläne für die Nutzung.'}</p><a class="action" href="/kontakt/">Projekt anfragen ↗</a></div>}`,
        },
      ]);
      return;

    case 13: return applyPagesPatch(root, ['/leistungen/daemmung/']);
    case 14: return applyPagesPatch(root, ['/ratgeber/denkmalschutz/']);

    case 15:
      await patchTextFile(path.join(root, 'src', 'pages', 'index.astro'), [{
        alreadyAppliedMarker: 'So läuft die Vorbereitung ab',
        target: `<section class="frame blockspace split"><div><h2>Dachausbau anfragen</h2>`,
        replacement: `<section class="frame blockspace split"><div><h2>So läuft die Vorbereitung ab</h2><p>Nach Ihrer Anfrage prüfen wir Gebäudetyp, Zugang und geplante Nutzung. Anschließend klären wir beim Aufmaß vor Ort in allen sieben Hamburger Bezirken, welche Bauteile erhalten bleiben und wo Schnittstellen zu Statik, Bauantrag, Elektro oder Sanitär liegen.</p><p>Auf dieser Grundlage erhalten Sie ein gegliedertes Angebot, in dem enthaltene Leistungen, optionale Positionen und bauseitige Vorleistungen getrennt ausgewiesen sind.</p></div><div class="linklist"><a href="/foerderrechner/">Förderwege in Hamburg prüfen <span>↗</span></a><a href="/faq/">45 Fragen zum Dachausbau <span>↗</span></a><a href="/glossar/">Fachbegriffe und HBauO im Glossar <span>↗</span></a></div></section>\n<section class="frame blockspace split"><div><h2>Dachausbau anfragen</h2>`,
      }]);
      return;

    case 16: return applyPagesPatch(root, ['/leistungen/instandsetzung/dachsanierung/']);
    case 17: return applyPagesPatch(root, ['/kosten/']);
    case 18: return applyPagesPatch(root, ['/leistungen/innenausbau/']);

    case 19:
      await patchTextFile(path.join(root, 'src', 'components', 'Story.astro'), [{
        alreadyAppliedMarker: 'modellZuordnung',
        target: `import bauten from '@/data/aufbauten.json'\nconst beispiele=bauten.filter(x=>x.service===decodeURI(Astro.url.pathname))`,
        replacement: `import bauten from '@/data/aufbauten.json'\nimport bestand from '@/data/modelle.json'\nconst alleModelle=[...bauten,...bestand]\nconst modellZuordnung:Record<string,string[]>={\n  '/leistungen/dachgeschossausbau/':['D01','D02','D13','A10'],\n  '/leistungen/dachgauben/':['D13','D14','D15'],\n  '/ratgeber/gauben/':['D13','D14','D15'],\n  '/leistungen/dachaufstockung/':['A01','D08','D12'],\n  '/leistungen/daemmung/':['A10','A09'],\n  '/leistungen/dachstuhl/':['D01','D02','D03','D04','D05'],\n  '/leistungen/dachstuhl/dachstuhlbau/':['D01','D02','D03','D16'],\n  '/leistungen/dachstuhl/dachstuhlsanierung/':['D17','D18','D04','D05'],\n  '/leistungen/dachstuhl/dachstuhlverstärkung/':['D02','D06','D07'],\n  '/leistungen/dachstuhl/kniestockerhöhung/':['D17','D19','D01'],\n  '/leistungen/instandsetzung/dachsanierung/':['A09','D19','D20'],\n  '/leistungen/instandsetzung/dachueberstand/':['D19','D20'],\n  '/ratgeber/kniestock/':['D17','D01','D11'],\n  '/ratgeber/denkmalschutz/':['D15','D04','D11'],\n}\nconst currentDecoded=decodeURI(Astro.url.pathname).replace(/\\/?$/, '/')\nconst mappedIds=modellZuordnung[currentDecoded]||[]\nconst beispiele=[\n  ...bauten.filter(x=>x.service===currentDecoded),\n  ...mappedIds.map(id=>alleModelle.find(x=>x.id===id)).filter((x):x is typeof alleModelle[number]=>Boolean(x))\n].filter((item,idx,arr)=>arr.findIndex(other=>other.url===item.url)===idx)`,
      }]);
      return;

    case 20: return applyPagesPatch(root, ['/leistungen/dachausbau/dachfenstereinbau/']);
    case 21: return applyPagesPatch(root, ['/ratgeber/vermieter/']);
    case 22: return applyPagesPatch(root, ['/leistungen/dachstuhl/kniestockerhöhung/']);
    case 23: return applyPagesPatch(root, ['/leistungen/dachstuhl/dachstuhlbau/']);
    case 24: return applyPagesPatch(root, ['/leistungen/dachstuhl/dachstuhlsanierung/']);
    case 25: return applyPagesPatch(root, ['/leistungen/dachstuhl/dachstuhlverstärkung/']);
    case 26: return applyPagesPatch(root, ['/leistungen/', '/leistungen/balkone/']);
    case 27: return applyPagesPatch(root, ['/leistungen/fassade/', '/leistungen/holzbau/']);
    case 28: return applyPagesPatch(root, [
      '/leistungen/instandsetzung/holzbalkendecke-sanieren/',
      '/leistungen/fassade/holzfassadensanierung/',
      '/leistungen/holzbau/anbau-holzbauweise/',
      '/leistungen/fassade/fachwerksanierung/',
      '/leistungen/holzbau/holzrahmenbau/',
    ]);

    default:
      throw new Error(`Unknown step id: ${stepId}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const state = JSON.parse(await fs.readFile(args.stateFile, 'utf8'));
  const nowMs = Date.now();

  let targetStep;
  if (args.step) {
    targetStep = state.steps.find(s => s.id === args.step);
    if (!targetStep) throw new Error(`Step ${args.step} not found in state.json`);
  } else {
    // Strictly pick AT MOST ONE pending step whose releaseAfter timestamp has been reached
    targetStep = state.steps.find(s => s.status === 'pending' && Date.parse(s.releaseAfter) <= nowMs);
  }

  if (!targetStep) {
    const nextPending = state.steps.find(s => s.status === 'pending');
    console.log(nextPending
      ? `NO_STEP_DUE (next=Step ${nextPending.id} at ${nextPending.releaseAfter})`
      : 'ALL_STEPS_DONE');
    return;
  }

  if (args.check) {
    console.log(`STEP_DUE=${targetStep.id}`);
    console.log(`STEP_SLUG=${targetStep.slug}`);
    console.log(`STEP_COMMIT_MSG=${targetStep.commitMessage}`);
    return;
  }

  if (args.dryRun) {
    console.log(`DRY_RUN: Would apply Step ${targetStep.id} (${targetStep.slug}) scheduled after ${targetStep.releaseAfter}`);
    return;
  }

  await applyStep(args.root, targetStep.id);
  targetStep.status = 'done';
  targetStep.appliedAt = new Date().toISOString();
  await fs.writeFile(args.stateFile, JSON.stringify(state, null, 2) + '\n', 'utf8');

  console.log(`STEP_APPLIED=${targetStep.id}`);
  console.log(`STEP_COMMIT_MSG=${targetStep.commitMessage}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
