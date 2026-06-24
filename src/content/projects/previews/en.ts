import thumbnailCma from "../../../assets/thumbnails/cma-cgm.webp";
import thumbnailRag from "../../../assets/thumbnails/rag-reranking.webp";
import thumbnailMeteo from "../../../assets/thumbnails/station-meteo.webp";
import thumbnailSignal from "../../../assets/thumbnails/traitement-signal.webp";
import thumbnailSafe from "../../../assets/thumbnails/coffre-fort.webp";
import thumbnailDb from "../../../assets/thumbnails/bdd-agence.webp";
import thumbnailPhp from "../../../assets/thumbnails/site-php-crud.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "CMA CGM",
    slug: "cma-cgm",
    thumbnail: thumbnailCma,
    description: "AI / ML internship · maritime logistics",
  },
  {
    title: "RAG Reranking",
    slug: "rag-reranking",
    thumbnail: thumbnailRag,
    description: "Reranking for two-stage RAG",
  },
  {
    title: "Connected Weather Station",
    slug: "station-meteo",
    thumbnail: thumbnailMeteo,
    description: "Raspberry Pi & BME280 sensor",
  },
  {
    title: "Signal Processing",
    slug: "traitement-signal",
    thumbnail: thumbnailSignal,
    description: "ASK / FSK modulation in Python",
  },
  {
    title: "Arduino Safe",
    slug: "coffre-fort",
    thumbnail: thumbnailSafe,
    description: "Code-based electronic safe",
  },
  {
    title: "Agency Database",
    slug: "bdd-agence",
    thumbnail: thumbnailDb,
    description: "Relational design on SQL Server",
  },
  {
    title: "PHP CRUD Website",
    slug: "site-php-crud",
    thumbnail: thumbnailPhp,
    description: "Full CRUD app with admin area",
  },
] as const satisfies ProjectPreview[];
