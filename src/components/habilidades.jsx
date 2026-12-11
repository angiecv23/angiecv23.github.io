
import { useState } from "react";
import {
  Code2,
  Network,
  Wrench,
  Monitor,
  Sparkles,
  Database,
  Terminal,
  Cable,
  Settings,
  Router,
} from "lucide-react";
import * as Si from "react-icons/si";
import "./habilidades.css";

const obtenerLogo = (nombre, alternativa = Code2) => {
  return Si[nombre] || alternativa;
};

function Habilidades() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  const categorias = [
    {
      nombre: "Desarrollo web",
      codigo: "01",
      descripcion: "Construcción de interfaces y sitios web",
      icono: Code2,
      habilidades: [
        { nombre: "HTML5", icono: obtenerLogo("SiHtml5"), color: "#E34F26" },
        { nombre: "CSS3", icono: obtenerLogo("SiCss3"), color: "#1572B6" },
        { nombre: "JavaScript", icono: obtenerLogo("SiJavascript"), color: "#F7DF1E" },
        { nombre: "TypeScript", icono: obtenerLogo("SiTypescript"), color: "#3178C6" },
        { nombre: "PHP", icono: obtenerLogo("SiPhp"), color: "#777BB4" },
      ],
    },
    {
      nombre: "Programación",
      codigo: "02",
      descripcion: "Lógica, algoritmos y desarrollo de software",
      icono: Terminal,
      habilidades: [
        { nombre: "Java", icono: obtenerLogo("SiJava"), color: "#ED8B00" },
        { nombre: "Python", icono: obtenerLogo("SiPython"), color: "#3776AB" },
        { nombre: "C", icono: obtenerLogo("SiC"), color: "#A8B9CC" },
        { nombre: "C#", icono: Code2, color: "#9B4F96" },
      ],
    },
    {
      nombre: "Bases de datos",
      codigo: "03",
      descripcion: "Gestión y consultas de información",
      icono: Database,
      habilidades: [
        { nombre: "MySQL", icono: obtenerLogo("SiMysql", Database), color: "#4479A1" },
        { nombre: "SQL Server", icono: obtenerLogo("SiMicrosoftsqlserver", Database), color: "#CC2927" },
        { nombre: "SQL", icono: Database, color: "#D9A9BD" },
      ],
    },
    {
      nombre: "Móvil e IoT",
      codigo: "04",
      descripcion: "Aplicaciones móviles y sistemas electrónicos",
      icono: Monitor,
      habilidades: [
        { nombre: "Flutter", icono: obtenerLogo("SiFlutter", Monitor), color: "#54C5F8" },
        { nombre: "Dart", icono: obtenerLogo("SiDart", Code2), color: "#0175C2" },
        { nombre: "Arduino", icono: obtenerLogo("SiArduino", Settings), color: "#00979D" },
      ],
    },
    {
      nombre: "Redes y soporte",
      codigo: "05",
      descripcion: "Infraestructura, conectividad y mantenimiento",
      icono: Network,
      habilidades: [
        { nombre: "Cisco", icono: obtenerLogo("SiCisco", Router), color: "#049FD9" },
        { nombre: "Direccionamiento IP", icono: Router, color: "#D9A9BD" },
        { nombre: "Topologías de red", icono: Network, color: "#91A9D5" },
        { nombre: "Cableado", icono: Cable, color: "#D9A9BD" },
        { nombre: "Mantenimiento", icono: Wrench, color: "#91A9D5" },
        { nombre: "Instalación de Windows", icono: Monitor, color: "#0078D4" },
      ],
    },
    {
      nombre: "Diseño y herramientas",
      codigo: "06",
      descripcion: "Diseño de interfaces y herramientas de desarrollo",
      icono: Settings,
      habilidades: [
        { nombre: "Figma", icono: obtenerLogo("SiFigma"), color: "#F24E1E" },
        { nombre: "Git", icono: obtenerLogo("SiGit"), color: "#F05032" },
        { nombre: "GitHub", icono: obtenerLogo("SiGithub"), color: "#F4EDF2" },
        { nombre: "NetBeans", icono: Terminal, color: "#1B6AC6" },
      ],
    },
  ];

  const tecnologiasEnAprendizaje = [
    { nombre: "React", icono: obtenerLogo("SiReact"), color: "#61DAFB" },
    { nombre: "Angular", icono: obtenerLogo("SiAngular"), color: "#DD0031" },
  ];

  const categoriasDisponibles = [
    "Todas",
    ...categorias.map((categoria) => categoria.nombre),
  ];

  const categoriasFiltradas =
    categoriaActiva === "Todas"
      ? categorias
      : categorias.filter(
          (categoria) => categoria.nombre === categoriaActiva
        );

  return (
    <section className="habilidades seccion" id="habilidades">
      <div className="habilidades-encabezado">
        <span className="seccion-etiqueta">
          <span className="codigo-indicador">{"<"}</span>
          MI STACK TECNOLÓGICO
          <span className="codigo-indicador">{"/>"}</span>
        </span>
        <h2>
          Habilidades y <span>tecnologías.</span>
        </h2>
        <p>
          Un conjunto de herramientas y conocimientos que forman parte
          de mi camino en la ingeniería de sistemas.
        </p>
        <div className="codigo-comentario">
          {"// "} tecnologías, lógica y creatividad.
        </div>
      </div>
      <div className="habilidades-filtros">
        {categoriasDisponibles.map((categoria) => (
          <button
            key={categoria}
            className={
              categoriaActiva === categoria
                ? "filtro-habilidad activo"
                : "filtro-habilidad"
            }
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoriaActiva === categoria && (
              <span className="filtro-punto" />
            )}
            {categoria}
          </button>
        ))}
      </div>
      <div className="habilidades-grid">
        {categoriasFiltradas.map((categoria, index) => {
          const Icono = categoria.icono;
          return (
            <article
              className="habilidad-card"
              key={categoria.nombre}
              style={{ "--card-index": index }}
            >
              <div className="habilidad-card-superior">
                <div className="habilidad-categoria-icono">
                  <Icono size={19} />
                </div>
                <span className="habilidad-numero">
                  {categoria.codigo}
                  <span> / 06</span>
                </span>
              </div>
              <h3>{categoria.nombre}</h3>
              <p className="habilidad-descripcion">
                {categoria.descripcion}
              </p>
              <div className="habilidad-divider" />
              <div className="habilidad-tecnologias">
                {categoria.habilidades.map((habilidad) => {
                  const IconoTecnologia = habilidad.icono;
                  return (
                    <div
                      className="tecnologia-item"
                      key={habilidad.nombre}
                      title={habilidad.nombre}
                    >
                      <div className="tecnologia-logo">
                        <IconoTecnologia
                          style={{ color: habilidad.color }}
                          size={25}
                        />
                      </div>
                      <span>{habilidad.nombre}</span>
                    </div>
                  );
                })}
              </div>
              <span className="card-decoracion">
                {"</>"}
              </span>
            </article>
          );
        })}
      </div>
      <div className="habilidades-aprendizaje">
        <div className="aprendizaje-icono">
          <Sparkles size={21} />
        </div>
        <div className="aprendizaje-contenido">
          <span className="aprendizaje-etiqueta">
            // EN CONSTANTE EVOLUCIÓN
          </span>
          <h3>Actualmente aprendiendo</h3>
          <p>
            Explorando nuevas tecnologías para ampliar mis conocimientos
            en desarrollo web y fortalecer mis habilidades.
          </p>
          <div className="aprendizaje-tecnologias">
            {tecnologiasEnAprendizaje.map((tecnologia) => {
              const Icono = tecnologia.icono;
              return (
                <div
                  className="aprendizaje-tecnologia"
                  key={tecnologia.nombre}
                >
                  <Icono
                    size={21}
                    style={{ color: tecnologia.color }}
                  />
                  <span>{tecnologia.nombre}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="habilidades-pie">
        <span>const</span> aprendizaje = <span>true</span>;
        <span className="pie-corazon"> ♥ </span>
      </div>
    </section>
  );
}

export default Habilidades;
