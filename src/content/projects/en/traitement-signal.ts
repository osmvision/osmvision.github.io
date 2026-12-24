import image0 from "../../../assets/images/projects/traitement-signal/traitement-signal-0-en.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Signal Processing",
  theme: "dark",
  tags: ["python", "dsp"],
  videoBorder: false,
  description:
    "Sending a text message as a wave, then reading it back. The project rebuilds each step of a digital transmission in Python: encoding, modulation, demodulation and decoding.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A cable or a radio link carries waves, not letters. This school project shows how a message survives the trip, one step at a time.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Five plots: bits, Manchester coding, ASK, FSK and a noisy signal",
        caption: "Illustration: the start of the message “Oz” at each step",
      },
    },
    {
      type: "list",
      props: {
        title: "The steps",
        items: [
          "ASCII: each letter becomes eight bits",
          "Manchester: every bit contains a change of level, which keeps both sides in step",
          "ASK: the bit changes the height of the wave",
          "FSK: the bit changes its frequency",
          "Demodulation: the receiver recovers the bits, then the text",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
