import { colours, coloursNote } from "../content";

type Item = { name: string; hex?: string; group?: string };

function Swatch({ name, hex }: Item) {
  return (
    <li className="swatch">
      <span
        className={`swatch-chip ${hex ? "" : "is-soon"}`}
        style={hex ? ({ "--c": hex } as React.CSSProperties) : undefined}
        aria-hidden="true"
      />
      {hex && <span className="swatch-name">{name}</span>}
    </li>
  );
}

export function Colours() {
  const list: Item[] = colours.length
    ? colours
    : Array.from({ length: 4 }, () => ({ name: "Coming soon" }));

  // Group into rows (e.g. Ladies / Gentlemen) when groups are given.
  const groups = new Map<string, Item[]>();
  for (const c of list) {
    const key = c.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), c]);
  }

  return (
    <>
      {[...groups].map(([group, items]) => (
        <div key={group} className="swatch-group">
          {group && <p className="swatch-group-label">{group}</p>}
          <ul className="swatches">
            {items.map((c, i) => (
              <Swatch key={`${c.name}-${i}`} {...c} />
            ))}
          </ul>
        </div>
      ))}
      <p className="colours-note">
        {colours.length ? coloursNote : "Our colours will be revealed soon."}
      </p>
    </>
  );
}
