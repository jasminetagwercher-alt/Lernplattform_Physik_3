import { passive } from "./fields";
import { useState } from "react";
const paths = {
  idea: "M9 17h6M10 21h4M9 14C2 8 8 2 12 2s10 6 3 12M12 14v-4",
  box: "M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5",
  tool: "M14 4a5 5 0 0 0-5 7l-6 6a2.8 2.8 0 0 0 4 4l6-6a6 6 0 0 0 7-8l-4 4-3-3 4-4z",
  eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  chart: "M3 3v18h18M7 17v-5M12 17V8M17 17V4",
  note: "M8 4H4v18h16V4h-4M8 2h8v5H8zM8 12h8M8 16h6",
  time: "M12 6a8 8 0 1 1-.01 0M9 2h6M12 2v4M12 10v4l3 2M18 7l2-2",
  talk: "M3 3h18v14H10l-6 5v-5H3zM7 8h10M7 12h6",
  meter: "M5 2h14v20H5zM8 6h8v3H8zM15 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0M12 15l3-3",
};
export const phases = ["idea", "box", "tool", "eye", "chart", "note"] as const;
export const jobs = ["tool", "eye", "note", "box", "time", "talk"] as const;
export function Mark({ kind }: { kind: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className={"mark " + kind}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[kind]} />
    </svg>
  );
}
export function guided(id: string) {
  return !["MAS 1.1", "ELS 1.1"].includes(id);
}
const plans: Record<string, string[]> = {
  "ELS 1.3": ["V"],
  "ELS 1.6": ["A"],
  "ELS 2.1.1": ["V", "A"],
  "ELS 2.9": ["A"],
  "ELS 6.1": ["A"],
};
const photo = document.querySelector<HTMLMetaElement>(
  'meta[name="lab-meter"]',
)?.content;
function Instrument({ mode }: { mode: string }) {
  const ac = mode === "AC",
    pulse = mode === "pulse",
    v = mode === "V" || ac || pulse,
    ma = mode === "mA";
  const dial = ac
    ? "200 bei V~"
    : pulse
      ? "2000m bei V⎓"
      : v
        ? "20 bei V⎓"
        : ma
          ? "200m bei A⎓"
          : "10 bei A⎓";
  return (
    <div className="device">
      {photo ? (
        <div
          className="face"
          style={{ backgroundImage: "url(" + photo + ")" }}
          role="img"
          aria-label={
            "VC155 · markiert sind " + dial + ", COM und der rote Anschluss"
          }
        >
          <i
            style={{
              left: ac ? "79%" : pulse ? "60%" : v ? "75%" : ma ? "42%" : "36%",
              top: ac ? "71%" : pulse ? "37%" : v ? "42%" : ma ? "69%" : "65%",
            }}
          >
            1
          </i>
          <span
            className="needle"
            style={{
              transform:
                "rotate(" +
                (ac ? 123 : pulse ? 36 : v ? 57 : ma ? 202 : 222) +
                "deg)",
            }}
          />
          <i style={{ left: "49.5%", top: "91%", background: "#121829" }}>2</i>
          <i
            style={{
              left: v || ma ? "77%" : "22%",
              top: "91%",
              background: "#ba153c",
            }}
          >
            3
          </i>
        </div>
      ) : (
        <div className="dialModel">
          <b>VOLTCRAFT · VC155</b>
          <div>{dial}</div>
          <svg viewBox="0 0 180 135" aria-label={dial}>
            <circle cx="90" cy="68" r="44" stroke="#92acca" fill="#19273b" />
            <path
              d="M90 68V26"
              transform={
                "rotate(" +
                (ac ? 123 : pulse ? 36 : v ? 55 : ma ? 200 : 220) +
                " 90 68)"
              }
              stroke="#ffda50"
              strokeWidth="7"
            />
            <g fill="white" fontSize="12">
              <text x="79" y="15">
                OFF
              </text>
              <text
                x={ac ? 123 : pulse ? 111 : 132}
                y={ac ? 106 : pulse ? 23 : 37}
              >
                {ac ? "200 V~" : pulse ? "2000m" : "20 V"}
              </text>
              <text x="20" y="114">
                10 A
              </text>
              <text x="61" y="132">
                200m
              </text>
            </g>
          </svg>
          <div className="ports">
            <span className={!v && !ma ? "red" : ""}>10 A</span>
            <span className="black">COM</span>
            <span className={v || ma ? "red" : ""}>V · mA</span>
          </div>
        </div>
      )}
      <div>
        <h4>
          {v
            ? "Spannung · Volt"
            : ma
              ? "Stromstärke · Milliampere"
              : "Stromstärke · Ampere"}
        </h4>
        <ol>
          <li>
            Drehschalter auf <b>{dial}</b>.{" "}
            {v
              ? ac
                ? "Rechts unten im Wechselspannungsbereich V~. 200 ist der Messbereich, nicht die angelegte Spannung."
                : "Oben rechts im Gleichspannungsbereich V⎓."
              : "Unten im Gleichstrombereich A⎓."}
          </li>
          <li>
            Schwarz in <b>COM</b> in der Mitte.
          </li>
          <li>
            Rot in die{" "}
            <b>
              {v
                ? "rechte Buchse VΩ"
                : ma
                  ? "rechte Buchse mA"
                  : "linke Buchse 10 A max"}
            </b>
            .
          </li>
        </ol>
        <p>
          {v
            ? "Parallel messen. Die beiden Messspitzen kommen an die zwei Enden des Messobjekts."
            : "In Reihe messen. Das Gerät schließt eine eigene Lücke im Stromweg. Niemals beide Pole der Quelle mit dem Strommesser verbinden!"}
        </p>
      </div>
    </div>
  );
}
function Card({ type, id }: { type: string; id: string }) {
  const [ma, M] = useState(false),
    v = type === "V",
    small = ["ELS 1.6", "ELS 2.1.1", "ELS 2.9"].includes(id);
  return (
    <section className="instrument">
      <Instrument mode={ma ? "mA" : type} />
      <p>
        <b>Messstelle · </b>
        {v
          ? id === "ELS 1.3"
            ? "An den beiden Ausgangspunkten der Spannungsquelle."
            : "An den beiden Enden des Widerstandsdrahts."
          : (
              {
                "ELS 1.6":
                  "Nacheinander vor und hinter der Lampe. Vor dem Umstecken ausschalten.",
                "ELS 2.9":
                  "Im gemeinsamen Stromweg vor der Verzweigung oder nach dem Zusammenführen.",
                "ELS 2.1.1": "In Reihe mit dem Widerstandsdraht.",
                "ELS 6.1":
                  "Nur die Lehrkraft misst in Reihe mit dem Versuchsleiter. Im 10-A-Bereich bleiben.",
              } as Record<string, string>
            )[id]}
      </p>
      {!v && (
        <p>
          Am 10-A-Eingang laut Geräteaufdruck höchstens 10 Sekunden messen, dann
          15 Minuten warten. Anzeige in A. Für die Tabelle gilt 0,05 A = 50 mA.
        </p>
      )}
      {!v && small && (
        <>
          <p>
            Für kleine Ströme darf die Lehrkraft auf 200m umstellen, wenn der
            Strom einschließlich Einschaltspitze sicher unter 200 mA bleibt.
            Zuerst Netzgerät ausschalten und Messgerät trennen. Buchse und
            Drehschalter zusammen wechseln.
          </p>
          <button aria-pressed={ma} onClick={() => M(!ma)}>
            {ma
              ? "Zurück zum Startbereich 10 A"
              : "Nur nach Freigabe · Einstellung 200m zeigen"}
          </button>
        </>
      )}
    </section>
  );
}
export function Meter({ id, step }: { id: string; step: number }) {
  if ((passive(id) || id === "ELS 8.8") && step >= 1 && step <= 3) {
    const ac = id === "ELS 8.8";
    return (
      <section className="meterHelp">
        <h3>
          <Mark kind="meter" />
          {ac ? 2 : 1} × VOLTCRAFT VC155
        </h3>
        {step === 1 ? (
          <p>Holt pro Gerät zwei Messleitungen. Schalter auf OFF lassen.</p>
        ) : (
          <>
            {step === 2 && <Instrument mode={ac ? "AC" : "pulse"} />}
            <p>
              {ac
                ? "Beide Geräte auf 200 V~. Gerät 1 parallel zur roten Eingangsspule, Gerät 2 parallel zur blauen Ausgangsspule. Auf beiden Anzeigen Volt ablesen."
                : "Nur an den Spulenenden messen. Im Bereich 2000m V⎓ beobachtet ihr kurze positive oder negative Ausschläge in mV. Das ist keine Messung des Wechselspannungs-Effektivwerts. Bei OL die Bewegung stoppen und die Lehrkraft holen."}
            </p>
            {!ac && (
              <strong>
                Kein sichtbarer Ausschlag? Wiederholt die Bewegung. Das Display
                kann kurze Pulse verpassen. Protokolliert ehrlich, was ihr seht.
              </strong>
            )}
          </>
        )}
      </section>
    );
  }
  const modes = plans[id];
  if (!modes || step < 1 || step > 3) return null;
  const v = modes[0] === "V";
  return (
    <section className="meterHelp">
      <h3>
        <Mark kind="meter" /> {modes.length} × VOLTCRAFT VC155
      </h3>
      {step === 1 ? (
        <p>
          Holt pro Gerät zwei passende Messleitungen, eine rote und eine
          schwarze. Lasst den Drehschalter auf OFF.
        </p>
      ) : step === 2 ? (
        <>
          <p>
            Das Netzgerät bleibt aus. Der gelbe Zeiger zeigt die Zielstellung.
            Die Zahlen am Drehschalter sind die Messbereiche. Die Spannung
            stellt ihr am Netzgerät ein.
          </p>
          {modes.map((mode, i) => (
            <div key={mode}>
              <strong>
                Gerät {i + 1} · {mode === "V" ? "parallel" : "in Reihe"}
              </strong>
              <Card type={mode} id={id} />
            </div>
          ))}
          <p>
            Vor dem Einschalten Buchsen, Drehschalter und Schaltung prüfen
            lassen. Bei „OL“ ausschalten und die Lehrkraft holen.
          </p>
        </>
      ) : (
        <p>
          {v ? "Spannung in V ablesen. " : ""}
          {modes.includes("A") ? "Einheit prüfen. A mal 1 000 ergibt mA. " : ""}
          Nach der Messung zuerst das Netzgerät abschalten, Messleitungen
          trennen und Drehschalter auf OFF stellen.
        </p>
      )}
    </section>
  );
}
