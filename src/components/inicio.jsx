
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
  Cpu,
} from "lucide-react";

import foto1 from "../assets/angie/angie.png";
import "./inicio.css";

function Inicio() {
  const frase = "Soy Angelina Casas";

  const [textoEscrito, setTextoEscrito] = useState("");
  const seccionRef = useRef(null);
  const fotoRef = useRef(null);
  const temporizadorRef = useRef(null);
  const movimientoReducido = useReducedMotion();

  useEffect(() => {
    const escribirTexto = () => {
      clearInterval(temporizadorRef.current);

      let posicion = 0;
      setTextoEscrito("");

      if (movimientoReducido) {
        setTextoEscrito(frase);
        return;
      }

      temporizadorRef.current = setInterval(() => {
        posicion++;
        setTextoEscrito(frase.slice(0, posicion));

        if (posicion >= frase.length) {
          clearInterval(temporizadorRef.current);
        }
      }, 90);
    };

    escribirTexto();

    window.addEventListener("reiniciar-inicio", escribirTexto);

    return () => {
      clearInterval(temporizadorRef.current);
      window.removeEventListener("reiniciar-inicio", escribirTexto);
    };
  }, [movimientoReducido]);

  const moverLuz = (event) => {
    if (movimientoReducido || !seccionRef.current) return;

    const rect = seccionRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    seccionRef.current.style.setProperty("--mouse-x", `${x}px`);
    seccionRef.current.style.setProperty("--mouse-y", `${y}px`);
    seccionRef.current.style.setProperty("--luz-opacidad", "1");
  };

  const ocultarLuz = () => {
    if (!seccionRef.current) return;

    seccionRef.current.style.setProperty("--luz-opacidad", "0");
  };

  const moverFotografia = (event) => {
    if (movimientoReducido || !fotoRef.current) return;

    const rect = fotoRef.current.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotacionY = (x - 0.5) * 12;
    const rotacionX = (0.5 - y) * 12;

    fotoRef.current.style.setProperty("--rotate-x", `${rotacionX}deg`);
    fotoRef.current.style.setProperty("--rotate-y", `${rotacionY}deg`);
  };

  const reiniciarFotografia = () => {
    if (!fotoRef.current) return;

    fotoRef.current.style.setProperty("--rotate-x", "0deg");
    fotoRef.current.style.setProperty("--rotate-y", "0deg");
  };

  const entrada = {
    oculto: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut" },
    },
  };

  return (
    <section
      className="inicio"
      id="inicio"
      ref={seccionRef}
      onPointerMove={moverLuz}
      onPointerLeave={ocultarLuz}
    >
      <div className="inicio-luz inicio-luz-rosa" />
      <div className="inicio-luz inicio-luz-azul" />

      <div className="inicio-contenido">
        <motion.span
          className="inicio-etiqueta"
          variants={entrada}
          initial="oculto"
          animate="visible"
        >
          <span className="etiqueta-indicador" />
          Hola, bienvenida/o a mi portafolio
          <Sparkles size={14} />
        </motion.span>

        <motion.h1
          className="titulo-animado"
          variants={entrada}
          initial="oculto"
          animate="visible"
          transition={{ delay: 0.12 }}
        >
          {textoEscrito}
          <span className="cursor-escritura">|</span>
        </motion.h1>

        <motion.h2
          variants={entrada}
          initial="oculto"
          animate="visible"
          transition={{ delay: 0.25 }}
        >
          Estudiante de Ingeniería de Sistemas Computacionales
        </motion.h2>

        <motion.p
          variants={entrada}
          initial="oculto"
          animate="visible"
          transition={{ delay: 0.38 }}
        >
          Me interesa el desarrollo de software, la tecnología y el
          soporte informático. Me gusta aprender constantemente,
          resolver problemas y desarrollar soluciones que aporten valor.
        </motion.p>

        <motion.div
          className="inicio-botones"
          variants={entrada}
          initial="oculto"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <a href="#proyectos" className="boton-principal">
            Ver mis proyectos
            <ArrowUpRight size={17} />
          </a>

          <a href="#contacto" className="boton-secundario">
            Contactarme
          </a>
        </motion.div>

        <motion.div
          className="inicio-redes"
          variants={entrada}
          initial="oculto"
          animate="visible"
          transition={{ delay: 0.62 }}
        >
          <a
            href="https://github.com/angiecv23"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar GitHub"
          >
            GitHub <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/angelinacv"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar LinkedIn"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="inicio-foto"
        initial={movimientoReducido ? false : { opacity: 0, x: 35, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        onPointerMove={moverFotografia}
        onPointerLeave={reiniciarFotografia}
      >
        <div className="foto-decoracion foto-decoracion-uno" />
        <div className="foto-decoracion foto-decoracion-dos" />

        <div className="foto-marco" ref={fotoRef}>
          <div className="foto-imagen-contenedor">
            <img
              src={foto1}
              alt="Fotografía profesional de Angelina Casas"
              className="foto-personal"
              fetchPriority="high"
            />

            <div className="foto-reflejo" />
            <div className="foto-superposicion" />
          </div>

          <div className="foto-pie">
            <div>
              <span>CONOCE MI PERFIL</span>
              <strong>Angelina Casas</strong>
            </div>
            <span className="foto-punto-activo" />
          </div>
        </div>

        <motion.div
          className="foto-etiqueta etiqueta-react"
          animate={movimientoReducido ? {} : { y: [0, -9, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Code2 size={16} />
          <span>Desarrollo web</span>
        </motion.div>

        <motion.div
          className="foto-etiqueta etiqueta-iot"
          animate={movimientoReducido ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Cpu size={16} />
          <span>IoT & Tecnología</span>
        </motion.div>

        <span className="foto-destello">✦</span>
      </motion.div>

      <motion.a
        href="#sobre-mi"
        className="inicio-deslizar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <motion.span
          animate={movimientoReducido ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={17} />
        </motion.span>
        Conoce más sobre mí
      </motion.a>
    </section>
  );
}

export default Inicio;
