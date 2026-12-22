import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const filler = [
  /\b(?:in der heutigen (?:schnelllebigen |modernen )?zeit|in diesem (?:umfassenden )?(?:artikel|beitrag) (?:erfahren|zeigen)|zusammenfassend lässt sich (?:sagen|festhalten)|abschließend lässt sich festhalten|wie bereits erwähnt|im folgenden werden wir|tauchen sie (?:ein|mit uns)|lassen sie uns gemeinsam|alles,? was sie wissen müssen|es ist wichtig zu betonen|eine reise durch die welt|von entscheidender bedeutung|eine entscheidende rolle spielt dabei)\b/iu,
  /\b(?:maßgeschneiderte lösungen|rundum.sorglos.paket|kompetenter partner an ihrer seite|keine wünsche offen|auf das nächste level|auf ein neues level|träume wahr werden|in besten händen|mit leidenschaft und präzision|qualität, die überzeugt|entdecken sie die vielfältigen möglichkeiten)\b/iu,
  /(?:als (?:ki-sprachmodell|künstliche intelligenz) kann ich|hier ist (?:der|die|dein) (?:überarbeitete|optimierte) (?:text|fassung)|【[^】]*†[^】]*】|cite|turn\d+(?:search|view)\d+)/iu
];
const clean = raw => raw.replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|#160|#xA0);/gi,' ').replace(/\s+/g,' ').trim();
const direct = /^(?:lassen|prüfen|vergleichen|zeichnen|legen|markieren|klären|fragen|bitten|halten|nehmen|stellen|vermerken|ergänzen|achten|beachten|planen|beginnen|wählen|notieren|zeigen|ordnen|öffnen|schreiben|gehen|starten|suchen|übertragen|testen|setzen|berücksichtigen|informieren|stimmen|sortieren|verschieben|denken|sprechen|nennen|sehen|tragen|messen|bewahren) Sie /iu;
function inspect(html) {
  const issues=[], warnings=[];
  const body=html.replace(/<!--[^]*?-->|<(script|style|svg|template)\b[^>]*>[^]*?<\/\1>/gi,' ');
  const strings=[clean(body),...Array.from(body.matchAll(/\b(?:content|alt|aria-label)="([^"]*)"/gi),m=>clean(m[1]))];
  for(const text of strings) for(const rule of filler){
    const hit=rule.exec(text);
    if(hit) issues.push(hit[0]);
  }
  for(const [,raw] of body.matchAll(/<p\b[^>]*>([^]*?)<\/p>/gi)){
    const p=clean(raw);
    const sentences=p.split(/(?<=[.!?])\s+/);
    if(sentences.filter(s=>direct.test(s)).length>=3) warnings.push('Mehrere Anweisungen: '+p.slice(0,100));
    if(sentences.length>=3 && sentences.every(s=>s.endsWith('?'))) warnings.push('Fragenfolge: '+p.slice(0,100));
  }
  return {issues,warnings};
}
async function pages(dir){
  const files=[];
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,entry.name);
    if(entry.isDirectory()) files.push(...await pages(path));
    else if(path.endsWith('.html')) files.push(path);
  }
  return files;
}
if(process.argv.includes('--test')){
  assert.equal(inspect('<p>Zusammenfassend lässt sich <em>sagen</em>, dass …</p>').issues.length,1);
  assert.equal(inspect('<meta name="description" content="Maßgeschneiderte Lösungen">').issues.length,1);
  assert.equal(inspect('<p>Prüfen Sie das. Lassen Sie das prüfen. Zeichnen Sie das ein.</p>').warnings.length,1);
  assert.equal(inspect('<script>wie bereits erwähnt</script><p>Doppelzapfen · CC BY 4.0</p>').issues.length,0);
  console.log('Redaktionstests bestanden.');
} else {
  const dist=fileURLToPath(new URL('../dist/',import.meta.url));
  const files=await pages(dist);
  assert(files.length,'Keine HTML-Seiten gefunden.');
  let count=0, review=0;
  const links=JSON.parse(await readFile(new URL('../src/data/textlinks.json',import.meta.url),'utf8'));
  for(const [page,rules] of Object.entries(links)){
    const html=await readFile(join(dist,decodeURI(page),'index.html'),'utf8');
    const anchors=Array.from(html.matchAll(/<p\b[^>]*>([^]*?)<\/p>/gi))
      .flatMap(([,body])=>Array.from(body.matchAll(/<a\b[^>]*?href="([^"]*)"[^>]*>([^]*?)<\/a>/gi),
        ([,href,label])=>[decodeURI(href),clean(label).replaceAll('&amp;','&')]));
    for(const rule of rules){
      if(!anchors.some(([href,label])=>href===decodeURI(rule.href)&&label===rule.label)){
        console.error(page,'Absatzlink fehlt. Textanfang in textlinks.json prüfen:',rule.label);
        count++;
      }
    }
  }
  for(const path of files){
    const html=await readFile(path,'utf8');
    const {issues,warnings}=inspect(html);
    const route=path.slice(dist.length).replaceAll('\\','/');
    if(/^(?:prozess|ueber-uns)\/index\.html$/.test(route) || /href=["']\/(?:prozess|ueber-uns)\/?(?:["'#?])/.test(html))
      issues.push('Entfernte Seite oder Verweis auf eine entfernte Seite');
    if(!route.startsWith('holzbau-lexikon/')){
      const body=html.match(/<main\b[^>]*>([^]*?)<\/main>/i)?.[1]??'';
      if(/<(?:h[1-6]|summary|strong)\b[^>]*>\s*(?:Auf dieser Seite|Weiterplanen)\s*<\//iu.test(body))
        issues.push('Pauschale Navigationsliste im Inhalt');
      for(const [,raw] of body.matchAll(/<p\b[^>]*>([^]*?)<\/p>/gi)){
        if(/^(?:Stellen Sie sich vor,|Gehen Sie den geplanten Weg einmal im Dunkeln|Eine Familie möchte|Nehmen wir ein Einfamilienhaus)/iu.test(clean(raw).trim()))
          issues.push('Austauschbare Beispielsituation: '+clean(raw).slice(0,70));
      }
    }
    for(const issue of issues) console.error(path.slice(dist.length),issue);
    for(const hint of warnings) console.warn(path.slice(dist.length),hint);
    count+=issues.length;review+=warnings.length;
  }
  console.log('Textprüfung:',files.length,'HTML-Dateien,',count,'Treffer,',review,'Prüfhinweise.');
  if(count)process.exitCode=1;
}
