import { passive, settings, supplyNotes } from "./fields";
import pics from "./images.json";
const volts: Record<string, string> = {
  "ELS 1.1": "1,2 V",
  "ELS 1.3": "1,2 V",
  "ELS 1.6": "1,2 V",
  "ELS 1.7": "1,2 V",
  "ELS 2.1.1": "1 V → 2 V → 3 V",
  "ELS 2.6": "6 V",
  "ELS 2.9": "6 V",
  "ELS 6.1": "3 V",
  "ELS 6.2": "9 V",
};
const notes: Record<string, string> = {
  "ELS 1.1":
    "Verwendet die kleine Lampe P3320-1A. Bei schwachem Licht zuerst die Lehrkraft fragen.",
  "ELS 1.3":
    "Vergleicht die Anzeige des Netzgeräts mit dem Voltmeter parallel zum Ausgang. Die 3 V im Original bezeichnen den Messbereich.",
  "ELS 1.6":
    "Das Amperemeter kommt in eine eigene Lücke in Reihe mit der Lampe. Nie direkt an die beiden Netzgerätbuchsen anschließen.",
  "ELS 1.7":
    "Lasst für die Probe eine eigene Lücke in Reihe mit der Lampe. Die Probe darf die Quelle nicht direkt überbrücken.",
  "ELS 2.1.1":
    "Nur als Vorführung. Die Lehrkraft prüft Drahtwiderstand, Belastbarkeit und Messbereich vorab. Die drei Sollwerte sind eine Auswahl aus dem NTL-Bereich 0 bis 5 V. Bei Erwärmung abbrechen.",
  "ELS 2.6":
    "Zwei gleiche Lampen P3320-1I (10 V). Die 6 V gelten für beide zusammen. Sie können sehr schwach leuchten.",
  "ELS 2.9":
    "Zwei gleiche Lampen P3320-1I (10 V). Beide Zweige liegen an derselben Spannung.",
  "ELS 6.1":
    "Nur als Vorführung. Die Lehrkraft prüft Draht, Strombegrenzung und Messbereich vorab. 3 A bezeichnet den Messbereich, keinen einzustellenden Strom. Den Leiter nur kurz einschalten.",
  "ELS 6.2":
    "Nur die Lehrkraft polt die abgeschaltete Spule um. Lasst die Spannung dabei ausgeschaltet.",
};
export const setting = (id: string) =>
  settings[id] || (volts[id] ? "⎓ DC · Gleichspannung · " + volts[id] : "");
export function Power({ id, full = false }: { id: string; full?: boolean }) {
  if (settings[id])
    return (
      <section className="power">
        <b>{settings[id]}</b>
        {full && (
          <>
            <p>{supplyNotes[id]}</p>
            {!passive(id) && (
              <p>
                {id === "ELS 6.4"
                  ? "Zwei getrennte Geräte. P3910-1J nur für den Steuerkreis, die Lampe nutzt das eigene Anschlusspaar links."
                  : id === "ELS 8.8"
                    ? "P3910-1J nur am Eingang. Zwei AC-Leitungen, keine Polung. Den Ausgang ausschließlich mit dem Voltmeter verbinden."
                    : "Ausgeschaltetes Netzgerät über zwei Leitungen an P3910-1J anschließen. Bei 0 V beginnen. Drehteile und Spule vor dem Einschalten kontrollieren."}
              </p>
            )}
          </>
        )}
      </section>
    );
  if (!volts[id]) return null;
  return (
    <section className="power">
      <b>{setting(id)}</b>
      <div>
        NTL inno · P3130-3M {id.startsWith("ELS 1.") ? "· Schulvariante" : ""}
      </div>
      {full && (
        <p>
          Am Netzgerät gilt <b>⎓ DC für Gleichspannung</b> und{" "}
          <b>~ AC für Wechselspannung</b>. Hier braucht ihr ⎓ DC.
        </p>
      )}
      {full && (
        <>
          <p>
            Netzgerät ausgeschaltet lassen. Den Baustein P3910-1J als Lücke für
            die Stromversorgung einplanen. Je eine passende Leitung vom Plus-
            und Minusanschluss des DC-Ausgangs (⎓) zu je einer Buchse dieses
            Bausteins führen.
          </p>
          <div className="connection">
            {(["P3130-3M", "P3310-1S", "P3910-1J"] as const).map((k, i) => (
              <div key={k}>
                <img src={pics[k]} alt={k} referrerPolicy="no-referrer" />
                {["⎓ DC (+ / −)", "2 Leitungen", "P3910-1J"][i]}
              </div>
            ))}
          </div>
          <p>{notes[id]}</p>
          <strong>
            Vor dem Einschalten von der Lehrkraft prüfen lassen. Bei 0 V
            beginnen und erst nach Freigabe auf den Sollwert regeln.
          </strong>
        </>
      )}
    </section>
  );
}
export function supplyParts(id: string, parts: string[]) {
  if (passive(id) || (!volts[id] && !settings[id])) return parts;
  const gap = [
    "ELS 1.6",
    "ELS 1.7",
    "ELS 2.1.1",
    "ELS 2.9",
    "ELS 6.1",
  ].includes(id);
  const original = parts.filter((s) => !/^P(3910-(2K|1J)|3310-1S) /.test(s));
  if (gap && !original.some((s) => s.startsWith("P3910-1B")))
    original.push("P3910-1B 2 Einzelanschlüsse für die separate Lücke");
  return [
    id === "ELS 6.4"
      ? "P3130-3M 2 Getrennte Netzgeräte inno"
      : "P3130-3M 1 Netzgerät inno",
    "P3310-1S 1 Kabelsatz mit 6 Leitungen",
    "P3910-1J 1 Unterbrochene Leitung mit 2 Buchsen",
    ...original,
  ];
}
export function Conversion({ id }: { id: string }) {
  if (settings[id])
    return (
      <p className="ask">
        {passive(id)
          ? "Die Leitungen führen nur zum Voltmeter."
          : id === "ELS 6.4"
            ? "Links ist der Lampenkreis, rechts der Steuerkreis. Verfolgt beide Wege getrennt."
            : id === "ELS 8.8"
              ? "Unsere Variante nutzt die rote Spule als Eingang und die blaue als Ausgang. Achtet auf die Spulenfarbe statt auf links und rechts."
              : "Das Foto zeigt die NTL-Vorlage. Bei uns wird die Quelle über den unterbrochenen Baustein P3910-1J angeschlossen."}
      </p>
    );
  if (id.startsWith("MAS "))
    return (
      <p className="ask">
        Vergleicht die Lage der Teile mit dem Foto.{" "}
        {id === "MAS 3.5"
          ? "Achtet besonders auf die Orientierung der Pole im Globus."
          : "Nutzt die Schritte unter dem Bild für den gesamten Versuch."}
      </p>
    );
  return (
    <p className="warn">
      NTL-Original als Orientierung.{" "}
      {id.startsWith("ELS 1.")
        ? "An die Stelle der eingezeichneten Zelle kommt P3910-1J."
        : "Die beiden Zuleitungen des Netzgeräts führen bei uns zum P3910-1J."}{" "}
      {["ELS 1.6", "ELS 1.7", "ELS 2.1.1", "ELS 2.9", "ELS 6.1"].includes(id) &&
        "Für die separate Mess- oder Prüflücke verwendet die Lehrkraft zwei voneinander getrennte Einzelanschlüsse P3910-1B. Der P3910-1J ist schon für das Netzgerät belegt."}
    </p>
  );
}
