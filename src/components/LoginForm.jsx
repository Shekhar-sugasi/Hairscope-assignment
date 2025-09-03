import { useState } from "react";
import "../styles/LoginForm.css";

export default function LoginForm({ onLogin, onReset, error }) {
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onLogin(password);
  }

  return (
    <div className="login-panel">
      <h2 className="login-title">Enter your Zicops password</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="password"
          className="pw-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="button-group">
          <button className="btn btn-primary" type="submit">
            Enter Lab
          </button>
          <button type="button" className="btn btn-ghost" onClick={onReset}>
            Reset
          </button>
        </div>
        {error && <div className="error-msg">{error}</div>}
      </form>
    </div>
  );
}
