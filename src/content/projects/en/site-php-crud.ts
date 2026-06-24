import phpImage0 from "../../../assets/images/projects/site-php-crud/site-php-crud-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "PHP CRUD Website",
  theme: "light",
  tags: ["php", "mysql"],
  videoBorder: false,
  source: "https://github.com/osmvision/vide-grenier",
  description:
    "A full CRUD web application built with PHP & MySQL, featuring a secured administrator area: create, read, update and delete records, user authentication and a custom theme.",
  components: [
    {
      type: "text",
      props: {
        title: "Overview",
        text: "A classic full-stack web app built from scratch in PHP: a relational MySQL backend, server-side logic and a protected admin dashboard to manage the content.",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Complete CRUD on the records",
          "Secured administrator area with authentication",
          "MySQL relational database",
          "Server-side logic in PHP",
          "Custom front-end theme",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: phpImage0,
        alt: "PHP CRUD application interface",
        caption: "CRUD interface and secured admin area",
      },
    },
  ],
} as const satisfies ProjectContent;
