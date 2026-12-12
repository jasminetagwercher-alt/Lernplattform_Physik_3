import { variant, sourceId, passive, settings } from "./fields";
import { guided, Meter, Mark, phases } from "./Guide";
import { Power, supplyParts, setting } from "./Power";
import pictures from "./images.json";
import { minutes } from "./Team";
import { Circuit, Plot } from "./Visual";
import { useState, useEffect } from "react";
import originals from "./catalog.json";
import { modules, boxes, codes } from "./modules";
import "./labor.css";
import "./sun.css";
import "./guide.css";
import { Team, Timer, Gallery, Solution, draw, assignments } from "./Team";
const base = originals.find((x) => x.id === "ELS 6.2")!;
const catalog = [
  ...originals,
  { ...base, id: variant, title: "Elektromagnet · Variante zu ELS 6.2" },
];
type Item = (typeof catalog)[number];
type Data = Record<string, string>;
const url = new URL(location.href),
  id = url.searchParams.get("labor") || "",
  item = catalog.find((x) => x.id === id);
const labels = [...boxes, "Netzgeräte", "Messgeräte"];
const tabs = [
  "Vermuten",
  "Material",
  "Aufbauen",
  "Beobachten",
  "Auswerten",
  "Abgeben",
];
function read(k: string) {
  try {
    return JSON.parse(localStorage.getItem(k) || "{}") as Data;
  } catch {
    return {};
  }
}
function pack(x: Item) {
  if (["MAS 1.5", "MAS 2.1", "MAS 3.4"].includes(x.id)) {
    const unused: Record<string, string[]> = {
      "MAS 1.5": ["P3430-1C", "P3410-1N"],
      "MAS 2.1": [],
      "MAS 3.4": ["P3911-1L"],
    };
    return x.parts.filter((l) => !unused[x.id].includes(l.split(" ")[0]));
  }
  return x.id === "MAS 1.1"
    ? ["P3410-1K   2 Rundstabmagnete · eigene Variante"]
    : supplyParts(x.id, x.parts).map((l) =>
        x.id === "ELS 1.7" && l.startsWith("P3325-2A")
          ? "P3325-2A 5 Vergleichsproben von der Lehrkraft"
          : l,
      );
}
function Parts({ x }: { x: Item }) {
  return (
    <>
      <ul>
        {pack(x).map((s, i) => (
          <li key={i}>{s}</li>
        ))}
        {x.gear.map(
          (n, i) =>
            n > 0 &&
            (i !== 0 || !setting(x.id)) && (
              <li key={i}>
                {n} × {labels[i + 3]}
              </li>
            ),
        )}
        {x.id === "ELS 1.7" && (
          <li>
            P3325-2A vorher aufteilen. Nur Zn, Cu, Fe, Me und einen Kohlestab
            ausgeben. Beide Bleiplatten bleiben bei der Lehrkraft.
          </li>
        )}
      </ul>
      <details>
        <summary>Auflösung für die Vorbereitung</summary>
        <a href={x.url} target="_blank" rel="noreferrer">
          NTL-Materialblatt mit Aufbau ↗
        </a>
      </details>{" "}
    </>
  );
}
export default function Laboratory() {
  return (
    <main className="ntl">
      <header>
        <a href="?home">Φ Physik 3</a>
        <a href="?labor">Versuchsbibliothek</a>
        <a
          href="https://classroom.google.com/"
          target="_blank"
          rel="noreferrer"
        >
          Classroom ↗
        </a>
      </header>
      {item && modules[id] ? <Run x={item} /> : <Library />}
    </main>
  );
}
function Library() {
  const [stock, S] = useState<Data>(() => read("ntl-stock")),
    [q, Q] = useState(""),
    [b, B] = useState(""),
    [mode, M] = useState("Labor"),
    [selected, P] = useState("MAS 1.1");
  const x = catalog.find((v) => v.id === selected)!;
  const amount = (i: number) => stock[i] ?? (i < 3 ? "4" : "");
  const capacity = (v: Item) =>
    Math.min(
      ...[
        ...codes.map((c) => +v.needs.includes(c)),
        ...(setting(v.id)
          ? [passive(v.id) ? 0 : v.id === "ELS 6.4" ? 2 : 1, v.gear[1]]
          : v.gear),
      ].map((n, i) =>
        n ? (amount(i) === "" ? NaN : Math.floor(+amount(i) / n)) : Infinity,
      ),
    );
  const count = capacity(x);
  const list = catalog.filter(
    (v) =>
      (!b || v.box === +b) &&
      (mode === "Alle" ? v.id !== variant : modules[v.id]) &&
      [v.id, v.title, modules[v.id]?.pages, modules[v.id]?.question, ...v.parts]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="intro">
        <small>PHYSIK VERSTEHEN 3　 /　 KAPITEL 03</small>
        <h1>Versuchslabor</h1>
        <p>
          {Object.keys(modules).length} Lernwege · 103 NTL-Versuche · 12
          Experimentierkästen
        </p>
      </div>
      <details>
        <summary>Material planen und Packliste drucken</summary>
        <p>
          Netz- und Messgeräte vorhanden. Trage die Anzahl einsatzbereiter
          Geräte ein. Ziehe bereits belegte Geräte ab.
        </p>
        <div className="grid">
          {labels.map((s, i) => (
            <label key={s}>
              {s}
              <input
                type="number"
                placeholder="Anzahl offen"
                min="0"
                value={amount(i)}
                onChange={(e) => {
                  const n = e.target.value;
                  if (n && (!Number.isInteger(+n) || +n < 0 || +n > 100))
                    return;
                  const a = { ...stock, [i]: n };
                  S(a);
                  try {
                    localStorage.setItem("ntl-stock", JSON.stringify(a));
                  } catch {
                    alert("Speichern fehlgeschlagen");
                  }
                }}
              />
            </label>
          ))}
        </div>
        <select
          aria-label="Versuch planen"
          value={selected}
          onChange={(e) => P(e.target.value)}
        >
          {catalog.map((v) => (
            <option key={v.id} value={v.id}>
              {v.id} · {v.title}
            </option>
          ))}
        </select>
        <div className="pack">
          <h2>
            {x.id} · {x.title}
          </h2>
          <strong>
            {Number.isFinite(count)
              ? "Rechnerisch bis zu " + count + " Plätze für Gruppen"
              : "Stückzahl offen"}
          </strong>
          {count < 4 && (
            <p>
              {count
                ? "In " +
                  Math.ceil(4 / count) +
                  " Durchgängen arbeiten. Wartende Teams bearbeiten die Vorhersage."
                : "Material fehlt."}
            </p>
          )}
          <p>Bedarf pro Tisch · {x.needs.join(" + ")}</p>
          <Power id={x.id} />
          <Parts x={x} />
          <p>
            Automatisch aus NTL-Listen erfasst.{" "}
            {x.extra ? "Zusatzmaterial prüfen. " : ""}Vor Einsatz Original,
            Geräteeignung und Bestand abgleichen.
          </p>
        </div>
        <button onClick={() => window.print()}>Packliste drucken</button>
      </details>
      <div className="grid">
        <input
          aria-label="Suchen"
          placeholder="Titel, Buchseite, Bauteil …"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <select
          aria-label="Kasten"
          value={b}
          onChange={(e) => B(e.target.value)}
        >
          <option value="">Alle Kästen</option>
          {boxes.map((s, i) => (
            <option value={i} key={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          aria-label="Ansicht"
          value={mode}
          onChange={(e) => M(e.target.value)}
        >
          <option value="Labor">Mit Lernweg</option>
          <option value="Alle">Gesamter Katalog</option>
        </select>
      </div>
      <p>{list.length} Treffer · Unterrichtsentwürfe zur Erprobung</p>
      <div className="cards">
        {list
          .sort((a, b) =>
            (modules[a.id]?.pages || "z").localeCompare(
              modules[b.id]?.pages || "z",
            ),
          )
          .map((v) => {
            const m = modules[v.id];
            return (
              <article key={v.id} className={"box" + v.box}>
                <small>
                  {v.id}　 /　 {boxes[v.box]}
                </small>
                <button
                  className="photoButton"
                  aria-label={"Aufbau vergrößern " + v.id}
                  onClick={(e) =>
                    e.currentTarget.nextElementSibling instanceof
                      HTMLDialogElement &&
                    e.currentTarget.nextElementSibling.showModal()
                  }
                >
                  <img
                    className="setup"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    src={(pictures as Record<string, string>)[sourceId(v.id)]}
                    alt={"NTL-Originalaufbau · " + v.title}
                  />
                </button>
                <dialog>
                  <img
                    className="bigPhoto"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    src={(pictures as Record<string, string>)[sourceId(v.id)]}
                    alt={v.title}
                  />
                  <p>
                    {v.id} · NTL-Original{" "}
                    {setting(v.id) && !passive(v.id)
                      ? "· Anschluss im Lernweg angepasst"
                      : ""}
                  </p>
                  <form method="dialog">
                    <button>Schließen</button>
                  </form>
                </dialog>
                <small>
                  NTL-Original{" "}
                  {setting(v.id) && !passive(v.id)
                    ? "· Anschluss angepasst"
                    : ""}
                </small>
                <h2>{m?.question || v.title}</h2>
                {m && (
                  <small className="guideType">
                    <Mark kind={guided(v.id) ? "tool" : "idea"} />
                    {guided(v.id)
                      ? "Aufbau mit Vorlage"
                      : "Selbst ausprobieren"}
                  </small>
                )}
                {settings[v.id] && !passive(v.id) && (
                  <strong>Vorführung · Lehrkraft</strong>
                )}
                <Power id={v.id} />
                <p>
                  {m
                    ? (m.pages === "Vertiefung" ? m.pages : "S. " + m.pages) +
                      " · 40 min + 10 min Reserve"
                    : "NTL-Katalog · Originalaufbau"}
                </p>
                {m && (
                  <a className="go" href={"?labor=" + encodeURIComponent(v.id)}>
                    Lernweg öffnen →
                  </a>
                )}
              </article>
            );
          })}
      </div>
    </>
  );
}
function observationChoices(id: string, i: number, options: string[]) {
  if (id === "MAS 2.2") return i < 2 ? options.slice(0, 2) : options.slice(2);
  if (id === "MAS 3.7")
    return i < 2
      ? options.slice(0, 2)
      : i === 2
        ? options.slice(2, 4)
        : options.slice(4);
  return options;
}
function Run({ x }: { x: Item }) {
  const m = modules[id],
    mag = id.startsWith("MAS "),
    pair = id === "MAS 1.1",
    units: Record<string, string[]> = {
      "ELS 1.3": ["V"],
      "ELS 1.6": ["mA"],
      "ELS 2.1.1": ["V", "mA"],
      "ELS 8.8": ["Eingang (V)", "Ausgang (V)"],
    },
    u = units[id] || [];
  const profile = read("ntl-team");
  const [group, G] = useState(profile.group || ""),
    [cls, C] = useState(profile.cls || ""),
    [names, T] = useState(profile.names || ""),
    [key, K] = useState(""),
    [d, D] = useState<Data>({}),
    [note, N] = useState(""),
    [saved, H] = useState(true);
  const members = names
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const order = d.order || members.join("|");
  const step = +d.step || 0;
  function set(a: Data) {
    D((prev) => ({ ...prev, ...a }));
    N("");
  }
  useEffect(() => {
    if (key)
      try {
        localStorage.setItem(key, JSON.stringify(d));
        H(true);
      } catch {
        H(false);
      }
  }, [key, d]);
  function field(k: string, t: string) {
    return (
      <label>
        {t}
        <textarea
          value={d[k] || ""}
          onChange={(e) => set({ [k]: e.target.value })}
        />
      </label>
    );
  }
  function check(k: string, t: string) {
    return (
      <label>
        <input
          type="checkbox"
          checked={!!d[k]}
          onChange={(e) => set({ [k]: e.target.checked ? "ja" : "" })}
        />{" "}
        {t}
      </label>
    );
  }
  function choose(k: string, options: string[], label: string) {
    return (
      <select
        aria-label={label}
        value={d[k] || ""}
        disabled={!!d["done" + k]}
        onChange={(e) => set({ [k]: e.target.value, ["msg" + k]: "" })}
      >
        <option value="">Auswählen …</option>
        {options.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    );
  }
  const values = (i: number) =>
    u.map((z) => (d[z + i] || "–") + " " + z).join(" / ") +
    (ratio(i) ? " · U2/U1 = " + ratio(i) : "");
  function ratio(i: number) {
    if (id !== "ELS 8.8") return "";
    const [a, b] = u.map((z) => Number((d[z + i] || "x").replace(",", ".")));
    return a > 0 && Number.isFinite(b)
      ? (b / a).toFixed(2).replace(".", ",")
      : "";
  }
  const points = m.rows.reduce((s, _, i) => s + Number(d["doneq" + i] || 0), 0);
  const lines = [
    id + " · " + x.title,
    cls +
      " / " +
      group +
      "     " +
      new Date().toLocaleDateString("de-AT") +
      "     Version 6",
    ...assignments(order).map((r) => r.title + " · " + r.name),
    ...(setting(id) ? [setting(id) + (passive(id) ? "" : " · P3130-3M")] : []),
    m.question,
    "#Unsere Vermutung",
    d.guess || "–",
    mag ? "Aufbau in der Gruppe" : "Aufbau geprüft: " + (d.ready || "offen"),
    "#Beobachtungen",
    ...m.rows.map((r, i) => r + " · " + (d["o" + i] || "–") + " " + values(i)),
    d.notes || "",
    "#Auswertung",
    d.conclusion || "–",
    "Übung: " + points + " / " + m.rows.length * 3 + " Punkte",
    ...(m.quiz ?? m.rows).map(
      (r, i) =>
        r +
        " · erster Versuch: " +
        (d["first" + i] || "–") +
        " · zuletzt: " +
        (d["q" + i] || "–"),
    ),
    "#Gemeinsame Antwort",
    m.transfer,
    d.answer || "–",
    d.extra || "",
  ];
  const valid = (s: string) => /^[a-zA-Z0-9_ -]{1,20}$/.test(s) && !!s.trim();
  const missing = [
    !d.guess?.trim(),
    pack(x).some((_, i) => !d["piece" + i]),
    !mag && !d.ready,
    m.rows.some(
      (_, i) =>
        !d["o" + i] ||
        u.some((z) => !/^[-+]?\d+([.,]\d+)?$/.test(d[z + i] || "")),
    ),
    !d.conclusion?.trim() || m.rows.some((_, i) => !d["doneq" + i]),
    !d.clean || !d.answer?.trim(),
  ];
  function go(n: number) {
    if (n === 3 && !mag && !d.ready) {
      alert("Bitte zuerst den Aufbau mit der Lehrkraft prüfen.");
      return;
    }
    if (n !== step)
      set({ step: String(n), start: String(Date.now()), paused: "" });
    window.scrollTo(0, 0);
  }
  return (
    <>
      <small>
        {id}　 /　 {m.pages === "Vertiefung" ? m.pages : "S. " + m.pages}　 /　
        ERPROBUNG
      </small>
      <h1>{m.question}</h1>
      {!key ? (
        <article>
          <h2>Wer forscht heute mit?</h2>
          <p>
            Gebt 2 bis 6 unterschiedliche Vornamen oder Kürzel ein. Wir losen
            die Aufgaben aus. Eure Angaben bleiben in diesem Browser, bis ihr
            sie löscht.
          </p>{" "}
          <div className="grid">
            <label>
              Klasse
              <input
                placeholder="3b"
                value={cls}
                onChange={(e) => C(e.target.value)}
              />
            </label>
            <label>
              Gruppe / Auftrag
              <input
                placeholder="G02-A"
                value={group}
                onChange={(e) => G(e.target.value)}
              />
            </label>
          </div>
          <label>
            Team · 2 bis 6 Personen, durch Kommas getrennt
            <input
              placeholder="Mia, Sam, Ali, Jo"
              value={names}
              maxLength={130}
              onChange={(e) => T(e.target.value)}
            />
          </label>
          <button
            className="go"
            disabled={
              !valid(cls) ||
              !valid(group) ||
              members.length < 2 ||
              members.length > 6 ||
              names.includes("|") ||
              new Set(members).size !== members.length
            }
            onClick={() => {
              const k = [
                  "ntl-v3",
                  id === "ELS 1.7" ? "ELS 1.7-v5" : id,
                  cls,
                  group,
                ].join("/"),
                prev = read(k);
              const same =
                prev.order?.split("|").sort().join("|") ===
                [...members].sort().join("|");
              if (
                prev.order &&
                !same &&
                !confirm(
                  "Andere Besetzung. Den bisherigen Versuch dieser Gruppe neu beginnen?",
                )
              )
                return;
              const chosen = same ? prev.order : draw(members, profile.last);
              try {
                localStorage.setItem(
                  "ntl-team",
                  JSON.stringify({ names, cls, group, last: chosen }),
                );
              } catch {
                H(false);
              }
              D(
                same
                  ? prev
                  : {
                      step: "0",
                      start: String(Date.now()),
                      order: chosen,
                    },
              );
              K(k);
            }}
          >
            Versuch starten oder fortsetzen →
          </button>
        </article>
      ) : (
        <>
          <p>
            {cls} · {group}　{" "}
            {saved
              ? "Gruppenstand lokal gespeichert"
              : "Speicherfehler – Stand exportieren!"}{" "}
          </p>
          <Timer key={step} d={d} set={set} />
          <details key={key} open={step === 0}>
            <summary>Eure Rollen · {members.join(" · ")}</summary>
            <Team order={order} />
          </details>
          <button onClick={() => K("")}>Team ändern</button>
          <nav>
            {tabs.map((t, i) => (
              <button
                key={t}
                aria-current={step === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                <Mark kind={phases[i]} />
                {i + 1} {t}
              </button>
            ))}
          </nav>
          <article>
            <small>
              STATION {step + 1} / 6　 ·　 {minutes[step]} MIN
            </small>
            <h2>
              <Mark kind={phases[step]} />
              {tabs[step]}
            </h2>
            {step === 2 && guided(id) && <Solution id={id} />}
            {step >= 1 && step <= 3 && <Power id={id} full={step === 2} />}
            {step === 0 && (
              <>
                <p>
                  Besprecht eure Ideen, bevor ihr ausprobiert. Für die Vermutung
                  gibt es keinen Punkteabzug.
                </p>
                <h3 className="ask">{m.question}</h3>
                {field(
                  "guess",
                  "Beantwortet diese Frage gemeinsam. Wir vermuten, dass …",
                )}
              </>
            )}
            {step === 1 && (
              <>
                <p>Findet die Bauteile in eurer Box.</p>
                <Gallery parts={pack(x)} d={d} set={set} />
                <Meter id={id} step={step} />
                {id === "ELS 1.7" && (
                  <p>
                    Holt die fünf Vergleichsproben einzeln bei der Lehrkraft.
                    Lasst die Bleiplatten im Kasten.
                  </p>
                )}
                <strong>
                  {pack(x).filter((_, i) => d["piece" + i]).length} von{" "}
                  {pack(x).length} Materialkarten abgehakt
                </strong>
              </>
            )}
            {step === 2 && (
              <>
                <h3>
                  {guided(id)
                    ? "Schritt für Schritt mit der Vorlage"
                    : "Erst tüfteln, dann vergleichen"}
                </h3>
                <p>
                  {mag
                    ? !pair
                      ? "Haltet Magnete von Elektronik und Magnetkarten fern. Lasst sie nicht zusammenschnappen."
                      : "Wie könnt ihr alle Polpaare testen, ohne dass die Magnete zusammenstoßen?"
                    : passive(id)
                      ? "Vergleicht die Lage von Magnet und Spule mit der Vorlage. Ihr erzeugt die Spannung selbst."
                      : "Legt die Bausteine zunächst lose auf den Tisch. Besprecht, wie sie zusammenpassen. Lasst die Stromquelle getrennt."}
                </p>{" "}
                {!mag && (
                  <p className="warn">
                    {passive(id)
                      ? "Lasst die Lehrkraft den Aufbau vor der ersten Bewegung prüfen. Kein Netzgerät anschließen."
                      : settings[id]
                        ? "Vorführung · Nur die Lehrkraft schließt die Stromversorgung an, verändert den Aufbau und schaltet ein."
                        : "Stopp · Die Lehrkraft prüft den Aufbau vor dem Einschalten. Bei Änderungen zuerst abschalten lassen."}
                  </p>
                )}
                <ol>
                  {m.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                {!guided(id) && <Solution id={id} />}
                <Meter id={id} step={step} />
                {!mag &&
                  check("ready", "Aufbau mit der Lehrkraft geprüft")}{" "}
              </>
            )}
            {step === 3 && (
              <>
                <Meter id={id} step={step} />
                {m.task && <p className="ask">{m.task}</p>}
                <p>
                  Tragt eure echten Ergebnisse ein. Bei unklaren Beobachtungen
                  wiederholt den Vergleich und ergänzt eine Notiz.
                </p>
                {m.rows.map((r, i) => (
                  <div className="row" key={r}>
                    {id === "ELS 1.7" && (i === 0 || i === 7) && (
                      <strong style={{ gridColumn: "1/-1" }}>
                        {i === 0
                          ? "Teil 1 · Sieben Materialproben P3325-1A"
                          : "Teil 2 · Fünf Vergleichsproben aus P3325-2A"}
                      </strong>
                    )}
                    <b>{r}</b>
                    {pair && <Pair row={r} />}
                    {choose(
                      "o" + i,
                      [
                        ...observationChoices(
                          id,
                          i,
                          m.observations ?? m.choices,
                        ),
                        "unklar",
                      ],
                      r,
                    )}
                    {u.map((z) => (
                      <label key={z}>
                        {z}
                        <input
                          inputMode="decimal"
                          value={d[z + i] || ""}
                          onChange={(e) => set({ [z + i]: e.target.value })}
                        />
                      </label>
                    ))}
                    {ratio(i) && <strong>U2 / U1 = {ratio(i)}</strong>}
                  </div>
                ))}
                {id === "ELS 2.1.1" && <Plot data={d} />}
                {field("notes", "Notizen und Wiederholungen")}
              </>
            )}
            {step === 4 && (
              <>
                {field(
                  "conclusion",
                  "Welche Regel erkennt ihr? Vergleicht mit eurer Vermutung.",
                )}
                {id === "ELS 1.1" && <Circuit />}
                {pair && (
                  <details>
                    <summary>
                      Fehlerdetektiv · Lea meint, zwei Nordpole ziehen sich an.
                      Welche Zeile prüft das?
                    </summary>
                    {choose("detect", m.rows, "Passende Zeile")}
                    {d.detect &&
                      (d.detect === "N / N"
                        ? "Genau. Vergleiche den Befund mit Leas Aussage."
                        : "Suche zwei einander zugewandte Nordpole.")}
                  </details>
                )}
                <h3>
                  {id === "ELS 1.7"
                    ? "Welche Stoffe können Strom leiten?"
                    : m.quiz
                      ? "Was steckt dahinter?"
                      : "Ordnet die erwarteten Ergebnisse zu."}
                </h3>
                <details>
                  <summary>Tipp</summary>
                  {m.hint}
                </details>
                {(m.quiz ?? m.rows).map((r, i) => {
                  const k = "q" + i;
                  return (
                    <div className="row" key={r}>
                      <b>{r}</b>
                      {pair && <Pair row={r} />}
                      {choose(k, m.choices, r)}
                      <button
                        disabled={!d[k] || !!d["done" + k]}
                        onClick={() => {
                          const right = d[k] === m.choices[m.answers[i]],
                            tries = Number(d["tries" + i] || 0);
                          set({
                            ["first" + i]: d["first" + i] || d[k],
                            ["tries" + i]: String(tries + 1),
                            ["done" + k]: right
                              ? String(Math.max(1, 3 - tries))
                              : "",
                            ["msg" + k]: right ? "Richtig ✓" : m.hint,
                          });
                        }}
                      >
                        Prüfen
                      </button>
                      <span role="status">{d["msg" + k]}</span>
                    </div>
                  );
                })}
                <p>
                  {points} / {m.rows.length * 3} Punkte
                </p>
                {m.rows.every((_, i) => d["doneq" + i]) && (
                  <strong>{m.rule}</strong>
                )}
                <details>
                  <summary>Profi · freiwillig</summary>
                  {field("extra", m.extra)}
                </details>
              </>
            )}
            {step === 5 && (
              <>
                {check(
                  "clean",
                  mag
                    ? "Magnete und Zubehör vollständig eingeräumt"
                    : "Alles abgeschaltet, vollständig und eingeräumt",
                )}
                <h3>Eine Abgabe für euer Team</h3>
                <p>
                  Einigt euch auf eine Antwort. Die Person mit der Rolle
                  Protokoll gibt eure gemeinsame PDF in Classroom ab.
                </p>
                {field("answer", m.transfer)}{" "}
                <details>
                  <summary>Protokoll ansehen</summary>
                  {lines.map((l, i) => (
                    <p key={i}>{l.replace(/^#/, "")}</p>
                  ))}
                </details>
                {missing.some(Boolean) && (
                  <p>
                    Noch offen · {tabs.filter((_, i) => missing[i]).join(", ")}
                  </p>
                )}
                <button
                  className="go"
                  disabled={missing.some(Boolean)}
                  onClick={async () => {
                    try {
                      await (
                        await import("./report")
                      ).report(
                        lines,
                        [cls, id.replace(" ", "-"), group].join("_"),
                      );
                      if (!d.paused)
                        D((prev) => ({ ...prev, paused: String(Date.now()) }));
                      N(
                        "PDF erstellt. Download prüfen und in Classroom abgeben.",
                      );
                    } catch {
                      N(
                        "PDF fehlgeschlagen. Prüfe die Verbindung und versuche es erneut.",
                      );
                    }
                  }}
                >
                  Gruppen-PDF erstellen
                </button>{" "}
                <p role="status">{note}</p>
              </>
            )}
          </article>
          <footer>
            <button disabled={!step} onClick={() => go(step - 1)}>
              ← Zurück
            </button>
            {step < 5 && (
              <button className="go" onClick={() => go(step + 1)}>
                Weiter →
              </button>
            )}
          </footer>
          <details>
            <summary>Gruppenstand sichern oder löschen</summary>
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = URL.createObjectURL(
                  new Blob([
                    JSON.stringify({
                      id,
                      version: id === "ELS 1.7" ? 5 : 3,
                      d: { ...d, order: undefined },
                    }),
                  ]),
                );
                a.download = "Gruppenstand.json";
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 5000);
              }}
            >
              Export
            </button>
            <label>
              Stand laden
              <input
                type="file"
                accept=".json"
                onChange={async (e) => {
                  try {
                    const f = e.target.files?.[0];
                    if (!f || f.size > 500000) throw Error();
                    const v = JSON.parse(await f.text());
                    if (
                      v.version !== (id === "ELS 1.7" ? 5 : 3) ||
                      v.id !== id ||
                      !Number.isInteger(+v.d.step) ||
                      +v.d.step < 0 ||
                      +v.d.step > 5 ||
                      Object.values(v.d).some((a) => typeof a !== "string")
                    )
                      throw Error();
                    if (confirm("Gruppenstand ersetzen?")) {
                      D({
                        ...v.d,
                        order,
                        start: String(Date.now()),
                        paused: "",
                      });
                      N("");
                    }
                  } catch {
                    alert("Unpassender Gruppenstand");
                  }
                }}
              />
            </label>
            <button
              onClick={() => {
                if (
                  confirm(
                    "Alle lokalen Versuche für diese Klasse und Gruppe sowie die gemerkten Teamangaben löschen?",
                  )
                ) {
                  for (const k of Object.keys(localStorage))
                    if (
                      k.startsWith("ntl-v3/") &&
                      k.endsWith("/" + cls + "/" + group)
                    )
                      localStorage.removeItem(k);
                  localStorage.removeItem("ntl-team");
                  location.reload();
                }
              }}
            >
              Team und seine Versuche löschen
            </button>
          </details>
        </>
      )}
    </>
  );
}
function Pair({ row }: { row: string }) {
  return (
    <div className="pair" aria-label={row}>
      {[row[0], row[4]].map((p, i) => (
        <div key={i}>
          {(i ? [p, p === "N" ? "S" : "N"] : [p === "N" ? "S" : "N", p]).map(
            (c) => (
              <b className={c} key={c}>
                {c}
              </b>
            ),
          )}
        </div>
      ))}
    </div>
  );
}
