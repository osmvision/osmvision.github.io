import meteoImage0 from "../../../assets/images/projects/station-meteo/station-meteo-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Station Météo Connectée",
  theme: "light",
  tags: ["raspberrypi", "python"],
  videoBorder: false,
  source: "https://github.com/osmvision/syst-me-embarqu-",
  description:
    "Une station météo connectée construite autour d'un Raspberry Pi. Un capteur BME280 mesure la température, l'humidité et la pression ; les relevés sont affichés sur un écran LCD, stockés dans une base de données et exposés via un tableau de bord web local.",
  components: [
    {
      type: "text",
      props: {
        title: "Vue d'ensemble",
        text: "Une chaîne embarquée de bout en bout : de l'acquisition physique du capteur à la persistance des données et à l'interface web — le tout orchestré en Python sur un Raspberry Pi.",
      },
    },
    {
      type: "list",
      props: {
        title: "Pipeline",
        items: [
          "Capteur BME280 : température, humidité, pression",
          "Affichage en direct sur écran LCD",
          "Mesures stockées en base de données",
          "Tableau de bord web local pour visualiser les données",
          "Acquisition et orchestration en Python",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: meteoImage0,
        alt: "Station météo sur Raspberry Pi",
        caption: "Du capteur BME280 au tableau de bord web",
      },
    },
  ],
} as const satisfies ProjectContent;
