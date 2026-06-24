import cmaImage0 from "../../../assets/images/projects/cma-cgm/cma-cgm-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CMA CGM",
  theme: "dark",
  tags: ["python", "ml", "nlp"],
  videoBorder: false,
  description:
    "AI / Machine Learning internship at CMA CGM (Marseille). Designed machine learning models, handled data processing and integrated AI solutions within an international maritime logistics context.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A 14-week internship inside one of the world's largest shipping and logistics groups, applying machine learning and data engineering to real operational constraints.",
      },
    },
    {
      type: "list",
      props: {
        title: "What I worked on",
        items: [
          "Designing machine learning models",
          "Data processing and feature engineering",
          "Integrating AI solutions into existing systems",
          "Working on textual and operational data (NLP)",
          "Python data science stack",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cmaImage0,
        alt: "Machine learning pipeline for maritime logistics",
        caption: "ML pipeline · maritime logistics",
      },
    },
  ],
} as const satisfies ProjectContent;
