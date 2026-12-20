const root = document.querySelector<HTMLElement>('#foerderung')!;
const el = (id:string) => root.querySelector<HTMLInputElement>('#'+id)!;
const value = (id:string) => el(id).value;
const num = (id:string) => Number(value(id));
const yes = (id:string) => el(id).checked;
const de = (n:number) => n.toLocaleString('de-DE',{maximumFractionDigits:2});
const euro = (n:number) => de(n)+' €';
const sources:Record<string,string> = {
 ifb:'https://www.ifbhh.de/foerderprogramm/waermeschutz-im-gebaeudebestand',
 bafa:'https://www.bafa.de/DE/Energie/Effiziente_Gebaeude/Sanierung_Wohngebaeude/Gebaeudehuelle/gebaeudehuelle_node.html',
 kfw:'https://www.kfw.de/261'
};
const rates:Record<string,number[]> = {'40':[10,15],'55':[5,10],'70':[0,5],'85':[0,5],Denkmal:[5,10]};
const tabs = root.querySelectorAll<HTMLButtonElement>('.switch button');
let mode = 'ifb';
function show(amount:number|null, calculation:string, reason=''){
 el('betrag').textContent=amount===null?'–':euro(amount);
 el('weg').textContent=calculation;
 el('grund').textContent=reason;
}
function update(){
 const change=value('vorhaben')!=='bestand';
 el('hinweis').textContent=change?'Für die Wohnflächenerweiterung gedämmte Bauteile sind im IFB-Wärmeschutzprogramm ausgeschlossen. Lassen Sie bei BAFA und KfW die anrechenbaren Bestandskosten und Wohneinheiten gesondert bestätigen.':'Das Beispiel gilt für bereits vorhandenen Wohnraum in Hamburg.';
 tabs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-controls')===mode)));
 for(const id of Object.keys(sources)) el(id).hidden=mode!==id;
 el('alterfeld').hidden=mode==='ifb';
 el('luftfeld').hidden=num('bonus')!==30;
 el('titel').textContent=mode==='ifb'?'IFB Hamburg · Dachanteil':mode==='kfw'?'KfW 261 · Tilgungszuschuss':'BAFA · Gebäudehülle';
 el('quelle').setAttribute('href',sources[mode]);
 el('quelle').textContent='Bedingungen bei '+mode.toUpperCase();
 if(mode==='ifb' && change) return show(null,'Für diese Erweiterungsflächen ausgeschlossen.','Unabhängig sanierte Bestandsflächen können Sie getrennt prüfen.');
 const invalid=Array.from(root.querySelectorAll<HTMLInputElement>('input[type=number]')).find(n=>n.offsetWidth && (!n.value || !n.validity.valid || +n.value>1e10));
 if(invalid) return show(null,'Bitte gültige Werte für alle sichtbaren Felder eintragen.',invalid.parentElement?.textContent?.trim());
 const we=num('we');
 if(!yes('alt') && mode==='ifb') return show(null,'Die Baugenehmigung muss älter als 20 Jahre sein.');
 if(mode!=='ifb'&&!yes('fuenf')) return show(null,'Bauantrag oder Bauanzeige muss mindestens fünf Jahre zurückliegen.');
 if(value('eee')!=='ja') return show(null,'Bitte zuerst eine zugelassene Energieeffizienz-Expertin oder einen Experten einbinden.');
 if(mode==='ifb'){
  if(!yes('hda')) return show(null,'Hydraulischen Abgleich nach Verfahren B und Nachweis klären.');
  const area=num('flaeche'), rate=value('art')==='einblas'?10.70:44.80;
  if(!area||!num('dachkosten')) return show(null,'Für einen Zuschuss müssen Dämmkosten und Bestandsfläche größer als null sein.');
  let bonus=num('bonus'), reason='';
  if(bonus && we>3 && !yes('gdwe')){bonus=0;reason='Bei mehr als drei Wohnungen ohne GdWE entfällt der Modernisierungsbonus. '}
  if(bonus===30&&!yes('luft'))return show(null,'Für den Plus-Bonus fehlt der Luftdichtheitsnachweis. Prüfen Sie die Bonusstufe mit der IFB.');
  const amount=Math.round(area*rate*(100+bonus))/100;
  const line=de(area)+' m² × '+de(rate)+' €/m²'+(bonus?' mit '+bonus+' % Modernisierungsbonus':'');
  if(amount>num('dachkosten'))return show(null,'Der rechnerische Zuschuss übersteigt die Dämmkosten. Bitte Fläche und Kosten prüfen.');
  if(amount<750*we)return show(null,line,'Der Dachanteil allein erreicht die Mindestförderung von '+euro(750*we)+' für die Gebäudehülle nicht. Weitere Bauteile gesondert prüfen.');
  return show(Math.min(amount,50000*we),line,reason+(amount>50000*we?'Auf 50.000 € je Wohnung begrenzt. ':'')+'Kein Nachhaltigkeitszuschlag für Steildächer. Die Grenzen gelten für den gesamten Antrag.');
 }
 if(mode==='bafa'){
  const cost=Math.round(num('kosten')*num('anteil'))/100;
  if(cost<300)return show(null,'Mindestens 300 € förderfähige Bruttoausgaben erforderlich.');
  const more=Math.min(we-1,5), extra=Math.max(0,we-6);
  const base=30000+more*15000+extra*8000;
  const isfp=value('plan')==='isfp';
  const higher=value('plan')==='ausnahme'||(isfp&&cost>=base);
  const limit=higher?60000+more*30000+extra*15000:base;
  const eligible=Math.min(cost,Math.max(0,limit-num('genutzt')));
  if(!eligible)return show(null,'Das angesetzte Jahresbudget ist ausgeschöpft.');
  const above=isfp?Math.max(0,eligible-base):0;
  const note=isfp?' Die iSFP-Schwelle von '+euro(base)+' gilt für diesen Antrag allein.':'';
  return show((Math.round(eligible*15)+Math.round(above*5))/100,euro(eligible)+' × 15 %'+(above?' + '+euro(above)+' × 5 %':''),'Kostengrenze im Modell '+euro(limit)+'.'+note+(num('genutzt')?' Voranträge und deren Zuordnung vom BAFA bestätigen lassen.':''));
 }
 if(!yes('gesamt'))return show(null,'KfW 261 setzt die Sanierung zum Effizienzhaus voraus.');
 const credit=Math.min(num('sanierung'),num('kredit'),150000*we);
 if(!credit)return show(null,'Bitte Kredit und förderfähige Kosten eintragen.');
 const rate=rates[value('stufe')][value('klasse')==='EE'?0:1];
 show(Math.round(credit*rate)/100,'EH '+value('stufe')+' '+value('klasse')+' · '+euro(credit)+' × '+rate+' %',rate?'Der Zuschuss mindert die Restschuld nach Nachweis.':'Für diese Kombination gibt es keinen regulären Tilgungszuschuss.');
}
tabs.forEach(btn=>btn.addEventListener('click',()=>{mode=btn.getAttribute('aria-controls')!;update()}));
root.addEventListener('input',update);
root.addEventListener('change',update);
el('reset').addEventListener('click',()=>{
 root.querySelectorAll('input').forEach(n=>{n.value=n.defaultValue;n.checked=n.defaultChecked});
 root.querySelectorAll('select').forEach(n=>n.selectedIndex=0);
 mode='ifb';update();
});
update();
