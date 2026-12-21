import "./FilterChips.css";

export default function FilterChips({ options, active, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter products">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={`chip ${active === opt.id ? "chip--active" : ""}`}
          aria-pressed={active === opt.id}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
