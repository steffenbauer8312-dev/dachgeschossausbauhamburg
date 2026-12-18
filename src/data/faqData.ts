export interface FaqLink {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  links?: FaqLink[];
}

export const FAQ_DATA: FaqItem[] = [
  {
    question: "Was kostet ein Dachgeschossausbau in Hamburg?",
    answer: "Vergleichen Sie Angebote auf derselben Flächenbasis. Bei 80 m² Bodenfläche können die Schrägen die nutzbare Fläche stark begrenzen. Lassen Sie Treppe, Dacharbeiten, Bad, Ausbau und Planung einzeln ausweisen.",
    links: [
      { label: "Kosten vergleichen", href: "/kosten/" },
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
    ],
  },
  {
    question: "Brauche ich für einen Dachgeschossausbau in Hamburg eine Genehmigung?",
    answer: "Das hängt von der bisherigen Nutzung und der geplanten Änderung ab. Eine Freistellung nach § 62 HBauO kommt nur unter bestimmten Voraussetzungen infrage. Klären Sie den Verfahrensweg vor Baubeginn anhand der Bauakte und Ihrer Pläne.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
    ],
  },
  {
    question: "Welche Gauben eignen sich für Hamburger Dächer?",
    answer: "Eine Schleppgaube schafft über eine breite Strecke mehr Kopffreiheit. Eine Fledermausgaube fügt sich mit einem geschwungenen Übergang in die Dachfläche ein. Vergleichen Sie beide im Schnitt und prüfen Sie die örtlichen Gestaltungsvorgaben.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Wie lange dauert ein Dachgeschossausbau in Hamburg?",
    answer: "Der Zeitplan hängt vor allem von der Bauvorbereitung und den Eingriffen ins Dach ab. Lassen Sie Planung, behördliche Klärung, Lieferzeiten und Bauphase getrennt terminieren. Für bewohnte Häuser sind die Tage mit gesperrtem Treppenraum besonders wichtig.",
    links: [
      { label: "Ablauf", href: "/ratgeber/prozess/" },
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Welche Dämmung ist im Hamburger Dachgeschoss Pflicht?",
    answer: "Entscheidend ist, wo die beheizte Gebäudehülle verläuft. Bei einem kalten Dachboden kann die oberste Geschossdecke maßgeblich sein, beim beheizten Ausbau die Dachfläche. Die Anforderungen des Gebäudeenergiegesetzes sind am konkreten Aufbau zu prüfen.",
    links: [
      { label: "Dämmung", href: "/leistungen/daemmung/" },
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
    ],
  },
  {
    question: "Fällt die Stellplatzpflicht in Hamburg beim DG-Ausbau weg?",
    answer: "Eine pauschale Befreiung für alle Stellplätze lässt sich aus einem Dachausbau nicht ableiten. Lassen Sie Pkw-Stellplätze und Fahrradplätze für die geplante Nutzung getrennt prüfen. Berücksichtigen Sie auch bestehende Auflagen.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Altona", href: "/standorte/altona/" },
    ],
  },
  {
    question: "Muss ich einen Aufzug einbauen, wenn ich mein Dachgeschoss ausbaue?",
    answer: "Dafür sind unter anderem die Gebäudehöhe und der Umfang des Umbaus wichtig. Lassen Sie im Gebäudeschnitt die Fußbodenhöhen eintragen und prüfen, welche Bestandsregelungen greifen.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Welche Fördermittel gibt es für Dachgeschossausbau in Hamburg?",
    answer: "Für energetische Arbeiten an der Gebäudehülle kann ein BAFA-Zuschuss infrage kommen. Eine Sanierung des Gebäudes zum Effizienzhaus kann zum KfW-Kredit 261 passen. Prüfen Sie vor der Auftragsvergabe, welche Teile des Vorhabens die Bedingungen erfüllen.",
    links: [
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Was passiert, wenn mein Dachgeschoss den Brandschutz-Anforderungen nicht genügt?",
    answer: "Lassen Sie zuerst die konkrete Schwachstelle bestimmen. Fehlt ein Rettungsweg, erfordert das eine andere Lösung als eine unzureichende Trennung zum Treppenraum. Die Planung muss die Lösung vor der Ausführung berücksichtigen.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Kann ich mein Dachgeschoss als Vermieter ausbauen und die Miete erhöhen?",
    answer: "Eine zusätzliche Wohnung zu vermieten und eine bestehende Miete zu erhöhen sind verschiedene Fragen. Prüfen Sie Eingriffe in vermietete Räume und mögliche Mietänderungen gesondert mit fachkundiger Beratung.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
      { label: "Eppendorf", href: "/standorte/eppendorf/" },
    ],
  },
  {
    question: "Wann ist eine Dachgaube in Hamburg genehmigungspflichtig?",
    answer: "Prüfen Sie zuerst, ob die Gaube nach § 61 HBauO verfahrensfrei ist. Dafür zählt die Gesamtlänge der Gauben und Dacheinschnitte im Verhältnis zur jeweiligen Gebäudeseite. Andernfalls kann eine Genehmigungsfreistellung nach § 62 infrage kommen. Eine neue Wohnnutzung ist gesondert zu prüfen.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Was ist die Digitale Baugenehmigung Hamburg?",
    answer: "Über den Hamburger Onlinedienst können Bauanträge und Unterlagen digital eingereicht werden. Die elektronische Eingangsbestätigung ist keine Baufreigabe.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Wie hoch muss die Raumhöhe im Dachgeschoss sein?",
    answer: "Die erforderliche Höhe hängt von der vorgesehenen Nutzung und der anwendbaren Regelung ab. Zeichnen Sie die Höhen vom fertigen Fußboden bis zur fertigen Deckenunterseite ein. Berücksichtigen Sie dabei auch die geplante Dämmung unter den Sparren.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Was kostet eine Fledermausgaube in Hamburg?",
    answer: "Die geschwungene Eindeckung und die Übergänge zum Hauptdach bestimmen den Aufwand. Für einen Vergleich brauchen Sie Angebote zur gleichen Breite und Deckung einschließlich Fenster, Gerüst und Innenverkleidung.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Kann ich ein Dachgeschoss ohne Statiker ausbauen?",
    answer: "Bei neuen Öffnungen, zusätzlichen Lasten oder Eingriffen in tragende Teile sollte die Tragwerksplanung vorab klären, welche Nachweise nötig sind. Fotos allein reichen für die Beurteilung einer Decke nicht aus.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Was ist besser: Aufsparren- oder Zwischensparrendämmung?",
    answer: "Wenn Sie ohnehin neu eindecken, lässt sich eine durchgehende Dämmlage über den Sparren einplanen. Bleibt die Deckung erhalten, prüfen Sie zuerst den Platz zwischen den Sparren und den Feuchteschutz.",
    links: [
      { label: "Dämmung", href: "/leistungen/daemmung/" },
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
    ],
  },
  {
    question: "Wie finde ich einen guten Dachgeschoss-Ausbauer in Hamburg?",
    answer: "Fragen Sie nach einem vergleichbaren Ausbau im bewohnten Haus. Prüfen Sie im Angebot, wer die Gewerke koordiniert, wer den Wetterschutz übernimmt und welche Arbeiten Sie selbst beauftragen müssen.",
    links: [
      { label: "Leistungen", href: "/leistungen/" },
    ],
  },
  {
    question: "Welche Hamburger Stadtteile sind besonders beliebt für DG-Ausbau?",
    answer: "Eine belastbare Rangfolge lässt sich aus den Projektdaten hier nicht ableiten. Für Ihre Auswahl zählt das konkrete Gebäude. Prüfen Sie bei enger Zufahrt die Gerüststellung und klären Sie für die Adresse Bebauungsplan und Denkmalschutz.",
    links: [
      { label: "Eppendorf", href: "/standorte/eppendorf/" },
      { label: "Winterhude", href: "/standorte/winterhude/" },
      { label: "Harburg", href: "/standorte/harburg/" },
    ],
  },
  {
    question: "Bringt ein DG-Ausbau wirklich etwas für den Immobilienwert?",
    answer: "Zusätzlicher genehmigter Wohnraum kann den Wert erhöhen. Vergleichen Sie eine Bewertung vor und nach dem geplanten Ausbau mit den Gesamtkosten einschließlich Finanzierung und notwendigen Arbeiten am Bestand.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
    ],
  },
  {
    question: "Was ist der Unterschied zwischen DG-Ausbau und Aufstockung?",
    answer: "Beim Ausbau nutzen Sie den vorhandenen Dachraum. Eine Aufstockung schafft ein zusätzliches Geschoss. Vergleichen Sie zunächst, ob sich der gewünschte Grundriss bereits unter den vorhandenen Schrägen unterbringen lässt.",
    links: [
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Kann ich ein DG im Mehrfamilienhaus ausbauen lassen?",
    answer: "Ja, wenn Eigentumsverhältnisse und bauliche Voraussetzungen es erlauben. Klären Sie vor der Planung die Rechte am Dachraum, den Zugang über das Treppenhaus und den Verlauf gemeinsamer Leitungen.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
    ],
  },
  {
    question: "Wie wird die Feuchtigkeit im Dachgeschoss vermieden?",
    answer: "Planen Sie den Feuchteschutz für den gesamten Dachaufbau. Besonders wichtig sind luftdichte Anschlüsse an Fenstern, Wänden und Leitungen. Lassen Sie diese vor der Innenverkleidung kontrollieren.",
    links: [
      { label: "Dämmung", href: "/leistungen/daemmung/" },
    ],
  },
  {
    question: "Darf ich als Mieter ein Dachgeschoss ausbauen lassen?",
    answer: "Holen Sie die schriftliche Zustimmung des Eigentümers ein, bevor Sie Arbeiten beauftragen. Klären Sie Kosten, Nutzung und einen möglichen Rückbau bei Auszug.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
    ],
  },
  {
    question: "Was versteht man unter dem Abweichungstatbestand §69 HBauO?",
    answer: "In der früheren HBauO regelte § 69 die Abweichungen. In der aktuellen Fassung steht diese Regelung in § 67. § 69 betrifft heute die Behandlung des Bauantrags. Für eine Abweichung müssen Sie die betroffene Anforderung und die vorgeschlagene Lösung konkret benennen.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Wie unterscheidet sich die HBauO 2026 von der alten Fassung?",
    answer: "Ein praktischer Unterschied ist die Nummerierung. Das vereinfachte Baugenehmigungsverfahren steht nun in § 63 statt § 61. § 61 betrifft heute verfahrensfreie Bauvorhaben und die Beseitigung von Anlagen. Prüfen Sie bei älteren Bescheiden die zugrunde liegende Fassung.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Sind Dachgeschossfenster von VELUX oder ROTO besser?",
    answer: "Vergleichen Sie konkrete Modelle nach Einbauhöhe, Öffnungsart und Bedienbarkeit. Probieren Sie aus, ob Sie den Griff erreichen, wenn unter dem Fenster ein Schreibtisch steht.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
    ],
  },
  {
    question: "Was kostet ein Dachfenster-Einbau in Hamburg?",
    answer: "Ein Austausch im vorhandenen Ausschnitt unterscheidet sich vom Einbau mit neuer Dachöffnung. Vergleichen Sie Fenster, Eindeckrahmen, Dämmanschluss, Innenfutter und Sonnenschutz als einzelne Positionen.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Kann ich ein Dachgeschoss selbst ausbauen?",
    answer: "Eigenleistungen wie Malerarbeiten können Sie in den Bauablauf einplanen. Stimmen Sie vorher ab, welche Vorarbeiten abgenommen sein müssen und wer Material und Werkzeug bereitstellt. Überlassen Sie sicherheitsrelevante Arbeiten geeigneten Fachbetrieben.",
    links: [
      { label: "Ablauf", href: "/ratgeber/prozess/" },
      { label: "Leistungen", href: "/leistungen/" },
    ],
  },
  {
    question: "Wie wirkt sich ein DG-Ausbau auf meine Nebenkosten aus?",
    answer: "Mehr beheizte Fläche kann den Verbrauch erhöhen, eine verbesserte Dämmung kann Wärmeverluste senken. Für eine belastbare Schätzung brauchen Sie die bisherige Verbrauchsabrechnung und eine Berechnung für den neuen Zustand.",
    links: [
      { label: "Dämmung", href: "/leistungen/daemmung/" },
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
    ],
  },
  {
    question: "Was ist ein Kniestock und spielt er beim DG-Ausbau eine Rolle?",
    answer: "Der Kniestock ist die niedrige Außenwand unter der Dachschräge. Seine Höhe beeinflusst, wie weit Sie Möbel an die Außenwand rücken können. Markieren Sie im Schnitt auch die Vorderkante des geplanten Schranks.",
    links: [
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
    ],
  },
  {
    question: "Gibt es in Hamburg besondere Regelungen für den Denkmalschutz?",
    answer: "Ja. Prüfen Sie vor Änderungen an Fenstern, Gauben oder Deckung, ob ein Einzeldenkmal oder ein geschütztes Ensemble betroffen ist. Klären Sie die geplanten Eingriffe mit dem Hamburger Denkmalschutzamt.",
    links: [
      { label: "Denkmalschutz", href: "/ratgeber/denkmalschutz/" },
      { label: "Eppendorf", href: "/standorte/eppendorf/" },
    ],
  },
  {
    question: "Wie funktioniert die Digitale Baugenehmigung in der Praxis?",
    answer: "Stimmen Sie mit der Entwurfsplanung ab, wer den Antrag einreicht. Bereiten Sie aktuelle Pläne und die geforderten Nachweise vor. Bewahren Sie das Aktenzeichen auf und ordnen Sie Nachforderungen dem laufenden Vorgang zu.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
    ],
  },
  {
    question: "Warum ist Hamburg besonders geeignet für DG-Ausbau?",
    answer: "In dicht bebauten Straßen lässt sich im Dachraum unter Umständen eine Wohnung ergänzen, ohne zusätzliche Grundstücksfläche zu bebauen. Ob das an Ihrer Adresse gelingt, hängt auch von Zugang, Tragwerk und Rettungswegen ab.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Was passiert, wenn die Statik meines Daches nicht ausreicht?",
    answer: "Lassen Sie prüfen, an welcher Stelle die Last nicht aufgenommen werden kann. Je nach Befund kommen leichtere Aufbauten, verstärkte Bauteile oder ein anderer Grundriss infrage.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Kann ich Fördermittel und Steuerabzug gleichzeitig nutzen?",
    answer: "Für dieselbe energetische Maßnahme schließt § 35c EStG die Steuerermäßigung aus, wenn Sie dafür einen steuerfreien Zuschuss oder ein zinsverbilligtes öffentliches Darlehen nutzen. Lassen Sie getrennte Maßnahmen vorab steuerlich prüfen.",
    links: [
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
    ],
  },
  {
    question: "Was kostet ein Bad im Dachgeschoss?",
    answer: "Wichtig ist die Entfernung zum vorhandenen Abwasserstrang. Lassen Sie Leitungsführung, Deckenaufbau, Abdichtung, Lüftung und Sanitärausstattung getrennt kalkulieren. Ein Bad über dem bestehenden Bad ist eine sinnvolle Vergleichsvariante.",
    links: [
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Wann lohnt sich ein DG-Ausbau finanziell?",
    answer: "Vergleichen Sie die Gesamtausgaben mit der eingesparten Miete oder den erwarteten Einnahmen nach laufenden Kosten. Berücksichtigen Sie auch Finanzierung, Bauzeit und bei Vermietung mögliche Leerstände.",
    links: [
      { label: "Vermietung", href: "/ratgeber/vermieter/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
      { label: "Eppendorf", href: "/standorte/eppendorf/" },
    ],
  },
  {
    question: "Wie schützt eine DG-Dämmung vor sommerlicher Hitze?",
    answer: "Dämmung bremst den Wärmestrom durch das Dach. Durch die Fenster kann trotzdem viel Sonnenwärme eintreten. Prüfen Sie außenliegenden Sonnenschutz und Lüftungsmöglichkeiten für kühlere Nachtstunden.",
    links: [
      { label: "Dämmung", href: "/leistungen/daemmung/" },
      { label: "Gaubenformen", href: "/ratgeber/gauben/" },
    ],
  },
  {
    question: "Brauche ich eine neue Heizung für mein Dachgeschoss?",
    answer: "Nicht zwangsläufig. Lassen Sie die Heizlast nach dem Ausbau mit der verfügbaren Leistung vergleichen. Prüfen Sie auch die Leitungswege und den Platz für Heizflächen unter den Schrägen.",
    links: [
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Was ist der Vorteil eines Generalunternehmers beim DG-Ausbau?",
    answer: "Sie schließen für den vereinbarten Ausbau einen Vertrag mit uns. Wir koordinieren die beteiligten Gewerke. Prüfen Sie in der Leistungsbeschreibung, welche Planungsaufgaben und Eigenleistungen bei Ihnen bleiben.",
    links: [
      { label: "Leistungen", href: "/leistungen/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
  {
    question: "Was kostet eine Dachsanierung in Hamburg?",
    answer: "Lassen Sie die tatsächliche Dachfläche aufnehmen. Für einen Kostenvergleich sollten Gerüst, Rückbau, Entsorgung, Holzreparaturen, Dämmung und Eindeckung einzeln im Angebot stehen.",
    links: [
      { label: "Dachsanierung", href: "/ratgeber/dachsanierung/" },
    ],
  },
  {
    question: "Wann lohnt sich eine Dachsanierung in Hamburg?",
    answer: "Bei wiederkehrenden Schäden oder einer ohnehin geplanten Neueindeckung lohnt sich der Vergleich zwischen Reparatur und umfassender Sanierung. Lassen Sie vor der Entscheidung den Zustand von Holz und Deckung prüfen.",
    links: [
      { label: "Dachsanierung", href: "/ratgeber/dachsanierung/" },
      { label: "Dachsanierung", href: "/ratgeber/dachsanierung/" },
    ],
  },
  {
    question: "Dachsanierung oder Dachgeschossausbau – was ist besser?",
    answer: "Eine Sanierung verbessert den Zustand des Dachs, ein Ausbau verändert die Nutzung des Dachraums. Wenn beides ansteht, planen Sie Fensteröffnungen und Dämmung vor der neuen Eindeckung.",
    links: [
      { label: "Dachsanierung", href: "/ratgeber/dachsanierung/" },
      { label: "Kosten vergleichen", href: "/kosten/" },
    ],
  },
  {
    question: "Welche Fördermittel gibt es für Dachsanierung in Hamburg?",
    answer: "Für die energetische Verbesserung der Dachflächen kann eine Förderung der Gebäudehülle infrage kommen. Lassen Sie vor der Beauftragung prüfen, welche technischen Nachweise und Antragsschritte erforderlich sind.",
    links: [
      { label: "Fördermöglichkeiten", href: "/ratgeber/foerdermittel/" },
      { label: "Dachsanierung", href: "/ratgeber/dachsanierung/" },
    ],
  },
  {
    question: "Wie lange dauert eine Dachsanierung in Hamburg?",
    answer: "Eine Neueindeckung ohne Eingriff ins Tragwerk hat einen anderen Zeitplan als eine Sanierung mit Holzreparaturen. Klären Sie vorab, in welchen Abschnitten das Dach geöffnet und wie es bei Regen geschützt wird.",
    links: [
      { label: "Genehmigung in Hamburg", href: "/genehmigung/" },
      { label: "Ablauf", href: "/ratgeber/prozess/" },
    ],
  },
];