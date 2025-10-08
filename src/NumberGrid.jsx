export default function NumberGrid({ available, setAvailable }) {
  return (
    <div className="p-3 text-center bg-white rounded-xl shadow-md border border-gray-200 w-[95%] max-w-[500px] flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold mb-2">Números Disponibles</h1>
        <div className="grid grid-cols-10 gap-1">
          {available.map((n) => (
            <button
              key={n.num}
              className={`flex items-center justify-center rounded-full font-semibold text-sm transition-colors
                ${n.enabled ? "bg-white text-gray-800 border border-gray-300 hover:bg-blue-100" : "bg-red-400 text-gray-100"}
              `}
            >
              {n.num}
            </button>
          ))}
        </div>
      </div>
      <div className="m-2 border-t">
        <h2 className="text-lg font-semibold mt-2 mb-1">Leyenda</h2>
        <div className="flex justify-between text-sm gap-5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white border border-black"></div>
            <span>Número Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-400 border border-black"></div>
            <span>Número Ocupado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
