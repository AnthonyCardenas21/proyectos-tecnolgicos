import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ filtro }) {
  const filtrados = projects.filter(p =>
    filtro === "" || p.area === filtro
  );

  return (
    <div>
      {filtrados.map(p => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}
