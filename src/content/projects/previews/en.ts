import thumbCornerToCoast from "../../../assets/thumbnails/corner-to-coast.webp";
import thumbCeva from "../../../assets/thumbnails/ceva-en.webp";
import thumbCmaCgm from "../../../assets/thumbnails/cma-cgm.webp";
import thumbStationEmbarquee from "../../../assets/thumbnails/station-embarquee.webp";
import thumbStationMeteo from "../../../assets/thumbnails/station-meteo-en.webp";
import thumbTraitementSignal from "../../../assets/thumbnails/traitement-signal-en.webp";
import thumbCoffreFort from "../../../assets/thumbnails/coffre-fort.webp";
import thumbBddAgence from "../../../assets/thumbnails/bdd-agence.webp";
import thumbSitePhpCrud from "../../../assets/thumbnails/site-php-crud-en.webp";
import thumbRagReranking from "../../../assets/thumbnails/rag-reranking.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Corner to Coast",
    slug: "corner-to-coast",
    thumbnail: thumbCornerToCoast,
    description: "Strategy game in Rust · 1980s America",
  },
  {
    title: "CEVA Logistics",
    slug: "ceva",
    thumbnail: thumbCeva,
    description: "Data Analyst apprenticeship · in progress",
  },
  {
    title: "CMA CGM",
    slug: "cma-cgm",
    thumbnail: thumbCmaCgm,
    description: "AI / ML internship · maritime logistics",
  },
  {
    title: "Ship Weather Station",
    slug: "station-embarquee",
    thumbnail: thumbStationEmbarquee,
    description: "Embedded system design · team of four",
  },
  {
    title: "Connected Weather Station",
    slug: "station-meteo",
    thumbnail: thumbStationMeteo,
    description: "Raspberry Pi & BME280 sensor",
  },
  {
    title: "Signal Processing",
    slug: "traitement-signal",
    thumbnail: thumbTraitementSignal,
    description: "ASK / FSK modulation in Python",
  },
  {
    title: "Arduino Safe",
    slug: "coffre-fort",
    thumbnail: thumbCoffreFort,
    description: "Code-based electronic safe",
  },
  {
    title: "Agency Database",
    slug: "bdd-agence",
    thumbnail: thumbBddAgence,
    description: "Relational design on SQL Server",
  },
  {
    title: "PHP CRUD Website",
    slug: "site-php-crud",
    thumbnail: thumbSitePhpCrud,
    description: "Full CRUD app with admin area",
  },
  {
    title: "RAG Reranking",
    slug: "rag-reranking",
    thumbnail: thumbRagReranking,
    description: "Reranking for two-stage RAG",
  },
] as const satisfies ProjectPreview[];
