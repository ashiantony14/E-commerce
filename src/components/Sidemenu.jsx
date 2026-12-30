import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Sidemenu.css";

export default function SideMenu({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="sideMenu__toggle" aria-label="Open menu"
        aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu size={24} />
      </button>

      {open && <div className="sideMenu__backdrop" onClick={() => setOpen(false)} />}

      <nav className={open ? "sideMenu sideMenu--open" : "sideMenu"}
        onClick={(e) => e.target.closest("a") && setOpen(false)}>
        <button type="button" className="sideMenu__close" aria-label="Close menu"
          onClick={() => setOpen(false)}>
          <X size={22} />
        </button>
        {children}
      </nav>
    </>
  );
}