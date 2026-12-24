import image0 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-0.webp";
import image1 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-1.webp";
import image2 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-2.webp";
import image3 from "../../../assets/images/projects/corner-to-coast/corner-to-coast-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Corner to Coast",
  theme: "dark",
  tags: ["rust", "wasm", "three", "postgresql"],
  videoBorder: false,
  live: "https://osmvision.github.io/corner-to-coast/",
  source: "https://github.com/osmvision/CORNER-TO-COAST",
  description:
    "A story-driven strategy game that runs in the browser, in English and French. It opens in January 1980 in a fictional American underworld: you start at sixteen with forty dollars and one street corner.<br/><br/>An active personal project, playable on phone and desktop.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Map of the United States divided between rival gangs",
        caption: "Every city flies the colours of the gang that holds it",
      },
    },
    {
      type: "text",
      props: {
        title: "The game",
        text: "Each week you choose jobs, crew and risks. Rival gangs, the police and the neighbourhood react, and a newspaper tells what changed. Earlier choices come back later in the story.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Officer Hal Brody asks for a bribe, with three possible answers",
        caption: "A choice with a cost: pay, refuse or gather evidence",
      },
    },
    {
      type: "list",
      props: {
        title: "Under the hood",
        items: [
          "Game rules in their own Rust library, tested apart from the interface",
          "Leptos interface: rendered on the server, then WebAssembly in the browser",
          "3D map and night city built with Three.js",
          "Saves in PostgreSQL after every action",
          "Formatting, tests, dependency audit and secret scan on every push",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image2,
        alt: "Weekly turn on the map, with goals, crew and actions",
        caption: "The weekly turn: goals, crew and actions",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image3,
        alt: "Chicago at night in 3D",
        caption: "Chicago at night, with places to walk into",
      },
    },
  ],
} as const satisfies ProjectContent;
