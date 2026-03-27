// ─────────────────────────────────────────────────────────────
//  data/projects.ts
//
//  Edite este arquivo para adicionar / remover projetos.
//  Cada projeto pode ter:
//    - image:       URL da thumbnail
//    - liveUrl:     link para demo ao vivo (deixe "" se não houver)
//    - githubUrl:   link para o repositório no GitHub
//    - releasesUrl: link para os releases do projeto (opcional)
// ─────────────────────────────────────────────────────────────

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  releasesUrl?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Labs — Sistema de Agentes IA",
    description:
      "Sistema multi-agente em Java desenvolvido como laboratório acadêmico. Arquitetura de agentes especializados, interface de ações, plugins extensíveis e tratamento robusto de exceções customizadas.",
    image: "/labs-cover.png",
    stack: ["Java", "OOP", "Design Patterns", "Agentes IA", "Plugins"],
    liveUrl: "",
    githubUrl: "https://github.com/dddapx/Labs",
    releasesUrl: "https://github.com/dddapx/Labs/releases",
    featured: true,
  },
  {
    id: 2,
    title: "Biblioteca SI-FCI",
    description:
      "Plataforma digital open-source de acesso ao acervo de livros adotada pelo curso de Sistemas de Informação da Mackenzie. Integração via API com a base científica CrossRef (para artigos e PDFs), com sistema de busca, filtragem, ranking de leitura e analytics de acessos em tempo real construído com componentes React e renderização condicional.",
    image: "/biblioteca-cover.png",
    stack: ["Next.js", "React", "Crossref API"],
    liveUrl: "",
    githubUrl: "https://github.com/AcademyMackenzie/projeto-2-v2-balenciaga",
  },
];

export default projects;
