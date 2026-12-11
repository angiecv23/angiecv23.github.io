
import { useEffect, useState } from "react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import "./navbar.css";

const CV_URL = "/documentos/CV_Angelina_Jolie_Casas_Vargas.pdf";

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  const enlaces = [
    { nombre: "Inicio", id: "inicio" },
    { nombre: "Sobre mí", id: "sobre-mi" },
    { nombre: "Habilidades", id: "habilidades" },
    { nombre: "Proyectos", id: "proyectos" },
    { nombre: "Contacto", id: "contacto" },
  ];

  useEffect(() => {
    let framePendiente = false;

    const actualizarSeccion = () => {
      if (framePendiente) return;

      framePendiente = true;

      window.requestAnimationFrame(() => {
        const navbar = document.querySelector(".navbar");

        // Posición real del borde inferior del Navbar.
        const puntoActivacion =
          (navbar?.getBoundingClientRect().bottom || 82) + 20;

        const secciones = enlaces
          .map(({ id }) => ({
            id,
            elemento: document.getElementById(id),
          }))
          .filter(({ elemento }) => elemento !== null);

        let seccionActual = secciones[0]?.id || "inicio";
        let seccionEncontrada = false;

        // Buscar la sección que atraviesa el punto de activación.
        for (const { id, elemento } of secciones) {
          const rect = elemento.getBoundingClientRect();

          if (
            rect.top <= puntoActivacion &&
            rect.bottom > puntoActivacion
          ) {
            seccionActual = id;
            seccionEncontrada = true;
            break;
          }
        }

        // Si estamos en un espacio entre secciones,
        // conservar la última sección que ya comenzó.
        if (!seccionEncontrada) {
          for (const { id, elemento } of secciones) {
            const rect = elemento.getBoundingClientRect();

            if (rect.top <= puntoActivacion) {
              seccionActual = id;
            } else {
              break;
            }
          }
        }

        // Al llegar al final de la página, activar Contacto.
        const llegoAlFinal =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 5;

        if (llegoAlFinal) {
          seccionActual = "contacto";
        }

        setSeccionActiva(seccionActual);
        framePendiente = false;
      });
    };

    actualizarSeccion();

    window.addEventListener("scroll", actualizarSeccion, {
      passive: true,
    });

    window.addEventListener("resize", actualizarSeccion);
    window.addEventListener("hashchange", actualizarSeccion);

    return () => {
      window.removeEventListener("scroll", actualizarSeccion);
      window.removeEventListener("resize", actualizarSeccion);
      window.removeEventListener("hashchange", actualizarSeccion);
    };
  }, []);

  const navegarA = (id) => {
    setMenuAbierto(false);

    if (id === "inicio") {
      window.dispatchEvent(new Event("reiniciar-inicio"));
    }
  };

  return (
    <header className="navbar">
      <a
        href="#inicio"
        className="logo"
        onClick={() => navegarA("inicio")}
      >
        angie<span>.dev</span>
        <span className="logo-punto">●</span>
      </a>

      <button
        className={`menu-boton ${menuAbierto ? "abierto" : ""}`}
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        aria-controls="navegacion-principal"
      >
        {menuAbierto ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav
        id="navegacion-principal"
        className={`nav-enlaces ${menuAbierto ? "activo" : ""}`}
      >
        {enlaces.map((enlace) => (
          <a
            key={enlace.id}
            href={`#${enlace.id}`}
            className={
              seccionActiva === enlace.id ? "nav-activo" : ""
            }
            aria-current={
              seccionActiva === enlace.id ? "page" : undefined
            }
            onClick={() => navegarA(enlace.id)}
          >
            {enlace.nombre}
          </a>
        ))}

        <a
          href="https://github.com/angiecv23"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
          onClick={() => setMenuAbierto(false)}
        >
          GitHub
          <ArrowUpRight size={15} />
        </a>

        <a
          href={CV_URL}
          download="CV_Angelina_Jolie_Casas_Vargas.pdf"
          className="navbar-cv"
          onClick={() => setMenuAbierto(false)}
        >
          <Download size={16} />
          Descargar CV
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
