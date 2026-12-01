import { habilidades } from "../dados.js";

export default function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <div className="container">
        <h2>Habilidades</h2>
        <div className="grade">
          {habilidades.map((g) => (
            <div key={g.id} className="cartao">
              <h3>{g.grupo}</h3>
              <ul className="etiquetas">
                {g.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
