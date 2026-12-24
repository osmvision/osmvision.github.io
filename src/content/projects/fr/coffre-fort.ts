import image1 from "../../../assets/images/projects/coffre-fort/coffre-fort-1-fr.webp";
import image0 from "../../../assets/images/projects/coffre-fort/coffre-fort-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Coffre-fort Arduino",
  theme: "light",
  tags: ["arduino", "cpp"],
  videoBorder: false,
  description:
    "Un coffre-fort électronique piloté par un Arduino. Le bon code sur le clavier actionne un servomoteur et ouvre le verrou ; des voyants et un buzzer confirment ou refusent.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Un projet d’école où le code rencontre de vrais composants : chaque fil, chaque touche et chaque mouvement du moteur doivent fonctionner ensemble sur le même circuit.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Clavier, Arduino, verrou à servomoteur, voyants et buzzer",
        caption: "Ce qui se passe quand on tape un code",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Arduino, clavier, écran LCD et servomoteur sur une plaque d’essai",
        caption: "Clavier, écran et verrou à servomoteur",
      },
    },
    {
      type: "list",
      props: {
        title: "Fonctionnement",
        items: [
          "Le clavier envoie chaque touche à l’Arduino",
          "Le programme compare le code saisi au code secret",
          "Un servomoteur déplace le verrou",
          "Des LED et un buzzer donnent la réponse",
          "Firmware écrit en C++",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
