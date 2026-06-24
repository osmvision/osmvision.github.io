import safeImage0 from "../../../assets/images/projects/coffre-fort/coffre-fort-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Coffre-fort Arduino",
  theme: "light",
  tags: ["arduino", "cpp"],
  videoBorder: false,
  description:
    "Un coffre-fort électronique piloté par Arduino. L'accès est autorisé par un code secret, avec un circuit électronique complet — saisie sur clavier, verrou commandé par servomoteur et retour visuel / sonore — qui contrôle le mécanisme de verrouillage.",
  components: [
    {
      type: "text",
      props: {
        title: "Vue d'ensemble",
        text: "Un projet embarqué concret mêlant électronique et firmware C++ : lecture de la saisie utilisateur, validation d'un code et commande des actionneurs en temps réel.",
      },
    },
    {
      type: "list",
      props: {
        title: "Points clés",
        items: [
          "Authentification par code sur clavier",
          "Mécanisme de verrouillage par servomoteur",
          "Retour LED et buzzer",
          "Circuit électronique câblé complet",
          "Firmware écrit en C++ pour Arduino",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: safeImage0,
        alt: "Coffre-fort Arduino et son circuit électronique",
        caption: "Authentification par code et circuit de verrouillage",
      },
    },
  ],
} as const satisfies ProjectContent;
