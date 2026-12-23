import type { Lang } from "../content";

/** One short example for each language, for the home page. tests/run.mjs runs them all and compares what they show. */
export const EXAMPLES: Record<Lang, { first: string; code: string; shows: string }> = {
  html: { first: "h-what", code: "<h1>My first page</h1>\n<p>I made this!</p>\n<button>Press me</button>", shows: "" },
  css: { first: "c-what", code: "button {\n  background: tomato;\n  color: white;\n  border-radius: 12px;\n}", shows: "" },
  js: { first: "j-log", code: 'const friends = ["Ana", "Ben"];\n\nfor (const friend of friends) {\n  console.log("Hi " + friend);\n}', shows: "Hi Ana\nHi Ben" },
  typescript: { first: "ts-hello", code: "function double(n: number): number {\n  return n * 2;\n}\n\nconsole.log(double(21));", shows: "42" },
  node: { first: "n-hello", code: 'import { writeFileSync, readFileSync } from "node:fs";\n\nwriteFileSync("note.txt", "Buy milk");\nconsole.log(readFileSync("note.txt", "utf8"));', shows: "Buy milk" },
  php: { first: "php-hello", code: '<?php\n$name = "Ana";\n$items = 3;\n\necho "$name has $items things in the cart";', shows: "Ana has 3 things in the cart" },
  python: { first: "p-print", code: 'price = 12\nmoney = 50\n\nif money > price:\n    print("You can buy it!")', shows: "You can buy it!" },
  sql: { first: "sql-select", code: "SELECT name, age\nFROM pets\nWHERE kind = 'cat'\nORDER BY age;", shows: "name  age\nMiso  3\nLuna  5\nTom   11" },
  java: { first: "jv-hello", code: 'class Main {\n    public static void main(String[] args) {\n        int steps = 3;\n        System.out.println("Steps: " + steps);\n    }\n}', shows: "Steps: 3" },
  csharp: { first: "cs-hello", code: 'var life = 100;\nlife -= 30;\n\nConsole.WriteLine($"Life: {life}");', shows: "Life: 70" },
  go: { first: "go-hello", code: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfor i := range 3 {\n\t\tfmt.Println("Visitor", i+1)\n\t}\n}', shows: "Visitor 1\nVisitor 2\nVisitor 3" },
  c: { first: "cc-hello", code: '#include <stdio.h>\n\nint main(void) {\n    int age = 41;\n    printf("Next year: %d\\n", age + 1);\n    return 0;\n}', shows: "Next year: 42" },
  cpp: { first: "cpp-hello", code: '#include <iostream>\n\nint main() {\n    int speed = 60;\n    speed *= 2;\n    std::cout << "Speed: " << speed << "\\n";\n}', shows: "Speed: 120" },
  rust: { first: "rs-hello", code: 'fn main() {\n    let mut score = 10;\n    score += 5;\n    println!("Score: {score}");\n}', shows: "Score: 15" },
};

/** Code taken apart at the top of the home page: each piece and what it means. */
export const TAKEN: { lang: Lang; parts: [bit: string, says: string][] }[] = [
  { lang: "python", parts: [["price = 12", "Makes a box called price and puts 12 in it."], ["if money > price", "Asks a question: is there more money than the price?"], [":", "The colon says: here comes what to do when the answer is yes."], ['print("You can buy it!")', "Shows these words. It only runs when the answer is yes."]] },
  { lang: "js", parts: [["friends", "The name of our list."], ['["Ana", "Ben"]', "The square brackets make a list with two names."], ["for (const friend of friends)", "Takes the names out one by one, and calls each one friend."], ['console.log("Hi " + friend);', "Joins Hi and the name, and shows them. This runs once for each name."]] },
  { lang: "sql", parts: [["SELECT name, age", "The two columns you want to see."], ["FROM pets", "The table to look in."], ["WHERE kind = 'cat'", "Keeps only the cats."], ["ORDER BY age", "Puts the youngest first."]] },
  { lang: "csharp", parts: [["var life = 100;", "Makes a box called life with 100 in it."], ["life -= 30;", "Takes 30 away. Now there is 70 in the box."], ["Console.WriteLine", "Shows a line of text in the window."], ['$"Life: {life}"', "The $ lets you put the value of life right in the text."]] },
  { lang: "rust", parts: [["fn main()", "The program starts here."], ["let mut score = 10;", "Makes score. The word mut means that it may change."], ["score += 5;", "Adds 5 to it."], ['println!("Score: {score}");', "Shows the text, with the value of score in it."]] },
];

/** Broken code, and the first words of the real error. The plain words next to it come from the same rules as in the lessons. */
export const MISTAKES: { lang: Lang; code: string; raw: string; line: number }[] = [
  { lang: "python", code: 'city = "Rome"\nprint(citty)', raw: "NameError: name 'citty' is not defined", line: 2 },
  { lang: "java", code: "class Main {\n    public static void main(String[] args) {\n        int score = 10\n        System.out.println(score);\n    }\n}", raw: "Main.java:3: error: ';' expected", line: 3 },
  { lang: "rust", code: 'fn main() {\n    let score = 10;\n    score += 5;\n    println!("{score}");\n}', raw: "error[E0384]: cannot assign twice to immutable variable `score`", line: 3 },
];

const WORDS = "async|await|by|class|const|def|else|echo|fn|for|from|func|function|if|import|in|int|let|mut|new|number|of|order|package|public|range|return|select|static|string|String|using|var|void|where|while";
const SPLIT = new RegExp(`(#include.*|//.*)|("(?:[^"\\\\]|\\\\.)*"|'[^']*')|\\b(\\d[\\w.]*)\\b|\\b(${WORDS}|${WORDS.toUpperCase()})\\b|(</?\\w+>?)`, "g");
/** Simple colours for these short examples. The real editor's colours are too big to load for the first page. */
export function tint(code: string) {
  const out: { text: string; cls?: string }[] = [];
  let at = 0;
  for (const m of code.matchAll(SPLIT)) {
    if (m.index > at) out.push({ text: code.slice(at, m.index) });
    out.push({ text: m[0], cls: m[1] ? "tok-comment" : m[2] ? "tok-string" : m[3] ? "tok-number" : m[4] ? "tok-keyword" : "tok-typeName" });
    at = m.index + m[0].length;
  }
  if (at < code.length) out.push({ text: code.slice(at) });
  return out;
}
