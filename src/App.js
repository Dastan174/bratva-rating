import { useEffect, useState } from "react";
import { useRatingStore } from "./store/useStore";
import { actions } from "./constants/common";

const labels = {
  goal: "Гол ⚽",
  assist: "Ассист 🎯",
  shotOn: "Удар в створ 🎯",
  shotOff: "Удар мимо ❌",
  bigChanceMiss: "Проебал момент 🤦‍♂️",
  keyPass: "Ключевой пас 🔑",
  successfulDribble: "Успешный дриблинг 🟢",
  failedDribble: "Обыграли 🔴",
  lostBall: "Потеря мяча ❌",
  accuratePass: "Точный пас ✔️",
  inaccuratePass: "Неточный пас ✖️",
  tackleWon: "Отбор 🛡️",
  interception: "Перехват 🟩",
  blockShot: "Блок удара 🧱",
  errorLeadShot: "Ошибка → удар ⚠️",
  errorLeadGoal: "Ошибка → гол 🆘",
  duelWon: "Борьба выиграна 💪",
  duelLost: "Борьба проиграна 💢",
};

export default function App() {
  const { players, addAction, resetRatings } = useRatingStore();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [state, setState] = useState([]);

  function resetHistory() {
    localStorage.removeItem("history");
    checkList();
  }

  function checkList() {
    let data = JSON.parse(localStorage.getItem("history")) || [];
    setState(data);
  }
  function handleCheck() {
    resetRatings();
    checkList();
  }
  useEffect(() => {
    checkList();
  }, []);

  const grouped = {
    Атака: ["goal", "assist", "shotOn", "shotOff", "bigChanceMiss", "keyPass"],
    "Контроль мяча": ["successfulDribble", "failedDribble", "lostBall"],
    Пасы: ["accuratePass", "inaccuratePass"],
    Оборона: [
      "tackleWon",
      "interception",
      "blockShot",
      "errorLeadShot",
      "errorLeadGoal",
    ],
    Прочее: ["duelWon", "duelLost"],
  };

  const getColor = (val) =>
    val > 0 ? "positive" : val < 0 ? "negative" : "neutral";

  return (
    <>
      <div className="app-container">
        <h2>⚽ Рейтинг игроков</h2>

        <div className="players-grid">
          {players.map((p) => (
            <button
              key={p.name}
              onClick={() => setSelectedPlayer(p.name)}
              className={`player-card ${
                selectedPlayer === p.name ? "selected" : ""
              }`}
            >
              <div className="player-name">{p.name}</div>
              <div className="player-rating">
                Рейтинг: <strong>{p.rating}</strong>
              </div>
            </button>
          ))}
        </div>

        {selectedPlayer && (
          <div className="actions">
            {Object.entries(grouped).map(([group, keys]) => (
              <div key={group} className="actions-group">
                <h3>{group}</h3>
                <div className="actions-grid">
                  {keys.map((key) => (
                    <button
                      key={key}
                      onClick={() => addAction(selectedPlayer, key)}
                      className={`action-button ${getColor(actions[key])}`}
                    >
                      {labels[key]} (
                      <strong>
                        {actions[key] > 0 ? "+" : ""}
                        {actions[key]}
                      </strong>
                      )
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <button onClick={handleCheck} className="reset-button">
          🔄 Сбросить рейтинги
        </button>
      </div>
      <div className="list">
        <ol>
          {state?.map((match, i) => (
            <li key={i}>
              <strong>{new Date(match.date).toLocaleString()}:</strong>{" "}
              {match.players.map((p) => (
                <span key={p.name} style={{ marginRight: "12px" }}>
                  {p.name}({p.rating})
                </span>
              ))}
            </li>
          ))}
        </ol>
        <button style={{ margin: "0 auto" }} onClick={resetHistory}>
          Очистить историю
        </button>
      </div>
    </>
  );
}
