import image0 from "../../../assets/images/projects/ceva/ceva-0-en.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CEVA Logistics",
  theme: "light",
  tags: ["data"],
  videoBorder: false,
  description:
    "My current position: Data Analyst apprentice at CEVA Logistics, the logistics company of the CMA CGM Group, alongside the final year of my bachelor at CESI.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "The apprenticeship follows my AI internship at CMA CGM and keeps me in the same group, this time on the data analysis side of logistics.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Three weeks at CEVA Logistics, then one week at CESI",
        caption: "The rhythm of the apprenticeship",
      },
    },
  ],
} as const satisfies ProjectContent;
