import { useState } from "react";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitted(true);
    setName("");
    setEmail("");
  };

  const isDisabled = !name || !email;

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Formulario de Registro</h1>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
          </div>
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
          </div>
          <button
            type="submit"
            disabled={isDisabled}
            className={`px-4 py-2 rounded-lg text-white transition ${
              isDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            Registrar
          </button>
        </form>
      ) : (
        <div className="bg-green-100 rounded-lg p-4 shadow">
          <h2 className="text-lg font-semibold text-green-700">
            Registro exitoso
          </h2>
        </div>
      )}
    </div>
  );
}
