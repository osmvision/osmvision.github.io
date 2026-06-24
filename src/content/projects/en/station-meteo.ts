import meteoImage0 from "../../../assets/images/projects/station-meteo/station-meteo-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Connected Weather Station",
  theme: "light",
  tags: ["raspberrypi", "python"],
  videoBorder: false,
  source: "https://github.com/osmvision/syst-me-embarqu-",
  description:
    "A connected weather station built on a Raspberry Pi. A BME280 sensor measures temperature, humidity and pressure; the readings are displayed on an LCD screen, stored in a database and exposed through a local web dashboard.",
  components: [
    {
      type: "text",
      props: {
        title: "Overview",
        text: "An end-to-end embedded pipeline: from physical sensor acquisition to data persistence and a web interface — entirely orchestrated in Python on a Raspberry Pi.",
      },
    },
    {
      type: "list",
      props: {
        title: "Pipeline",
        items: [
          "BME280 sensor: temperature, humidity, pressure",
          "Live readout on an LCD display",
          "Measurements stored in a database",
          "Local web dashboard to visualise the data",
          "Acquisition and orchestration in Python",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: meteoImage0,
        alt: "Raspberry Pi weather station",
        caption: "From the BME280 sensor to the web dashboard",
      },
    },
  ],
} as const satisfies ProjectContent;
