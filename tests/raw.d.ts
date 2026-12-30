// Vite's ?raw import: a file's text, so a test can read it without node types.
declare module "*?raw" {
  const text: string;
  export default text;
}

// Vite's way of reading every file that matches a pattern.
interface ImportMeta {
  glob(
    pattern: string,
    options: { query: "?raw"; import: "default"; eager: true },
  ): Record<string, string>;
}
