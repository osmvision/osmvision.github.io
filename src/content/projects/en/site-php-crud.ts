import image0 from "../../../assets/images/projects/site-php-crud/site-php-crud-0-en.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "PHP CRUD Website",
  theme: "light",
  tags: ["php", "mysql"],
  videoBorder: false,
  description:
    "A complete web application in PHP and MySQL, with a secured administrator area to create, edit and delete content.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A school project with a free choice of theme. The goal was to write the whole path by hand, from the form to the database, without relying on a ready-made admin tool.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Visitor, admin login, PHP, MySQL",
        caption: "Visitors read, only the administrator changes",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Create, read, update and delete records",
          "Login required for the administrator area",
          "Relational MySQL database",
          "Custom front-end theme",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
