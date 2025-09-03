import "../styles/LockAnimation.css";

export default function LockAnimation({ animate }) {
  return (
    <div className={`center-lock ${animate ? "animate-lock" : ""}`}>
      <div className="lock">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0b1220"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="11" width="18" height="10" rx="2" ry="2" fill="#fff" />
          <path d="M7 11V8a5 5 0 0 1 10 0v3" />
        </svg>
      </div>
    </div>
  );
}
