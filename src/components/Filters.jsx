export default function Filters({ setFiltro }) {
  return (
    <select onChange={e => setFiltro(e.target.value)}>
      <option value="">Todos</option>
      <option value="Software">Software</option>
      <option value="IA">IA</option>
      <option value="IoT">IoT</option>
      <option value="Web">Web</option>
      <option value="Redes">Redes</option>
      <option value="Seguridad">Seguridad</option>
    </select>
  );
}
