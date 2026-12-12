export const boxes = ["Elektrik 1", "Magnetismus", "Elektromagnetismus"];
export const codes = ["P9901-4D", "P9902-5M", "P9902-5P"];
export type Module = {
  pages: string;
  question: string;
  steps: string[];
  rows: string[];
  choices: string[];
  answers: number[];
  hint: string;
  rule: string;
  transfer: string;
  extra: string;
};
const light = ["leuchtet", "bleibt dunkel"];
export const modules: Record<string, Module> = {
  "MAS 1.1": {
    pages: "60–63",
    question: "Ziehen sich zwei Magnete immer an?",
    steps: [
      "Nimm zwei Rundstabmagnete aus der Box. Sucht die Polmarkierungen. Fragt nach, wenn sie unklar sind. Halte Abstand zu Elektronik und Magnetkarten.",
      "Lege beide Magnete auf eine freie Fläche. Halte sie fest und richte die markierten Enden zueinander aus.",
      "Nähere die Enden langsam an, ohne sie zusammenschnappen zu lassen. Drehe für jede Zeile den passenden Magneten um.",
    ],
    rows: ["N / N", "N / S", "S / N", "S / S"],
    choices: ["Anziehung", "Abstoßung"],
    answers: [1, 0, 0, 1],
    hint: "Vergleiche nur die beiden Enden in der Mitte.",
    rule: "Gleichnamige Pole stoßen sich ab. Ungleichnamige Pole ziehen sich an.",
    transfer:
      "Zwei Magnete stoßen sich ab. Du drehst genau einen um. Was erwartest du jetzt und warum?",
    extra:
      "Beweist Anziehung allein, dass ein Gegenstand ein Dauermagnet ist? Denke an eine Büroklammer.",
  },
  "ELS 1.1": {
    pages: "44–45",
    question: "Wann leuchtet die Lampe?",
    steps: [
      "Lege Schalter, Lampe und Leitungsbausteine bei ausgeschaltetem Netzgerät aus.",
      "Plant einen Weg durch die Lampe und den Schalter zurück zur Quelle. Lass den Schalter offen und die Schaltung von der Lehrkraft kontrollieren.",
      "Vergleiche nach Freigabe beide Schalterstellungen. Öffne den Schalter danach wieder.",
    ],
    rows: ["Schalter offen", "Schalter geschlossen"],
    choices: light,
    answers: [1, 0],
    hint: "Verfolge den Weg von einem Anschluss der Quelle zum anderen durch die Lampe.",
    rule: "Die intakte Lampe leuchtet bei passender Quelle im geschlossenen Stromkreis.",
    transfer:
      "Die Lampe bleibt trotz geschlossenem Schalter dunkel. Welche zwei Ursachen sind denkbar?",
    extra:
      "Zeichne zwei verschiedene Stellen, an denen eine Lücke die Lampe ausschaltet.",
  },
  "ELS 6.1": {
    pages: "64–65",
    question: "Kann Strom eine Kompassnadel bewegen?",
    steps: [
      "Beobachte den von der Lehrkraft vorbereiteten Aufbau. Halte andere Magnete fern.",
      "Skizziere die Ruhelage der Nadel. Verändere die Position des Kompasses nicht.",
      "Nur die Lehrkraft schaltet den vorbereiteten Stromkreis. Vergleiche die Richtung vorher, währenddessen und danach.",
    ],
    rows: ["Vorher", "Strom fließt", "Danach"],
    choices: ["Ruhelage", "ausgelenkt"],
    answers: [0, 1, 0],
    hint: "Vergleiche die Nadelrichtung mit deiner Skizze vor dem Einschalten.",
    rule: "Strom erzeugt um den Leiter ein Magnetfeld. Bei geeigneter Anordnung lenkt es die Kompassnadel aus.",
    transfer:
      "Wie kannst du prüfen, ob die Auslenkung wirklich mit dem Strom zusammenhängt?",
    extra:
      "Was vermutest du bei umgekehrter Stromrichtung? Zeichne beide Richtungen.",
  },
};
export const pages: Record<string, string> = {
  "ELS 1.3": "40–43",
  "ELS 1.7": "44–45",
  "ELS 1.6": "46–47",
  "ELS 2.1.1": "48–49",
  "ELS 2.6": "54–55",
  "ELS 2.9": "54–55",
  "ELS 6.2": "64–65",
};
function observation(
  id: string,
  question: string,
  action: string,
  rows: string[],
  choices: string[],
  answers: number[],
  hint: string,
  rule: string,
  transfer: string,
) {
  modules[id] = {
    pages: pages[id],
    question,
    steps: [
      "Ordne die Teile nach ihrer Funktion. Überlege, wo der Strom fließen könnte. Die Lehrkraft bereitet die Schaltung vor und prüft die Messgeräte.",
      "Lass den Aufbau unverändert. Nur die Lehrkraft schaltet und verändert ihn.",
      action,
    ],
    rows,
    choices,
    answers,
    hint,
    rule,
    transfer,
    extra:
      "Zeichne den Aufbau und markiere, was sich beim Vergleich ändern darf und was gleich bleiben muss.",
  };
}
observation(
  "ELS 1.3",
  "Welche Spannung zeigt die Quelle?",
  "Lies zuerst die Anzeige am Netzgerät und dann die am Voltmeter ab. Notiere beide in Volt.",
  ["Netzgerät", "Voltmeter"],
  ["Anzeige der Quelle", "unabhängiger Messwert"],
  [0, 1],
  "Welches Gerät liefert die Spannung?",
  "Die beiden Anzeigen sollten ungefähr übereinstimmen. Rundung und Messgenauigkeit können kleine Abweichungen erklären.",
  "Weshalb solltest du beide Werte getrennt notieren?",
);
observation(
  "ELS 1.6",
  "Wird Strom in der Lampe verbraucht?",
  "Vergleiche bei unveränderter Schaltung die Stromstärken vor und hinter der Lampe.",
  ["Vor der Lampe", "Hinter der Lampe"],
  ["gleich groß", "größer als am anderen Ort", "kleiner als am anderen Ort"],
  [0, 0],
  "Betrachte einen einzigen unverzweigten Weg im stationären Zustand.",
  "In einem unverzweigten Stromkreis ist die Stromstärke überall gleich. Die Lampe wandelt Energie um.",
  "Wie würdest du jemandem erklären, warum die Lampe trotzdem leuchtet?",
);
observation(
  "ELS 1.7",
  "Welche Materialien leiten Strom?",
  "Beobachte den Vergleich eines blanken Metalldrahts mit einem trockenen Kunststoffstück. Die Lehrkraft ergänzt beide Proben.",
  ["Blanker Kupferdraht", "Trockener Kunststoff"],
  light,
  [0, 1],
  "Wodurch kann sich Ladung gut bewegen?",
  "Kupfer leitet gut. Trockener, gewöhnlicher Kunststoff isoliert.",
  "Warum bestehen Kabel aus mehreren Materialien?",
);
observation(
  "ELS 2.1.1",
  "Wie hängt die Stromstärke von der Spannung ab?",
  "Erfasse drei Wertepaarungen am gleichen ohmschen Widerstand bei gleicher Temperatur. Vergleiche mit dem ersten Wert.",
  ["1 V", "2 V", "3 V"],
  ["einfache Stromstärke", "doppelte Stromstärke", "dreifache Stromstärke"],
  [0, 1, 2],
  "Vergleiche den Faktor der Spannung.",
  "Bei konstantem ohmschem Widerstand sind Spannung und Stromstärke proportional.",
  "Was passiert bei halber Ausgangsspannung? Begründe.",
);
for (const series of [true, false])
  observation(
    series ? "ELS 2.6" : "ELS 2.9",
    "Was passiert mit der zweiten Lampe in der " +
      (series ? "Reihen" : "Parallel") +
      "schaltung?",
    "Achte nur auf Lampe 2. Die Lehrkraft vergleicht den vollständigen Aufbau mit einer Unterbrechung direkt bei Lampe 1.",
    ["Beide Lampen eingesetzt", "Lampe 1 entfernt"],
    light,
    [0, series ? 1 : 0],
    "Gibt es noch einen vollständigen Weg über Lampe 2?",
    series
      ? "In Reihe unterbricht eine Lücke den einzigen Stromweg."
      : "In der Parallelschaltung bleibt der andere Zweig geschlossen.",
    "Welche Schaltung würdest du für zwei unabhängig schaltbare Leuchten wählen? Warum?",
  );
observation(
  "ELS 6.2",
  "Was bewirkt die Stromrichtung in der Spule?",
  "Vergleiche die Pole an derselben Stelle bei entgegengesetzten Stromrichtungen.",
  [
    "Gegenüber dem Start nach einmaligem Umpolen",
    "Gegenüber dem Start nach zweimaligem Umpolen",
  ],
  ["Pol bleibt gleich", "Pol wechselt"],
  [1, 0],
  "Verfolge immer dasselbe Spulenende.",
  "Mit der Stromrichtung kehren sich die Magnetpole der Spule um.",
  "Wie lässt sich der ursprüngliche Pol wiederherstellen?",
);
