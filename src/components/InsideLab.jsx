import TimerDisplay from "./TimerDisplay";
import "../styles/InsideLab.css";

export default function InsideLab({ remaining, onExit, formatTime }) {
  return (
    <div className="lab-panel">
      <h3 className="lab-title">Welcome Inside</h3>
      <p className="lab-subtitle">
        You are inside the lab. Use exit to go back.
      </p>
      <div className="lab-body">
        <TimerDisplay remaining={remaining} formatTime={formatTime} />
        <div className="lab-actions">
          <button className="btn btn-ghost exit-button" onClick={onExit}>
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}
