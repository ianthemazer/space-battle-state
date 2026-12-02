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
