import { useState } from 'react';
import HealthBar from './HealthBar.jsx';
import BattleControls from './BattleControls.jsx';
import GameOutcome from './GameOutcome.jsx';

const INITIAL_HEALTH = 100;

// Random integer in [min, max], inclusive.
function randomDamage(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Work out the game status from the two health values.
function getStatus(playerHealth, enemyHealth) {
  if (playerHealth === 0 && enemyHealth === 0) return 'draw';
  if (enemyHealth === 0) return 'win';
  if (playerHealth === 0) return 'lose';
  return 'playing';
}

/**
 * Parent component: owns ALL the game state and passes it down to
 * the child components as props. Children never change state directly;
 * they call the handler functions passed to them.
 */
export default function SpaceBattle({ minDamage = 5, maxDamage = 20 }) {
  const [playerHealth, setPlayerHealth] = useState(INITIAL_HEALTH);
  const [enemyHealth, setEnemyHealth] = useState(INITIAL_HEALTH);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'win' | 'lose' | 'draw'
  const [lastRound, setLastRound] = useState(null);

  function handleFire() {
    const damageToEnemy = randomDamage(minDamage, maxDamage);
    const damageToPlayer = randomDamage(minDamage, maxDamage);

    // Compute the new values first, so we can use them to decide the
    // status in this same click (state setters don't update immediately).
    const newPlayerHealth = Math.max(playerHealth - damageToPlayer, 0);
    const newEnemyHealth = Math.max(enemyHealth - damageToEnemy, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);
    setLastRound({ damageToEnemy, damageToPlayer });
    setGameStatus(getStatus(newPlayerHealth, newEnemyHealth));
  }

  function handleRestart() {
    setPlayerHealth(INITIAL_HEALTH);
    setEnemyHealth(INITIAL_HEALTH);
    setGameStatus('playing');
    setLastRound(null);
  }

  return (
    <main className="battle">
      <h1>Space Battle Simulator</h1>
      <p className="subtitle">
        Each shot deals {minDamage}–{maxDamage} damage
      </p>

      <div className="ships">
        <HealthBar label="🚀 Player" health={playerHealth} maxHealth={INITIAL_HEALTH} />
        <HealthBar label="👾 Enemy" health={enemyHealth} maxHealth={INITIAL_HEALTH} />
      </div>

      {lastRound && (
        <p className="round-log">
          ☄️ You hit the enemy for <strong>{lastRound.damageToEnemy}</strong>. The enemy hit you
          for <strong>{lastRound.damageToPlayer}</strong>.
        </p>
      )}

      <GameOutcome status={gameStatus} />

      <BattleControls
        isGameOver={gameStatus !== 'playing'}
        onFire={handleFire}
        onRestart={handleRestart}
      />
    </main>
  );
}
