export default function ScoreBoard({ players }) {
  return (
    <div className="p-4 bg-gray-200 rounded-xl border border-gray-300">
      <h2 className="text-xl font-bold mb-2">Puntajes</h2>
      <ul>
        {players.map((p, i) => (
          <li key={i} className="mb-1">
            {p.name}: {p.score} puntos
          </li>
        ))}
      </ul>
    </div>
  );
}
