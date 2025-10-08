import { useState } from "react";
import NumberGrid from "./NumberGrid";
import FactorGrid from "./FactorGrid";
import ScoreBoard from "./ScoreBoard";

export default function App() {
  const [available, setAvailable] = useState(
    Array.from({ length: 100 }, (_, i) => ({ num: i + 1, enabled: true }))
  );
  const [gridValues, setGridValues] = useState(Array(100).fill({value: "", factored: false}));
  const [players, setPlayers] = useState([])

  const toggleNumber = (num) => {
    if (!num || isNaN(num)) return;
    setAvailable((prev) =>
      prev.map((n) =>
        n.num === num ? { ...n, enabled: !n.enabled } : n
      )
    );
  };

  const changeGridValues = (index, num) => {
    if (num !== "") {
      const isSet = available.find((a) => a.num === num && a.enabled);
      if (isSet) {
        toggleNumber(gridValues[index].value);
        toggleNumber(num);
        setGridValues((prev) =>
          prev.map((item, i) => (i === index ? {value: num, factored: item.factored} : item))
        );
      }
    } else {
      toggleNumber(gridValues[index].value);
      setGridValues((prev) =>
        prev.map((item, i) => (i === index ? {value: "", factored: item.factored} : item))
      );
    }
    verifyFactors(index);
  };

  const verifyFactors = () => {
    setGridValues((prev) => {
      const newGrid = [...prev];

      // Reiniciamos las banderas de factored antes de volver a verificar
      for (let i = 0; i < newGrid.length; i++) {
        newGrid[i] = { ...newGrid[i], factored: false };
      }

      for (let i = 0; i < newGrid.length; i++) {
        const current = Number(newGrid[i].value);
        if (!current || isNaN(current)) continue;

        const neighbors = [];

        // Izquierda
        if (i % 10 !== 0) neighbors.push(i - 1);
        // Derecha
        if (i % 10 !== 9) neighbors.push(i + 1);

        neighbors.forEach((j) => {
          const neighborValue = Number(newGrid[j].value);
          if (!neighborValue || isNaN(neighborValue)) return;

          if (current % neighborValue === 0 || neighborValue % current === 0) {
            newGrid[i] = { ...newGrid[i], factored: true };
            newGrid[j] = { ...newGrid[j], factored: true };
          }
        });
      }
    return newGrid;
  });
  }
  
  const registerPlayer=()=>{

  };
  
  return (
    <div className="h-screen w-[100vw] flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="py-3 bg-white shadow-md text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
          🧮 FactorGrid Challenge
        </h1>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row justify-center items-stretch gap-6 p-4 overflow-hidden">
        <div className="flex-1 flex justify-center items-center">
          <NumberGrid available={available} setAvailable={setAvailable} />
        </div>
        <div className="flex-1 flex justify-center items-center">
          <FactorGrid gridValues={gridValues} changeGridValues={changeGridValues} />
        </div>
        <div className="flex-1 flex justify-center items-center">
          <ScoreBoard players={players}/>
        </div>
      </main>

    </div>
  );
}
