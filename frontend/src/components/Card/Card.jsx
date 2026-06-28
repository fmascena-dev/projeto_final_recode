import "./Card.css";

export default function Card({ icon, value, label, color = "accent" }) {
  return (
    <div className={`card card--${color}`}>
      <div className="card__icon">{icon}</div>
      <div className="card__value">{value}</div>
      <div className="card__label">{label}</div>
    </div>
  );
}
