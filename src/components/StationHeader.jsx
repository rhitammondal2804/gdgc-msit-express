export default function StationHeader({ sign, title, children }) {
  return (
    <header className="station-header">
      <p className="station-sign">{sign}</p>
      <h2>{title}</h2>
      {children}
    </header>
  );
}
