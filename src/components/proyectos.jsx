
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  ArrowUpRight,
  Award,
  CalendarDays,
  Trophy,
} from "lucide-react";

import dnaida1 from "../assets/dnaida/dnaida1.png";
import dnaida2 from "../assets/dnaida/dnaida2.png";
import dnaida3 from "../assets/dnaida/dnaida3.png";
import dnaida4 from "../assets/dnaida/dnaida4.png";
import dnaida5 from "../assets/dnaida/dnaida5.png";
import dnaida6 from "../assets/dnaida/dnaida6.png";
import dnaida7 from "../assets/dnaida/dnaida7.png";
import dnaida8 from "../assets/dnaida/dnaida8.png";

import emprendedor1 from "../assets/emprendedor/emprendedor1.png";
import emprendedor2 from "../assets/emprendedor/emprendedor2.png";
import emprendedor3 from "../assets/emprendedor/emprendedor3.png";
import color1 from "../assets/emprendedor/color1.png";
import color2 from "../assets/emprendedor/color2.png";
import color3 from "../assets/emprendedor/color3.png";
import color4 from "../assets/emprendedor/color4.png";
import color5 from "../assets/emprendedor/color5.png";

import make1 from "../assets/makeuplover/make1.png";
import make2 from "../assets/makeuplover/make2.png";
import make3 from "../assets/makeuplover/make3.png";
import make4 from "../assets/makeuplover/make4.png";

import pastillero1 from "../assets/pastillero/pastillero1.jpeg";
import pastillero2 from "../assets/pastillero/pastillero2.jpeg";
import certificado1 from "../assets/pastillero/certificado1.jpeg";
import certificado2 from "../assets/pastillero/certificado2.jpg";

import "./proyectos.css";

const proyectos = [
  {
    id: 1,
    nombre: "D'NAIDA",
    categoria: "Desarrollo web",
    tipo: "WEB",
    descripcion:
      "Plataforma web para una tienda de ropa, desarrollada para apoyar la gestión de productos y las operaciones del negocio.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagenes: [
      dnaida1,
      dnaida2,
      dnaida3,
      dnaida4,
      dnaida5,
      dnaida6,
      dnaida7,
      dnaida8,
    ],
  },
  {
    id: 2,
    nombre: "MakeupLover",
    categoria: "Comercio electrónico",
    tipo: "WEB",
    descripcion:
      "Tienda online de maquillaje que permite explorar productos y conocer una propuesta de experiencia de compra digital.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagenes: [make1, make2, make3, make4],
  },
  {
    id: 3,
    nombre: "Emprendedor Estudiantil",
    categoria: "Accesibilidad digital",
    tipo: "ACCESIBILIDAD",
    descripcion:
      "Sitio web dirigido a estudiantes con diferentes tipos de daltonismo, con una propuesta enfocada en facilitar la identificación de colores.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagenes: [
      emprendedor1,
      emprendedor2,
      emprendedor3,
      color1,
      color2,
      color3,
      color4,
      color5,
    ],
  },
  {
    id: 4,
    nombre: "Pastillero inteligente",
    categoria: "Internet de las cosas",
    tipo: "IoT",
    descripcion:
      "Dispensador electrónico de medicamentos con alertas programables y confirmación de toma. La invención recibió el Bronze Prize en KIWIE 2026.",
    tecnologias: ["IoT", "Electrónica", "Programación"],
    imagenes: [pastillero1, pastillero2, certificado1],
    destacado: true,
  },
];

const reconocimiento = {
  nombre: "Korea International Women's Invention Exposition",
  premio: "Bronze Prize",
  fecha: "18 de julio de 2026",
  lugar: "Corea del Sur",
  invencion:
    "Electronic pillbox dispenser with programmable alert and dose confirmation",
};

function Proyectos() {
  const [proyectoActivo, setProyectoActivo] = useState(null);
  const [imagenActual, setImagenActual] = useState(0);
  const [mostrarCertificado, setMostrarCertificado] = useState(false);

  const abrirGaleria = (proyecto) => {
    setProyectoActivo(proyecto);
    setImagenActual(0);
  };

  const cerrarGaleria = () => {
    setProyectoActivo(null);
    setImagenActual(0);
  };

  const siguienteImagen = () => {
    if (!proyectoActivo) return;

    setImagenActual((actual) =>
      (actual + 1) % proyectoActivo.imagenes.length
    );
  };

  const anteriorImagen = () => {
    if (!proyectoActivo) return;

    setImagenActual((actual) =>
      (actual - 1 + proyectoActivo.imagenes.length) %
      proyectoActivo.imagenes.length
    );
  };

  // Permite cerrar la galería con la tecla Escape.
  useEffect(() => {
    const manejarTeclado = (event) => {
      if (event.key === "Escape") {
        cerrarGaleria();
        setMostrarCertificado(false);
      }

      if (proyectoActivo && event.key === "ArrowRight") {
        siguienteImagen();
      }

      if (proyectoActivo && event.key === "ArrowLeft") {
        anteriorImagen();
      }
    };

    window.addEventListener("keydown", manejarTeclado);

    return () => {
      window.removeEventListener("keydown", manejarTeclado);
    };
  }, [proyectoActivo]);

  // Evita que la página del fondo se desplace con la galería abierta.
  useEffect(() => {
    document.body.style.overflow =
      proyectoActivo || mostrarCertificado ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [proyectoActivo, mostrarCertificado]);

  return (
    <section className="proyectos-seccion" id="proyectos">
      <div className="proyectos-contenedor">

        {/* ENCABEZADO */}
        <motion.header
          className="proyectos-encabezado"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="proyectos-etiqueta">
            <span className="etiqueta-punto"></span>
            Mi trabajo
          </span>

          <h2>
            Proyectos que he <span>desarrollado.</span>
          </h2>

          <p>
            Una selección de proyectos académicos y personales en los que
            he puesto en práctica mis conocimientos, creatividad y ganas
            de seguir aprendiendo.
          </p>
        </motion.header>

        {/* TARJETAS DE PROYECTOS */}
        <div className="proyectos-grid">
          {proyectos.map((proyecto, index) => (
            <motion.article
              className={`proyecto-card ${
                proyecto.destacado ? "proyecto-destacado" : ""
              }`}
              key={proyecto.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: "easeOut",
              }}
            >
              <div className="proyecto-imagen">
                <img
                  src={proyecto.imagenes[0]}
                  alt={`Vista previa de ${proyecto.nombre}`}
                  loading="lazy"
                />

                <span className="proyecto-tipo">
                  {proyecto.tipo}
                </span>

                {proyecto.destacado && (
                  <span className="proyecto-premio">
                    <Trophy size={13} />
                    Bronze Prize · KIWIE
                  </span>
                )}

                <button
                  className="proyecto-ver-imagenes"
                  onClick={() => abrirGaleria(proyecto)}
                  aria-label={`Ver imágenes de ${proyecto.nombre}`}
                >
                  <Images size={16} />
                  Ver proyecto
                </button>
              </div>

              <div className="proyecto-info">
                <span className="proyecto-categoria">
                  {proyecto.categoria}
                </span>

                <h3>{proyecto.nombre}</h3>

                <p>{proyecto.descripcion}</p>

                <div className="proyecto-tecnologias">
                  {proyecto.tecnologias.map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>

                <button
                  className="proyecto-enlace"
                  onClick={() => abrirGaleria(proyecto)}
                >
                  Explorar galería
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* RECONOCIMIENTO INTERNACIONAL */}
        <motion.section
          className="reconocimiento-kiwie"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="reconocimiento-contenido">
            <div className="reconocimiento-texto">
              <span className="reconocimiento-etiqueta">
                <Award size={16} />
                Reconocimiento internacional
              </span>

              <h3>
                Una invención reconocida <span>internacionalmente.</span>
              </h3>

              <div className="reconocimiento-medalla">
                <div className="medalla-icono">
                  <Trophy size={27} />
                </div>

                <div>
                  <strong>Bronze Prize</strong>
                  <span>
                    Korea International Women's Invention Exposition
                  </span>
                </div>
              </div>

              <p>
                El pastillero inteligente, desarrollado en equipo,
                obtuvo la Medalla de Bronce en la Korea International
                Women's Invention Exposition (KIWIE) 2026, realizada
                en Corea del Sur.
              </p>

              <div className="reconocimiento-invencion">
                <span>INVENCION RECONOCIDA</span>
                <p>{reconocimiento.invencion}</p>
              </div>

              <div className="reconocimiento-datos">
                <div>
                  <CalendarDays size={16} />
                  <span>{reconocimiento.fecha}</span>
                </div>

                <div>
                  <Award size={16} />
                  <span>{reconocimiento.lugar}</span>
                </div>
              </div>

              <button
                className="reconocimiento-boton"
                onClick={() => setMostrarCertificado(true)}
              >
                Ver certificado
                <ArrowUpRight size={17} />
              </button>
            </div>

            <motion.button
              className="reconocimiento-certificado"
              onClick={() => setMostrarCertificado(true)}
              whileHover={{ y: -6, rotate: -1 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Ampliar certificado de KIWIE"
            >
              <div className="certificado-marco">
                <img
                  src={certificado2}
                  alt="Certificado Bronze Prize de KIWIE 2026"
                  loading="lazy"
                />
              </div>

              <span className="certificado-pie">
                <Images size={14} />
                Ver certificado completo
              </span>
            </motion.button>
          </div>
        </motion.section>

        {/* PIE */}
        <div className="proyectos-pie">
          <span className="pie-decoracion">{"<code>"}</span>
          <p>Siempre aprendiendo, creando y construyendo nuevas ideas.</p>
          <span className="pie-decoracion">{"</code>"}</span>
        </div>
      </div>

      {/* MODAL DE GALERÍA DE PROYECTOS */}
      <AnimatePresence>
        {proyectoActivo && (
          <motion.div
            className="galeria-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrarGaleria}
          >
            <motion.div
              className="galeria-modal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`Galería de ${proyectoActivo.nombre}`}
            >
              <div className="galeria-cabecera">
                <div>
                  <span>{proyectoActivo.tipo}</span>
                  <h3>{proyectoActivo.nombre}</h3>
                </div>

                <button
                  className="galeria-cerrar"
                  onClick={cerrarGaleria}
                  aria-label="Cerrar galería"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="galeria-imagen-contenedor">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${proyectoActivo.id}-${imagenActual}`}
                    src={proyectoActivo.imagenes[imagenActual]}
                    alt={`${proyectoActivo.nombre}, imagen ${imagenActual + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                  />
                </AnimatePresence>

                {proyectoActivo.imagenes.length > 1 && (
                  <>
                    <button
                      className="galeria-flecha galeria-anterior"
                      onClick={anteriorImagen}
                      aria-label="Imagen anterior"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <button
                      className="galeria-flecha galeria-siguiente"
                      onClick={siguienteImagen}
                      aria-label="Imagen siguiente"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              <div className="galeria-pie">
                <span className="galeria-contador">
                  {String(imagenActual + 1).padStart(2, "0")} /{" "}
                  {String(proyectoActivo.imagenes.length).padStart(2, "0")}
                </span>

                <div className="galeria-miniaturas">
                  {proyectoActivo.imagenes.map((imagen, index) => (
                    <button
                      key={imagen}
                      className={
                        imagenActual === index ? "miniatura-activa" : ""
                      }
                      onClick={() => setImagenActual(index)}
                      aria-label={`Ver imagen ${index + 1}`}
                      aria-current={
                        imagenActual === index ? "true" : undefined
                      }
                    >
                      <img src={imagen} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>

              <p className="galeria-ayuda">
                Usa las flechas o selecciona una miniatura para explorar.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL DEL CERTIFICADO */}
      <AnimatePresence>
        {mostrarCertificado && (
          <motion.div
            className="galeria-overlay certificado-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMostrarCertificado(false)}
          >
            <motion.div
              className="certificado-modal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Certificado de KIWIE 2026"
            >
              <button
                className="galeria-cerrar certificado-cerrar"
                onClick={() => setMostrarCertificado(false)}
                aria-label="Cerrar certificado"
              >
                <X size={21} />
              </button>

              <img
                src={certificado2}
                alt="Certificado oficial Bronze Prize, KIWIE 2026"
              />

              <span>Bronze Prize · KIWIE 2026</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Proyectos;
