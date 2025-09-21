export default function Tabs({ categoria, setCategoria }) {
  const tabs = ["general", "grupos", "orientadores"];

  return (
    <div className="flex justify-center gap-4 border-b pb-2">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setCategoria(tab)}
          className={`capitalize px-4 py-2 font-semibold border-b-4 
            ${categoria === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500"}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
