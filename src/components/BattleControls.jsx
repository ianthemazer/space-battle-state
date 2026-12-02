/**
 * Child component: shows Fire while playing and Restart once the game is over.
 * It doesn't own any state; it calls the parent's handlers when clicked.
 */
export default function BattleControls({ isGameOver, onFire, onRestart }) {
  return (
    <div className="controls">
      {isGameOver ? (
        <button onClick={onRestart}>🔄 Restart</button>
      ) : (
        <button onClick={onFire}>☄️ Fire</button>
      )}
    </div>
  );
}
