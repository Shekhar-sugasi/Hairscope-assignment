import { useState } from "react";
import LoginForm from "./components/LoginForm";
import InsideLab from "./components/InsideLab";
import { useSessionTimer } from "./hooks/useSessionTimer";
import "./App.css";

const User = { password: "ShekharInside" };
const Session_duration = 1 * 60;

export default function App() {
  const [page, setPage] = useState("login");
  const [error, setError] = useState("");
  const [animating, setAnimating] = useState(false);

  const { remaining, start, stop, reset, formatTime } = useSessionTimer(
    Session_duration,
    handleExpire
  );

  function handleLogin(pw) {
    if (pw === User.password) {
      setError("");
      setAnimating(true);

      setTimeout(() => {
        setPage("inside");
        start();
        setAnimating(false);
      }, 100);
    } else {
      setError("Incorrect password. Try again.");
    }
  }

  function handleExit() {
    stop();
    setPage("login");
    setAnimating(false);
  }

  function handleExpire() {
    stop();
    setPage("login");
    setError("Session expired. Access restricted. Reset again");
    setAnimating(false);
  }

  function handleReset() {
    stop();
    reset();
    setError("");
    setPage("login");
    setAnimating(false);
  }

  return (
    <div className="app-container">
      {page === "login" && (
        <div
          className={`door left-door ${animating ? "slide-left" : ""}`}
        ></div>
      )}

      <div className={`content-wrapper ${animating ? "animate" : ""}`}>
        {page === "login" ? (
          <LoginForm
            onLogin={handleLogin}
            onReset={handleReset}
            error={error}
          />
        ) : (
          <>
            <InsideLab
              remaining={remaining}
              onExit={handleExit}
              formatTime={formatTime}
            />
          </>
        )}
      </div>

      {page === "login" && (
        <div
          className={`door right-door ${animating ? "slide-right" : ""}`}
        ></div>
      )}
    </div>
  );
}
