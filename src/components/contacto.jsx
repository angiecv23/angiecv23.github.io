import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
  Download,
  FileText,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./contacto.css";

const correo = "angelinacasas2328@gmail.com";
const cvUrl = "/documentos/CV_Angelina_Jolie_Casas_Vargas.pdf";

const datosContacto = [
  {
    id: 1,
    icono: Mail,
    titulo: "Correo electrónico",
    valor: correo,
    descripcion: "Escríbeme directamente",
    enlace: `mailto:${correo}`,
    color: "rosa",
  },
  {
    id: 2,
    icono: Phone,
    titulo: "Teléfono",
    valor: "966 094 768",
    descripcion: "Hablemos directamente",
    enlace: "tel:+51966094768",
    color: "azul",
  },
  {
    id: 3,
    icono: FaLinkedin,
    titulo: "LinkedIn",
    valor: "linkedin.com/in/angelinacv",
    descripcion: "Conectemos profesionalmente",
    enlace: "https://www.linkedin.com/in/angelinacv",
    color: "dorado",
    externo: true,
  },
  {
    id: 4,
    icono: FaGithub,
    titulo: "GitHub",
    valor: "github.com/angiecv23",
    descripcion: "Explora mis proyectos",
    enlace: "https://github.com/angiecv23",
    color: "menta",
    externo: true,
  },
];

function Contacto() {
  const [copiado, setCopiado] = useState(false);

  const copiarCorreo = async () => {
    try {
      await navigator.clipboard.writeText(correo);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${correo}`;
    }
  };

  return (
    <section className="contacto-seccion" id="contacto">
      <div className="contacto-contenedor">
        <motion.header
          className="contacto-encabezado"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="contacto-etiqueta">
            <span className="contacto-punto" />
            CONTACTO
          </span>

          <h2>
            ¡Hablemos de <span>algo increíble!</span>
          </h2>

          <p>
            ¿Tienes una propuesta, una oportunidad o un proyecto en mente?
            Me encantará conectar contigo y conocer nuevas ideas.
          </p>
        </motion.header>

        <motion.div
          className="contacto-panel"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
        >
          <div className="contacto-informacion">
            <div className="contacto-panel-titulo">
              <span className="contacto-mini-etiqueta">
                <Sparkles size={14} />
                CONECTEMOS
              </span>

              <h3>
                Encuéntrame <span>por aquí</span>
              </h3>

              <p>
                Estoy abierta a oportunidades de prácticas preprofesionales,
                colaboración y nuevos proyectos.
              </p>
            </div>

            <div className="contacto-metodos">
              {datosContacto.map((dato, index) => {
                const Icono = dato.icono;

                return (
                  <motion.a
                    key={dato.id}
                    href={dato.enlace}
                    target={dato.externo ? "_blank" : undefined}
                    rel={dato.externo ? "noopener noreferrer" : undefined}
                    className={`contacto-metodo contacto-${dato.color}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="metodo-icono">
                      <Icono size={20} />
                    </div>

                    <div className="metodo-info">
                      <span>{dato.titulo}</span>
                      <strong>{dato.valor}</strong>
                      <small>{dato.descripcion}</small>
                    </div>

                    <ArrowUpRight className="metodo-flecha" size={17} />
                  </motion.a>
                );
              })}
            </div>

            <button
              type="button"
              className={`contacto-copiar ${copiado ? "copiado" : ""}`}
              onClick={copiarCorreo}
            >
              {copiado ? <Check size={16} /> : <Copy size={16} />}
              {copiado ? "¡Correo copiado!" : "Copiar dirección de correo"}
            </button>
          </div>

          <aside className="contacto-cv">
            <div className="cv-icono">
              <FileText size={30} strokeWidth={1.6} />
            </div>

            <span className="cv-etiqueta">CURRÍCULUM VITAE</span>

            <h3>Conoce más sobre mi perfil</h3>

            <p>
              Consulta mi formación académica, habilidades, proyectos y
              certificaciones en mi CV.
            </p>

            <a
              className="contacto-descargar"
              href={cvUrl}
              download="CV_Angelina_Jolie_Casas_Vargas.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={17} />
              Descargar mi CV
              <ArrowUpRight size={16} />
            </a>

            <span className="cv-formato">PDF · Documento actualizado</span>
          </aside>
        </motion.div>

        <motion.div
          className="contacto-final"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="contacto-final-icono">
            <Mail size={17} />
          </span>

          <p>
            Gracias por visitar mi portafolio.
            <span> ¡Espero que podamos conectar!</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contacto;
