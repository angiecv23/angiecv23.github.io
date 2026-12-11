import Navbar from "./components/navbar";
import Inicio from "./components/inicio";
import SobreMi from "./components/sobreMi";
import Habilidades from "./components/habilidades";
import Proyectos from "./components/proyectos";
import Contacto from "./components/contacto";
import "./index.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Inicio />
        <SobreMi />
        <Habilidades />
        <Proyectos />
        <Contacto />
      </main>
    </>
  );
}

export default App;
