import { useEffect, useState } from "react";
import images from "./images.json";
import "./sun.css";
type Data = Record<string, string>;
const pictures: Data = images;
const roles = [
  [
    "Aufbau",
    "Lege die Teile bereit. Zeige, wie ihr den Versuch aufbauen wollt.",
  ],
  [
    "Beobachtung",
    "Schau genau hin. Vergleiche die Durchgänge und sage, was du bemerkst.",
  ],
  [
    "Protokoll",
    "Trage eure gemeinsamen Antworten ein. Speichere und übermittle die Gruppen-PDF.",
  ],
  [
    "Material",
    "Finde die richtigen Teile und räume sie am Ende wieder vollständig ein.",
  ],
  ["Zeit", "Behalte die Uhr im Blick und erinnere an den nächsten Schritt."],
  [
    "Moderation",
    "Frage nach den Ideen aller und fasse eure Vermutung zusammen.",
  ],
];
export function draw(names: string[]) {
  const a = [...names];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("|");
}
export function assignments(order: string) {
  const a = order.split("|");
  return roles
    .slice(0, Math.max(4, a.length))
    .map(([title, text], i) => ({ title, text, name: a[i % a.length] }));
}
export function Team({ order, again }: { order: string; again: () => void }) {
  return (
    <section>
      <div className="jobs">
        {assignments(order).map(({ title, name, text }) => (
          <div key={title}>
            <small>{title}</small>
            <b>{name}</b>
            {text}
          </div>
        ))}
      </div>
      <button onClick={again}>Rollen neu auslosen</button>
    </section>
  );
}
export function Timer({ d, set }: { d: Data; set: (v: Data) => void }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => tick(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  const elapsed = Math.max(
      0,
      Math.floor(((+d.paused || now) - (+d.start || now)) / 1000),
    ),
    remaining = Math.max(0, 2400 - elapsed);
  return (
    <aside className="clock">
      <b>
        {remaining
          ? Math.floor(remaining / 60) +
            ":" +
            String(remaining % 60).padStart(2, "0")
          : "Reservezeit"}
      </b>
      <div>
        <small>
          {d.paused
            ? "Pause"
            : remaining
              ? "Minuten übrig · Ziel 40 min"
              : "In Ruhe fertigstellen"}
        </small>
        <progress max="2400" value={remaining} />
      </div>
      <button
        onClick={() => {
          const t = Date.now();
          tick(t);
          set(
            d.paused
              ? { start: String(+d.start + t - Number(d.paused)), paused: "" }
              : { paused: String(t) },
          );
        }}
      >
        {d.paused ? "Fortsetzen" : "Pause"}
      </button>
    </aside>
  );
}
function Picture({ code, label }: { code: string; label: string }) {
  const [failed, fail] = useState(false);
  return failed ? (
    <span>
      Bild nicht geladen ·{" "}
      <a target="_blank" rel="noreferrer" href={pictures[code]}>
        NTL öffnen
      </a>
    </span>
  ) : (
    <img
      src={pictures[code]}
      alt={label}
      referrerPolicy="no-referrer"
      onError={() => fail(true)}
    />
  );
}
export function Gallery({
  parts,
  d,
  set,
}: {
  parts: string[];
  d: Data;
  set: (v: Data) => void;
}) {
  const [zoom, Z] = useState("");
  return (
    <>
      <p>
        Tippt auf ein Foto zum Vergrößern. Hakt jedes Teil ab, sobald es auf
        eurem Tisch liegt.
      </p>
      <div className="pieces">
        {parts.map((s, i) => {
          const [code, n, ...rest] = s.split(/\s+/),
            title = rest.join(" ").replace("STB ", "").split(" · ")[0],
            key = "piece" + i;
          return (
            <section key={i} className={d[key] ? "found" : ""}>
              <button
                aria-label={title + " vergrößern"}
                onClick={() => Z(code)}
              >
                <Picture code={code} label={title} />
              </button>
              <label>
                <input
                  type="checkbox"
                  checked={!!d[key]}
                  onChange={(e) => set({ [key]: e.target.checked ? "ja" : "" })}
                />
                <b>
                  {n} × {title}
                </b>
              </label>
              <small>{code}</small>
            </section>
          );
        })}
      </div>
      <small>Produktfotos · NTL</small>
      {zoom && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={() => Z("")}
        >
          <Picture code={zoom} label={zoom} />
          <button autoFocus onClick={() => Z("")}>
            Schließen
          </button>
        </dialog>
      )}
    </>
  );
}
export function Solution({ id }: { id: string }) {
  const [open, O] = useState(false);
  return (
    <div className="solution">
      <button aria-expanded={open} onClick={() => O(!open)}>
        {open ? "Lösung ausblenden" : "Lösung ansehen · Aufbau vergleichen"}
      </button>
      {open && (
        <>
          {id === "MAS 1.1" ? (
            <>
              <p>
                Unsere Variante mit zwei Magneten. Die Enden zeigen aufeinander.
                Dreht jeweils einen Magneten um.
              </p>
              <svg
                viewBox="0 0 360 70"
                role="img"
                aria-label="Zwei Stabmagnete mit den Nordpolen zueinander"
              >
                {["S", "N", "N", "S"].map((l, i) => (
                  <g
                    key={i}
                    transform={
                      "translate(" + (i * 75 + (i > 1 ? 50 : 10)) + ",10)"
                    }
                  >
                    <rect
                      width="75"
                      height="48"
                      fill={l === "S" ? "#99dbff" : "#ff9679"}
                    />
                    <text x="37" y="32" fontSize="24" textAnchor="middle">
                      {l}
                    </text>
                  </g>
                ))}
              </svg>
              <details>
                <summary>NTL-Original mit anderem Material</summary>
                <Picture code={id} label="Originalmaterial" />
              </details>
            </>
          ) : (
            <Picture code={id} label="Aufbau von NTL" />
          )}
        </>
      )}
    </div>
  );
}
