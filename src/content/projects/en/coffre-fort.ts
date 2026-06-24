import safeImage0 from "../../../assets/images/projects/coffre-fort/coffre-fort-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Arduino Safe",
  theme: "light",
  tags: ["arduino", "cpp"],
  videoBorder: false,
  description:
    "An electronic safe powered by Arduino. Access is granted through a secret code, with a complete electronic circuit — keypad input, a servo-driven lock and visual / audio feedback — controlling the locking mechanism.",
  components: [
    {
      type: "text",
      props: {
        title: "Overview",
        text: "A hands-on embedded project combining electronics and C++ firmware: reading user input, validating a code and driving actuators in real time.",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Code-based authentication on a keypad",
          "Servo-driven locking mechanism",
          "LED and buzzer feedback",
          "Complete wired electronic circuit",
          "Firmware written in C++ for Arduino",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: safeImage0,
        alt: "Arduino safe with its electronic circuit",
        caption: "Code authentication and locking circuit",
      },
    },
  ],
} as const satisfies ProjectContent;
