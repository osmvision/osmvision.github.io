import image0 from "../../../assets/images/projects/site-php-crud/site-php-crud-0-fr.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Site PHP CRUD",
  theme: "light",
  tags: ["php", "mysql"],
  videoBorder: false,
  description:
    "Une application web complète en PHP et MySQL, avec un espace administrateur sécurisé pour créer, modifier et supprimer le contenu.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un projet d’école au thème libre. Le but : écrire soi-même tout le parcours, du formulaire à la base de données, sans outil d’administration tout prêt.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Visiteur, connexion admin, PHP, MySQL",
        caption: "Les visiteurs lisent, seul l’administrateur modifie",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "Créer, lire, modifier et supprimer des enregistrements",
          "Connexion obligatoire pour l’espace administrateur",
          "Base de données relationnelle MySQL",
          "Thème front-end personnalisé",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
