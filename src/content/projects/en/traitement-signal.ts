import signalImage0 from "../../../assets/images/projects/traitement-signal/traitement-signal-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Signal Processing",
  theme: "dark",
  tags: ["python", "dsp"],
  videoBorder: false,
  description:
    "A digital signal processing project that transmits a text message over a simulated channel: ASCII is encoded into binary, Manchester line coding is applied, then the signal is modulated with ASK / FSK, transmitted, demodulated and decoded back to the original message.",
  components: [
    {
      type: "text",
      props: {
        title: "Concept",
        text: "The full chain of digital transmission is implemented step by step, making each stage — source coding, line coding, modulation and demodulation — observable and verifiable.",
      },
    },
    {
      type: "list",
      props: {
        title: "Processing chain",
        items: [
          "ASCII to binary source encoding",
          "Manchester line coding",
          "ASK and FSK modulation",
          "Demodulation and message recovery",
          "Implemented and visualised in Python",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: signalImage0,
        alt: "ASK / FSK modulated signal",
        caption: "From ASCII to a modulated ASK / FSK waveform",
      },
    },
  ],
} as const satisfies ProjectContent;
