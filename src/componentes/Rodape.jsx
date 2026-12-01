import { pessoa } from "../dados.js";

export default function Rodape() {
  return (
    <footer className="rodape">
      <p>{pessoa.nome} · {pessoa.cidade} · {pessoa.ano}</p>
    </footer>
  );
}
