import image0 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-0.webp";
import image1 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-1.webp";
import image2 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-2.webp";
import image3 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Corner to Coast",
  theme: "dark",
  tags: ["rust", "wasm", "three", "postgresql"],
  videoBorder: false,
  live: "https://osmvision.github.io/corner-to-coast/",
  source: "https://github.com/osmvision/CORNER-TO-COAST",
  description:
    "Un jeu de stratégie narratif qui tourne dans le navigateur, en français et en anglais. Il s’ouvre en janvier 1980 dans une pègre américaine fictive : on commence à seize ans, avec quarante dollars et un coin de rue.<br/><br/>Un projet personnel en cours, jouable sur téléphone et sur ordinateur.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Carte des États-Unis partagée entre gangs rivaux",
        caption: "Chaque ville porte les couleurs du gang qui la tient",
      },
    },
    {
      type: "text",
      props: {
        title: "Le jeu",
        text: "Chaque semaine, on choisit ses coups, son équipe et ses risques. Les gangs rivaux, la police et le quartier réagissent, et un journal raconte ce qui a changé. Les choix passés reviennent plus tard dans l’histoire.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "L’agent Hal Brody demande un pot-de-vin, avec trois réponses possibles",
        caption: "Un choix qui coûte : payer, refuser ou réunir des preuves",
      },
    },
    {
      type: "list",
      props: {
        title: "Sous le capot",
        items: [
          "Règles du jeu dans une bibliothèque Rust à part, testée sans l’interface",
          "Interface Leptos : rendue par le serveur, puis WebAssembly dans le navigateur",
          "Carte 3D et ville de nuit réalisées avec Three.js",
          "Sauvegarde dans PostgreSQL après chaque action",
          "Format, tests, audit des dépendances et recherche de secrets à chaque envoi",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image2,
        alt: "Tour hebdomadaire sur la carte, avec objectifs, équipe et actions",
        caption: "Le tour de la semaine : objectifs, équipe et actions",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image3,
        alt: "Chicago de nuit en 3D",
        caption: "Chicago de nuit, avec ses lieux à visiter",
      },
    },
  ],
} as const satisfies ProjectContent;
