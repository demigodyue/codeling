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
  { id: "html", name: "HTML", job: "Builds the parts of a web page", goodFor: "Start here if you want to make websites.", size: 46, prefix: "h-", where: "browser", group: "web", indent: "  ", keys: ["<", ">", "/", "=", '"', "<!-- -->"] },
  { id: "css", name: "CSS", job: "Makes web pages look good", goodFor: "Best after a little HTML.", size: 46, prefix: "c-", where: "browser", group: "web", indent: "  ", keys: ["{", "}", ":", ";", ".", "#", "-", "(", ")", "%"] },
  { id: "js", name: "JavaScript", job: "Makes web pages do things", goodFor: "For buttons, games and apps in the browser.", size: 47, prefix: "j-", where: "browser", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ";", '"', "`", "${}", "=", "=>", "[", "]", "."], asks: /\bprompt\s*\(/ },
  { id: "typescript", name: "TypeScript", job: "JavaScript that catches your mistakes early", goodFor: "Best after JavaScript. Most big web projects use it.", size: 25, prefix: "ts-", where: "server", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ":", ";", '"', "`", "${}", "=>", "<", ">", "|", "?"], asks: /readFileSync\(0|readline/ },
  { id: "node", name: "Node.js", job: "Runs JavaScript on a server", goodFor: "Best after JavaScript. For the hidden half of websites.", size: 25, prefix: "n-", where: "server", group: "web", indent: "  ", keys: ["(", ")", "{", "}", ";", '"', "`", "${}", "=>", "[", "]", "."], asks: /readFileSync\(0|readline|process\.stdin/ },
  { id: "php", name: "PHP", job: "Builds web pages on the server", goodFor: "Runs WordPress and a large part of the web.", size: 25, prefix: "php-", where: "server", group: "web", indent: "    ", keys: ["<?php", "$", "(", ")", "{", "}", ";", '"', "->", "=>", "[", "]", "."], asks: /STDIN|readline/ },
  { id: "python", name: "Python", job: "Gives the computer jobs to do", goodFor: "The easiest first language. Great for data and automation.", size: 46, prefix: "p-", where: "browser", group: "first", indent: "    ", keys: ["    ", ":", "(", ")", '"', "=", 'f""', "{", "}", "[", "]", "_", "#"], asks: /\binput\s*\(/ },
  { id: "sql", name: "SQL", job: "Asks questions to a database", goodFor: "Useful in almost every job that has data.", size: 25, prefix: "sql-", where: "browser", group: "first", indent: "  ", keys: ["*", ",", ";", "'", "(", ")", "=", "<", ">", "%", "."] },
  { id: "java", name: "Java", job: "Builds big, steady programs", goodFor: "For company systems and Android apps.", size: 25, prefix: "jv-", where: "server", group: "build", indent: "    ", keys: curly, asks: /System\.in/ },
  { id: "csharp", name: "C#", job: "Builds apps and games", goodFor: "For Windows apps and games made with Unity.", size: 25, prefix: "cs-", where: "server", group: "build", indent: "    ", keys: ["(", ")", "{", "}", ";", '"', '$""', "=", "=>", "[", "]", "<", ">"], asks: /Console\.Read/ },
  { id: "go", name: "Go", job: "Builds fast servers with little code", goodFor: "Small, tidy and quick to learn.", size: 25, prefix: "go-", where: "server", group: "build", indent: "\t", keys: [":=", "(", ")", "{", "}", '"', "=", "[", "]", "&", "*", "<-"], asks: /os\.Stdin|fmt\.Scan/ },
  { id: "c", name: "C", job: "Talks almost directly to the machine", goodFor: "Shows you how a computer really works.", size: 25, prefix: "cc-", where: "server", group: "machine", indent: "    ", keys: ["#", "(", ")", "{", "}", ";", '"', "%", "*", "&", "[", "]", "\\n"], asks: /\bscanf|\bfgets|getchar|stdin/ },
  { id: "cpp", name: "C++", job: "Runs games, browsers and robots", goodFor: "For when every millisecond counts.", size: 25, prefix: "cpp-", where: "server", group: "machine", indent: "    ", keys: ["#", "<<", ">>", "(", ")", "{", "}", ";", '"', "::", "&", "[", "]"], asks: /\bcin\b/ },
  { id: "rust", name: "Rust", job: "Fast like C, but it stops memory mistakes", goodFor: "Strict, and very helpful when you get it wrong.", size: 25, prefix: "rs-", where: "server", group: "machine", indent: "    ", keys: ["(", ")", "{", "}", ";", '"', "&", "!", "::", "=>", "|", "<", ">", "?"], asks: /\bstdin\b/ },
];
export const GROUPS = [
  { id: "web", name: "Websites and web apps" },
  { id: "first", name: "Data and first steps" },
  { id: "build", name: "Apps and servers" },
  { id: "machine", name: "Close to the machine" },
] as const;
export const LANG_IDS = PATHS.map((p) => p.id);
/** Which language a lesson belongs to, from its id. */
export const langOf = (item: string) => PATHS.find((p) => item.startsWith(p.prefix))?.id;
export const pathInfo = (id: Lang) => PATHS.find((p) => p.id === id)!;

/** What people want to make, and the languages that take them there, in order. */
export type Goal = { id: string; name: string; about: string; steps: { lang: Lang; why: string }[] };
export const GOALS: Goal[] = [
  { id: "sites", name: "Make websites", about: "Pages that look good and react to people.", steps: [
    { lang: "html", why: "Put words, pictures and links on a page." },
    { lang: "css", why: "Give the page colours, space and movement." },
    { lang: "js", why: "Make buttons, menus and small games work." } ] },
  { id: "webapps", name: "Build web apps", about: "Sites where people log in, save things and come back.", steps: [
    { lang: "html", why: "The parts of every page." },
    { lang: "css", why: "The look of every page." },
    { lang: "js", why: "The part that thinks, in the browser." },
    { lang: "typescript", why: "JavaScript that warns you before your users do." },
    { lang: "node", why: "The part of a site that nobody sees." },
    { lang: "sql", why: "The place where everything is saved." } ] },
  { id: "data", name: "Work with data", about: "Sort, count and automate boring work.", steps: [
    { lang: "python", why: "Let the computer do the same job a thousand times." },
    { lang: "sql", why: "Get answers out of millions of rows." } ] },
  { id: "games", name: "Make games and apps", about: "Things that move, react and keep score.", steps: [
    { lang: "csharp", why: "The language of games made with Unity." },
    { lang: "cpp", why: "The language inside big game engines." } ] },
  { id: "company", name: "Work on big systems", about: "Banks, shops and other systems that must never stop.", steps: [
    { lang: "java", why: "Runs in very many companies." },
    { lang: "sql", why: "Almost every system has a database." },
    { lang: "go", why: "Small, fast services that work together." } ] },
  { id: "machine", name: "Understand the machine", about: "See what really happens in memory.", steps: [
    { lang: "c", why: "Look at memory with your own eyes." },
    { lang: "rust", why: "The same speed, with a guard at the door." } ] },
  { id: "clients", name: "Make sites for clients", about: "Shops and blogs, for example with WordPress.", steps: [
    { lang: "html", why: "The parts of every page." },
    { lang: "css", why: "Make it look like the client's brand." },
    { lang: "php", why: "WordPress is written in it." },
    { lang: "sql", why: "Posts and orders live in a database." } ] },
];
