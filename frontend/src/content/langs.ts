/** Everything that differs between languages and isn't a lesson. Adding a language starts here. */
export type Lang = "html" | "css" | "js" | "typescript" | "node" | "python" | "sql" | "php" | "java" | "csharp" | "c" | "cpp" | "go" | "rust";
export type PathInfo = {
  id: Lang;
  name: string;
  job: string;
  goodFor: string;
  size: number;
  /** Lesson ids start with this. */
  prefix: string;
  /** Where code runs: in the learner's browser, or in the runner container. */
  where: "browser" | "server";
  group: "web" | "first" | "build" | "machine";
  indent: string;
  /** Signs that are hard to find on a phone keyboard. */
  keys: string[];
  /** Code like this reads typed answers, so the page shows a box for them. */
  asks?: RegExp;
};
const curly = ["(", ")", "{", "}", ";", '"', "=", "[", "]", "<", ">", "."];

export const PATHS: PathInfo[] = [
  { id: "html", name: "HTML", job: "Builds the parts of a web page", goodFor: "Start here if you want to make websites.", size: 40, prefix: "h-", where: "browser", group: "web", indent: "  ", keys: ["<", ">", "/", "=", '"', "<!-- -->"] },
  { id: "css", name: "CSS", job: "Makes web pages look good", goodFor: "Best after a little HTML.", size: 40, prefix: "c-", where: "browser", group: "web", indent: "  ", keys: ["{", "}", ":", ";", ".", "#", "-", "(", ")", "%"] },
  { id: "js", name: "JavaScript", job: "Makes web pages do things", goodFor: "For buttons, games and apps in the browser.", size: 41, prefix: "j-", where: "browser", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ";", '"', "`", "${}", "=", "=>", "[", "]", "."], asks: /\bprompt\s*\(/ },
  { id: "typescript", name: "TypeScript", job: "JavaScript that catches your mistakes early", goodFor: "Best after JavaScript. Most big web projects use it.", size: 20, prefix: "ts-", where: "server", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ":", ";", '"', "`", "${}", "=>", "<", ">", "|", "?"], asks: /readFileSync\(0|readline/ },
  { id: "node", name: "Node.js", job: "Runs JavaScript on a server", goodFor: "Best after JavaScript. For the hidden half of websites.", size: 20, prefix: "n-", where: "server", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ";", '"', "`", "${}", "=>", "[", "]", "."], asks: /readFileSync\(0|readline|process\.stdin/ },
  { id: "php", name: "PHP", job: "Builds web pages on the server", goodFor: "Runs WordPress and a large part of the web.", size: 20, prefix: "php-", where: "server", group: "web", indent: "    ", keys: ["<?php", "$", "(", ")", "{", "}", ";", '"', "->", "=>", "[", "]", "."], asks: /STDIN|readline/ },
  { id: "python", name: "Python", job: "Gives the computer jobs to do", goodFor: "The easiest first language. Great for data and automation.", size: 40, prefix: "p-", where: "browser", group: "first", indent: "    ", keys: ["    ", ":", "(", ")", '"', "=", 'f""', "{", "}", "[", "]", "_", "#"], asks: /\binput\s*\(/ },
  { id: "sql", name: "SQL", job: "Asks questions to a database", goodFor: "Useful in almost every job that has data.", size: 20, prefix: "sql-", where: "browser", group: "first", indent: "  ", keys: ["*", ",", ";", "'", "(", ")", "=", "<", ">", "%", "."] },
  { id: "java", name: "Java", job: "Builds big, steady programs", goodFor: "For company systems and Android apps.", size: 20, prefix: "jv-", where: "server", group: "build", indent: "    ", keys: curly, asks: /System\.in/ },
  { id: "csharp", name: "C#", job: "Builds apps and games", goodFor: "For Windows apps and games made with Unity.", size: 20, prefix: "cs-", where: "server", group: "build", indent: "    ", keys: ["(", ")", "{", "}", ";", '"', '$""', "=", "=>", "[", "]", "<", ">"], asks: /Console\.Read/ },
  { id: "go", name: "Go", job: "Builds fast servers with little code", goodFor: "Small, tidy and quick to learn.", size: 20, prefix: "go-", where: "server", group: "build", indent: "\t", keys: [":=", "(", ")", "{", "}", '"', "=", "[", "]", "&", "*", "<-"], asks: /os\.Stdin|fmt\.Scan/ },
  { id: "c", name: "C", job: "Talks almost directly to the machine", goodFor: "Shows you how a computer really works.", size: 20, prefix: "cc-", where: "server", group: "machine", indent: "    ", keys: ["#", "(", ")", "{", "}", ";", '"', "%", "*", "&", "[", "]", "\\n"], asks: /\bscanf|\bfgets|getchar|stdin/ },
  { id: "cpp", name: "C++", job: "Runs games, browsers and robots", goodFor: "For when every millisecond counts.", size: 20, prefix: "cpp-", where: "server", group: "machine", indent: "    ", keys: ["#", "<<", ">>", "(", ")", "{", "}", ";", '"', "::", "&", "[", "]"], asks: /\bcin\b/ },
  { id: "rust", name: "Rust", job: "Fast like C, but it stops memory mistakes", goodFor: "Strict, and very helpful when you get it wrong.", size: 20, prefix: "rs-", where: "server", group: "machine", indent: "    ", keys: ["(", ")", "{", "}", ";", '"', "&", "!", "::", "=>", "|", "<", ">", "?"], asks: /\bstdin\b/ },
];
export const GROUPS = [
  { id: "web", name: "Websites and web apps" },
  { id: "first", name: "Data and first steps" },
  { id: "build", name: "Apps and servers" },
  { id: "machine", name: "Close to the machine" },
] as const;
export const LANG_IDS = PATHS.map((p) => p.id);
export const pathInfo = (id: Lang) => PATHS.find((p) => p.id === id)!;
