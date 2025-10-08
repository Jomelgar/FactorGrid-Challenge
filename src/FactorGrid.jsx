export default function FactorGrid({ gridValues, changeGridValues }) {
  
  const handleChange = (index, value) => {
    let num = value;
    if (value !== "") num = Math.max(1, Math.min(100, Number(value)));
    changeGridValues(index, num);
  };

  return (
    <div className="p-3 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col justify-start">
      <h2 className="text-xl font-bold mb-2 text-center">Factores & Múltiplos</h2>
      <div className="grid grid-cols-10 gap-1">
        {gridValues.map((value, index) => (
          <input
            key={index}
            type="number"
            min="0"
            max="100"
            value={value.value}
            onChange={(e) => handleChange(index, e.target.value)}
            className={`h-10 w-10 text-center text-sm font-semibold text-gray-800 ${!value.factored ? 'bg-white': 'bg-green-200'} border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400`}
            style={{
              MozAppearance: "textfield",
            }}
            onWheel={(e) => e.target.blur()}
          />
        ))}
      </div>
    </div>
  );
}
