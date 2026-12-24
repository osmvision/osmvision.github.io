import image0 from "../../../assets/images/projects/traitement-signal/traitement-signal-0-fr.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Traitement du Signal",
  theme: "dark",
  tags: ["python", "dsp"],
  videoBorder: false,
  description:
    "Envoyer un message texte sous forme d’onde, puis le relire. Le projet reconstruit en Python chaque étape d’une transmission numérique : codage, modulation, démodulation et décodage.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un câble ou une liaison radio transporte des ondes, pas des lettres. Ce projet d’école montre, étape par étape, comment un message survit au trajet.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Cinq tracés : bits, codage Manchester, ASK, FSK et signal bruité",
        caption: "Illustration : le début du message « Oz » à chaque étape",
      },
    },
    {
      type: "list",
      props: {
        title: "Les étapes",
        items: [
          "ASCII : chaque lettre devient huit bits",
          "Manchester : chaque bit contient un changement de niveau, ce qui synchronise les deux côtés",
          "ASK : le bit change la hauteur de l’onde",
          "FSK : le bit change sa fréquence",
          "Démodulation : le récepteur retrouve les bits, puis le texte",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
