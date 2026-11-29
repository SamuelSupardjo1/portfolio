// Setiap skill tampil sebagai kartu ID di section Toolkit.
// - icon: nama ikon dari simple-icons (https://simpleicons.org), mis. "siReact";
//   "/logos/<file>.svg" untuk logo resmi berwarna yang disimpan di public/logos/;
//   "custom:<nama>" untuk ikon buatan sendiri di components/SkillCards.tsx (untuk teknik tanpa logo merek); kosongkan = inisial.
export const skills = [
  {
    group: "Engineering",
    items: [
      { name: "React.js", icon: "siReact" },
      { name: "Node.js", icon: "siNodedotjs" },
      { name: "Express.js", icon: "siExpress" },
      { name: "PostgreSQL", icon: "siPostgresql" },
      { name: "Tailwind CSS", icon: "siTailwindcss" },
      { name: "Python", icon: "siPython" },
      { name: "Git & GitHub", icon: "siGithub" },
      { name: "Bruno", icon: "siBruno" },
    ],
  },
  {
    group: "AI & data",
    items: [
      { name: "RAG pipelines", icon: "custom:rag" },
      { name: "ChromaDB", icon: "/logos/chroma.svg" }, // official logo from github.com/chroma-core/chroma
      { name: "BM25", icon: "custom:ranking" },
      { name: "Ollama", icon: "siOllama" },
      { name: "T5 (NLP)", icon: "siGoogle" },
    ],
  },
];
