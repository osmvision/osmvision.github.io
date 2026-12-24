import image1 from "../../../assets/images/projects/cma-cgm/cma-cgm-1-fr.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CMA CGM",
  theme: "dark",
  tags: ["python", "llm", "rag", "nlp"],
  videoBorder: false,
  description:
    "Un stage de 14 semaines en IA / Machine Learning chez CMA CGM à Marseille, d’avril à juillet 2026. J’ai étudié comment les modèles de langage peuvent répondre à partir des documents d’une entreprise.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un modèle de langage sait beaucoup de choses en général, mais rien des documents d’une entreprise. Mon travail portait sur ce manque : trouver d’abord les bons passages, puis laisser le modèle rédiger la réponse.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Question, recherche, reranking, modèle de langage",
        caption: "Comment une question trouve sa réponse dans les documents",
      },
    },
    {
      type: "list",
      props: {
        title: "Ce que j’ai étudié",
        items: [
          "Graph RAG : trouver une réponse grâce aux liens entre documents",
          "Reranking : trier les résultats de recherche avant que le modèle ne les lise",
          "Petits modèles de langage : plus rapides et moins chers sur des tâches ciblées",
          "Transcription de la parole avec Whisper",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Ce que j’en retiens",
        text: "Un plus gros modèle n’est pas toujours la solution. Bien trier les résultats de recherche, ou confier une tâche ciblée à un petit modèle, peut compter davantage.",
      },
    },
  ],
} as const satisfies ProjectContent;
