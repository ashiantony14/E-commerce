import { useState } from "react";
import { products } from "../data/products.js";
import "./Profile.css";

const ICONS = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6",
  bag: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2",
  heart: "M12 20S3 14.5 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 14.5 12 20 12 20z",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  tag: "M3 12V4h8l10 10-8 8zM7.5 8h.1",
  bell: "M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  logout: "M10 4H4v16h6M9 12h11M16 8l4 4-4 4",
};

const MENU = [
  { id: "profile", label: "Profile", icon: "user" },
  { id: "orders", label: "My Orders", icon: "bag" },
  { id: "wishlist", label: "My Wishlist", icon: "heart" },
  { id: "addresses", label: "Addresses", icon: "pin" },
  { id: "coupons", label: "Coupons", icon: "tag" },
  { id: "notifications", label: "Notifications", icon: "bell" },
];

const PERSONAL_FIELDS = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
];

const ADDRESS_FIELDS = [
  { name: "address", label: "Street" },
  { name: "city", label: "City" },
  { name: "state", label: "State" },
  { name: "pin", label: "PIN code" },
];

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Card({ icon, title, action, children }) {
  return (
    <section className="profile-card">
      <header className="profile-card__header">
        <h2><Icon name={icon} />{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}

function EditForm({ account, fields, onSave, onCancel }) {
  const submit = (e) => {
    e.preventDefault();
    onSave(Object.fromEntries(new FormData(e.target)));
  };

  return (
    <form className="profile-form" onSubmit={submit}>
      {fields.map(({ label, ...input }) => (
        <label key={input.name}>
          {label}
          <input {...input} defaultValue={account[input.name]} required />
        </label>
      ))}
      <div className="profile-form__actions">
        <button type="submit" className="profile-button profile-button--solid">Save</button>
        <button type="button" className="profile-button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default function Profile({ account, wishlist, onSave, onLogout }) {
  const [view, setView] = useState("profile");
  const [editing, setEditing] = useState(null); // "personal" | "address" | null

  const saved = products.filter((p) => wishlist.includes(p.id)).slice(0, 4);

  const openView = (id) => {
    if (id === "wishlist") window.location.hash = "#/wishlist";
    else setView(id);
  };

  const save = (changes) => {
    onSave(changes);
    setEditing(null);
  };

  const editProps = { account, onSave: save, onCancel: () => setEditing(null) };

  const addressCard = (
    <Card
      icon="pin"
      title="Default Address"
      action={<button className="profile-link" onClick={() => setEditing("address")}>Change</button>}
    >
      {editing === "address" ? (
        <EditForm fields={ADDRESS_FIELDS} {...editProps} />
      ) : (
        <address>
          {account.address},<br />
          {account.city}, {account.state} – {account.pin}
        </address>
      )}
    </Card>
  );

  return (
    <main className="profile">
      <div className="profile-banner">Hey there! ♡</div>

      <div className="profile-layout">
        <nav className="profile-menu" aria-label="Account">
          {MENU.map((item) => (
            <button key={item.id} aria-current={view === item.id} onClick={() => openView(item.id)}>
              <Icon name={item.icon} />{item.label}
            </button>
          ))}
          <hr />
          <button onClick={onLogout}><Icon name="logout" />Log Out</button>
        </nav>

        <div className="profile-content">
          {view === "profile" && (
            <>
              <section className="profile-card profile-summary">
                <div className="profile-avatar">
                  <span>{account.name.charAt(0)}</span>
                  <img src="/images/avatar.png" alt="" onError={(e) => e.currentTarget.remove()} />
                </div>
                <div>
                  <h1>{account.name}</h1>
                  <p>{account.email}</p>
                  <p>Joined on {account.joined}</p>
                </div>
                <button className="profile-button" onClick={() => setEditing("personal")}>Edit Profile</button>
              </section>

              <Card icon="user" title="Personal Details">
                {editing === "personal" ? (
                  <EditForm fields={PERSONAL_FIELDS} {...editProps} />
                ) : (
                  <dl className="profile-details">
                    {PERSONAL_FIELDS.map((f) => (
                      <div key={f.name}>
                        <dt>{f.label}</dt>
                        <dd>{account[f.name]}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Card>

              {addressCard}

              <Card icon="heart" title="My Wishlist" action={<a className="profile-link" href="#/wishlist">View All →</a>}>
                {saved.length === 0 ? (
                  <p>Nothing saved yet.</p>
                ) : (
                  <div className="profile-wishlist">
                    {saved.map((p) => (
                      <a key={p.id} href={`#/product/${p.id}`}>
                        <img src={p.image} alt={p.name} />
                      </a>
                    ))}
                  </div>
                )}
              </Card>
            </>
          )}

          {view === "addresses" && addressCard}

          {["orders", "coupons", "notifications"].includes(view) && (
            <section className="profile-card">
              <p>Nothing here yet.</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}