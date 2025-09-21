export default function TurnoSelector({ turno, setTurno }) {
  return (
    <div className="flex gap-4 justify-center my-6">
      <button
        onClick={() => setTurno("matutino")}
        className={`px-6 py-2 rounded-lg font-bold shadow 
          ${turno === "matutino" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
      >
        Matutino
      </button>
      <button
        onClick={() => setTurno("vespertino")}
        className={`px-6 py-2 rounded-lg font-bold shadow 
          ${turno === "vespertino" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
      >
        Vespertino
      </button>
    </div>
  );
}
