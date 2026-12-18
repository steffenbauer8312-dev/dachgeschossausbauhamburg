export interface GlossarEntry {
  term: string;
  slug: string;
  shortDefinition: string;
  longDefinition: string;
  category: 'recht' | 'technik' | 'foerderung' | 'bauteil' | 'verfahren';
  relatedSlugs?: string[];
  relatedLinks?: { label: string; href: string }[];
}

export const GLOSSAR: GlossarEntry[] = [
  {
    term: 'Aufsparrendämmung',
    slug: 'aufsparrendaemmung',
    shortDefinition: "Dämmung über den Dachsparren.",
    longDefinition: "Eine durchgehende Schicht über dem Holz reduziert Wärmebrücken an den Sparren. Prüfen Sie beim Neueindecken auch die veränderten Höhen an Traufe und Dachfenstern.",
    category: 'technik',
    relatedSlugs: ['zwischensparrendaemmung', 'kfw-261', 'bafa'],
    relatedLinks: [
      { label: 'Dämmung im Detail', href: '/leistungen/daemmung/' },
      { label: 'Förderung', href: '/ratgeber/foerdermittel/' },
    ],
  },
  {
    term: 'BAFA Einzelmaßnahmen',
    slug: 'bafa',
    shortDefinition: "Förderung einzelner energetischer Maßnahmen durch das BAFA.",
    longDefinition: "Bei einer Dachdämmung sind die technischen Anforderungen an die Gebäudehülle und die Antragsreihenfolge wichtig. Klären Sie die Förderfähigkeit vor der Auftragsvergabe.",
    category: 'foerderung',
    relatedSlugs: ['kfw-261', 'estg-35c', 'isfp', 'wpb'],
    relatedLinks: [
      { label: 'Förderung im Detail', href: '/ratgeber/foerdermittel/' },
    ],
  },
  {
    term: 'Bebauungsplan',
    slug: 'bebauungsplan',
    shortDefinition: "Verbindliche Festsetzungen für die Bebauung eines Gebiets.",
    longDefinition: "Prüfen Sie für das Grundstück Planzeichnung und Text zusammen. Für eine Aufstockung können zulässige Höhen und Geschosszahlen entscheidend sein.",
    category: 'recht',
    relatedSlugs: ['hbauo', 'erhaltungssatzung', 'denkmalschutz'],
    relatedLinks: [
      { label: 'Genehmigung', href: '/genehmigung/' },
    ],
  },
  {
    term: 'Bestandsschutz',
    slug: 'bestandsschutz',
    shortDefinition: "Schutz eines rechtmäßig bestehenden Zustands.",
    longDefinition: "Eine bisher zulässige Nutzung als Speicher belegt noch keine Zulässigkeit als Wohnung. Vergleichen Sie die genehmigten Pläne mit der vorgesehenen Nutzung.",
    category: 'recht',
    relatedSlugs: ['hbauo', 'denkmalschutz'],
  },
  {
    term: 'Dachflächenfenster',
    slug: 'dachflaechenfenster',
    shortDefinition: "Fenster in der geneigten Dachfläche.",
    longDefinition: "Das Fenster bringt Tageslicht in den Raum. Anders als bei einer Gaube bleibt die Dachschräge im Wesentlichen erhalten.",
    category: 'bauteil',
    relatedSlugs: ['schleppgaube', 'fledermausgaube'],
    relatedLinks: [
      { label: 'Gauben-Übersicht', href: '/leistungen/dachgauben/' },
    ],
  },
  {
    term: 'Dampfbremse',
    slug: 'dampfbremse',
    shortDefinition: "Schicht zur Begrenzung der Wasserdampfdiffusion.",
    longDefinition: "Der passende Widerstand gegen Wasserdampf hängt vom gesamten Dachaufbau ab. Dient die Bahn auch der Luftdichtheit, sind ihre Anschlüsse besonders wichtig.",
    category: 'technik',
    relatedSlugs: ['aufsparrendaemmung', 'zwischensparrendaemmung'],
    relatedLinks: [
      { label: 'Dämmung', href: '/leistungen/daemmung/' },
    ],
  },
  {
    term: 'Denkmalpflege Hamburg',
    slug: 'denkmalpflege',
    shortDefinition: "Erhaltung und Pflege historischer Bausubstanz.",
    longDefinition: "Für die Abstimmung in Hamburg helfen Bestandsfotos und Zeichnungen, die Fensterteilung, Dachdeckung und geplante Änderungen zeigen.",
    category: 'recht',
    relatedSlugs: ['denkmalschutz', 'hdschg', 'erhaltungssatzung'],
    relatedLinks: [
      { label: 'Denkmalschutz-Ratgeber', href: '/ratgeber/denkmalschutz/' },
    ],
  },
  {
    term: 'Denkmalschutz',
    slug: 'denkmalschutz',
    shortDefinition: "Rechtlicher Schutz von Denkmälern und Ensembles.",
    longDefinition: "Auch Änderungen an der Dachlandschaft können betroffen sein. Klären Sie den Schutzumfang vor der Wahl von Gaubenform und Dachdeckung.",
    category: 'recht',
    relatedSlugs: ['hdschg', 'denkmalpflege', 'erhaltungssatzung'],
    relatedLinks: [
      { label: 'Denkmalschutz-Ratgeber', href: '/ratgeber/denkmalschutz/' },
    ],
  },
  {
    term: 'Digitaler Bauantrag',
    slug: 'digitaler-bauantrag',
    shortDefinition: "Elektronische Einreichung eines Bauantrags.",
    longDefinition: "Die Entwurfsplanung stellt die Bauvorlagen für das Hamburger Onlineverfahren zusammen. Ein Eingangsbeleg ersetzt keine erforderliche Genehmigung.",
    category: 'verfahren',
    relatedSlugs: ['hbauo', '62-hbauo'],
    relatedLinks: [
      { label: 'Genehmigung', href: '/genehmigung/' },
    ],
  },
  {
    term: 'Einfamilienhaus',
    slug: 'einfamilienhaus',
    shortDefinition: "Wohnhaus mit einer Wohnung.",
    longDefinition: "Wenn aus dem Speicher eine zweite Wohnung werden soll, klären Sie die getrennte Erschließung und die Auswirkungen der zusätzlichen Einheit.",
    category: 'recht',
    relatedSlugs: ['hbauo', '62-hbauo', 'bebauungsplan'],
  },
  {
    term: 'Erhaltungssatzung',
    slug: 'erhaltungssatzung',
    shortDefinition: "Gebietsbezogene Regelung zum Erhalt städtebaulicher Merkmale oder der Wohnbevölkerung.",
    longDefinition: "In Hamburg sind dafür auch Erhaltungsverordnungen relevant. Prüfen Sie die genaue Gebietsgrenze und den Zweck der Verordnung für Ihr Grundstück.",
    category: 'recht',
    relatedSlugs: ['denkmalschutz', 'bebauungsplan'],
    relatedLinks: [
      { label: 'Denkmalschutz-Ratgeber', href: '/ratgeber/denkmalschutz/' },
    ],
  },
  {
    term: 'Fledermausgaube',
    slug: 'fledermausgaube',
    shortDefinition: "Gaube mit geschwungenem Übergang zur Dachfläche.",
    longDefinition: "Die Eindeckung folgt der geschwungenen Form. Vergleichen Sie im Schnitt die nutzbare Fensterhöhe und die Breite des Übergangs.",
    category: 'bauteil',
    relatedSlugs: ['schleppgaube', 'trapezgaube'],
    relatedLinks: [
      { label: 'Gauben-Übersicht', href: '/leistungen/dachgauben/' },
    ],
  },
  {
    term: 'Genehmigungsfreistellung (§ 62 HBauO)',
    slug: '62-hbauo',
    shortDefinition: "Möglichkeit, bestimmte Vorhaben unter Voraussetzungen ohne Baugenehmigung auszuführen.",
    longDefinition: "§ 62 HBauO erfasst unter Bedingungen auch die Nutzungsänderung von Dachgeschossen zu Wohnzwecken und die Errichtung von Dachgauben. Prüfen Sie Gebäudetyp, Lage, erforderliche Unterlagen und zulässigen Baubeginn gesondert.",
    category: 'recht',
    relatedSlugs: ['hbauo', '61-hbauo', 'digitaler-bauantrag'],
    relatedLinks: [
      { label: 'Genehmigung', href: '/genehmigung/' },
    ],
  },
  {
    term: 'GEG (Gebäudeenergiegesetz)',
    slug: 'geg',
    shortDefinition: "Bundesgesetz über die energetischen Anforderungen an Gebäude.",
    longDefinition: "Für einen Ausbau ist relevant, welche Bauteile beheizte Räume nach außen abgrenzen und ob bestehende Bauteile geändert oder neue Räume geschaffen werden.",
    category: 'recht',
    relatedSlugs: ['aufsparrendaemmung', 'zwischensparrendaemmung', 'kfw-261'],
  },
  {
    term: 'Hamburgische Bauordnung (HBauO)',
    slug: 'hbauo',
    shortDefinition: "Landesrechtliche Bauvorschriften für Hamburg.",
    longDefinition: "Die HBauO regelt unter anderem Anforderungen an Gebäude und Verfahrenswege. Ältere Unterlagen können andere Paragrafennummern verwenden.",
    category: 'recht',
    relatedSlugs: ['62-hbauo', '61-hbauo', '69-hbauo', '37-hbauo'],
    relatedLinks: [
      { label: 'Genehmigung', href: '/genehmigung/' },
    ],
  },
  {
    term: 'Hamburgisches Denkmalschutzgesetz',
    slug: 'hdschg',
    shortDefinition: "Hamburger Gesetz zum Schutz von Denkmälern.",
    longDefinition: "Bei Arbeiten am geschützten Bestand ist der denkmalrechtliche Erlaubnisbedarf gesondert zu klären. Geben Sie bei der Anfrage die Adresse und den geplanten Eingriff an.",
    category: 'recht',
    relatedSlugs: ['denkmalschutz', 'denkmalpflege', 'erhaltungssatzung'],
  },
  {
    term: 'iSFP-Bonus',
    slug: 'isfp',
    shortDefinition: "Möglicher Förderbonus für Maßnahmen aus einem individuellen Sanierungsfahrplan.",
    longDefinition: "Ein Sanierungsfahrplan beschreibt aufeinander abgestimmte Schritte. Prüfen Sie, ob die geplante Maßnahme im Plan enthalten ist und die aktuellen Bonusbedingungen erfüllt.",
    category: 'foerderung',
    relatedSlugs: ['bafa', 'kfw-261', 'energieberater'],
  },
  {
    term: 'KfW 261',
    slug: 'kfw-261',
    shortDefinition: "Förderkredit für die Sanierung zum Effizienzhaus.",
    longDefinition: "Entscheidend ist der energetische Standard des Gebäudes. Eine einzelne Dachmaßnahme allein belegt das Erreichen der angestrebten Stufe nicht.",
    category: 'foerderung',
    relatedSlugs: ['bafa', 'estg-35c', 'wpb', 'geg'],
    relatedLinks: [
      { label: 'Förderung im Detail', href: '/ratgeber/foerdermittel/' },
    ],
  },
  {
    term: 'Kniestock',
    slug: 'kniestock',
    shortDefinition: "Außenwandabschnitt zwischen Geschossdecke und Dachansatz.",
    longDefinition: "Für die Möblierung zählt die tatsächlich verfügbare Innenhöhe nach Einbau von Fußboden und Dachverkleidung.",
    category: 'bauteil',
    relatedSlugs: ['lichte-raumhoehe'],
  },
  {
    term: 'Lichte Raumhöhe',
    slug: 'lichte-raumhoehe',
    shortDefinition: "Freier vertikaler Abstand vom fertigen Boden zur Deckenunterseite.",
    longDefinition: "Unter Dachschrägen ändert sich die Höhe mit dem Abstand zur Außenwand. Lassen Sie Höhenlinien im Grundriss markieren.",
    category: 'recht',
    relatedSlugs: ['hbauo', 'kniestock'],
  },
  {
    term: 'Mehrfamilienhaus',
    slug: 'mehrfamilienhaus',
    shortDefinition: "Wohngebäude mit mehreren selbstständigen Wohnungen.",
    longDefinition: "Beim Dachausbau sind gemeinsam genutzte Treppenräume, Leitungsstränge und die Trennung zur darunterliegenden Wohnung besonders wichtig.",
    category: 'recht',
    relatedSlugs: ['hbauo', '61-hbauo'],
  },
  {
    term: '§ 61 HBauO und der Wechsel zu § 63',
    slug: '61-hbauo',
    shortDefinition: "§ 61 HBauO betrifft verfahrensfreie Bauvorhaben und die Beseitigung von Anlagen.",
    longDefinition: "Früher stand das vereinfachte Verfahren in § 61. Heute regelt § 63 das vereinfachte Baugenehmigungsverfahren. Für die Verfahrensfreiheit prüfen Sie § 61 und die zugehörige Anlage.",
    category: 'recht',
    relatedSlugs: ['hbauo', '62-hbauo'],
  },
  {
    term: '§ 69 HBauO und Abweichungen nach § 67',
    slug: '69-hbauo',
    shortDefinition: "§ 69 HBauO regelt heute die Behandlung des Bauantrags.",
    longDefinition: "In älteren Unterlagen steht § 69 für Abweichungen. Die aktuelle Vorschrift dazu ist § 67. Benennen Sie für eine Abweichung die betroffene Anforderung und begründen Sie die geplante Alternative.",
    category: 'recht',
    relatedSlugs: ['hbauo', '62-hbauo'],
  },
  {
    term: '§35c EStG (Steuerabzug)',
    slug: 'estg-35c',
    shortDefinition: "Steuerermäßigung für bestimmte energetische Maßnahmen an selbst genutztem Wohneigentum.",
    longDefinition: "Prüfen Sie Gebäudealter, Nutzung und Fachunternehmerbescheinigung. Für dieselbe Maßnahme können steuerfreie Zuschüsse oder öffentlich verbilligte Darlehen die Ermäßigung ausschließen.",
    category: 'foerderung',
    relatedSlugs: ['kfw-261', 'bafa'],
  },
  {
    term: 'Schleppgaube',
    slug: 'schleppgaube',
    shortDefinition: "Gaube mit einer zum Dachrand abfallenden Dachfläche.",
    longDefinition: "Das Gaubendach ist flacher geneigt als das Hauptdach. Mit einem Schnitt lässt sich prüfen, wo zusätzliche Stehhöhe entsteht.",
    category: 'bauteil',
    relatedSlugs: ['fledermausgaube', 'trapezgaube'],
    relatedLinks: [
      { label: 'Gauben-Übersicht', href: '/leistungen/dachgauben/' },
    ],
  },
  {
    term: 'Sparrenverstärkung',
    slug: 'sparrenverstaerkung',
    shortDefinition: "Erhöhung der Tragfähigkeit vorhandener Dachsparren.",
    longDefinition: "Bei zusätzlichen Lasten prüft die Tragwerksplanung die Sparren und ihre Auflager. Erst danach lässt sich eine geeignete Verstärkung festlegen.",
    category: 'technik',
    relatedSlugs: ['aufsparrendaemmung', 'statik-gutachten'],
  },
  {
    term: 'Stellplatzpflicht',
    slug: 'stellplatzpflicht',
    shortDefinition: "Anforderungen an Stellplätze im Zusammenhang mit einem Bauvorhaben.",
    longDefinition: "Bei zusätzlichem Wohnraum in Hamburg sind die Vorgaben für Kfz und Fahrradplätze getrennt zu prüfen. Berücksichtigen Sie auch bestehende Auflagen.",
    category: 'recht',
    relatedSlugs: ['hbauo', '69-hbauo'],
  },
  {
    term: 'Trapezgaube',
    slug: 'trapezgaube',
    shortDefinition: "Gaube mit schräg ausgestellten Seitenflächen.",
    longDefinition: "Die Seitenflächen verbreitern die Gaube zum Hauptdach hin. Stimmen Sie den Platzbedarf mit den Abständen zu weiteren Dachöffnungen ab.",
    category: 'bauteil',
    relatedSlugs: ['schleppgaube', 'fledermausgaube'],
    relatedLinks: [
      { label: 'Gauben-Übersicht', href: '/leistungen/dachgauben/' },
    ],
  },
  {
    term: 'U-Wert',
    slug: 'u-wert',
    shortDefinition: "Wärmedurchgangskoeffizient eines Bauteils.",
    longDefinition: "Je kleiner der U-Wert in W/(m²·K), desto weniger Wärme geht bei gleicher Fläche und Temperaturdifferenz durch das Bauteil. Vergleichen Sie vollständige Aufbauten.",
    category: 'technik',
    relatedSlugs: ['geg', 'aufsparrendaemmung', 'kfw-261'],
  },
  {
    term: 'WEG (Wohnungseigentümergemeinschaft)',
    slug: 'weg',
    shortDefinition: "Gemeinschaft der Wohnungseigentümer eines Grundstücks.",
    longDefinition: "Vor einem Ausbau sind Rechte am Dachraum und Änderungen am Gemeinschaftseigentum getrennt zu prüfen. Teilungserklärung und Beschlüsse sind wichtige Unterlagen.",
    category: 'recht',
    relatedSlugs: ['mehrfamilienhaus', 'hbauo'],
  },
  {
    term: 'WPB (Worst-Performing-Building-Bonus)',
    slug: 'wpb',
    shortDefinition: "Möglicher Bonus für die Sanierung energetisch besonders schlechter Gebäude.",
    longDefinition: "Ob ein Gebäude als Worst Performing Building eingestuft wird, richtet sich nach den Programmkriterien. Das Baujahr allein reicht zur Beurteilung nicht aus.",
    category: 'foerderung',
    relatedSlugs: ['kfw-261', 'geg'],
  },
  {
    term: 'Zwischensparrendämmung',
    slug: 'zwischensparrendaemmung',
    shortDefinition: "Dämmstoff im Raum zwischen den Dachsparren.",
    longDefinition: "Die verfügbare Sparrenhöhe begrenzt die Schichtdicke. Prüfen Sie bei einer Zusatzdämmung unter den Sparren, wie viel lichte Höhe verbleibt.",
    category: 'technik',
    relatedSlugs: ['aufsparrendaemmung', 'dampfbremse'],
    relatedLinks: [
      { label: 'Dämmung', href: '/leistungen/daemmung/' },
    ],
  },
];

export const GLOSSAR_CATEGORIES = [
  { id: 'recht', label: 'Recht & Genehmigung', description: 'Gesetze, Verordnungen und Satzungen' },
  { id: 'technik', label: 'Technik & Bauteile', description: 'Dämmung, Gauben, Fenster' },
  { id: 'foerderung', label: 'Förderung & Steuer', description: 'KfW, BAFA, §35c EStG' },
  { id: 'bauteil', label: 'Bauteile', description: 'Sparren, Gauben, Dachfenster' },
  { id: 'verfahren', label: 'Verfahren', description: 'Abläufe und Behördengänge' },
] as const;

export function getGlossarBySlug(slug: string): GlossarEntry | undefined {
  return GLOSSAR.find((e) => e.slug === slug);
}