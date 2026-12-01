import { contatos } from "../dados.js";

export default function Contato() {
  return (
    <section id="contato" className="secao secao-alt">
      <div className="container texto-estreito">
        <h2>Contato</h2>
        <ul className="lista-contato">
          {contatos.map((c) => (
            <li key={c.id}>
              <strong>{c.nome}: </strong>
              <a href={c.href} target={c.nome === "E-mail" ? undefined : "_blank"} rel="noreferrer">{c.texto}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
