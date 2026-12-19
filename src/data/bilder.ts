export const bilder = {
  wohnraum: {
    name: '01-wohnraum-dachgeschoss',
    alt: 'Wohnzimmer im Dachgeschoss mit sichtbaren Holzbalken, verglastem Giebel und zwei Dachfenstern',
  },
  gaube: {
    name: '02-dachgaube',
    alt: 'Metallverkleidete Dachgaube neben einem flächenbündigen Fenster im dunklen Ziegeldach',
  },
  schlafzimmer: {
    name: '03-innenausbau-schlafzimmer',
    alt: 'Schlafzimmer mit niedrigen Einbauschränken unter zwei Dachfenstern',
  },
  dachstuhl: {
    name: '04-dachstuhl',
    alt: 'Freiliegende Balken des Dachstuhls zwischen neuen Holzständern für die Raumaufteilung',
  },
  aufstockung: {
    name: '05-dachaufstockung',
    alt: 'Zusätzliches Geschoss mit Holzfassade und breiten Fenstern auf einem roten Backsteinhaus',
  },
  fenster: {
    name: '06-dachfenster',
    alt: 'Schreibtisch unter zwei Dachfenstern mit Blick über die Dächer von Hamburg',
  },
  stauraum: {
    name: '07-kniestock-stauraum',
    alt: 'Geöffneter Holzauszug in einer Reihe niedriger Einbauschränke am Kniestock',
  },
  bad: {
    name: '08-dachbad',
    alt: 'Bad mit Wanne unter dem Dachfenster und einer verglasten Dusche im höheren Raumbereich',
  },
  treppe: {
    name: '09-treppenzugang',
    alt: 'Gerade Holztreppe mit schwarzem Geländer und offenem Austritt im Dachgeschoss',
  },
  zwischen: {
    name: '10-zwischensparrendaemmung',
    alt: 'Dämmstoff zwischen den Dachsparren und ein noch offenes Sparrenfeld',
  },
  auf: {
    name: '11-aufsparrendaemmung',
    alt: 'Versetzt verlegte Dämmplatten auf der Außenseite der Dachsparren',
  },
  trockenbau: {
    name: '12-trockenbau',
    alt: 'Teilweise beplankte Trockenbauwand mit Türöffnung und sichtbaren Metallprofilen unter der Dachschräge',
  },
  decke: {
    name: '13-holzbalkendecke',
    alt: 'Geöffneter Dielenboden mit freiliegenden Deckenbalken und Schüttung in den Zwischenräumen',
  },
  sanierung: {
    name: '14-dachsanierung',
    alt: 'Rote Dachziegel unterhalb eines offenen Dachabschnitts mit sichtbarer Lattung und Unterdeckbahn',
  },
  loggia: {
    name: '15-dachloggia',
    alt: 'In das geneigte Dach eingeschnittene Loggia mit Geländer, Glastür und zwei Sitzplätzen',
  },
  holzrahmen: {
    name: '16-holzrahmenbau',
    alt: 'Anbau an einem Backsteinhaus mit offenem Holzrahmen und teilweise beplankter Außenwand',
  },
  schutz: {
    name: '17-hitzeschutz',
    alt: 'Zwei benachbarte Dachfenster, links mit geschlossenem Außenrollladen, rechts unverschattet',
  },
  modell: {
    name: '18-planung-modell',
    alt: 'Offenes Holzmodell eines Hauses mit Treppe ins Dachgeschoss neben der Schnittzeichnung',
  },
  stadt: {
    name: '19-hamburger-dachlandschaft',
    alt: 'Hamburger Häuserzeile mit unterschiedlich gedeckten Dächern, Gauben und Dachfenstern',
  },
} as const;

export type Bild = typeof bilder[keyof typeof bilder];
export const bildPfad = (bild: Bild, breite: 640 | 1024 | 1600) =>
  `/bilder/${bild.name}-${breite}.webp`;

export const titelbilder: Partial<Record<string, Bild>> = {
  '/': bilder.wohnraum,
  '/leistungen/': bilder.dachstuhl,
  '/leistungen/dachgauben/': bilder.gaube,
  '/leistungen/innenausbau/': bilder.schlafzimmer,
  '/leistungen/dachstuhl/': bilder.dachstuhl,
  '/leistungen/dachaufstockung/': bilder.aufstockung,
  '/leistungen/dachausbau/dachfenstereinbau/': bilder.fenster,
  '/leistungen/dachausbau/dachbalkonbau/': bilder.loggia,
  '/leistungen/dachgeschossausbau/': bilder.treppe,
  '/leistungen/daemmung/zwischensparren/': bilder.zwischen,
  '/leistungen/daemmung/aufsparrendaemmung/': bilder.auf,
  '/leistungen/instandsetzung/holzbalkendecke-sanieren/': bilder.decke,
  '/leistungen/instandsetzung/dachsanierung/': bilder.sanierung,
  '/leistungen/holzbau/holzrahmenbau/': bilder.holzrahmen,
  '/ratgeber/kniestock/': bilder.stauraum,
  '/ratgeber/dachsanierung/': bilder.sanierung,
  '/ratgeber/hitzeschutz/': bilder.schutz,
  '/prozess/': bilder.modell,
  '/projekte/': bilder.fenster,
};

export const detailbilder: Record<string, Record<string, { bild: Bild; text: string }>> = {
  '/projekte/': {
    stadtteile: {
      bild: bilder.stadt,
      text: 'Wie viel Platz eine Gaube schafft, zeigt der Schnitt durch den eigenen Dachraum.',
    },
  },
  '/leistungen/innenausbau/': {
    'kapitel-2': {
      bild: bilder.bad,
      text: 'Die Wanne nutzt den niedrigen Teil des Raums. Für die Dusche bleibt die volle Stehhöhe.',
    },
    'kapitel-3': {
      bild: bilder.trockenbau,
      text: 'Solange das Ständerwerk offen ist, lassen sich die Leitungswege in der Trennwand noch prüfen.',
    },
  },
};
