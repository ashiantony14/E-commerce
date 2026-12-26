import { useState } from "react";
import "./Signup.css";

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", type: "tel", pattern: "[6-9][0-9]{9}", title: "10-digit mobile number" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "dob", label: "Date of birth", type: "date", autoComplete: "bday" },
  { name: "address", label: "Address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "pin", label: "PIN code", pattern: "[1-9][0-9]{5}", title: "6-digit PIN code", inputMode: "numeric" },
  { name: "password", label: "Password", type: "password", minLength: 8, autoComplete: "new-password" },
  { name: "confirm", label: "Confirm password", type: "password", autoComplete: "new-password" },
];

export default function Signup({ onSignup }) {
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const { confirm, ...account } = Object.fromEntries(new FormData(e.target));
    if (account.password !== confirm) return setError("Passwords don't match.");
    onSignup(account);
  };

  return (
    <main className="auth">
      <form className="auth-card auth-card--wide" onSubmit={submit}>
        <h1>Create account</h1>
        <div className="auth-fields">
          {FIELDS.map(({ label, wide, ...input }) => (
            <label key={input.name} className={wide ? "wide" : ""}>
              {label}
              <input required {...input} />
            </label>
          ))}
        </div>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit">Sign Up</button>
        <p>Already have an account? <a href="#/login">Login</a></p>
      </form>
    </main>
  );
}