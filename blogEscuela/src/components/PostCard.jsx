import { Paperclip, Download } from "lucide-react"; // iconos modernos

export default function PostCard({ post }) {
  const fecha = new Date(post.fecha).toLocaleString("es-MX", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <div className="bg-white shadow rounded-lg p-4 border">
      {/* Autor */}
      <div className="flex items-center gap-3 mb-3">
        <img
          src={post.autor.foto}
          alt={post.autor.nombre}
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="font-semibold text-gray-800">{post.autor.nombre}</span>
      </div>

      {/* Contenido */}
      <p className="text-gray-700 mb-3">{post.contenido}</p>

      {/* Imágenes */}
      {post.imagenes && post.imagenes.length > 0 && (
        <div
          className={`grid gap-2 mb-3 ${
            post.imagenes.length === 1 ? "grid-cols-1" : "grid-cols-2"
          }`}
        >
          {post.imagenes.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Imagen ${idx + 1}`}
              className="rounded-lg object-cover w-full"
            />
          ))}
        </div>
      )}

      {/* Documentos */}
      {post.documentos && post.documentos.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-semibold flex items-center gap-1 text-gray-600">
            <Paperclip size={16} /> Documentos
          </h4>
          <ul className="mt-1 space-y-1">
            {post.documentos.map((doc, idx) => (
              <li key={idx}>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:underline"
                >
                  <Download size={16} />
                  {doc.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fecha */}
      <div className="text-right text-sm text-gray-500">{fecha}</div>
    </div>
  );
}
