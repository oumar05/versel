import React, { useState, useEffect } from "react";
import './CookiePuzzle.css';

const CookiePuzzle = ({ onComplete, onBack }) => {

  const createSolvedPuzzle = () => Array.from({ length: 9 }, (_, i) => i);

  const getValidMoves = (emptyIdx) => {
    const moves = [];
    const row = Math.floor(emptyIdx / 3);
    const col = emptyIdx % 3;

    if (row > 0) moves.push(emptyIdx - 3); 
    if (row < 2) moves.push(emptyIdx + 3);
    if (col > 0) moves.push(emptyIdx - 1); 
    if (col < 2) moves.push(emptyIdx + 1)

    return moves;
  };

  const shufflePuzzle = (puzzle) => {
    let current = [...puzzle];
    for (let i = 0; i < 100; i++) {
      const emptyIdx = current.indexOf(0);
      const moves = getValidMoves(emptyIdx);
      const randomMove = moves[Math.floor(Math.random() * moves.length)];
      [current[emptyIdx], current[randomMove]] = [
        current[randomMove],
        current[emptyIdx],
      ];
    }
    return current;
  };

  const [tiles, setTiles] = useState(() => shufflePuzzle(createSolvedPuzzle()));
  const [moves, setMoves] = useState(0);

  const handleTileClick = (idx) => {
    const emptyIdx = tiles.indexOf(0);
    const validMoves = getValidMoves(emptyIdx);

    if (validMoves.includes(idx)) {
      const newTiles = [...tiles];
      [newTiles[emptyIdx], newTiles[idx]] = [
        newTiles[idx],
        newTiles[emptyIdx],
      ];
      setTiles(newTiles);
      setMoves((m) => m + 1);
    }
  };

  const checkWin = () => {
    return tiles.every((tile, idx) => tile === idx);
  };

  useEffect(() => {
    if (checkWin() && moves > 0) {
      setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          // Si pas de fonction onComplete, afficher message de succès
          alert("🎉 Félicitations ! Vous avez résolu le puzzle cookie ! 🍪");
        }
      }, 800);
    }
  }, [tiles, moves, onComplete]);

  const handleReset = () => {
    setTiles(shufflePuzzle(createSolvedPuzzle()));
    setMoves(0);
  };

  return (
    <div className="stage2-page">
      <div className="stage2-container">
        <h2 className="stage2-title">🍪 Cookie Puzzle</h2>
        <p className="stage2-subtitle">Résolvez l'image du cookie !</p>

        <div className="moves-counter">
          <p className="moves-text">Mouvements: {moves}</p>
        </div>

        <div className="puzzle-grid">
          {tiles.map((tile, idx) => (
            <button
              key={idx}
              onClick={() => handleTileClick(idx)}
              className={`puzzle-tile ${tile === 0 ? "empty" : ""}`}
              style={{
                backgroundImage:
                  tile !== 0
                    ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Ccircle cx='150' cy='150' r='140' fill='%23D2691E'/%3E%3Ccircle cx='80' cy='100' r='15' fill='%23654321'/%3E%3Ccircle cx='150' cy='90' r='15' fill='%23654321'/%3E%3Ccircle cx='220' cy='110' r='15' fill='%23654321'/%3E%3Ccircle cx='100' cy='170' r='15' fill='%23654321'/%3E%3Ccircle cx='200' cy='180' r='15' fill='%23654321'/%3E%3Ccircle cx='150' cy='200' r='15' fill='%23654321'/%3E%3C/svg%3E")`
                    : "none",
                backgroundPosition: `${-(tile % 3) * 100}% ${
                  -Math.floor(tile / 3) * 100
                }%`,
              }}
            ></button>
          ))}
        </div>

        <div className="puzzle-buttons">
          <button onClick={handleReset} className="btn-shuffle">
            🔄 Mélanger à nouveau
          </button>
          {onBack && (
            <button onClick={onBack} className="btn-back">
              ← Retour au jeu
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookiePuzzle;
