import { useState } from "react";
import Navbar from "./components/Navbar";
import TurnoSelector from "./components/TurnoSelector";
import PostCard from "./components/PostCard";

function App() {
  const [turno, setTurno] = useState("matutino");
  const [categoria, setCategoria] = useState("general");
  const [grupo, setGrupo] = useState(null);

const posts = [
  {
    id: 1,
    autor: {
      nombre: "Profa. María López",
      foto: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    contenido: "Queridos alumnos, recuerden traer su material para la clase de mañana.",
    imagenes: ["https://picsum.photos/400/200"],
    documentos: [{ nombre: "Calendario Escolar.pdf", url: "#" }],
    fecha: "2025-09-19T14:30:00Z",
    categoria: "general",
    grupo: null,
    turno: "matutino",
  },
  {
    id: 2,
    autor: {
      nombre: "Profa. María López",
      foto: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    contenido: "Queridos alumnos, recuerden traer su material para la clase de mañana.",
    imagenes: ["https://picsum.photos/400/200"],
    documentos: [{ nombre: "Calendario Escolar.pdf", url: "#" }],
    fecha: "2025-09-19T14:30:00Z",
    categoria: "orientadores",
    grupo: null,
    turno: "vespertino",
  },
  {
    id: 3,
    autor: {
      nombre: "Director Juan Pérez",
      foto: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    contenido: "Reunión con padres de familia este viernes.",
    imagenes: ["https://picsum.photos/300/300", "https://picsum.photos/400/400"],
    documentos: [],
    fecha: "2025-09-19T16:00:00Z",
    categoria: "grupos",
    grupo: "1A",
    turno: "vespertino",
  },
  {
    id: 4,
    autor: {
      nombre: "Profa. María López",
      foto: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    contenido: "Queridos alumnos, recuerden traer su material para la clase de mañana.",
    imagenes: ["https://picsum.photos/400/200"],
    documentos: [{ nombre: "Calendario Escolar.pdf", url: "#" }],
    fecha: "2025-09-20T14:30:00Z",
    categoria: "general",
    grupo: null,
    turno: "matutino",
  },
];


  // Filtro dinámico
  const filteredPosts = posts.filter(p => {
    if (p.turno !== turno) return false;
    if (categoria === "grupos") {
      return p.categoria === "grupos" && (!grupo || p.grupo === grupo);
    }
    return p.categoria === categoria;
  });

  return (
  /**<Eample/> */
    <div className="min-h-screen bg-gray-100">
      <Navbar categoria={categoria} setCategoria={setCategoria} grupo={grupo} setGrupo={setGrupo} />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        <TurnoSelector turno={turno} setTurno={setTurno} />

        <div className="mt-6 space-y-4">
          {filteredPosts.length > 0 ? (
            filteredPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <p className="text-center text-gray-500">No hay publicaciones.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
