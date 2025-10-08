import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import TurnoSelector from "./components/TurnoSelector";
import PostCard from "./components/PostCard";
import { supabase } from "./supabaseClient";

function App() {
  const [turno, setTurno] = useState("matutino");
  const [categoria, setCategoria] = useState("general");
  const [grupo, setGrupo] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🧭 Cargar posts desde Supabase
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("❌ Error cargando posts:", error);
        setPosts([]);
      } else {
        // Mapear la data para que PostCard la entienda
        const mapped = data.map((p) => ({
          id: p.id,
          autor: {
            nombre: p.author_name,
            foto: p.author_photo || "https://via.placeholder.com/40",
          },
          contenido: p.content,
          imagenes: p.image_url ? [p.image_url] : [],
          documentos: p.doc_url
            ? [{ nombre: p.doc_name || "Documento", url: p.doc_url }]
            : [],
          fecha: p.created_at,
          categoria: p.category,
          grupo: p.group_name,
          turno: p.turno,
          role: p.role,
        }));

        setPosts(mapped);
      }

      setLoading(false);
    };

    fetchPosts();
  }, []);

  // 🧮 Filtro dinámico
  const filteredPosts = posts.filter((p) => {
    if (p.turno !== turno) return false;
    if (categoria === "grupos") {
      return p.categoria === "grupos" && (!grupo || p.grupo === grupo);
    }
    return p.categoria === categoria;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        categoria={categoria}
        setCategoria={setCategoria}
        grupo={grupo}
        setGrupo={setGrupo}
      />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <TurnoSelector turno={turno} setTurno={setTurno} />

        {loading ? (
          <p className="text-center text-gray-500 mt-6">Cargando publicaciones…</p>
        ) : filteredPosts.length > 0 ? (
          <div className="mt-6 space-y-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-6">No hay publicaciones.</p>
        )}
      </div>
    </div>
  );
}

export default App;
