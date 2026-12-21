import { useState } from "react";
import "./Profile.css";

const empty = { name: "", email: "", phone: "", address: "" };

const load = () => {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem("profile")) };
  } catch {
    return empty;
  }
};

export default function Profile() {
  const [form, setForm] = useState(load);
  const [saved, setSaved] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const submit = (e) => {
    e.preventDefault();
    localStorage.setItem("profile", JSON.stringify(form));
    setSaved(true);
  };

  return (
    <main className="profile">
      <h1>Your profile</h1>
      <form onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
        <label>Phone<input name="phone" type="tel" value={form.phone} onChange={change} /></label>
        <label>Delivery address<textarea name="address" rows="3" value={form.address} onChange={change} /></label>
        <button type="submit">Save profile</button>
        {saved && <p role="status">Profile saved</p>}
      </form>
    </main>
  );
}