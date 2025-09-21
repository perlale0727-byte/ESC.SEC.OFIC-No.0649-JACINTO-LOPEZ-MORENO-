// src/components/Navbar.jsx
import { useState, useEffect, useRef } from "react";

export default function Navbar({ categoria, setCategoria, grupo, setGrupo }) {
  const [menuOpen, setMenuOpen] = useState(false);           // mobile main menu
  const [menuGruposOpen, setMenuGruposOpen] = useState(false); // grupos dropdown
  const navRef = useRef(null);
  const gruposRef = useRef(null);

  const grupos = ["1A", "1B", "2A", "2B", "3A", "3B"];

  useEffect(() => {
    function handleClickOutside(e) {
      // si el clic fue fuera del nav, cerrar ambos menús
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
        setMenuGruposOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMenuGruposOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const selectGroup = (g) => {
    setCategoria("grupos");
    setGrupo(g);
    setMenuGruposOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav
    ref={navRef}
      
      className="bg-green-500 text-white px-6 py-4 flex justify-between items-center shadow-md relative"
    >
      <h1 className="text-xl font-bold">🏫 Blog Escolar</h1>

      {/* hamburguesa sólo móvil */}
      <button
        className="md:hidden text-2xl"
        aria-label="Abrir menú"
        onClick={() => {
          setMenuOpen((s) => !s);
          setMenuGruposOpen(false);
        }}
      >
        ☰
      </button>

      {/* Menú desktop */}
      <div className="hidden md:flex gap-6 items-center">
        <button
          onClick={() => {
            setCategoria("general");
            setGrupo(null);
          }}
          className={`font-semibold ${categoria === "general" ? "underline" : ""}`}
        >
          General
        </button>

        <button
          onClick={() => {
            setCategoria("orientadores");
            setGrupo(null);
          }}
          className={`font-semibold ${categoria === "orientadores" ? "underline" : ""}`}
        >
          Orientacion
        </button>

        {/* Dropdown Grupos (desktop) */}
        <div className="relative" ref={gruposRef}>
          <button
            onClick={() => {
              setMenuGruposOpen(!menuGruposOpen)
            }}
            className={`font-semibold ${categoria === "grupos" ? "underline" : ""}`}
            aria-expanded={menuGruposOpen}
            aria-haspopup="menu"
          >
            Grupos ▾
          </button>

          {menuGruposOpen && (
            <div className="absolute top-8 left-0 bg-white text-blue-600 rounded shadow-lg py-2 w-32 z-50">
              {grupos.map((g) => (
                <button
                  key={g}
                  onClick={() => selectGroup(g)}
                  className={`block w-full px-4 py-2 text-left hover:bg-blue-100 ${
                    grupo === g ? "font-bold" : ""
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* login (desktop) */}
      <button className="hidden md:block bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-200">
        Iniciar sesión
      </button>

      {/* Menú Mobile */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-green-500 text-white flex flex-col items-start p-4 gap-3 md:hidden z-40">
          <button
            onClick={() => {
              setCategoria("general");
              setGrupo(null);
              setMenuOpen(false);
            }}
            className="w-full text-left font-semibold"
          >
            General
          </button>

          <button
            onClick={() => {
              setCategoria("orientadores");
              setGrupo(null);
              setMenuOpen(false);
            }}
            className="w-full text-left font-semibold"
          >
            Orientadores
          </button>

          {/* Mobile: submenú Grupos */}
          <div className="w-full">
            <button
              onClick={() => setMenuGruposOpen((s) => !s)}
              className="w-full text-left font-semibold"
            >
              Grupos ▾
            </button>

            {menuGruposOpen && (
              <div className="ml-4 mt-2 flex flex-col gap-2">
                {grupos.map((g) => (
                  <button
                    key={g}
                    onClick={() => selectGroup(g)}
                    className={`text-left hover:underline ${grupo === g ? "font-bold" : ""}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-200 w-full mt-3">
            Iniciar sesión
          </button>
        </div>
      )}
    </nav>
  );
}
