import { useState, useEffect, useRef } from "react";
import styles from "./App.module.css";

function App() {
  const [target, setTarget] = useState(null);
  const [game, setGame] = useState(null);
  const [characters, setCharacters] = useState(null);
  const [characterId, setCharacterId] = useState("");
  const [message, setMessage] = useState(null);
  const [name, setName] = useState("");
  const [scoreboard, setScoreboard] = useState(null);
  const imageRef = useRef(null);

  useEffect(() => {
    async function startNewGame() {
      const response = await fetch(
        "https://wheres-waldo-qlwz.onrender.com/games",
        {
          method: "POST",
        },
      );
      const data = await response.json();

      setGame(data);
    }

    startNewGame();

    async function getCharacters() {
      const response = await fetch(
        "https://wheres-waldo-qlwz.onrender.com/characters",
      );

      const data = await response.json();

      console.log(data);

      setCharacters(data);
    }

    getCharacters();
  }, []);

  function handleImageClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setTarget({ x, y });

    if (message !== "You win!") setMessage(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const rect = imageRef.current.getBoundingClientRect();

    const x = (target.x / rect.width) * 100;
    const y = (target.y / rect.height) * 100;

    const response = await fetch(
      `https://wheres-waldo-qlwz.onrender.com/games/${game.id}/guess`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          x,
          y,
          characterId,
        }),
      },
    );

    const data = await response.json();

    setMessage(data.message);

    if (response.ok) {
      setCharacters((characters) =>
        characters.filter((character) => character.id != characterId),
      );
    }

    setTarget(null);
  }

  async function getScoreboard() {
    const response = await fetch(
      `https://wheres-waldo-qlwz.onrender.com/scores`,
    );

    const data = await response.json();

    setScoreboard(data);
  }

  async function handleScoreSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      `https://wheres-waldo-qlwz.onrender.com/scores/${game.id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data.message);
      return;
    }

    setMessage(`Your score: ${data.timeMs / 1000} secs`);
    getScoreboard();
  }

  return (
    <div className={styles.container}>
      <h1>Where's Waldo</h1>
      <p>
        Find Waldo, Woof, Wenda, Wizard Whitebeard, and Odlaw. Click and select
        characters.
      </p>
      <img className={styles.key} src="../public/images/key.jpg" alt="Key" />
      {characters && target && (
        <form onSubmit={handleSubmit}>
          <select
            value={characterId}
            onChange={(e) => setCharacterId(e.target.value)}
          >
            <option value="">Select character</option>
            {characters.map((character) => (
              <option key={character.id} value={character.id}>
                {character.name}
              </option>
            ))}
          </select>
          <button type="submit">Submit</button>
        </form>
      )}
      {message && <p>{message}</p>}
      {message === "You win!" ? (
        <form onSubmit={handleScoreSubmit}>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        scoreboard && (
          <>
            <h2>Top Scores:</h2>
            <ol>
              {scoreboard.map((score) => (
                <li key={score.id}>
                  {score.name} {score.timeMs / 1000} secs
                </li>
              ))}
            </ol>
          </>
        )
      )}

      <div className={styles.imageContainer} onClick={handleImageClick}>
        {target && (
          <div
            className={styles.targetBox}
            style={{ left: target.x, top: target.y }}
          />
        )}

        <img
          ref={imageRef}
          className={styles.image}
          src="../public/images/wheres-waldo.jpeg"
          alt="Where's Waldo"
        />
      </div>
    </div>
  );
}

export default App;
