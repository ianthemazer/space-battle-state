/** Child component: only displays the health it receives via props. */
export default function HealthBar({ label, health, maxHealth }) {
  const percent = (health / maxHealth) * 100;
  const level = percent > 50 ? 'high' : percent > 20 ? 'mid' : 'low';

  return (
    <section className="ship">
      <h2>{label}</h2>
      <div className="bar">
        <div className={`bar-fill ${level}`} style={{ width: `${percent}%` }} />
      </div>
      <p>❤️‍🩹 {health} / {maxHealth}</p>
    </section>
  );
}
