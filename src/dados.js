export const pessoa = {
  nome: "Tamires Graziele de Morais Oliveira",
  titulo: "Técnico em Informática",
  frase: "Cuido de computadores e redes: formatação, manutenção, configuração de roteadores e switches e montagem de cabos ethernet.",
  sobre:
    "Sou estudante do Técnico Integrado em Informática no IFRN, Campus Pau dos Ferros, e estagiária na Brisanet. No dia a dia, faço formatação e configuração de computadores, instalação e configuração de roteadores e switches e montagem de cabos ethernet. Meu objetivo é continuar crescendo na área de redes e suporte técnico.",
  ano: 2026,
  foto: "/tamires1ft.png",
  fotoAlt: "foto/print de tamires em evento do ifrn",
};

export const menu = [
  { id: 1, texto: "Sobre", href: "#sobre" },
  { id: 2, texto: "Serviços", href: "#servicos" },
  { id: 3, texto: "Habilidades", href: "#habilidades" },
  { id: 4, texto: "Projetos", href: "#projetos" },
  { id: 5, texto: "Trajetória", href: "#trajetoria" },
  { id: 6, texto: "Contato", href: "#contato" },
];

export const servicos = [
  { id: 1, nome: "Formatação e configuração", descricao: "Formatação, instalação de sistema e programas e configuração de computadores." },
  { id: 2, nome: "Manutenção de computadores", descricao: "Limpeza, diagnóstico de problemas e troca de componentes." },
  { id: 3, nome: "Instalação de redes", descricao: "Instalação e configuração de roteadores e switches." },
  { id: 4, nome: "Cabos de rede", descricao: "Montagem e crimpagem de cabos ethernet." },
];

export const habilidades = [
  { id: 1, grupo: "Desenvolvimento", itens: ["HTML", "CSS", "JavaScript", "React"] },
  { id: 2, grupo: "Infraestrutura", itens: ["Configuração de roteadores", "Configuração de switches", "Cabos ethernet", "Formatação de computadores"] },
  { id: 3, grupo: "Ferramentas", itens: ["Git e GitHub", "VS Code", "Vercel"] },
  { id: 4, grupo: "Comportamentais", itens: ["Trabalho em equipe", "Comunicação", "Responsabilidade", "Vontade de aprender"] },
];

export const projetos = [
  {
    id: 1,
    nome: "Achados e Perdidos",
    descricao: "Sistema de Achados e Perdidos para utilização no campus.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/projeto1.png",
    imagemAlt: "Print da interface da página.",
    github: "https://github.com/tamiressg/achados-e-perdidos.git",
    online: "", 
  },
  {
    id: 2,
    nome: "Pesquisa de Cursos",
    descricao: "Sistema para pesquisar cursos disponíveis no campus e suas descrições.",
    tecnologias: ["React", "Vite", "CSS"],
    imagem: "/projeto2.png",
    imagemAlt: "Print da página inicial do projeto",
    github: "https://github.com/tamiressg/ifrn-cursos.git",
    online: "",
  },
  {
    id: 3,
    nome: "Jogo de Adivinhação",
    descricao: "Sistema com biblioteca que sorteia um número e o player tenta acerta-lo. Recebe dicas como quente, morno ou frio.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/projeto3.png",
    imagemAlt: "Jogo em andamento",
    github: "Projeto não subiu o GITHUB.",
    online: "",
  },
];

export const trajetoria = [
  { id: 1, periodo: "2024", titulo: "Entrada no curso", texto: "Comecei o Técnico Integrado em Informática no IFRN, Campus Pau dos Ferros." },
  { id: 2, periodo: "2025", titulo: "Primeiros projetos", texto: "Fiz meus primeiros sites com HTML e CSS. Formatei meus primeiros computadores." },
  { id: 3, periodo: "2026", titulo: "Projeto Integrador", texto: "Desenvolvi o Projeto Integrador em equipe." },
  { id: 4, periodo: "Próximos passos; 2027", titulo: "O Futuro", texto: "Conclusão do curso e início da minha jornada universitária." },
];

export const contatos = [
  { id: 1, nome: "E-mail", texto: "tamiresg16@gmail.com", href: "tamiresg16@gmail.com" },
  { id: 2, nome: "Lattes", texto: "https://busca-cv-lattes.cnpq.br/curriculo/1455408844090912", href: "https://busca-cv-lattes.cnpq.br/curriculo/1455408844090912" },
  { id: 3, nome: "GitHub", texto: "https://github.com/tamiressg", href: "https://github.com/tamiressg" },
];
