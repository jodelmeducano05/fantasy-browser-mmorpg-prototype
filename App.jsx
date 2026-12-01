import React, { useState, useEffect } from "react";

const initialGame = {
  x: 5,
  y: 5,
  hp: 100,
  maxHp: 100,
  mana: 50,
  maxMana: 50,
  level: 1,
  exp: 0,
  gold: 0,
  potions: 3,
  kills: 0,
  monsters: [
    { id: 1, x: 3, y: 2, hp: 30 },
    { id: 2, x: 8, y: 3, hp: 30 },
    { id: 3, x: 2, y: 8, hp: 30 },
    { id: 4, x: 10, y: 7, hp: 30 },
    { id: 5, x: 7, y: 9, hp: 30 }
  ],
  message: "Welcome to Fantasy Realm!"
};

export default function App() {
  const [game, setGame] = useState(initialGame);

  const move = (dx, dy) => {
    setGame(prev => {
      if (prev.hp <= 0) return prev;

      const nx = Math.max(0, Math.min(11, prev.x + dx));
      const ny = Math.max(0, Math.min(10, prev.y + dy));

      const monster = prev.monsters.find(
        m => m.x === nx && m.y === ny
      );

      if (monster) {
        const damage = 15 + prev.level * 5;
        const remainingHp = monster.hp - damage;

        let monsters = prev.monsters.map(m =>
          m.id === monster.id
            ? { ...m, hp: remainingHp }
            : m
        );

        let exp = prev.exp;
        let gold = prev.gold;
        let kills = prev.kills;
        let message = "You attacked a Slime!";

        if (remainingHp <= 0) {
          monsters = monsters.filter(m => m.id !== monster.id);
          exp += 20;
          gold += 10;
          kills += 1;
          message = "Slime defeated! +20 EXP +10 Gold!";
        }

        let level = prev.level;
        let hp = prev.hp;
        let maxHp = prev.maxHp;

        if (exp >= level * 100) {
          exp -= level * 100;
          level += 1;
          maxHp += 20;
          hp = maxHp;
          message = "LEVEL UP! You are now level " + level + "!";
        }

        return {
          ...prev,
          monsters,
          exp,
          gold,
          kills,
          level,
          hp,
          maxHp,
          message
        };
      }

      return {
        ...prev,
        x: nx,
        y: ny,
        message: "Exploring the Fantasy Realm..."
      };
    });
  };

  const heal = () => {
    setGame(prev => {
      if (prev.hp <= 0) return prev;
      if (prev.potions <= 0) {
        return { ...prev, message: "No potions left!" };
      }

      if (prev.hp === prev.maxHp) {
        return { ...prev, message: "Your HP is already full!" };
      }

      return {
        ...prev,
        hp: Math.min(prev.maxHp, prev.hp + 40),
        potions: prev.potions - 1,
        message: "You used a Health Potion!"
      };
    });
  };

  const reset = () => setGame(initialGame);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowUp" || e.key === "w")
        move(0, -1);
      if (e.key === "ArrowDown" || e.key === "s")
        move(0, 1);
      if (e.key === "ArrowLeft" || e.key === "a")
        move(-1, 0);
      if (e.key === "ArrowRight" || e.key === "d")
        move(1, 0);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const tile = (x, y) => {
    if (game.x === x && game.y === y) return "🧙";

    if (game.monsters.some(m => m.x === x && m.y === y))
      return "👾";

    if (
      (x === 0 || x === 11) ||
      (y === 0 || y === 10)
    ) return "🌲";

    if ((x * 3 + y * 7) % 13 === 0) return "🌿";

    if ((x + y) % 9 === 0) return "🌸";

    return "🟩";
  };

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#101b20",
      color: "white",
      padding: 12,
      fontFamily: "Arial, sans-serif",
      textAlign: "center"
    },
    panel: {
      background: "#1d3035",
      border: "1px solid #526d56",
      borderRadius: 12,
      padding: 12,
      marginBottom: 12
    },
    button: {
      background: "#386c43",
      color: "white",
      border: "1px solid #8ab77a",
      borderRadius: 10,
      padding: "13px 20px",
      fontSize: 20,
      cursor: "pointer",
      touchAction: "none"
    }
  };

  return (
    <main style={styles.app}>
      <h1 style={{ color: "#f4d47b" }}>
        ⚔️ FANTASY REALM
      </h1>
      <p>Adventure Beyond the Kingdom</p>

      <section style={styles.panel}>
        <h3>🧙 Hero Status</h3>
        <p>
          Level {game.level} | EXP {game.exp}/{game.level * 100}
        </p>

        <p>❤️ HP: {game.hp}/{game.maxHp}</p>
        <div style={{
          height: 12,
          background: "#542c30",
          borderRadius: 10
        }}>
          <div style={{
            width: `${game.hp / game.maxHp * 100}%`,
            height: "100%",
            background: "#e34c4c",
            borderRadius: 10
          }} />
        </div>

        <p>🔵 Mana: {game.mana}/{game.maxMana}</p>
        <p>💰 Gold: {game.gold}</p>
        <p>🧪 Potions: {game.potions}</p>
      </section>

      <section style={styles.panel}>
        <h3>🌳 Emerald Forest</h3>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: 2,
          maxWidth: 500,
          margin: "auto"
        }}>
          {Array.from({ length: 132 }, (_, i) => {
            const x = i % 12;
            const y = Math.floor(i / 12);

            return (
              <div key={i} style={{
                background: "#294c34",
                border: "1px solid #496b42",
                borderRadius: 3,
                aspectRatio: "1",
                display: "grid",
                placeItems: "center",
                fontSize: "clamp(13px, 4vw, 23px)"
              }}>
                {tile(x, y)}
              </div>
            );
          })}
        </div>

        <p style={{ fontSize: 12 }}>
          🧙 Hero | 👾 Monster | 🌲 Forest
        </p>
      </section>

      <section style={styles.panel}>
        <h3>🎮 Movement Controls</h3>

        <div>
          <button style={styles.button}
            onClick={() => move(0, -1)}>⬆️</button>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          margin: 8
        }}>
          <button style={styles.button}
            onClick={() => move(-1, 0)}>⬅️</button>

          <button style={styles.button}
            onClick={() => move(0, 1)}>⬇️</button>

          <button style={styles.button}
            onClick={() => move(1, 0)}>➡️</button>
        </div>

        <p>Keyboard: WASD or Arrow Keys</p>
      </section>

      <section style={styles.panel}>
        <h3>🎒 Inventory</h3>
        <button style={styles.button} onClick={heal}>
          🧪 Use Health Potion
        </button>
      </section>

      <section style={styles.panel}>
        <h3>📜 Quest: Slime Hunter</h3>
        <p>Defeat 3 Slimes</p>
        <h2>{Math.min(game.kills, 3)}/3</h2>
        {game.kills >= 3 &&
          <p style={{ color: "#f4d47b" }}>
            🏆 QUEST COMPLETED!
          </p>
        }
      </section>

      <section style={styles.panel}>
        <h3>📢 Adventure Log</h3>
        <p>{game.message}</p>
      </section>

      {game.hp <= 0 && (
        <section style={styles.panel}>
          <h2>💀 GAME OVER</h2>
          <button style={styles.button} onClick={reset}>
            🔄 Restart Adventure
          </button>
        </section>
      )}

      <footer style={{ color: "#a9b9a9", padding: 15 }}>
        Fantasy Realm MMORPG Prototype v1.0
      </footer>
    </main>
  );
}

