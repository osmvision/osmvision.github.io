import dbImage0 from "../../../assets/images/projects/bdd-agence/bdd-agence-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Base de Données Agence",
  theme: "dark",
  tags: ["sqlserver"],
  videoBorder: false,
  description:
    "La conception complète d'une base de données relationnelle pour une agence : modélisation entité-association, schéma normalisé et requêtes SQL avancées (jointures, agrégations, vues) mises en œuvre sur SQL Server.",
  components: [
    {
      type: "text",
      props: {
        title: "Vue d'ensemble",
        text: "Du besoin à la base opérationnelle : le modèle de données est conçu, normalisé puis interrogé pour répondre à des questions métier concrètes.",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "Modélisation entité-association",
          "Schéma relationnel normalisé",
          "SQL avancé : jointures, agrégations, vues",
          "Contraintes et intégrité référentielle",
          "Mise en œuvre sur Microsoft SQL Server",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: dbImage0,
        alt: "Schéma de base de données relationnelle",
        caption: "Modèle entité-association et requêtes avancées",
      },
    },
  ],
} as const satisfies ProjectContent;
