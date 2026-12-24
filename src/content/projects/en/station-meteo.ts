import image0 from "../../../assets/images/projects/station-meteo/station-meteo-0-en.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Connected Weather Station",
  theme: "light",
  tags: ["raspberrypi", "python"],
  videoBorder: false,
  description:
    "A weather station built around a Raspberry Pi. A BME280 sensor measures temperature, humidity and pressure; the readings appear on an LCD screen, go into a database and can be viewed on a local website.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A school project that crosses every layer of a connected object: the sensor, the program that reads it, the storage and the page that shows the result.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "BME280, Raspberry Pi, LCD and database, local website",
        caption: "The path of one reading",
      },
    },
    {
      type: "list",
      props: {
        title: "How it works",
        items: [
          "One BME280 sensor covers all three measurements",
          "The LCD screen shows the current value without a computer",
          "The database keeps the history",
          "The website reads that history on the local network",
          "Everything is driven in Python",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
