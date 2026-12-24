import image1 from "../../../assets/images/projects/station-embarquee/station-embarquee-1.webp";
import image2 from "../../../assets/images/projects/station-embarquee/station-embarquee-2.webp";
import image3 from "../../../assets/images/projects/station-embarquee/station-embarquee-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Station Météo Embarquée",
  theme: "light",
  tags: ["uml", "html"],
  videoBorder: false,
  live: "https://syst-me-embarqu.pages.dev",
  source: "https://github.com/osmvision/syst-me-embarqu-",
  description:
    "La conception d’une station météo embarquée sur des navires, pour mesurer les conditions de formation des cyclones. Un projet CESI à quatre, à partir du sujet d’une agence fictive.",
  components: [
    {
      type: "text",
      props: {
        title: "Ma partie",
        text: "Je me suis occupé des spécifications techniques et de l’architecture. La station devait être assez simple pour être utilisée par n’importe quel membre d’équipage.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Diagramme de séquence : membre d’équipage, station, capteurs, carte SD",
        caption: "Une mesure : des capteurs à une ligne sur la carte SD",
      },
    },
    {
      type: "list",
      props: {
        title: "Fonctionnement",
        items: [
          "Quatre modes : standard, configuration, maintenance et économique",
          "Capteurs de lumière, température, humidité et pression",
          "Mesures enregistrées sur carte SD",
          "Des voyants de couleur indiquent le mode ou la panne",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image2,
        alt: "Diagramme de cas d’utilisation de la station",
        caption: "Ce que peuvent faire l’utilisateur et le technicien",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image3,
        alt: "Page web listant les voyants de chaque mode",
        caption: "Le site du projet explique chaque voyant",
      },
    },
  ],
} as const satisfies ProjectContent;
