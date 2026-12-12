import { useState } from "react";
export function Circuit() {
  const [closed, set] = useState(false);
  return (
    <div>
      <svg
        viewBox="0 0 360 184"
        width="100%"
        style={{ maxWidth: 470, display: "block" }}
        role="img"
        aria-label={
          "Stromkreis mit Quelle links, Lampe rechts und " +
          (closed ? "geschlossenem" : "offenem") +
          " Schalter oben"
        }
      >
        <g stroke={closed ? "#ffda75" : "#b6cedf"} strokeWidth="3" fill="none">
          <path d="M56 72V43H144M208 43H300V78M300 122V155H56V116" />
          <circle cx="56" cy="94" r="22" />
          <path d="M43 90H69M43 99H50M53 99H60M63 99H70" />
          <circle
            cx="300"
            cy="100"
            r="22"
            fill={closed ? "#ffda75" : "#152742"}
          />
          <path
            d="M285 85L315 115M285 115L315 85"
            stroke={closed ? "#132034" : "#b6cedf"}
          />
          <path d={closed ? "M144 43H208" : "M144 43L201 12"} />
          <circle cx="144" cy="43" r="4" />
          <circle cx="208" cy="43" r="4" />
        </g>
        <g fill="white" fontSize="13">
          <text x="20" y="79">
            +
          </text>
          <text x="20" y="114">
            −
          </text>
          <text x="147" y="68">
            Schalter
          </text>
          <text x="80" y="99">
            DC 1,2 V
          </text>
          <text x="224" y="104">
            Lampe
          </text>
        </g>
      </svg>
      <button onClick={() => set(!closed)}>
        Modell · Schalter {closed ? "öffnen" : "schließen"}
      </button>
      <p aria-live="polite">
        {closed
          ? "Der Weg ist geschlossen. Die Lampe leuchtet."
          : "Der Weg ist unterbrochen. Die Lampe bleibt dunkel."}
      </p>
    </div>
  );
}
export function Plot({ data }: { data: Record<string, string> }) {
  const rows = [0, 1, 2].map((i) =>
    ["V", "mA"].map((z) => Number((data[z + i] || "x").replace(",", "."))),
  );
  if (!rows.flat().every(Number.isFinite))
    return <p>Tragt drei Zahlenpaare ein, um das Diagramm zu sehen.</p>;
  const [a, b] = [0, 1].map((j) =>
    Math.max(...rows.map((r) => Math.abs(r[j])), 0.001),
  );
  return (
    <svg
      viewBox="0 0 400 240"
      width="100%"
      role="img"
      aria-label="Messpunkte der Stromstärke in Abhängigkeit von der Spannung"
    >
      <path d="M25 120H370M200 25V215" stroke="white" />
      <g fill="white" fontSize="11">
        <text x="205" y="17">
          I (mA)
        </text>
        <text x="362" y="140">
          U (V)
        </text>
        <text x="185" y="134">
          0
        </text>
        {rows.map(([x, y], i) => (
          <g
            key={i}
            transform={
              "translate(" +
              (200 + (130 * x) / a) +
              "," +
              (120 - (80 * y) / b) +
              ")"
            }
          >
            <circle r="5" fill="#75e8d0" />
            <text y="-8" textAnchor="middle">
              {x} / {y}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
