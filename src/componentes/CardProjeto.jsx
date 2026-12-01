export default function CardProjeto({ projeto }) {
  const { nome, descricao, tecnologias, imagem, imagemAlt, github, online } = projeto;
  return (
    <article className="cartao projeto">
      <img src={imagem} alt={imagemAlt} />
      <div className="projeto-corpo">
        <h3>{nome}</h3>
        <p>{descricao}</p>
        <ul className="etiquetas">
          {tecnologias.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="botoes">
          <a className="botao botao-pequeno" href={github} target="_blank" rel="noreferrer">Código no GitHub</a>
          {online && (
            <a className="botao botao-pequeno botao-claro" href={online} target="_blank" rel="noreferrer">Versão online</a>
          )}
        </div>
      </div>
    </article>
  );
}
