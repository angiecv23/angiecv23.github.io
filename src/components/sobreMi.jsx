
import { useState } from "react";
import {
  ChevronRight,
  GraduationCap,
  Download,
  Code2,
  Monitor,
  Network,
  Wrench,
  Trophy,
} from "lucide-react";

import foto1 from "../assets/angie/angie1.png";
import foto2 from "../assets/angie/angie2.png";
import foto3 from "../assets/angie/angie3.png";
import "./sobreMi.css";

function SobreMi() {
  const [fotoActiva, setFotoActiva] = useState(0);

  const fotografias = [
    {
      imagen: foto1,
      descripcion: "Angelina - fotografía profesional",
    },
    {
      imagen: foto2,
      descripcion: "Angelina - retrato personal",
    },
    {
      imagen: foto3,
      descripcion: "Angelina - fotografía personal",
    },
  ];

  const siguienteFoto = () => {
    setFotoActiva((actual) => (actual + 1) % fotografias.length);
  };

  const intereses = [
    {
      icono: <Code2 />,
      titulo: "Desarrollo de software",
      descripcion: "Programación y creación de soluciones digitales.",
      clase: "interes-menta",
    },
    {
      icono: <Monitor />,
      titulo: "Desarrollo web",
      descripcion: "Aplicaciones, interfaces y experiencias digitales.",
      clase: "interes-azul",
    },
    {
      icono: <Network />,
      titulo: "Redes y tecnología",
      descripcion: "Conectividad, infraestructura y comunicaciones.",
      clase: "interes-rosa",
    },
    {
      icono: <Wrench />,
      titulo: "Soporte informático",
      descripcion: "Diagnóstico y solución de problemas técnicos.",
      clase: "interes-dorado",
    },
  ];

  return (
    <section className="sobre-mi seccion" id="sobre-mi">

      <div className="sobre-mi-encabezado">
        <span className="seccion-etiqueta">
          UN POCO SOBRE MÍ
        </span>

        <h2>
          Más allá del <span>código.</span>
        </h2>

        <p>
          Conoce a la persona detrás de los proyectos.
        </p>
      </div>

      <div className="sobre-mi-layout">

        {/* Carrusel de fotografías */}

        <div className="carrusel-fotos">

          <div className="fotos-apiladas">
            {fotografias.map((foto, indice) => {
              const posicion =
                (indice - fotoActiva + fotografias.length) %
                fotografias.length;

              return (
                <button
                  key={foto.imagen}
                  className={`foto-apilada posicion-${posicion}`}
                  onClick={siguienteFoto}
                  aria-label="Mostrar siguiente fotografía"
                  tabIndex={posicion === 0 ? 0 : -1}
                  aria-hidden={posicion !== 0}
                >
                  <img
                    src={foto.imagen}
                    alt={foto.descripcion}
                  />
                </button>
              );
            })}
          </div>

          <div className="carrusel-controles">
            <span className="carrusel-contador">
              {String(fotoActiva + 1).padStart(2, "0")} /{" "}
              {String(fotografias.length).padStart(2, "0")}
            </span>

            <button
              className="carrusel-siguiente"
              onClick={siguienteFoto}
              aria-label="Ver siguiente fotografía"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="carrusel-puntos">
            {fotografias.map((foto, indice) => (
              <button
                key={foto.imagen}
                className={
                  fotoActiva === indice ? "punto activo" : "punto"
                }
                onClick={() => setFotoActiva(indice)}
                aria-label={`Ver fotografía ${indice + 1}`}
                aria-current={fotoActiva === indice ? "true" : undefined}
              />
            ))}
          </div>

        </div>

        {/* Formación y presentación */}

        <div className="perfil-destacado">

          <div className="perfil-formacion">

            <div className="formacion-icono">
              <GraduationCap />
            </div>

            <span className="formacion-etiqueta">
              MI FORMACIÓN
            </span>

            <h3>
              Ingeniería de Sistemas Computacionales
            </h3>

            <p>
              Universidad Privada del Norte
            </p>

            <div className="formacion-ciclo">
              <strong>07</strong>

              <span>
                <b>VII ciclo</b>
                <small>En formación universitaria</small>
              </span>
            </div>

            <div className="formacion-avance">

              <div className="avance-info">
                <span>Avance académico</span>
                <strong>70%</strong>
              </div>

              <div
                className="formacion-progreso"
                role="progressbar"
                aria-label="Avance académico estimado"
                aria-valuenow="70"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span></span>
              </div>

            </div>

            <div className="formacion-periodo">
              <span>2023</span>
              <span className="periodo-linea"></span>
              <span>Actualidad</span>
            </div>

          </div>

          <div className="perfil-texto">
            <span className="perfil-etiqueta">
              SOBRE MÍ
            </span>

            <h3>
              Un poco sobre <span>mí</span>
            </h3>

            <p>
              Soy estudiante de séptimo ciclo de Ingeniería de
              Sistemas Computacionales en la Universidad Privada
              del Norte. Me considero una persona curiosa,
              perseverante y comprometida con mi aprendizaje.
            </p>

            <p>
              Disfruto explorar nuevas ideas, aprender por mi
              cuenta, resolver problemas y colaborar en equipo.
              Me motiva convertir mis conocimientos en soluciones
              útiles y seguir desarrollándome profesionalmente.
            </p>

            <div className="perfil-rasgos">
              <span>Curiosidad</span>
              <span>Creatividad</span>
              <span>Perseverancia</span>
              <span>Aprendizaje continuo</span>
              <span>Compromiso</span>
            </div>

            <a
              href="/documentos/CV_Angelina_Jolie_Casas_Vargas.pdf"
              download="CV_Angelina_Jolie_Casas_Vargas.pdf"
              className="sobre-mi-cv"
            >
              <span>
                <small>¿Quieres conocer más sobre mí?</small>
                <strong>Descarga mi currículum</strong>
              </span>

              <Download size={21} />
            </a>
          </div>
        </div>
      </div>

      {/* Áreas de interés */}
      <div className="sobre-mi-extra">
        <span className="seccion-etiqueta">
            LO QUE ME INTERESA
        </span>
        <div className="intereses-seccion">
          <div className="intereses-grid">

            {intereses.map((interes) => (
              <div
                className={`interes-item ${interes.clase}`}
                key={interes.titulo}
              >
                <div className="interes-icono">
                  {interes.icono}
                </div>
                <h3>{interes.titulo}</h3>
                <p>{interes.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reconocimiento */}
        <span className="seccion-etiqueta">
            RECONOCIMIENTOS
        </span>
        <div className="reconocimiento-card">
          <div className="reconocimiento-icono">
            <Trophy />
          </div>

          <div className="reconocimiento-contenido">
            <h3>
              Premio de Bronce – KIWIE 2026
            </h3>
            <p>
              Reconocimiento por una propuesta de innovación:
              un pastillero electrónico con alertas programables
              y confirmación de toma.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default SobreMi;
