import ragImage0 from "../../../assets/images/projects/rag-reranking/rag-reranking-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "RAG Reranking",
  theme: "dark",
  tags: ["python", "rag", "nlp", "llm"],
  videoBorder: false,
  source: "https://github.com/osmvision/rag-reranking",
  description:
    "A study project based on the open-source notebooks of Adam Łucek (ALucek/rag-reranking), which I forked.<br/><br/>An overview and hands-on comparison of popular reranking models and architectures for two-stage RAG (Retrieval-Augmented Generation) pipelines.<br/><br/>The project explores how cross-encoders and rerankers improve retrieval quality before context is passed to an LLM, with practical notes on the trade-offs between relevance, latency and cost.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "Naive vector search often returns passages that are only loosely relevant. A second-stage reranker re-scores the top candidates so the LLM receives the most useful context — directly improving answer quality in RAG systems.",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Two-stage retrieval: dense recall then precise reranking",
          "Cross-encoder rerankers vs bi-encoder retrieval",
          "Trade-offs between relevance, latency and cost",
          "Evaluation of popular reranking architectures",
          "Built in Python around modern NLP / LLM tooling",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ragImage0,
        alt: "Two-stage RAG reranking pipeline",
        caption: "Two-stage RAG pipeline with reranking",
      },
    },
  ],
} as const satisfies ProjectContent;
