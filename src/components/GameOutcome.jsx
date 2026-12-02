const MESSAGES = {
  win: '🏆 Victory! You blasted the enemy out of the sky. Congratulations, commander!',
  lose: '💥 Defeat... your ship has been destroyed. Better luck next time, pilot.',
  draw: "🤝 Stalemate! Both ships were destroyed at the same moment. It's a draw.",
};

/** Child component: shows the end-of-game message, or nothing while playing. */
export default function GameOutcome({ status }) {
  if (status === 'playing') return null;
  return <p className={`outcome ${status}`}>{MESSAGES[status]}</p>;
}
