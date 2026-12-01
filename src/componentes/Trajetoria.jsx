import { trajetoria } from "../dados.js";

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container texto-estreito">
        <h2>Trajetória</h2>
        <ol className="linha-tempo">
          {trajetoria.map((m) => (
            <li key={m.id}>
              <span className="periodo">{m.periodo}</span>
              <h3>{m.titulo}</h3>
              <p>{m.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
