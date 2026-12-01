import { projetos } from "../dados.js";
import CardProjeto from "./CardProjeto.jsx";

export default function Projetos() {
  return (
    <section id="projetos" className="secao secao-alt">
      <div className="container">
        <h2>Projetos</h2>
        <div className="grade grade-projetos">
          {projetos.map((p) => (
            <CardProjeto key={p.id} projeto={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
