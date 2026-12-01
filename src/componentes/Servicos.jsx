import { servicos } from "../dados.js";

export default function Servicos() {
  return (
    <section id="servicos" className="secao secao-alt">
      <div className="container">
        <h2>Serviços</h2>
        <ul className="grade">
          {servicos.map((s) => (
            <li key={s.id} className="cartao">
              <h3>{s.nome}</h3>
              <p>{s.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
