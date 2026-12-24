import image1 from "../../../assets/images/projects/station-embarquee/station-embarquee-1.webp";
import image2 from "../../../assets/images/projects/station-embarquee/station-embarquee-2.webp";
import image3 from "../../../assets/images/projects/station-embarquee/station-embarquee-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Ship Weather Station",
  theme: "light",
  tags: ["uml", "html"],
  videoBorder: false,
  live: "https://syst-me-embarqu.pages.dev",
  source: "https://github.com/osmvision/syst-me-embarqu-",
  description:
    "The design of a weather station carried by ships, to measure the conditions in which cyclones form. A CESI team project of four, based on a fictional agency’s brief.",
  components: [
    {
      type: "text",
      props: {
        title: "My part",
        text: "I worked on the technical specifications and the architecture. The station had to be simple enough for any crew member to run.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Sequence diagram: crew member, station, sensors, SD card",
        caption: "One reading: from the sensors to a line on the SD card",
      },
    },
    {
      type: "list",
      props: {
        title: "How it works",
        items: [
          "Four modes: standard, configuration, maintenance and power saving",
          "Sensors for light, temperature, humidity and pressure",
          "Readings saved to an SD card",
          "Coloured lights show the mode or the fault",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image2,
        alt: "Use case diagram of the weather station",
        caption: "What the user and the technician can do",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image3,
        alt: "Web page listing the light codes of each mode",
        caption: "The project website explains each light",
      },
    },
  ],
} as const satisfies ProjectContent;
