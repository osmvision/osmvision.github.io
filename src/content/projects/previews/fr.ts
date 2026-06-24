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
    description: "Stage IA / ML · logistique maritime",
  },
  {
    title: "RAG Reranking",
    slug: "rag-reranking",
    thumbnail: thumbnailRag,
    description: "Reranking pour RAG en deux étapes",
  },
  {
    title: "Station Météo Connectée",
    slug: "station-meteo",
    thumbnail: thumbnailMeteo,
    description: "Raspberry Pi & capteur BME280",
  },
  {
    title: "Traitement du Signal",
    slug: "traitement-signal",
    thumbnail: thumbnailSignal,
    description: "Modulation ASK / FSK en Python",
  },
  {
    title: "Coffre-fort Arduino",
    slug: "coffre-fort",
    thumbnail: thumbnailSafe,
    description: "Coffre électronique par code",
  },
  {
    title: "Base de Données Agence",
    slug: "bdd-agence",
    thumbnail: thumbnailDb,
    description: "Conception relationnelle sur SQL Server",
  },
  {
    title: "Site PHP CRUD",
    slug: "site-php-crud",
    thumbnail: thumbnailPhp,
    description: "App CRUD complète avec espace admin",
  },
] as const satisfies ProjectPreview[];
