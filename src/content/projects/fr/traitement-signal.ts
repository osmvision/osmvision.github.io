import signalImage0 from "../../../assets/images/projects/traitement-signal/traitement-signal-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Traitement du Signal",
  theme: "dark",
  tags: ["python", "dsp"],
  videoBorder: false,
  description:
    "Un projet de traitement numérique du signal qui transmet un message texte sur un canal simulé : l'ASCII est codé en binaire, un codage de ligne Manchester est appliqué, puis le signal est modulé en ASK / FSK, transmis, démodulé et décodé jusqu'au message d'origine.",
  components: [
    {
      type: "text",
      props: {
        title: "Concept",
        text: "La chaîne complète de transmission numérique est implémentée étape par étape, rendant chaque phase — codage source, codage de ligne, modulation et démodulation — observable et vérifiable.",
      },
    },
    {
      type: "list",
      props: {
        title: "Chaîne de traitement",
        items: [
          "Codage source ASCII vers binaire",
          "Codage de ligne Manchester",
          "Modulation ASK et FSK",
          "Démodulation et récupération du message",
          "Implémenté et visualisé en Python",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: signalImage0,
        alt: "Signal modulé ASK / FSK",
        caption: "De l'ASCII à un signal modulé ASK / FSK",
      },
    },
  ],
} as const satisfies ProjectContent;
