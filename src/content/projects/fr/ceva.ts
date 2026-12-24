import image0 from "../../../assets/images/projects/ceva/ceva-0-fr.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CEVA Logistics",
  theme: "light",
  tags: ["data"],
  videoBorder: false,
  description:
    "Mon poste actuel : alternant Data Analyst chez CEVA Logistics, l’entreprise de logistique du groupe CMA CGM, en parallèle de ma troisième année de bachelor au CESI.",
  components: [
    {
      type: "text",
      props: {
        title: "Contexte",
        text: "Cette alternance fait suite à mon stage en IA chez CMA CGM et me permet de rester dans le même groupe, cette fois du côté de l’analyse de données logistiques.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Trois semaines chez CEVA Logistics, puis une semaine au CESI",
        caption: "Le rythme de l’alternance",
      },
    },
  ],
} as const satisfies ProjectContent;
