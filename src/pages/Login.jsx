import { useState } from "react";
import "./Login.css";

export default function Login({ account, onLogin }) {
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    if (!account || account.email !== email || account.password !== password) {
      return setError("Email or password is wrong. New here? Sign up first.");
    }
    onLogin();
  };

  return (
    <main className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        <label>Email<input type="email" name="email" autoComplete="email" required /></label>
        <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit">Login</button>
        <p>Don't have an account? <a href="#/signup">Sign up</a></p>
      </form>
    </main>
  );
}