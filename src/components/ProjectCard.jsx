function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <h3>{project.nombre}</h3>
      <p>{project.descripcion}</p>
      <small>
        Área: {project.area} | Estado: {project.estado} | Impacto:{" "}
        {project.impacto}
      </small>
    </div>
  );
}

export default ProjectCard;
