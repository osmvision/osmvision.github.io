import image1 from "../../../assets/images/projects/cma-cgm/cma-cgm-1-en.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CMA CGM",
  theme: "dark",
  tags: ["python", "llm", "rag", "nlp"],
  videoBorder: false,
  description:
    "A 14-week AI / Machine Learning internship at CMA CGM in Marseille, from April to July 2026. I studied how language models can answer questions from a company’s own documents.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A language model knows a lot in general and nothing about a company’s documents. My work was about closing that gap: find the right passages first, then let the model write the answer.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Question, search, reranking, language model",
        caption: "How a question finds its answer in the documents",
      },
    },
    {
      type: "list",
      props: {
        title: "What I studied",
        items: [
          "Graph RAG: finding answers through the links between documents",
          "Reranking: sorting search results before the model reads them",
          "Small language models: faster and cheaper on narrow tasks",
          "Speech to text with Whisper",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "What I took from it",
        text: "A bigger model is not always the answer. Sorting the search results well, or using a small model on a narrow task, can matter more.",
      },
    },
  ],
} as const satisfies ProjectContent;
