import type { Module } from "./modules";
export const variant = "Schulversuch 6.2";
export const sourceId = (id: string) => (id === variant ? "ELS 6.2" : id);
export const passive = (id: string) => id === "ELS 8.1" || id === "ELS 8.2";
export const settings: Record<string, string> = {
  [variant]: "⎓ DC · 9 V · Gleichspannung",
  "ELS 6.4": "Steuerkreis ⎓ DC 12 V · Lampenkreis ~ AC 9 V",
  "ELS 7.3": "⎓ DC · 6 V · Gleichspannung",
  "ELS 8.1": "Kein Netzgerät · Spannungspulse messen",
  "ELS 8.2": "Kein Netzgerät · wechselnde Spannung erzeugen",
  "ELS 8.8": "~ AC · 3 V / 6 V / 9 V · Wechselspannung",
};
export const supplyNotes: Record<string, string> = {
  [variant]:
    "Eigene Variante zu ELS 6.2. Die rote Spule mit Eisenkern wird kurz eingeschaltet. Lasst die Lehrkraft Wicklung und Belastbarkeit prüfen. Bei Erwärmung abbrechen.",
  "ELS 6.4":
    "Vorführung mit zwei getrennten Kleinspannungsnetzgeräten. Rechts versorgt Gleichspannung die blaue Spule, links versorgt Wechselspannung die Lampe. Die Lehrkraft hält beide Stromkreise elektrisch getrennt. Nur der bewegliche Kontakt koppelt sie mechanisch.",
  "ELS 7.3":
    "Nur die Lehrkraft setzt den Motor in Betrieb. Bei Stillstand sofort abschalten. Haltet Finger, Haare und lose Kleidung von der Drehachse fern.",
  "ELS 8.1":
    "Nur Spule und Spannungsmesser verbinden. Die Bewegung eurer Hand liefert die Energie.",
  "ELS 8.2":
    "Nur Spule und Spannungsmesser verbinden. Bewegt den Rotor vorsichtig von Hand. Die Lehrkraft sichert die Lagerung.",
  "ELS 8.8":
    "Vorführung. Die rote Spule mit 1 600 Windungen ist der Eingang, die blaue mit 800 Windungen der Ausgang. Nur die Lehrkraft wechselt die AC-Stufe am ausgeschalteten Gerät. Beide Spulen bleiben elektrisch getrennt. Keine Gleichspannung verwenden.",
};
const lessons: Record<string, Module> = {};
function add(
  id: string,
  question: string,
  steps: string[],
  task: string,
  rows: string[],
  observations: string[],
  quiz: string[],
  choices: string[],
  answers: number[],
  hint: string,
  rule: string,
  transfer: string,
  extra: string,
) {
  lessons[id] = {
    pages: id.startsWith("MAS")
      ? "60–63"
      : id === variant || id === "ELS 6.4"
        ? "64–65"
        : "Vertiefung",
    question,
    steps,
    task,
    rows,
    observations,
    quiz,
    choices,
    answers,
    hint,
    rule,
    transfer,
    extra,
  };
}
add(
  "MAS 2.1",
  "Kann ein Magnet einen Nagel durch ein Eisenblech anziehen?",
  [
    "Legt den Stabmagneten abseits. Stützt das Polblech auf den beiden Auflageplatten ab. Prüft mit der Feldsonde, ob das Blech schon magnetisch ist.",
    "Haltet das Blech an einem Ende fest. Berührt mit dem freien Ende einen kleinen Eisennagel und hebt es an. Haltet die Nagelspitze vom Körper weg.",
    "Legt einen Magnetpol an das gehaltene Ende des Blechs. Wiederholt den Test am freien Ende. Entfernt anschließend den Magneten und testet ein drittes Mal.",
  ],
  "Verwendet denselben Nagel und dieselbe Stelle. Prüft die Richtung der Sonde zum Schluss nochmals. Notiert, ob das Blech eine Restwirkung zeigt.",
  ["Blech allein vorher", "Magnet am anderen Ende", "Blech allein danach"],
  ["Nagel haftet", "Nagel fällt ab", "Haftet kurz"],
  ["Ursache der Influenz", "Im Eisen geschieht …", "Nach dem Entfernen"],
  [
    "Äußeres Magnetfeld",
    "Magnetische Bereiche richten sich aus",
    "Restwirkung ist möglich",
  ],
  [0, 1, 2],
  "Vergleicht vorher und nachher. Ein Eisenblech kann selbst magnetisiert werden.",
  "Ein äußeres Feld magnetisiert Eisen. Dies nennt man magnetische Influenz. Ein Teil der Magnetisierung kann erhalten bleiben.",
  "Warum ist der erste Versuch ohne Magnet wichtig?",
  "Wie könntet ihr die direkte Anziehung des Nagels durch den Magneten als Ursache überprüfen?",
);
add(
  "MAS 1.5",
  "Wie verändert ein Weicheisenring das Magnetfeld in seiner Mitte?",
  [
    "Legt zwei Stabmagnete wie auf dem Foto mit ungleichen Polen zueinander. Haltet sie fest und lasst Platz für den Ring. Die Magnete bleiben während des Vergleichs an derselben Stelle.",
    "Legt die geschlossene Magnetfeldplatte über den Zwischenraum. Klopft leicht an den Rahmen. Merkt euch das Muster in der Mitte.",
    "Nehmt die Platte ab und legt den Ring mittig in die Lücke. Verteilt die Teilchen in der Platte neu und wiederholt bei gleicher Höhe. Entfernt den Ring für eine Kontrollmessung.",
  ],
  "Vergleicht den Bereich innerhalb des Rings mit derselben Stelle ohne Ring. Achtet auf die Dichte der Teilchenketten. Berührt den Ring während des Vergleichs nicht.",
  ["Ohne Ring", "Mit Ring", "Ring wieder entfernt"],
  ["Dichte Ketten", "Lockere Ketten", "Kaum Struktur"],
  [
    "Weicheisen bietet dem Feld …",
    "Im Inneren kann das Feld …",
    "Für einen fairen Vergleich …",
  ],
  ["schwächer werden", "einen bevorzugten Weg", "Magnetabstand beibehalten"],
  [1, 0, 2],
  "Vergleicht den Weg durch das Eisen mit dem Weg durch die Luft.",
  "Das Weicheisen lenkt einen Teil des magnetischen Flusses um den Innenraum herum. Wie gut das gelingt, hängt von Form, Material und Anordnung ab.",
  "Warum beweist ein fast leeres Feldbild im Ring noch kein vollständig verschwundenes Magnetfeld?",
  "Skizziert das Muster mit und ohne Ring.",
);
add(
  "MAS 3.4",
  "Wie sieht das Feld zwischen gleichen und ungleichen Polen aus?",
  [
    "Legt beide Rundstabmagnete auf ihre Auflageplatten. Haltet sie mit einem kleinen Abstand fest. Die Enden dürfen nicht zusammenschnappen.",
    "Richtet zuerst N und S zueinander. Legt die geschlossene Magnetfeldplatte darüber, klopft leicht an den Rahmen und skizziert das Muster.",
    "Dreht jeweils nur einen Magneten um. Vergleicht N/N und S/S bei gleichem Abstand. Entfernt die Platte und prüft mit der Feldsonde die Mitte.",
  ],
  "Beobachtet, ob sich die Teilchenketten durch die Mitte ziehen oder seitlich ausweichen. Beschreibt die Sondenrichtung zusätzlich im Notizfeld.",
  ["N gegenüber S", "N gegenüber N", "S gegenüber S"],
  [
    "Verbindung durch die Mitte",
    "Seitliches Ausweichen",
    "Kein deutliches Muster",
  ],
  ["N gegenüber S", "N gegenüber N", "S gegenüber S"],
  ["Anziehung", "Abstoßung"],
  [0, 1, 1],
  "Denkt an die Kraft, die eure Hände beim Festhalten spüren.",
  "Zwischen ungleichen Polen verbinden viele Feldlinien die Pole. Bei gleichen Polen weichen sie seitlich aus. In der Mitte können sich die Felder weitgehend aufheben.",
  "Warum ist die Richtung der Sonde genau zwischen zwei gleichen Polen manchmal schwer abzulesen?",
  "Zeichnet Pfeile von Nord nach Süd ein. Prüft sie mit der Sonde.",
);
add(
  variant,
  "Wie wird aus einer Spule ein schaltbarer Elektromagnet?",
  [
    "Findet auf dem Foto zu ELS 6.2 die rote Spule, den Schalter und die Blattfeder. Die Lehrkraft richtet die Feder mit kleinem Abstand zur Spule aus.",
    "Die Lehrkraft vergleicht dieselbe Spule zunächst ohne und danach mit Eisenkern. Der Kern wird nur bei ausgeschaltetem Netzgerät eingesetzt.",
    "Vergleicht bei gleichem Abstand kurze Einschaltphasen. Beobachtet die Bewegung der Feder und prüft zusätzlich die Feldrichtung mit der Sonde.",
  ],
  "Beobachtet die Auslenkung der Blattfeder. Sie ist ein Hinweis auf die magnetische Wirkung. Eine kaum bewegte Feder bedeutet nicht, dass kein Feld vorhanden ist.",
  ["Strom aus", "Strom an · ohne Kern", "Strom an · mit Kern", "Wieder aus"],
  ["Keine Bewegung", "Kleine Auslenkung", "Starke Auslenkung"],
  [
    "Strom in einer Spule",
    "Eisenkern einsetzen",
    "Strom abschalten",
    "Restwirkung im Eisen",
  ],
  [
    "Feld entsteht",
    "Feld wird meist stärker",
    "Spulenfeld verschwindet",
    "Kann bleiben",
  ],
  [0, 1, 2, 3],
  "Ändert nur eine Bedingung pro Vergleich.",
  "Strom erzeugt ein Magnetfeld. Der Eisenkern verstärkt die magnetische Wirkung. Nach dem Abschalten kann der Kern schwach magnetisiert bleiben.",
  "Wie könnte ein Schrottkran Eisenteile anheben und wieder freigeben?",
  "Was ändert sich beim Umpolen der Spule und was bleibt bei der Anziehung eines Eisenstücks gleich?",
);
add(
  "ELS 6.4",
  "Wie schaltet ein Elektromagnet eine Lampe in einem zweiten Stromkreis?",
  [
    "Sucht rechts die blaue Spule und ihren Schalter. Verfolgt links den Weg durch Lampe und beweglichen Kontakt. Beide Netzgeräte bleiben zunächst aus.",
    "Die Lehrkraft richtet den Kontakt als Schließer ein. Ohne Strom in der Spule bleibt ein kleiner Luftspalt. Die Lehrkraft aktiviert den Lampenkreis und danach den Steuerkreis.",
    "Beobachtet das Schließen und Öffnen des Kontakts. Die Lehrkraft unterbricht für den letzten Vergleich nur die Versorgung der Lampe.",
  ],
  "Beobachtet jeweils Kontakt und Lampe. Auch ein geschlossener Kontakt bedeutet nicht automatisch, dass die Lampe leuchtet.",
  [
    "Steuerschalter offen",
    "Steuerschalter geschlossen",
    "Steuerschalter wieder offen",
    "Spule an · Lampenversorgung aus",
  ],
  [
    "Offen und dunkel",
    "Geschlossen und hell",
    "Geschlossen und dunkel",
    "Offen und hell",
  ],
  [
    "Strom für die Spule",
    "Strom für die Lampe",
    "Verbindung zwischen den Kreisen",
    "Bei geöffnetem Schließer",
  ],
  [
    "Steuerkreis",
    "Arbeitskreis",
    "Mechanische Bewegung",
    "Lampe bleibt dunkel",
  ],
  [0, 1, 2, 3],
  "Geht mit dem Blick beide Stromwege getrennt ab.",
  "Die Spule zieht die Blattfeder an. Der Kontakt schließt den anderen Stromkreis. Die elektrische Energie für die Lampe liefert ihr eigenes Netzgerät.",
  "Warum kann das Relais klicken, obwohl die Lampe dunkel bleibt?",
  "Zeichnet die beiden getrennten Stromkreise in zwei Farben.",
);
add(
  "ELS 7.3",
  "Wie wird aus elektrischem Strom eine Drehbewegung?",
  [
    "Sucht Magnet, Achse, Bürsten, Kommutatorscheibe und Spule auf dem Bild. Die Lehrkraft montiert die beweglichen Teile und prüft bei ausgeschalteter Versorgung den freien Lauf.",
    "Beobachtet aus sicherem Abstand das kurze Einschalten. Die Lehrkraft schaltet bei blockiertem Rotor sofort aus.",
    "Beobachtet, was unmittelbar nach dem Abschalten passiert. Erst wenn der Motor stillsteht, betrachtet ihr die Kontaktflächen genauer.",
  ],
  "Verfolgt eine gut erkennbare Stelle des Rotors mit den Augen. Notiert auch ein Ruckeln oder Ausbleiben der Bewegung. Nichts am laufenden Motor berühren.",
  [
    "Vor dem Einschalten",
    "Während Strom fließt",
    "Direkt nach dem Abschalten",
    "Einige Sekunden später",
  ],
  ["Ruht", "Ruckt kurz", "Dreht sich", "Läuft langsamer aus"],
  [
    "Energie am Eingang",
    "Gewünschte Energie am Ausgang",
    "Bürsten",
    "Kommutator",
  ],
  [
    "Bewegungsenergie",
    "Elektrische Energie",
    "Stellen elektrischen Kontakt her",
    "Schaltet den Spulenstrom passend zur Drehung",
  ],
  [1, 0, 2, 3],
  "Betrachtet die Teile, die sich berühren, und die Stellung der Achse.",
  "Magnetische Kräfte bewirken ein Drehmoment. Bürsten und Kommutatorscheibe sorgen für die zur Bewegung passende Stromzufuhr. Ein Teil der Energie wird in Wärme umgewandelt.",
  "Weshalb kann der Rotor nach dem Abschalten noch kurz weiterlaufen?",
  "Vergleicht die Energieumwandlung mit einem Generator.",
);
add(
  "ELS 8.1",
  "Wann entsteht durch einen Magneten eine Spannung in einer Spule?",
  [
    "Setzt die blaue Spule mit 800 Windungen auf ihren passenden Träger und verbindet ihre Anschlüsse nur mit dem Voltmeter. Haltet die Messleitungen während der Messung fest.",
    "Schiebt denselben Pol des Magneten langsam hinein, haltet ihn ruhig und zieht ihn wieder heraus. Wiederholt die Bewegung mehrmals.",
    "Tauscht die Spule samt Träger gegen die rote Spule mit 1 600 Windungen. Lasst die Lehrkraft die beiden Endanschlüsse prüfen. Vergleicht bei möglichst gleicher Bewegung.",
  ],
  "Eine Person bewegt den Magneten, eine liest das Display ab. Achtet auf das Vorzeichen. Wiederholt jede Bewegung mindestens dreimal. Bei sehr kurzen Pulsen kann die Anzeige unverändert bleiben.",
  [
    "800 · hinein",
    "800 · ruht innen",
    "800 · heraus",
    "1 600 · hinein",
    "1 600 · heraus",
  ],
  [
    "Positiver Puls",
    "Negativer Puls",
    "Kein Ausschlag erkennbar",
    "Wechselnde Anzeige",
  ],
  [
    "Magnet nähert sich",
    "Magnet ruht",
    "Gleicher Pol bewegt sich zurück",
    "Schnellere Änderung",
    "Mehr Windungen bei gleicher Flussänderung je Windung",
  ],
  [
    "Spannung entsteht",
    "Keine dauerhafte Induktion",
    "Vorzeichen kehrt sich um",
    "Betrag wächst meist",
  ],
  [0, 1, 2, 3, 3],
  "Entscheidend ist die Änderung des magnetischen Flusses durch die Spule.",
  "Ein sich änderndes Magnetfeld in der Spule kann Spannung erzeugen. Bei umgekehrter Bewegung kehrt sich das Vorzeichen um, solange Pol und Messleitungen gleich bleiben.",
  "Warum liefert ein stillstehender starker Magnet in der Spule keine dauerhafte Spannung?",
  "Wie würde sich das Vorzeichen ändern, wenn ihr den anderen Magnetpol zuerst einschiebt?",
);
add(
  "ELS 8.2",
  "Wie erzeugt ein drehender Magnet elektrische Spannung?",
  [
    "Sucht im Bild die rote Spule, den Eisenkern und die drehbare Magnetanordnung. Die Lehrkraft montiert und sichert Magnetträger und Lager. Der Magnet darf die Spule nicht berühren.",
    "Verbindet nur die Spulenenden mit dem Voltmeter. Beobachtet zuerst die Anzeige bei ruhendem Rotor.",
    "Die Lehrkraft dreht den Magneten langsam in kleinen Schritten. Beobachtet mehrere halbe Umdrehungen und vergleicht mit dem Stillstand.",
  ],
  "Untersucht die Anzeige beim Drehen und in den Pausen. Achtet auf wechselnde Vorzeichen. Die Anzeige des VC155 ist zu langsam, um jede Spannungsänderung sichtbar zu machen.",
  [
    "Ruhe",
    "Erste halbe Drehung",
    "Zweite halbe Drehung",
    "Mehrere Umdrehungen",
    "Wieder in Ruhe",
  ],
  [
    "Positiver Ausschlag",
    "Negativer Ausschlag",
    "Vorzeichen wechselt",
    "Kein Ausschlag erkennbar",
  ],
  [
    "Energiequelle im Modell",
    "Änderung des magnetischen Flusses",
    "Regelmäßige Drehung",
    "Stillstand",
    "Umgekehrte Energieumwandlung",
  ],
  [
    "Muskelarbeit",
    "Induktion",
    "Wechselspannung ~",
    "Keine dauerhafte Induktion",
    "Elektromotor",
  ],
  [0, 1, 2, 3, 4],
  "Überlegt, wer die Arbeit beim Drehen verrichtet.",
  "Die Drehung verändert den magnetischen Fluss durch die Spule. Dabei entsteht eine wechselnde Spannung. Der Generator wandelt mechanische Energie in elektrische Energie um, wenn ein Verbraucher angeschlossen ist.",
  "Woher kommt bei einem Fahrraddynamo die Energie für das Licht?",
  "Warum ist ein einzelner Anzeigewert kein Beweis für eine konstante Spannung?",
);
add(
  "ELS 8.8",
  "Wie verändert ein Transformator die Wechselspannung?",
  [
    "Ordnet die beiden Spulen dem gemeinsamen geschlossenen Eisenkern zu. Verfolgt die getrennten Stromwege. Die Lehrkraft prüft Joch, Befestigung und Anschlüsse.",
    "In unserer Variante liegen die beiden äußeren Anschlüsse der roten Spule am AC-Ausgang. Gerät 1 misst dort parallel. Gerät 2 misst parallel an der blauen Spule ohne Verbraucher.",
    "Die Lehrkraft schaltet für jede neue Stufe aus. Lest nach dem Einschalten beide Anzeigen ab. Tragt die tatsächlichen Messwerte ein.",
  ],
  "Vergleicht die Ausgangsspannung mit der Eingangsspannung. Teilt anschließend für jede Zeile den Ausgangswert durch den Eingangswert. Bei fehlender Anzeige zuerst den Aufbau prüfen lassen.",
  ["Stufe 3 V ~", "Stufe 6 V ~", "Stufe 9 V ~"],
  ["Ausgang kleiner", "Ungefähr gleich", "Ausgang größer"],
  ["1 600 zu 800 Windungen", "Eingang verdoppeln", "Aufgabe des Eisenkerns"],
  [
    "Ausgang etwa halb so groß",
    "Ausgang etwa doppelt so hoch wie zuvor",
    "Magnetischen Fluss führen",
  ],
  [0, 1, 2],
  "Vergleicht die Windungszahlen. Welche Spule hat halb so viele Windungen?",
  "Für das ideale Modell gilt U2 / U1 = N2 / N1. Die Sekundärspannung beträgt hier ungefähr die Hälfte. Abweichungen sind bei realen Geräten zu erwarten.",
  "Welche Ausgangsspannung erwartet ihr bei 6 V ~ am Eingang? Vergleicht mit eurer Messung.",
  "Warum erzeugt ein unveränderliches Magnetfeld keine dauerhafte Spannung in der zweiten Spule?",
);
export default lessons;
