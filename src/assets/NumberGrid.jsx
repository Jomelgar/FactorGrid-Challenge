export default function NumberGrid({ targetNumber, selectedFactors, toggleFactor }) {
  const numbers = Array.from({ length: 100 }, (_, i) => i + 1);

  return (
    <div className="p-4 bg-gray-200 rounded-xl border border-gray-300">
      <div className="grid grid-cols-10 gap-2">
        {numbers.map((num) => {
          const isSelected = selectedFactors.includes(num);
          const isFactor = targetNumber % num === 0;
          return (
            <button
              key={num}
              onClick={() => toggleFactor(num)}
              className={`h-10 w-10 rounded-full font-semibold transition-colors
                ${isSelected ? "bg-green-500 text-white" : isFactor ? "bg-yellow-200" : "bg-white"}
                hover:bg-blue-100`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}
