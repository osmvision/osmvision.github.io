import phpImage0 from "../../../assets/images/projects/site-php-crud/site-php-crud-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Site PHP CRUD",
  theme: "light",
  tags: ["php", "mysql"],
  videoBorder: false,
  source: "https://github.com/osmvision/vide-grenier",
  description:
    "Une application web CRUD complète développée en PHP & MySQL, avec un espace administrateur sécurisé : création, lecture, mise à jour et suppression des enregistrements, authentification et thème personnalisé.",
  components: [
    {
      type: "text",
      props: {
        title: "Vue d'ensemble",
        text: "Une application web full-stack classique développée de zéro en PHP : un back-end relationnel MySQL, une logique côté serveur et un tableau de bord administrateur protégé pour gérer le contenu.",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "CRUD complet sur les enregistrements",
          "Espace administrateur sécurisé avec authentification",
          "Base de données relationnelle MySQL",
          "Logique côté serveur en PHP",
          "Thème front-end personnalisé",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: phpImage0,
        alt: "Interface de l'application PHP CRUD",
        caption: "Interface CRUD et espace administrateur sécurisé",
      },
    },
  ],
} as const satisfies ProjectContent;
