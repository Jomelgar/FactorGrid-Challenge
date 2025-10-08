import { useState, useEffect } from "react";

export default function ScoreBoard({ players, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(120); // 60 segundos por partida
  const [isRunning, setIsRunning] = useState(true);

  // Temporizador
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimeUp) onTimeUp(); // Función callback cuando se acaba el tiempo
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  // Formatear tiempo en mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const restartTimer = () => {
    setTimeLeft(60);
    setIsRunning(true);
  };

  return (
    <div className="p-4 bg-white rounded-xl border border-gray-300 shadow-md w-full max-w-sm">
      <h2 className="text-xl font-bold mb-2 text-center">🏆 Puntajes</h2>

      <div className="flex justify-between items-center mb-3">
        <span className="text-gray-700 font-semibold">Tiempo:</span>
        <span className="text-lg font-mono text-indigo-600">{formatTime(timeLeft)}</span>
        <button
          onClick={restartTimer}
          className="ml-2 px-2 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600 text-sm"
        >
          Reiniciar
        </button>
      </div>

      <ul className="divide-y divide-gray-200">
        {players.map((p, i) => (
          <li key={i} className="py-1 flex justify-between">
            <span className="font-medium">{p.name}</span>
            <span className="font-semibold text-indigo-700">{p.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
