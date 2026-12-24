import image0 from "../../../assets/images/projects/bdd-agence/bdd-agence-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Base de Données Agence",
  theme: "dark",
  tags: ["sqlserver", "uml"],
  videoBorder: false,
  description:
    "La conception complète d’une base de données relationnelle pour une agence immobilière : le modèle, les tables normalisées et les requêtes SQL qui répondent aux questions de l’agence.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un projet d’école qui part du métier et arrive dans SQL Server. Le modèle relie les logements et les garages à leur adresse, aux propriétaires, aux clients, aux visites et aux transactions.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Modèle entité-association de l’agence",
        caption: "Les entités et les associations du modèle",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "Modèle entité-association, puis tables normalisées",
          "Clés et contraintes qui gardent les données cohérentes",
          "Jointures, agrégations et vues",
          "Réalisée sur Microsoft SQL Server",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
