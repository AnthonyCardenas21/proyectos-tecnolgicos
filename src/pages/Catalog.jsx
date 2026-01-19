import { useState } from "react";
import Filters from "../components/Filters";
import ProjectList from "../components/ProjectList";

function Catalog() {
  const [filtro, setFiltro] = useState("");

  return (
    <section id="catalogo" className="container">
      <h2>Catálogo de Proyectos</h2>
      <Filters setFiltro={setFiltro} />
      <ProjectList filtro={filtro} />
    </section>
  );
}

export default Catalog;
