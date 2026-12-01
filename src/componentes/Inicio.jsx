import { pessoa } from "../dados.js";

export default function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio-grade">
        <div>
          <h1>{pessoa.nome}</h1>
          <p className="titulo-prof">{pessoa.titulo}</p>
          <p className="frase">{pessoa.frase}</p>
          <div className="botoes">
            <a className="botao" href="#projetos">Ver projetos</a>
            <a className="botao botao-claro" href="#contato">Entrar em contato</a>
          </div>
        </div>
        <img className="foto" src={pessoa.foto} alt={pessoa.fotoAlt} />
      </div>
    </section>
  );
}
