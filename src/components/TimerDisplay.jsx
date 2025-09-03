import "../styles/TimerDisplay.css";

export default function TimerDisplay({ remaining, formatTime }) {
  return (
    <div className="timer-display">
      Remaining: <strong>{formatTime(remaining)}</strong>
    </div>
  );
}
