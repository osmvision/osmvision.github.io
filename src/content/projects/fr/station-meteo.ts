import image0 from "../../../assets/images/projects/station-meteo/station-meteo-0-fr.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Station Météo Connectée",
  theme: "light",
  tags: ["raspberrypi", "python"],
  videoBorder: false,
  description:
    "Une station météo construite autour d’un Raspberry Pi. Un capteur BME280 mesure la température, l’humidité et la pression ; les relevés s’affichent sur un écran LCD, sont stockés dans une base de données et se consultent sur un site web local.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un projet d’école qui traverse toutes les couches d’un objet connecté : le capteur, le programme qui le lit, le stockage et la page qui affiche le résultat.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "BME280, Raspberry Pi, LCD et base de données, site web local",
        caption: "Le trajet d’une mesure",
      },
    },
    {
      type: "list",
      props: {
        title: "Fonctionnement",
        items: [
          "Un seul capteur BME280 pour les trois mesures",
          "L’écran LCD affiche la valeur du moment sans ordinateur",
          "La base de données garde l’historique",
          "Le site web lit cet historique sur le réseau local",
          "Le tout est piloté en Python",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
