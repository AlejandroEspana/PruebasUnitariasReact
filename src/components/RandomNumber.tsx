import { useState } from "react";

export default function RandomNumber() {
  const [number, setNumber] = useState<number | null>(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1; // entre 1 y 100
    setNumber(random);
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Generador de Números Aleatorios</h1>

      <button
        onClick={generateNumber}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Generar número
      </button>

      {number !== null && (
        <div className="bg-gray-100 rounded-lg p-4 shadow mt-4">
          <h2 className="text-lg font-semibold mb-2">Número generado</h2>
          <p className="text-gray-700 text-xl">{number}</p>
        </div>
      )}
    </div>
  );
}
