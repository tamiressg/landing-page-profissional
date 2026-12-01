import { pessoa, menu } from "../dados.js";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-interno">
        <a className="logo" href="#inicio">{pessoa.nome}</a>
        <nav aria-label="Menu principal">
          <ul className="menu">
            {menu.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
