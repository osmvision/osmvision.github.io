import image0 from "../../../assets/images/projects/bdd-agence/bdd-agence-0.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Agency Database",
  theme: "dark",
  tags: ["sqlserver", "uml"],
  videoBorder: false,
  description:
    "The complete design of a relational database for a property agency: the model, the normalised tables and the SQL queries that answer the agency’s questions.",
  components: [
    {
      type: "text",
      props: {
        title: "Context",
        text: "A school project that starts from the business and ends in SQL Server. The model links homes and garages to their address, owners, clients, visits and transactions.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: image0,
        alt: "Entity-relationship model of the agency",
        caption: "The entities and associations of the model",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        items: [
          "Entity-relationship model, then normalised tables",
          "Keys and constraints that keep the data consistent",
          "Joins, aggregations and views",
          "Built on Microsoft SQL Server",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
