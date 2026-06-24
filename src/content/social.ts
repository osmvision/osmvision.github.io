export const social = [
  { url: "mailto:oussama.abid@viacesi.fr", name: "mail" },
  { url: "https://github.com/osmvision", name: "github" },
  { url: "https://www.linkedin.com/in/oussama-abid-529163339", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
