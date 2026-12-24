import ragImage0 from "../../../assets/images/projects/rag-reranking/rag-reranking-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "RAG Reranking",
  theme: "dark",
  tags: ["python", "rag", "nlp", "llm"],
  videoBorder: false,
  source: "https://github.com/osmvision/rag-reranking",
  description:
    "Un projet d’étude basé sur les notebooks open source d’Adam Łucek (ALucek/rag-reranking), que j’ai repris dans un fork.<br/><br/>Une étude et une comparaison pratique des principaux modèles et architectures de reranking pour les pipelines RAG (Retrieval-Augmented Generation) en deux étapes.<br/><br/>Le projet explore comment les cross-encoders et les rerankers améliorent la qualité de la récupération avant d'envoyer le contexte à un LLM, avec des notes concrètes sur le compromis entre pertinence, latence et coût.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Une simple recherche vectorielle renvoie souvent des passages seulement vaguement pertinents. Un reranker en seconde étape réordonne les meilleurs candidats afin que le LLM reçoive le contexte le plus utile — ce qui améliore directement la qualité des réponses d'un système RAG.",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "Récupération en deux étapes : rappel dense puis reranking précis",
          "Cross-encoders vs récupération bi-encoder",
          "Compromis entre pertinence, latence et coût",
          "Évaluation des architectures de reranking populaires",
          "Développé en Python avec des outils NLP / LLM modernes",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ragImage0,
        alt: "Pipeline RAG à deux étapes avec reranking",
        caption: "Pipeline RAG à deux étapes avec reranking",
      },
    },
  ],
} as const satisfies ProjectContent;
