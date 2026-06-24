import cmaImage0 from "../../../assets/images/projects/cma-cgm/cma-cgm-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CMA CGM",
  theme: "dark",
  tags: ["python", "ml", "nlp"],
  videoBorder: false,
  description:
    "Stage IA / Machine Learning chez CMA CGM (Marseille). Conception de modèles de machine learning, traitement de données et intégration de solutions IA dans un contexte de logistique maritime internationale.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un stage de 14 semaines au sein de l'un des plus grands groupes mondiaux de transport et de logistique, sur du machine learning appliqué et de l'ingénierie de données dans des contraintes opérationnelles réelles.",
      },
    },
    {
      type: "list",
      props: {
        title: "Mes missions",
        items: [
          "Conception de modèles de machine learning",
          "Traitement de données et feature engineering",
          "Intégration de solutions IA dans les systèmes existants",
          "Travail sur des données textuelles et opérationnelles (NLP)",
          "Stack Python / Data Science",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cmaImage0,
        alt: "Pipeline de machine learning pour la logistique maritime",
        caption: "Pipeline ML · logistique maritime",
      },
    },
  ],
} as const satisfies ProjectContent;
