export default function FactorGrid({ selectedFactors, toggleFactor }) {
  return (
    <div className="flex-1 p-4 bg-gray-200 rounded-xl border border-gray-300">
      <h2 className="text-xl font-bold mb-4">Factores seleccionados</h2>
      <div className="grid grid-cols-5 gap-2">
        {selectedFactors.length === 0 && (
          <p className="text-gray-600 col-span-5">No hay factores seleccionados</p>
        )}
        {selectedFactors.map((num) => (
          <div
            key={num}
            onClick={() => toggleFactor(num)}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-green-400 text-white font-semibold cursor-pointer hover:bg-green-500"
          >
            {num}
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-gray-700">Clic en un factor para desmarcarlo</p>
    </div>
  );
}
