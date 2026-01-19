function Home() {
  return (
    <section className="container">
      <h2>¿Qué son los proyectos tecnológicos?</h2>
      <p>
        Son iniciativas que aplican tecnología para resolver problemas reales
        en áreas como software, inteligencia artificial, redes, seguridad e IoT,
        contribuyendo al desarrollo académico y social.
      </p>

      <h2>Tecnologías utilizadas</h2>
      <div className="tech-grid">
        <div className="tech-card">⚛️ React</div>
        <div className="tech-card">🔥 Firebase Hosting</div>
        <div className="tech-card">🤖 Inteligencia Artificial</div>
      </div>

      <a className="btn" href="#catalogo">
        Explorar catálogo de proyectos
      </a>
    </section>
  );
}

export default Home;
