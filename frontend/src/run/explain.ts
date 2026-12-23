import type { Lang } from "../content/langs";
import type { Problem } from "./types";

type Rule = [RegExp, string | ((m: RegExpMatchArray) => string)];

const JS: Rule[] = [
  [/__LOOP__|too long/, "Your code kept going round and never stopped. Look at your loop: does something inside it change, so that it can end?"],
  [/^(.+) is not defined/, (m) => `The computer doesn't know the name \`${m[1]}\`. Check the spelling, or make it first with \`let\` or \`const\`. If you meant words, put quotes around them.`],
  [/Cannot access '(.+)' before/, (m) => `You used \`${m[1]}\` before the line that makes it. Move that line higher up.`],
  [/Assignment to constant/, "You tried to change a `const`. A const can't change. Use `let` when the value needs to change."],
  [/(.+) is not a function/, (m) => `You put \`( )\` after \`${m[1]}\`, but it isn't a function. Check the spelling, including big and small letters.`],
  [/(?:properties|property) of (null|undefined)(?: \((?:reading|setting) '(.+)'\))?/, (m) => `You asked for \`${m[2] ?? "something"}\` inside a box that is empty (\`${m[1]}\`). Check that the thing before the dot was really found or made.`],
  [/Identifier '(.+)' has already been declared/, (m) => `You made \`${m[1]}\` twice. Use \`let\` or \`const\` only the first time.`],
  [/Unterminated string/, "A piece of text starts with a quote mark but never ends with one. Add the missing quote."],
  [/Unterminated template/, "A piece of text starts with a backtick but never ends with one. Add the missing backtick."],
  [/Unexpected end|Unexpected token.*end of/i, "The code stops too early. You probably opened a `{`, `(` or `[` and didn't close it."],
  [/Unexpected token/, "Something here is out of place. Look on this line and the one above for a missing `)`, `}`, quote mark or comma."],
  [/Invalid array length|Maximum call stack/, "A function kept calling itself and never stopped. Give it a way to finish."],
  [/not valid JSON/, "That text isn't proper JSON. Names and words in JSON need double quotes."],
];
const PY: Rule[] = [
  [/too long/, "Your code kept going round and never stopped. Look at your loop: does something inside it change, so that it can end?"],
  [/NameError: name '(.+?)' is not defined/, (m) => `Python doesn't know the name \`${m[1]}\`. Check the spelling, or make it first. If you meant words, put quotes around them.`],
  [/IndentationError: expected an indented block/, "The line after a `:` must be pushed in with 4 spaces, so Python knows it belongs inside."],
  [/IndentationError|TabError/, "The spaces at the start of this line don't match the lines around it. Lines that belong together must start at the same place."],
  [/expected ':'/, "Add a colon `:` at the end of this line. Python needs it after `if`, `for`, `while`, `def` and `class`."],
  [/unterminated string|unterminated f-string/, "A piece of text starts with a quote mark but never ends with one. Add the missing quote."],
  [/'(.)' was never closed/, (m) => `You opened a \`${m[1]}\` and didn't close it. Add the matching one at the end.`],
  [/Maybe you meant '=='/, "One `=` puts something in a box. To ask \"are these the same?\", use two: `==`."],
  [/Missing parentheses in call to 'print'/, "`print` needs round brackets: `print(\"hello\")`."],
  [/SyntaxError/, "Python can't read this line. Look for a missing quote, bracket, comma or colon, here or on the line above."],
  [/can only concatenate str|unsupported operand type.*(?:str|int)/, "You tried to mix words and numbers. Use `int(...)` to turn text into a number, or `str(...)` to turn a number into text."],
  [/ValueError: invalid literal for int/, "`int(...)` can only read whole numbers, and that text isn't one."],
  [/IndexError/, "You asked for an item that isn't in the list. Remember that counting starts at 0."],
  [/KeyError: (.+)/, (m) => `The dictionary has no key called ${m[1]}. Check the spelling, or use \`.get(...)\`.`],
  [/ZeroDivisionError/, "You can't divide by zero."],
  [/AttributeError: '(.+?)' object has no attribute '(.+?)'/, (m) => `A \`${m[1]}\` doesn't have anything called \`${m[2]}\`. Check the spelling.`],
  [/missing \d+ required positional/, "You called a function without giving it everything it needs in the brackets."],
  [/takes \d+ positional arguments? but/, "You gave a function more things in the brackets than it takes."],
  [/EOFError/, "Your code asked a question with `input()`, but there was no answer left. Type one answer per line in the Answers box."],
  [/ModuleNotFoundError/, "That module isn't available here. The ones that come with Python, such as `random` and `math`, are."],
  [/FileNotFoundError/, "There is no file with that name yet. Check the spelling, or write the file first."],
  [/RecursionError/, "A function kept calling itself and never stopped. Give it a way to finish."],
  [/TypeError/, "This line uses a value in a way that doesn't fit its type, for example treating a number like a list."],
];


const q = (n: number, say: (name: string) => string) => (m: RegExpMatchArray) => say(m[n]);
const LOOP: Rule = [/too long/, "Your code kept going and never stopped. Look at your loop: does something inside it change, so that it can end?"];
const FLOOD: Rule = [/printed too much/, "Your code printed so much that it had to be stopped. Look at your loop: does it ever end?"];
const unknown = (name: string) => `The computer doesn't know the name \`${name}\`. Check the spelling, including big and small letters, or make it first.`;
const TYPES = "You put one kind of value where another kind belongs, for example text where a number is expected.";
const NODE: Rule[] = [
  [/too long/, "Your code never finished. Does a loop go on for ever? Or does a server not answer? Every request needs a `res.end(...)`, and the visitor waits until it comes."],
  [/^Cannot find (?:package|module) '(.+?)'/, q(1, (n) => `\`${n}\` isn't installed here. The tools that come with Node start with \`node:\`, such as \`node:fs\`.`)],
  [/^listen EADDRINUSE/, "Something is already using this port. Only one server can have a port at a time."],
  [/^ENOENT.*'(.+?)'/, q(1, (n) => `There is no file or folder called \`${n}\`. Check the spelling, or make it first.`)],
];
const TS: Rule[] = [
  [/TS2322: Type '(.+?)' is not assignable to type '(.+?)'/, (m) => `This place is for a \`${m[2]}\`, but you gave it a \`${m[1]}\`. Change the value, or change the type.`],
  [/TS2345: Argument of type '(.+?)' is not assignable to parameter of type '(.+?)'/, (m) => `The function wants a \`${m[2]}\` here, but you gave it a \`${m[1]}\`.`],
  [/TS2304: Cannot find name '(.+?)'|TS2552: Cannot find name '(.+?)'/, (m) => unknown(m[1] ?? m[2])],
  [/TS2741: Property '(.+?)' is missing/, q(1, (n) => `This object needs a \`${n}\`, but it doesn't have one. Add it, or put a \`?\` after the name in the type.`)],
  [/TS2339: Property '(.+?)' does not exist on type '(.+?)'/, (m) => `A \`${m[2]}\` has nothing called \`${m[1]}\`. Check the spelling, or check first which kind of value you have.`],
  [/TS2353:.*'(.+?)' does not exist/, q(1, (n) => `The type doesn't know \`${n}\`. Check the spelling, or add it to the type.`)],
  [/TS7006: Parameter '(.+?)'/, q(1, (n) => `Say which type \`${n}\` is, for example \`${n}: number\`.`)],
  [/TS2554: Expected (\d+) arguments?, but got (\d+)/, (m) => `This function wants ${m[1]} values in its brackets. You gave it ${m[2]}.`],
  [/TS18047|TS18048|TS2531|TS2532/, "This value may be empty (`null` or `undefined`). Check with an `if` before you use it."],
  [/TS2540/, "This is `readonly`, so it can't be changed after it is made."],
  [/TS2588/, "You tried to change a `const`. Use `let` when the value needs to change."],
  [/TS2367/, "These two can never be the same, because their types are different. Check the spelling of the value."],
  [/TS1\d\d\d:/, "Something here is out of place. Look on this line and the one above for a missing bracket, quote mark or comma."],
];
const PHP: Rule[] = [
  [/Undefined variable \$(\w+)/, q(1, (n) => `There is no variable called \`$${n}\` here. Check the spelling. Inside a function you can only use what you pass in.`)],
  [/undefined function (\w+)/, q(1, (n) => `PHP doesn't know a function called \`${n}\`. Check the spelling.`)],
  [/Undefined array key (.+?) in/, q(1, (n) => `The array has no key ${n}. Check the spelling, or use \`??\` to give a spare value.`)],
  [/unexpected (?:identifier|variable|token|string|end of file)/i, "Something here is out of place. Most often a `;` is missing at the end of the line above."],
  [/Unsupported operand types|must be of type (\w+)/, TYPES],
  [/Too few arguments/, "You called a function without giving it everything it needs in the brackets."],
  [/DivisionByZero/, "You can't divide by zero."],
  [/Uncaught (\w+): (.+)/, (m) => `The program threw an error that nobody caught: ${m[2].replace(/ in \/.*/, "")}`],
];
const JAVA: Rule[] = [
  [/error: ';' expected/, "A line is missing its `;` at the end."],
  [/class, interface, enum, or record expected|reached end of file/, "The curly brackets don't match. Every `{` needs its own `}`."],
  [/cannot find symbol\s[\s\S]*?symbol:\s+(\w+) (\w+)/, (m) => `Java doesn't know the ${m[1]} \`${m[2]}\`. Check the spelling, including big and small letters, or make it first. Tools like Scanner need an \`import\` line.`],
  [/incompatible types: (.+?) cannot be converted to (\w+)/, (m) => `This place is for a \`${m[2]}\`, but you gave it a \`${m[1]}\`.`],
  [/possible lossy conversion from (\w+) to (\w+)/, (m) => `A \`${m[1]}\` can hold more than an \`${m[2]}\`, so something could get lost. Use a \`${m[1]}\` variable, or write \`(${m[2]})\` before the value.`],
  [/might not have been initialized/, "This variable has no value yet. Give it one when you make it."],
  [/missing return statement/, "This method promises to give an answer back, but one of its paths has no `return`."],
  [/unclosed string literal/, "A piece of text starts with a quote mark but never ends with one."],
  [/not a statement|illegal start/, "Something here is out of place. Look on this line and the one above for a missing bracket, quote mark or `;`."],
  [/unreported exception/, "This can go wrong, and Java wants you to say what happens then. Put it in a `try`."],
  [/cannot assign a value to final variable (\w+)/, q(1, (n) => `\`${n}\` is \`final\`, so it can't change.`)],
  [/ArrayIndexOutOfBounds|IndexOutOfBounds/, "You asked for an item that isn't there. Remember that counting starts at 0."],
  [/NullPointerException/, "You used something that is empty (`null`). Give it a value first."],
  [/ArithmeticException/, "You can't divide a whole number by zero."],
  [/NumberFormatException/, "That text isn't a number, so it can't be turned into one."],
  [/InputMismatch|NoSuchElement/, "The program asked for an answer, but there was none, or it was the wrong kind. Type one answer per line in the Answers box."],
  [/could not find or load main class|Main method not found|class (\w+) is public, should be/i, "The class must be called `Main`, and it needs `public static void main(String[] args)`."],
];
const C: Rule[] = [
  [/error: expected '[;,]'|error: expected ‘[;,]’|expected .*‘;’/, "A `;` is missing, here or at the end of the line above."],
  [/‘(\w+)’ undeclared|‘(\w+)’ was not declared|unknown type name ‘(\w+)’|‘(\w+)’ is not a member of ‘std’/, (m) => `${unknown(m[1] ?? m[2] ?? m[3] ?? m[4])} Some names need an \`#include\` line, or \`std::\` in front.`],
  [/implicit declaration of function ‘(\w+)’/, q(1, (n) => `C doesn't know the function \`${n}\` yet. Add the right \`#include\`, or write the function above this line.`)],
  [/undefined reference to `?‘?(\w+)/, q(1, (n) => (n === "main" ? "Every program needs a function called `main`. That is where it starts." : `The function \`${n}\` is promised, but never written.`))],
  [/missing terminating/, "A piece of text starts with a quote mark but never ends with one."],
  [/expected .*at end of input|expected declaration/, "The curly brackets don't match. Every `{` needs its own `}`."],
  [/too (few|many) arguments/, (m) => `You gave this function too ${m[1]} values in its brackets.`],
  [/assignment of read-only|discards qualifiers/, "This is `const`, so it can't change."],
  [/is private within this context/, "That part is `private`: only code inside the class may use it."],
  [/conversion|invalid operands|cannot convert|incompatible/, TYPES],
  [/what\(\):\s+(.+)|terminate called/, (m) => `The program threw an error that nobody caught${m[1] ? `: ${m[1]}` : ""}.`],
  [/crashed/, "The program touched memory that isn't its own, so the computer stopped it. Check your pointers, and check that you stay inside your arrays."],
];
const CSHARP: Rule[] = [
  [/CS1002/, "A `;` is missing at the end of a line."],
  [/CS1513|CS1514/, "The curly brackets don't match. Every `{` needs its own `}`."],
  [/CS0103: The name '(.+?)'/, q(1, unknown)],
  [/CS0246: .*?name '(.+?)'/, q(1, (n) => `C# doesn't know a type called \`${n}\`. Check the spelling, including big and small letters.`)],
  [/CS0029: .*type '(.+?)' to '(.+?)'|CS0266: .*type '(.+?)' to '(.+?)'/, (m) => `This place is for a \`${m[2] ?? m[4]}\`, but you gave it a \`${m[1] ?? m[3]}\`.`],
  [/CS1061: '(.+?)' does not contain a definition for '(.+?)'/, (m) => `A \`${m[1]}\` has nothing called \`${m[2]}\`. Check the spelling, including big letters.`],
  [/CS0117: '(.+?)' does not contain a definition for '(.+?)'/, (m) => `\`${m[1]}\` has nothing called \`${m[2]}\`. Check the spelling, including big letters.`],
  [/CS0161/, "This method promises to give an answer back, but one of its paths has no `return`."],
  [/CS0165/, "This variable has no value yet. Give it one before you use it."],
  [/CS0122/, "That part is `private`: only code inside the class may use it."],
  [/CS1010|CS1039/, "A piece of text starts with a quote mark but never ends with one."],
  [/CS7036/, "You left out a value that this method needs in its brackets."],
  [/CS1503/, TYPES],
  [/CS8803/, "Your classes must come after the rest of the code. Move them to the bottom."],
  [/IndexOutOfRange|ArgumentOutOfRange/, "You asked for an item that isn't there. Remember that counting starts at 0."],
  [/FormatException/, "That text isn't a number, so it can't be turned into one."],
  [/NullReference/, "You used something that is empty (`null`). Give it a value first."],
  [/KeyNotFound/, "The dictionary has no such key. Check with `ContainsKey` or `TryGetValue` first."],
  [/DivideByZero/, "You can't divide a whole number by zero."],
];
const GO: Rule[] = [
  [/declared and not used: (\w+)/, q(1, (n) => `You made \`${n}\` but never use it. Go doesn't allow that. Use it, or take the line out.`)],
  [/"(.+?)" imported and not used/, q(1, (n) => `You import \`${n}\` but never use it. Go doesn't allow that. Take the import out.`)],
  [/undefined: (\w+)/, q(1, unknown)],
  [/cannot use .+? \(.*?(?:type|constant).*?\) as (\w+)/, q(1, (n) => `This place is for a \`${n}\`, but you gave it another type.`)],
  [/mismatched types (\w+) and (\w+)/, (m) => `Go won't mix \`${m[1]}\` and \`${m[2]}\`. Turn one into the other first, for example \`float64(x)\`.`],
  [/no new variables on left side of :=/, "`:=` makes a new variable, but this one is already there. Use `=` to change it."],
  [/missing return/, "This function promises to give an answer back, but it can end without a `return`."],
  [/assignment mismatch/, "The number of names on the left is different from the number of values on the right."],
  [/does not implement .*missing method (\w+)/, q(1, (n) => `This type can't be used here, because it has no method \`${n}\`.`)],
  [/unexpected newline|syntax error/, "Go can't read this line. Look for a missing bracket or quote mark. The `{` must be on the same line as `if`, `for` or `func`."],
  [/index out of range/, "You asked for an item that isn't there. Remember that counting starts at 0."],
  [/all goroutines are asleep/, "Everyone is waiting and nobody is working. A channel is waiting for a value that never comes."],
  [/nil pointer|nil map/, "You used something that is empty (`nil`). Make it first."],
  [/divide by zero/, "You can't divide a whole number by zero."],
  [/panic: (.+)/, (m) => `The program stopped itself: ${m[1]}`],
];
const RUST: Rule[] = [
  [/E0384.*`(\w+)`/, q(1, (n) => `\`${n}\` can't change, because variables in Rust stay the same unless you say so. Write \`let mut ${n}\`.`)],
  [/E0382.*`(\w+)`/, q(1, (n) => `\`${n}\` was given away earlier, so you can't use it any more. Lend it with \`&${n}\` instead, or make a copy with \`${n}.clone()\`.`)],
  [/E0596.*`\*?(\w+)`/, q(1, (n) => `You want to change \`${n}\`, but it isn't marked as changeable. Add \`mut\`.`)],
  [/E0499|E0502|E0506/, "Something is lent out here and changed at the same time. Finish using the borrowed value first."],
  [/E0425.*`(\w+)`/, q(1, unknown)],
  [/E0433|E0432|E0412/, "Rust doesn't know this name. It may need a `use` line at the top. Check the spelling too."],
  [/E0308/, TYPES],
  [/E0277/, "This type can't do what you ask here. Look at the words below: Rust often tells you what to write instead."],
  [/E0004.*`(.+?)`/, q(1, (n) => `Your \`match\` forgets a case: \`${n}\`. Every possible case needs a line.`)],
  [/E0599.*named `(\w+)`/, q(1, (n) => `There is nothing called \`${n}\` for this type. Check the spelling.`)],
  [/E0106/, "Rust needs to know how long this borrowed value lives. For a first program, give back a `String` instead."],
  [/cannot find macro|expected.*`!`/, "Some names end in `!`, such as `println!`. Check that it is there."],
  [/error: expected|unexpected closing|unclosed delimiter|unterminated/, "Something here is out of place. Look for a missing `;`, bracket or quote mark, here or on the line above."],
  [/index out of bounds/, "You asked for an item that isn't there. Remember that counting starts at 0."],
  [/`Option::unwrap\(\)` on a `None`/, "You opened a box with `unwrap()`, but it was empty (`None`)."],
  [/`Result::unwrap\(\)` on an `Err`/, "You opened a result with `unwrap()`, but it was an error."],
  [/overflow/, "The number got too big or too small for its type."],
  [/divide by zero/, "You can't divide by zero."],
  [/panicked at[^\n]*\n(.+)/, (m) => `The program stopped itself: ${m[1]}`],
];
const SQL: Rule[] = [
  [/no such table: (\w+)/, q(1, (n) => `There is no table called \`${n}\`. Check the spelling. The tables you have are shown on this page.`)],
  [/no such column: ([\w.]+)/, q(1, (n) => `There is no column called \`${n}\`. Check the spelling. If you meant text, put single quotes around it: \`'${n}'\`.`)],
  [/near "(.+?)": syntax error/, q(1, (n) => `SQL can't read this. Look just before \`${n}\` for a missing comma, a missing quote mark, or words in the wrong order.`)],
  [/incomplete input/, "The command stops too early. Something is missing at the end, such as a `)` or a quote mark."],
  [/unrecognized token/, "There is a sign here that SQL doesn't know. Check your quote marks."],
  [/NOT NULL constraint failed: ([\w.]+)/, q(1, (n) => `\`${n}\` can't be empty. Give it a value.`)],
  [/UNIQUE constraint failed: ([\w.]+)/, q(1, (n) => `Another row already has this value in \`${n}\`, and each one must be different.`)],
  [/FOREIGN KEY constraint failed/, "This row points to a row in another table that doesn't exist, or another table still needs the row you want to remove."],
  [/CHECK constraint failed/, "The table has a rule about which values are allowed, and this value breaks it."],
  [/ambiguous column name: (\w+)/, q(1, (n) => `Both tables have a \`${n}\`. Say which one you mean: \`table.${n}\`.`)],
  [/table (\w+) already exists/, q(1, (n) => `There already is a table called \`${n}\`.`)],
  [/(\d+) values for (\d+) columns|has (\d+) columns but (\d+) values/, "The number of values isn't the same as the number of columns."],
  [/misuse of aggregate/, "`COUNT`, `SUM` and friends can't be used in `WHERE`. Use `HAVING` after `GROUP BY`."],
];
const RULES: Partial<Record<Lang, Rule[]>> = { js: JS, html: JS, css: JS, node: [...NODE, ...JS], python: PY, typescript: [...TS, ...JS], php: PHP, java: JAVA, c: C, cpp: C, csharp: CSHARP, go: GO, rust: RUST, sql: SQL };

/** The part of a long message that matters: the first real error, not the warnings before it. */
function firstError(raw: string) {
  const lines = raw.split("\n");
  const at = lines.findIndex((l) => /\berror\b|Exception|Error:|^panic:|panicked at/i.test(l));
  return lines.slice(Math.max(0, at)).join("\n");
}
const lineIn = (raw: string) => raw.match(/[Mm]ain\.(?:ts|mjs|java|c|cpp|cs|go|rs)(?:[:(]|:line )(\d+)/)?.[1] ?? raw.match(/on line (\d+)/)?.[1] ?? raw.match(/main\.php:(\d+)/)?.[1];

export function explain(lang: Lang, raw: string, line?: number): Problem {
  const server = !["js", "html", "css", "python", "sql"].includes(lang);
  if (server) {
    const found = lineIn(firstError(raw)) ?? lineIn(raw);
    line = found ? Number(found) : undefined;
    // Folder names of the runner mean nothing to a learner.
    raw = firstError(raw).replace(/(?:file:\/\/)?\/work\/\d+\//g, "").split("\n").slice(0, 14).join("\n");
  }
  // JavaScript rules expect the message without its "TypeError:" in front.
  const text = lang === "node" ? (raw.match(/^(?:\w*Error): (.+)/m)?.[1] ?? raw) : raw;
  for (const [re, say] of [...RULES[lang]!, LOOP, FLOOD]) {
    const m = text.match(re);
    if (m) return { line, raw, plain: typeof say === "string" ? say : say(m) };
  }
  return { line, raw, plain: "Something here stopped the code. The computer's own words are below." };
}
