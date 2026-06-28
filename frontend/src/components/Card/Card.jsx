import "./Card.css";

export default function Card({ icon, value, label, color = "accent" }) {
  return (
    <div className={`card card--${color}`} aria-label={`${label}: ${value}`} tabIndex={0}>
      <div className="card__icon" aria-hidden="true">{icon}</div>
      <div className="card__value" aria-hidden="true">{value}</div>
      <div className="card__label" aria-hidden="true">{label}</div>
    </div>
  );
}
