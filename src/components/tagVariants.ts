export type TagVariant =
  // generic / web (kept from base template)
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  // AI / Data Science
  | "python"
  | "ml"
  | "nlp"
  | "llm"
  | "rag"
  | "dsp"
  // embedded / systems
  | "cpp"
  | "arduino"
  | "raspberrypi"
  | "linux"
  // databases / backend
  | "sqlserver"
  | "mysql"
  | "php"
  // languages / tools
  | "rust"
  | "wasm"
  | "data"
  | "uml";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  python: "Python",
  ml: "Machine Learning",
  nlp: "NLP",
  llm: "LLM",
  rag: "RAG",
  dsp: "ASK/FSK",
  cpp: "C++",
  arduino: "Arduino",
  raspberrypi: "Raspberry Pi",
  linux: "Linux",
  sqlserver: "SQL Server",
  mysql: "MySQL",
  php: "PHP",
  rust: "Rust",
  wasm: "WebAssembly",
  data: "Data Analysis",
  uml: "UML / Merise",
} as const satisfies Record<TagVariant, string>;
