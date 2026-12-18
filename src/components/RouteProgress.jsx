import { useScrollProgress } from '../hooks/useScrollProgress.js';
import { MiniTrain } from './Train.jsx';

export default function RouteProgress() {
  const percent = useScrollProgress() * 100;

  return (
    <div className="route" aria-hidden="true">
      <div className="route-done" style={{ width: `${percent}%` }} />
      <span className="route-train" style={{ left: `${percent}%`, transform: `translateX(-${percent}%)` }}>
        <MiniTrain />
      </span>
    </div>
  );
}
