import thumbCornerToCoast from "../../../assets/thumbnails/corner-to-coast.webp";
import thumbCeva from "../../../assets/thumbnails/ceva-fr.webp";
import thumbCmaCgm from "../../../assets/thumbnails/cma-cgm.webp";
import thumbStationEmbarquee from "../../../assets/thumbnails/station-embarquee.webp";
import thumbStationMeteo from "../../../assets/thumbnails/station-meteo-fr.webp";
import thumbTraitementSignal from "../../../assets/thumbnails/traitement-signal-fr.webp";
import thumbCoffreFort from "../../../assets/thumbnails/coffre-fort.webp";
import thumbBddAgence from "../../../assets/thumbnails/bdd-agence.webp";
import thumbSitePhpCrud from "../../../assets/thumbnails/site-php-crud-fr.webp";
import thumbRagReranking from "../../../assets/thumbnails/rag-reranking.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Corner to Coast",
    slug: "corner-to-coast",
    thumbnail: thumbCornerToCoast,
    description: "Jeu de stratégie en Rust · Amérique des années 80",
  },
  {
    title: "CEVA Logistics",
    slug: "ceva",
    thumbnail: thumbCeva,
    description: "Alternance Data Analyst · en cours",
  },
  {
    title: "CMA CGM",
    slug: "cma-cgm",
    thumbnail: thumbCmaCgm,
    description: "Stage IA / ML · logistique maritime",
  },
  {
    title: "Station Météo Embarquée",
    slug: "station-embarquee",
    thumbnail: thumbStationEmbarquee,
    description: "Conception embarquée · équipe de quatre",
  },
  {
    title: "Station Météo Connectée",
    slug: "station-meteo",
    thumbnail: thumbStationMeteo,
    description: "Raspberry Pi & capteur BME280",
  },
  {
    title: "Traitement du Signal",
    slug: "traitement-signal",
    thumbnail: thumbTraitementSignal,
    description: "Modulation ASK / FSK en Python",
  },
  {
    title: "Coffre-fort Arduino",
    slug: "coffre-fort",
    thumbnail: thumbCoffreFort,
    description: "Coffre électronique par code",
  },
  {
    title: "Base de Données Agence",
    slug: "bdd-agence",
    thumbnail: thumbBddAgence,
    description: "Conception relationnelle sur SQL Server",
  },
  {
    title: "Site PHP CRUD",
    slug: "site-php-crud",
    thumbnail: thumbSitePhpCrud,
    description: "CRUD complet et espace admin",
  },
  {
    title: "RAG Reranking",
    slug: "rag-reranking",
    thumbnail: thumbRagReranking,
    description: "Reranking pour RAG en deux étapes",
  },
] as const satisfies ProjectPreview[];
