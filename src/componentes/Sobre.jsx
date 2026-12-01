import { pessoa } from "../dados.js";

export default function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container texto-estreito">
        <h2>Sobre mim</h2>
        <p>{pessoa.sobre}</p>
      </div>
    </section>
  );
}
