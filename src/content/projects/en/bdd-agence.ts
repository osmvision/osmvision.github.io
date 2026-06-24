import dbImage0 from "../../../assets/images/projects/bdd-agence/bdd-agence-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Agency Database",
  theme: "dark",
  tags: ["sqlserver"],
  videoBorder: false,
  description:
    "A complete relational database design for an agency: entity-relationship modelling, a normalized schema and advanced SQL queries (joins, aggregations, views) implemented on SQL Server.",
  components: [
    {
      type: "text",
      props: {
        title: "Overview",
        text: "From requirements to a working database: the data model is designed, normalized and then queried to answer concrete business questions.",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Entity-relationship modelling",
          "Normalized relational schema",
          "Advanced SQL: joins, aggregations, views",
          "Constraints and referential integrity",
          "Implemented on Microsoft SQL Server",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: dbImage0,
        alt: "Relational database schema",
        caption: "Entity-relationship model and advanced queries",
      },
    },
  ],
} as const satisfies ProjectContent;
