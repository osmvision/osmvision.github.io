import image1 from "../../../assets/images/projects/coffre-fort/coffre-fort-1-en.webp";
import image0 from "../../../assets/images/projects/coffre-fort/coffre-fort-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Arduino Safe",
  theme: "light",
  tags: ["arduino", "cpp"],
  videoBorder: false,
  description:
    "An electronic safe driven by an Arduino. The right code on the keypad turns a servo motor and opens the lock; lights and a buzzer confirm or refuse.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A school project where the code meets real parts: every wire, key press and motor movement has to work together on the same circuit.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image1,
        alt: "Keypad, Arduino, servo lock, lights and buzzer",
        caption: "What happens when a code is typed",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Arduino, keypad, LCD screen and servo motor on a breadboard",
        caption: "Keypad, screen and servo-driven lock",
      },
    },
    {
      type: "list",
      props: {
        title: "How it works",
        items: [
          "The keypad sends each key to the Arduino",
          "The program compares the code with the secret one",
          "A servo motor moves the lock",
          "LEDs and a buzzer give the answer",
          "Firmware written in C++",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
