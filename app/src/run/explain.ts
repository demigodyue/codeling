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

export function explain(lang: "js" | "python", raw: string, line?: number): Problem {
  for (const [re, say] of lang === "js" ? JS : PY) {
    const m = raw.match(re);
    if (m) return { line, raw, plain: typeof say === "string" ? say : say(m) };
  }
  return { line, raw, plain: "Something on this line stopped the code. The computer's own words are below." };
}
