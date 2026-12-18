import { MiniTrain } from './Train.jsx';

export default function BoardingPass({ name, rows, code }) {
  return (
    <article className="pass">
      <div className="pass-main">
        <p className="pass-label">GDGC MSIT Express boarding pass</p>
        <p className="pass-route">
          <span>MSIT</span>
          <MiniTrain />
          <span>Build</span>
        </p>
        <p className="pass-name">{name}</p>
        <dl className="pass-grid">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="pass-stub">
        <span>Coach</span>
        <strong>{code}</strong>
        <i className="barcode" aria-hidden="true" />
      </div>
    </article>
  );
}
