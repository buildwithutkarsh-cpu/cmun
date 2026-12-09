import { C } from "@/lib/data";

export default function Chambers() {
  return (
    <div className="cl">
      {C.map((c, i) => (
        <details key={c[0]}>
          <summary>
            <i>{String(i + 1).padStart(2, "0")}</i>
            <h3>{c[0]}</h3>
            <span>{c[2]} seats · {c[3]}</span>
          </summary>
          <div className="dd">
            <p className="ag">{c[4]}</p>
            <div>
              <h4>{c[1]} · flashpoints</h4>
              <ul>{c[5].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h4>Blocs</h4>
              <p>{c[6]}</p>
              <h4 style={{ marginTop: 18 }}>Thresholds</h4>
              <p className="q">{c[7]}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
