import { colours, coloursNote } from "../content";

function Swatch({ hex, name }: { hex?: string; name: string }) {
  return (
    <li className="swatch">
      <span
        className={`swatch-chip ${hex ? "" : "is-soon"}`}
        style={hex ? ({ "--c": hex } as React.CSSProperties) : undefined}
        aria-hidden="true"
      />
      {name && <span className="swatch-name">{name}</span>}
    </li>
  );
}

export function Colours() {
  if (colours.length === 0) {
    return (
      <>
        <ul className="swatches">
          {Array.from({ length: 4 }, (_, i) => (
            <Swatch key={i} name="" />
          ))}
        </ul>
        <p className="colours-note">Our colours will be revealed soon.</p>
      </>
    );
  }

  // Group into rows (e.g. Ladies / Gentlemen) when groups are given.
  const groups = new Map<string, typeof colours>();
  for (const c of colours) {
    const key = c.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), c]);
  }

  return (
    <>
      {[...groups].map(([group, list]) => (
        <div key={group} className="swatch-group">
          {group && <p className="swatch-group-label">{group}</p>}
          <ul className="swatches">
            {list.map((c) => (
              <Swatch key={c.name} hex={c.hex} name={c.name} />
            ))}
          </ul>
        </div>
      ))}
      <p className="colours-note">{coloursNote}</p>
    </>
  );
}
