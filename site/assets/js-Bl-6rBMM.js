var e=`=== world | First steps | Talk to the computer and remember things
=== lesson | j-log | Say hello | JavaScript is the language that makes web pages do things.
@like
HTML is a puppet. CSS is its costume. JavaScript is the hand that makes it move.
@teach
A program is a list of jobs. The computer does them one by one, from top to bottom.

\`console.log\` is a job. It writes something in the **console**, a place where programmers read messages. Below, the console is the Output box.

Text goes inside quotes, so the computer knows it is text and not a job. Text is called a **string**. A \`;\` ends each job, like a full stop.
@code
console.log("Hello, world!");
console.log("I am JavaScript.");
@parts
console :: The place where messages go.
.log :: The job: write a message. The dot means "use this from console".
("Hello, world!") :: What to write goes inside the brackets. The quotes don't show.
; :: The end of this job.
@play
Change the words inside the quotes and press Run.
@quiz
What does console.log("Hi") do?
* Writes Hi in the console
- Sends Hi to a friend
- Makes a button that says Hi
? \`console.log\` writes a message. Programmers use it all day to see what their code is doing.
@do
Write two messages. The first must be \`Hello\`. The second can be your name.
@start

@hint
You need two \`console.log\` lines.
@hint
The first is \`console.log("Hello");\`
@answer
console.log("Hello");
console.log("Sam");
@check
$out.split("\\n")[0].trim() === "Hello" :: The first message should be \`Hello\`
$out.trim().split("\\n").length >= 2 :: Write a second message with your name
=== lesson | j-variables | Variables | A variable is a name for something you want to remember.
@like
Think of a box with a label. You put something in. Later you say the label and get what is inside.
@teach
\`let\` makes a new box. \`=\` puts something in it. Read \`=\` as "gets".

You can change what is in a \`let\` box later. Then you don't write \`let\` again, because the box is already there.

\`const\` makes a box that is locked. Use \`const\` when the value never changes. It protects you from mistakes.

Names have no spaces. For two words, write \`firstName\` with a big letter in the middle.
@code
let score = 0;
score = 10;
console.log(score);
const name = "Ana";
console.log(name);
@parts
let :: Makes a new box that can change.
score = 0 :: The label is score, and 0 goes inside.
score = 10; :: Puts something new in the same box. There is no let this time.
console.log(score); :: No quotes, so it shows what is in the box: 10.
const name = "Ana"; :: A locked box. You can't put something else in it later.
@play
Add \`name = "Ben";\` at the end and read the message.
@quiz
When do you use const?
* When the value won't change
- When the value is a number
- Always at the end of a program
? \`const\` is short for constant, which means "stays the same".
@do
Make a \`const\` called \`city\` with the name of a city. Make a \`let\` called \`visits\` that starts at 1, and then change it to 2. Write both in the console.
@start

@hint
Text needs quotes, and numbers don't.
@hint
To change visits, write \`visits = 2;\` without \`let\`.
@answer
const city = "Tokyo";
let visits = 1;
visits = 2;
console.log(city);
console.log(visits);
@check
typeof city === "string" && city && /const\\s+city/.test($src) :: Make a \`const\` called \`city\` with text in it
visits === 2 && /let\\s+visits/.test($src) :: Make a \`let\` called \`visits\`, and change it to 2
$out.includes(city) && $out.includes("2") :: Write both in the console
=== lesson | j-numbers | Numbers and maths | JavaScript is also a calculator.
@like
With quotes, 5 is a drawing of a five. Without quotes, it is a real five that you can count with.
@teach
\`+\` adds, \`-\` takes away, \`*\` multiplies and \`/\` divides. \`%\` gives you what is **left over** after dividing.

\`Math\` is a box of tools for numbers. \`Math.floor(3.9)\` cuts off the part after the dot and gives 3. \`Math.round\` goes to the closest whole number.

\`x += 5\` is a short way to write \`x = x + 5\`. \`x++\` adds 1.
@code
let coins = 17;
console.log(coins * 2);
console.log(coins / 5);
console.log(Math.floor(coins / 5));
console.log(coins % 5);
coins += 3;
console.log(coins);
@parts
coins * 2 :: Times two: 34. The box still holds 17.
coins / 5 :: Divided by five: 3.4.
Math.floor(coins / 5) :: Cuts off the part after the dot: 3.
coins % 5 :: What is left over: 2.
coins += 3; :: Adds 3 to what is in the box: now it holds 20.
@play
Change 17 to another number and guess the answers before you run it.
@quiz
What is 14 % 4?
* 2
- 3.5
- 3
? 4 fits three times, which makes 12. There are 2 left over.
@do
A film is 135 minutes long. Make \`hours\` (whole hours) and \`minutes\` (what is left over). Write both in the console.
@start
const film = 135;
@hint
One hour is 60 minutes. Whole hours are \`Math.floor(film / 60)\`.
@hint
What is left over is \`film % 60\`.
@answer
const film = 135;
const hours = Math.floor(film / 60);
const minutes = film % 60;
console.log(hours);
console.log(minutes);
@check
hours === 2 :: \`hours\` should be 2
minutes === 15 :: \`minutes\` should be 15
/film/.test($src.split("hours")[1]) :: Use \`film\` in your sum
$out.includes("2") && $out.includes("15") :: Write both in the console
=== mix | j-m1 | Pocket money | Variables and maths together.
@do
You get 5 dollars each week for 8 weeks. Then you buy a game for 22. Make a variable \`left\` with the money you have at the end. Let the code work it out, and write it in the console.
@start
const perWeek = 5;
const weeks = 8;
const game = 22;
@hint
First multiply, then take away the price.
@hint
\`const left = perWeek * weeks - game;\`
@answer
const perWeek = 5;
const weeks = 8;
const game = 22;
const left = perWeek * weeks - game;
console.log(left);
@check
left === 18 :: \`left\` should be 18
["perWeek", "weeks", "game"].every(n => $src.split("left")[1].includes(n)) :: Use all three variables in your sum
$out.includes("18") :: Write it in the console
=== lesson | j-strings | Work with text | Template strings put variables inside your text.
@like
A form letter says "Dear ____, you won ____!" The computer fills in the gaps.
@teach
Use **backticks** instead of quotes. A backtick looks like this: \` and is often in the top left of the keyboard. Inside it, \`\${ }\` is a gap that gets filled in.

Text can do small jobs. \`.length\` is how many letters it has. \`.toUpperCase()\` makes big letters. \`.includes("a")\` asks if something is in it.

Letters have numbers, starting at **0**. So \`text[0]\` is the first letter.
@code
const pet = "Milo";
const age = 4;
console.log(\`\${pet} is \${age} years old.\`);
console.log(\`Next year: \${age + 1}\`);
console.log(pet.length);
console.log(pet.toUpperCase());
console.log(pet[0]);
@parts
\` :: A backtick. It starts text that can have gaps.
\${pet} :: A gap. The value of pet goes here.
\${age + 1} :: You can do maths inside a gap.
pet.length :: How many letters: 4. It has no brackets, because it is a fact and not a job.
pet.toUpperCase() :: Makes a copy in big letters. The brackets mean "do it now".
pet[0] :: The first letter, because counting starts at 0.
@play
Change the backticks to normal quotes. The gaps stop working.
@quiz
Which one fills in the value of x?
* \`I have \${x}\`
- "I have \${x}"
- \`I have x\`
? You need backticks **and** \`\${ }\`.
@do
Make \`food\` (text) and \`amount\` (a number). With one template string, write a sentence such as \`I ate 3 apples\`.
@start

@hint
Text needs quotes, and the number doesn't.
@hint
Your sentence goes between backticks, with \`\${amount}\` and \`\${food}\` in it.
@answer
const food = "apples";
const amount = 3;
console.log(\`I ate \${amount} \${food}\`);
@check
typeof food === "string" && typeof amount === "number" :: Make \`food\` (text) and \`amount\` (a number)
$out.includes(food) && $out.includes(String(amount)) :: Write a sentence with both in it
/\`[^\`]*\\$\\{\\s*(food|amount)\\s*\\}[^\`]*\`/.test($src) :: Use a template string with \`\${ }\`
=== lesson | j-types | Kinds of values | Every value has a type.
@like
You can add water to water, but not water to a chair. What a thing is decides what you can do with it.
@teach
You know \`string\` (text) and \`number\`. A \`boolean\` is only \`true\` or \`false\`. \`undefined\` means "nothing has been put here yet". \`null\` means "empty on purpose".

\`typeof x\` tells you the type. \`Number("5")\` turns text into a number, and \`String(5)\` turns a number into text.

Be careful with \`+\`! If one side is text, it **joins** them instead of adding.

\`//\` starts a comment. The computer skips it.
@code
// Text or number?
console.log(typeof "5");
console.log(typeof 5);
console.log("5" + 1);
console.log(Number("5") + 1);
let empty;
console.log(empty);
@parts
// Text or number? :: A comment. It is a note for people, and the computer skips it.
typeof "5" :: The quotes make it text, so this shows string.
"5" + 1 :: One side is text, so they are joined: 51.
Number("5") + 1 :: Turned into a real number first: 6.
let empty; :: A box with nothing in it yet.
@play
Try \`"5" * 2\`. JavaScript turns it into a number for you, because you can't multiply text.
@quiz
What is "2" + 2?
* "22"
- 4
- An error
? One side is text, so \`+\` joins them.
@do
\`a\` and \`b\` are text. Make \`sum\`, a real number with both added, and write it in the console.
@start
const a = "15";
const b = "4";
@hint
Turn each one into a number with \`Number( )\`.
@hint
\`const sum = Number(a) + Number(b);\`
@answer
const a = "15";
const b = "4";
const sum = Number(a) + Number(b);
console.log(sum);
@check
sum === 19 :: \`sum\` should be the number 19
a === "15" && b === "4" :: Leave \`a\` and \`b\` as they are
$out.includes("19") :: Write it in the console
=== lesson | j-prompt | Ask a question | prompt() asks the person something and gives you the answer.
@like
A waiter asks "What would you like?" and writes it down, so the kitchen can use it.
@teach
\`prompt("question")\` asks and waits. The answer comes back, so save it in a variable.

The answer is **always text**. For maths, turn it into a number with \`Number( )\`.

On this site, type the answers in the **Answers** box before you run, one on each line.
@code
const name = prompt("Your name?");
const age = Number(prompt("Your age?"));
console.log(\`Hi \${name}! In 10 years you will be \${age + 10}.\`);
@stdin
Sam
30
@parts
prompt("Your name?") :: Asks the question and waits for the answer.
const name = :: Saves the answer, so you can use it later.
Number( :: Turns the text into a real number.
\${age + 10} :: This is right only because age is a number. Otherwise you would get 3010.
@play
Take out \`Number( )\` around the second prompt and see what happens to the maths.
@quiz
Someone types 7. What does prompt give you?
* The text "7"
- The number 7
- true
? It is always text, so use \`Number()\` before you count with it.
@do
Ask for a width and a height. Write the area, which is the two multiplied.
@stdin
6
7
@start

@hint
Use \`Number(prompt("..."))\` two times.
@hint
Then \`console.log(width * height);\`
@answer
const width = Number(prompt("Width?"));
const height = Number(prompt("Height?"));
console.log(width * height);
@check
($src.match(/prompt\\(/g) || []).length >= 2 :: Ask two questions with \`prompt\`
$out.includes("42") :: With 6 and 7, it should write 42
=== project | j-p1 | Project: a bill splitter | A small program people can really use.
@do
Friends share a restaurant bill. Ask for the bill, the number of people and the tip in percent. Work out the full price with the tip, and how much each person pays. Write one clear sentence for each, using template strings.
@stdin
100
4
10
@start

@hint
The tip is \`bill * tip / 100\`. Add it to the bill.
@hint
Each person pays the full price divided by the number of people.
@answer
const bill = Number(prompt("How much is the bill?"));
const people = Number(prompt("How many people?"));
const tip = Number(prompt("Tip in percent?"));
const total = bill + bill * tip / 100;
const each = total / people;
console.log(\`With the tip, the bill is \${total} dollars.\`);
console.log(\`Each person pays \${each} dollars.\`);
@check
($src.match(/prompt\\(/g) || []).length >= 3 :: Ask three questions
$out.includes("110") :: With 100 and a 10% tip, the full price is 110
$out.includes("27.5") :: Each of the 4 people pays 27.5
($src.match(/\\$\\{/g) || []).length >= 2 :: Use template strings for your sentences
=== world | Decisions and loops | Let the program choose, and repeat without getting tired
=== lesson | j-if | If | An if runs some code only when something is true.
@like
"If it is raining, take an umbrella." First you check. Then you decide.
@teach
The question goes in round brackets \`( )\`. What to do goes in curly brackets \`{ }\`.

Compare with \`>\` bigger, \`<\` smaller, \`>=\` bigger or the same, \`===\` the same, and \`!==\` not the same.

One \`=\` puts something in a box. **Three** \`===\` ask "are these exactly the same?". There is also \`==\` with two, but it can surprise you, so use three.
@code
const age = 20;
if (age >= 18) {
  console.log("You can vote.");
}
console.log("Goodbye");
@parts
if :: Starts the question.
(age >= 18) :: The question. The answer is true or false.
{ :: Do everything from here...
console.log("You can vote."); :: This runs only when the answer is true.
} :: ...up to here.
console.log("Goodbye"); :: Outside the brackets, so it always runs.
@play
Change the age to 12 and run it again.
@quiz
Which one asks if x is 5?
* x === 5
- x = 5
- x => 5
? One \`=\` puts 5 in the box. Three compare.
@do
If \`battery\` is less than 20, write \`Charge me!\`. Always write \`Done\` at the end.
@start
const battery = 12;
@hint
Start with \`if (battery < 20) {\`.
@hint
The \`Done\` line goes after the closing \`}\`.
@answer
const battery = 12;
if (battery < 20) {
  console.log("Charge me!");
}
console.log("Done");
@check
/if\\s*\\(\\s*battery/.test($src) :: Use an \`if\` that checks \`battery\`
$out.includes("Charge me!") :: With 12, it should write \`Charge me!\`
$out.trim().endsWith("Done") && /\\}\\s*console\\.log\\(\\s*["'\`]Done/.test($src) :: Write \`Done\` at the end, outside the if
=== lesson | j-else | Else and else if | Say what to do when the answer is no.
@like
At a crossing: if the light is green, walk. If it is yellow, get ready. Otherwise, stop.
@teach
\`else\` means "otherwise". It runs when the if was false.

\`else if\` asks another question, but only if the ones before were false. The computer takes the **first** true one and skips the rest.

For a small choice there is a short way: \`question ? yes : no\`. It is called the **ternary**. Read \`?\` as "then" and \`:\` as "otherwise".
@code
const score = 75;
if (score >= 90) {
  console.log("Amazing");
} else if (score >= 60) {
  console.log("You passed");
} else {
  console.log("Try again");
}
const word = score > 50 ? "good" : "bad";
console.log(word);
@parts
if (score >= 90) { :: The first question. 75 isn't enough, so go on.
} else if (score >= 60) { :: The second question. This one is true.
} else { :: Only when everything above was false.
score > 50 ? "good" : "bad" :: A short if. Is score more than 50? Then "good", otherwise "bad".
@play
Try the scores 95, 60 and 10.
@quiz
What is in x after const x = 3 > 5 ? "yes" : "no"?
* "no"
- "yes"
- false
? 3 isn't bigger than 5, so you get the part after the \`:\`.
@do
Put the ticket in a variable \`ticket\`: \`"free"\` if \`age\` is under 5, \`"child"\` if it is under 18, and \`"adult"\` otherwise. Write it in the console.
@start
const age = 12;
let ticket;
@hint
Three parts: \`if (age < 5) { }\`, \`else if (age < 18) { }\` and \`else { }\`.
@hint
Inside each one, put a value in the box: \`ticket = "free";\`
@answer
const age = 12;
let ticket;
if (age < 5) {
  ticket = "free";
} else if (age < 18) {
  ticket = "child";
} else {
  ticket = "adult";
}
console.log(ticket);
@check
ticket === "child" :: With 12, \`ticket\` should be \`child\`
/free/.test($src) && /adult/.test($src) :: Write all three answers
$out.includes("child") :: Write the ticket in the console
=== lesson | j-logic | And, or, not | Join small questions into a bigger one.
@like
"You can play if your homework is done **and** your room is clean." Both must be true.
@teach
\`&&\` means **and**: both sides must be true. \`||\` means **or**: one true side is enough. \`!\` means **not**: it turns true into false.

The \`|\` key is often near Enter or the left Shift.

Some values count as false: \`0\`, empty text \`""\`, \`null\`, \`undefined\`. Everything else counts as true. So \`if (name)\` asks "is there a name?".
@code
const age = 25;
const hasTicket = true;
if (age >= 18 && hasTicket) {
  console.log("Come in");
}
const day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
  console.log("Weekend!");
}
if (!hasTicket) {
  console.log("Buy a ticket");
}
@parts
age >= 18 && hasTicket :: Both must be true.
day === "Saturday" || day === "Sunday" :: One of them is enough. Write each question in full.
!hasTicket :: The opposite. hasTicket is true, so this is false.
@play
Set \`hasTicket\` to \`false\` and see which lines change.
@quiz
What is true && false?
* false
- true
- undefined
? \`&&\` needs both sides to be true.
@do
Make \`canRide\`. It is true if \`height\` is at least 120 **and** the ride is **not** \`closed\`. Write it in the console.
@start
const height = 130;
const closed = false;
@hint
You don't need an if. A question already gives true or false.
@hint
\`const canRide = height >= 120 && !closed;\`
@answer
const height = 130;
const closed = false;
const canRide = height >= 120 && !closed;
console.log(canRide);
@check
canRide === true :: With these values, \`canRide\` should be \`true\`
/&&/.test($src) && /!\\s*closed|closed\\s*===\\s*false/.test($src) :: Use \`&&\` and \`!\`
$out.includes("true") :: Write it in the console
=== mix | j-m2 | Rock, paper, scissors | Decide who wins.
@do
Two players choose \`rock\`, \`paper\` or \`scissors\`. Put \`"A wins"\`, \`"B wins"\` or \`"Draw"\` in \`result\` and write it. Rock beats scissors, scissors beats paper, and paper beats rock.
@start
const a = "paper";
const b = "rock";
let result;
@hint
Check for a draw first: \`if (a === b)\`.
@hint
Then check the three ways A can win, joined with \`||\`. Otherwise B wins.
@hint
One way to win looks like \`(a === "rock" && b === "scissors")\`.
@answer
const a = "paper";
const b = "rock";
let result;
if (a === b) {
  result = "Draw";
} else if (
  (a === "rock" && b === "scissors") ||
  (a === "scissors" && b === "paper") ||
  (a === "paper" && b === "rock")
) {
  result = "A wins";
} else {
  result = "B wins";
}
console.log(result);
@check
result === "A wins" :: Paper beats rock, so A should win
/B wins/.test($src) && /Draw/.test($src) :: Write all three results
["rock", "paper", "scissors"].every(w => $src.replace(/const [ab] = .*/g, "").includes(w)) :: Check every way to win
$out.includes("A wins") :: Write the result
=== lesson | j-for | For loops | A for loop does the same thing again and again.
@like
Running laps: start at lap 1, stop after lap 5, and count one more each time you pass the line.
@teach
A for loop has three parts in its brackets, with \`;\` between them.

**Start**: \`let i = 1\` makes a counter. **Go on while**: \`i <= 5\` is checked before each round. **Step**: \`i++\` happens after each round.

Programmers often use \`i\` for the counter, and often start at 0. Then the loop is \`for (let i = 0; i < 5; i++)\`, which also runs 5 times.
@code
for (let i = 1; i <= 3; i++) {
  console.log(\`Lap \${i}\`);
}
console.log("Finished!");
@parts
let i = 1; :: The start. The counter i begins at 1. This happens once.
i <= 3; :: The check. Go on as long as this is true.
i++ :: The step. Add 1 to i after each round.
console.log(\`Lap \${i}\`); :: This runs in every round, and i is different each time.
@play
Make it count from 10 down to 1. Start at 10, check \`i >= 1\`, and step with \`i--\`.
@quiz
How many times does for (let i = 0; i < 4; i++) run?
* 4
- 3
- 5
? i is 0, 1, 2 and 3. When it is 4, the check is false.
@do
Write the 6 times table, from \`6\` to \`60\`, with one number on each line. Use a loop.
@start

@hint
Count from 1 to 10.
@hint
Inside the loop: \`console.log(i * 6);\`
@answer
for (let i = 1; i <= 10; i++) {
  console.log(i * 6);
}
@check
/\\b(for|while)\\s*\\(/.test($src) :: Use a loop
$out.trim().split(/\\s+/).join() === Array.from({ length: 10 }, (_, i) => (i + 1) * 6).join() :: Write 6, 12, 18 and so on, up to 60
=== lesson | j-while | While loops | A while loop goes on as long as something is true.
@like
"Keep stirring while the soup is too hot." You don't know how many times. You check each time.
@teach
Use \`for\` when you know how many times. Use \`while\` when you don't.

Something inside must **change**, or it never ends. That is an infinite loop. This site stops it for you after a few seconds.

\`break\` jumps out of the loop at once. \`continue\` skips the rest of this round and goes to the next one.
@code
let money = 10;
while (money >= 3) {
  console.log(\`Buy a snack. I have \${money}\`);
  money -= 3;
}
console.log(\`Left: \${money}\`);
@parts
while (money >= 3) :: Check. If it is true, do the lines inside. Then check again.
money -= 3; :: The change that lets the loop end.
console.log(\`Left: \${money}\`); :: Runs once, after the loop.
@play
Add \`if (money < 6) break;\` at the end of the loop. It stops earlier.
@quiz
What does break do?
* Leaves the loop at once
- Stops the whole program
- Skips one round
? To skip just one round, use \`continue\`.
@do
A plant is 5 cm tall and doubles its height every week. Count how many weeks it takes to be **more than** 100 cm. Put the answer in \`weeks\` and write it.
@start
let height = 5;
let weeks = 0;
@hint
Go on \`while (height <= 100)\`.
@hint
In each round: \`height *= 2;\` and \`weeks++;\`
@answer
let height = 5;
let weeks = 0;
while (height <= 100) {
  height *= 2;
  weeks++;
}
console.log(weeks);
@check
/\\b(while|for)\\s*\\(/.test($src) :: Use a loop
weeks === 5 :: \`weeks\` should be 5
height === 160 :: The plant should be 160 cm at the end
$out.includes("5") :: Write the answer
=== lesson | j-loopif | Count and collect | Put an if inside a loop.
@like
At the door of a party you hold a counter. When a guest comes in, you click it.
@teach
Make a variable **before** the loop, change it **inside** the loop, and use it **after** the loop.

A number is even if nothing is left over when you divide by 2: \`i % 2 === 0\`.

A loop can be inside another loop. The inside one runs all its rounds for each round of the outside one.
@code
let total = 0;
for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) {
    total += i;
  }
}
console.log(total);

for (let row = 1; row <= 3; row++) {
  console.log("*".repeat(row));
}
@parts
let total = 0; :: Starts empty, before the loop.
if (i % 2 === 0) { :: Is i even?
total += i; :: Adds only the even numbers: 2, 4 and 6.
"*".repeat(row) :: Text two times, three times and so on. It draws a triangle.
@play
Change the triangle to 8 rows.
@quiz
Where does let total = 0 go?
* Before the loop
- Inside the loop
- After the loop
? Inside the loop, it would go back to 0 in every round.
@do
The famous FizzBuzz! Count from 1 to 15. Write \`Fizz\` if you can divide by 3, \`Buzz\` if you can divide by 5, and \`FizzBuzz\` if you can divide by both. Otherwise, write the number.
@start

@hint
Check for both first. If you check for 3 first, 15 becomes just Fizz.
@hint
Both means \`i % 3 === 0 && i % 5 === 0\`.
@answer
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
@check
/\\b(for|while)\\s*\\(/.test($src) :: Use a loop
$out.trim().split("\\n").length === 15 :: Write exactly 15 lines
$out.trim().split("\\n").slice(0, 6).join() === "1,2,Fizz,4,Buzz,Fizz" :: The first lines should be 1, 2, Fizz, 4, Buzz, Fizz
$out.trim().endsWith("FizzBuzz") :: The last line should be \`FizzBuzz\`
=== project | j-p2 | Project: guess the number | Your first real game.
@do
The secret number is 7. Keep asking until the guess is right. Write \`Higher\` if the guess is too small and \`Lower\` if it is too big. When it is right, write \`Correct!\` and how many tries it took.
@stdin
3
9
7
@start
const secret = 7;
@hint
\`while (true)\` goes on until you \`break\`.
@hint
Count the tries: \`let tries = 0;\` before the loop and \`tries++\` inside it.
@hint
Turn the answer into a number before you compare it.
@answer
const secret = 7;
let tries = 0;
while (true) {
  const guess = Number(prompt("Guess?"));
  tries++;
  if (guess < secret) {
    console.log("Higher");
  } else if (guess > secret) {
    console.log("Lower");
  } else {
    console.log(\`Correct! It took \${tries} tries.\`);
    break;
  }
}
@check
/\\b(while|for)\\s*\\(/.test($src) :: Use a loop
/Higher[\\s\\S]*Lower/.test($out) :: Say \`Higher\` for 3 and then \`Lower\` for 9
$out.split("Correct!").length === 2 :: Say \`Correct!\` once for 7
/3/.test($out.split("Correct!")[1]) :: Say that it took 3 tries
=== world | Collections and functions | Keep many things together and make your own commands
=== lesson | j-functions | Functions | A function is your own command.
@like
"Make tea" is short, but it means: boil water, get a cup, pour, wait. You explain it once. After that you only say the name.
@teach
\`function\` means "here is how you do this job". The steps go inside \`{ }\`.

Making a function doesn't run it. You run it by writing its name with brackets. That is **calling** it.

In the brackets you can ask for things the job needs, called **parameters**. \`return\` gives an answer back, so you can save it. It also ends the function.
@code
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
greet("Ana");
greet("Ben");

function add(a, b) {
  return a + b;
}
const sum = add(2, 3);
console.log(sum);
@parts
function greet :: Makes a new command called greet.
(name) :: What the job needs. It gets a value when you call it.
greet("Ana"); :: Calls the function. Now name is "Ana".
return a + b; :: Gives the answer back.
const sum = add(2, 3); :: The answer, 5, goes into sum.
@play
Change \`return\` to \`console.log( )\`. Now \`sum\` is \`undefined\`, because nothing came back.
@quiz
What does return do?
* Gives a value back to the place that called the function
- Shows a value on the screen
- Starts the function again
? To show something use \`console.log\`. To hand it back use \`return\`.
@do
Make a function \`double\` that takes a number and **returns** it times 2. Put \`double(21)\` in a variable called \`answer\` and write it.
@start

@hint
\`function double(n) { }\` with one \`return\` inside.
@hint
\`const answer = double(21);\`
@answer
function double(n) {
  return n * 2;
}
const answer = double(21);
console.log(answer);
@check
double(5) === 10 && double(0) === 0 :: \`double(5)\` should give back 10
answer === 42 :: Put \`double(21)\` in \`answer\`
$out.includes("42") :: Write it in the console
=== lesson | j-arrows | Arrow functions | A shorter way to write a function.
@like
"Please bring me the salt" and "Salt?" mean the same. The second is just shorter.
@teach
\`(a, b) => a + b\` is a whole function. The arrow \`=>\` means "gives". It has no name, so you put it in a \`const\`.

If there is only one line, you can leave out \`{ }\` and \`return\`. If you use \`{ }\`, you must write \`return\` yourself. Forgetting it is a very common mistake!

A parameter can have a normal value: \`(name = "friend")\`. It is used when nothing is given.
@code
const add = (a, b) => a + b;
console.log(add(2, 3));

const hello = (name = "friend") => {
  const text = \`Hello, \${name}!\`;
  return text;
};
console.log(hello());
console.log(hello("Mia"));
@parts
(a, b) :: What the function needs.
=> :: The arrow. Read it as "gives".
a + b; :: The answer. No return is needed here.
name = "friend" :: If nobody gives a name, use friend.
return text; :: Needed here, because this function uses curly brackets.
@play
Write a new arrow function that squares a number: \`n * n\`.
@quiz
What is wrong with const f = (x) => { x * 2 }?
* It needs return, because it has { }
- Arrows can't multiply
- x needs quotes
? With \`{ }\`, nothing comes back unless you write \`return\`.
@do
Write an arrow function \`isAdult\` that takes an \`age\` and gives back \`true\` if it is 18 or more. Then write \`fullName\`, which takes \`first\` and \`last\` and gives them back with a space between.
@start

@hint
A question already gives true or false: \`age >= 18\`.
@hint
\`const fullName = (first, last) => ...\` with a template string.
@answer
const isAdult = (age) => age >= 18;
const fullName = (first, last) => \`\${first} \${last}\`;
console.log(isAdult(20));
console.log(fullName("Ada", "Lovelace"));
@check
isAdult(18) === true && isAdult(17) === false :: \`isAdult(18)\` is true and \`isAdult(17)\` is false
fullName("Ada", "Lovelace") === "Ada Lovelace" :: \`fullName("Ada", "Lovelace")\` should be \`Ada Lovelace\`
($src.match(/=>/g) || []).length >= 2 :: Use arrow functions for both
=== lesson | j-arrays | Arrays | An array keeps many things in one variable.
@like
A train has many wagons. Each has a number, and you can add more at the end.
@teach
An array goes in square brackets \`[ ]\`, with commas between the things.

Each place has a number, called an **index**. Counting starts at **0**! So \`[0]\` is the first and \`[1]\` is the second. \`.at(-1)\` gives the last one.

\`.push(x)\` adds to the end. \`.pop()\` takes the last one off. \`.length\` is how many there are. \`.includes(x)\` asks if something is there.

To visit everything, use \`for (const thing of list)\`.
@code
const fruits = ["apple", "pear", "plum"];
console.log(fruits[0]);
fruits.push("kiwi");
console.log(fruits.length);
console.log(fruits.includes("pear"));
for (const fruit of fruits) {
  console.log(\`I like \${fruit}\`);
}
@parts
["apple", "pear", "plum"] :: Three things in one array.
fruits[0] :: The first thing: apple.
fruits.push("kiwi"); :: Adds kiwi at the end. This works with const, because the box stays the same. Only what is inside changes.
fruits.length :: How many there are now: 4.
const fruit of fruits :: Each round, fruit is the next thing.
@play
Try \`console.log(fruits[10])\`. There is nothing there, so you get \`undefined\`.
@quiz
const c = ["red", "green", "blue"]. What is c[1]?
* green
- red
- blue
? Counting starts at 0, so \`[1]\` is the second one.
@do
Make an array \`films\` with three films. Add one more with \`push\`. Then use a loop to write all of them.
@start

@hint
\`const films = ["...", "...", "..."];\` and then \`films.push("...");\`
@hint
\`for (const film of films) { console.log(film); }\`
@answer
const films = ["Up", "Jaws", "Alien"];
films.push("Coco");
for (const film of films) {
  console.log(film);
}
@check
Array.isArray(films) && films.length === 4 :: \`films\` should have 4 films at the end
/\\.push\\(/.test($src) :: Add the last one with \`push\`
films.every(f => $out.includes(f)) && /\\bfor\\s*\\(|forEach/.test($src) :: Write all of them with a loop
=== mix | j-m3 | Class results | Functions that work on arrays.
@do
Write a function \`average(numbers)\` that returns the average: everything added, divided by how many there are. Write a function \`highest(numbers)\` that returns the biggest number. Use loops.
@start
const marks = [70, 85, 90, 55];

@hint
For the average: start a \`total\` at 0, add each number in a loop, and then divide by \`numbers.length\`.
@hint
For the highest: start with \`let best = numbers[0];\`. If a number is bigger, it becomes the new best.
@answer
const marks = [70, 85, 90, 55];

function average(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total / numbers.length;
}

function highest(numbers) {
  let best = numbers[0];
  for (const n of numbers) {
    if (n > best) {
      best = n;
    }
  }
  return best;
}

console.log(average(marks));
console.log(highest(marks));
@check
average([70, 85, 90, 55]) === 75 :: The average of the marks should be 75
average([2, 4]) === 3 :: It should work for other lists too
highest([70, 85, 90, 55]) === 90 && highest([-5, -2]) === -2 :: \`highest\` should find the biggest number, even with minus numbers
=== lesson | j-objects | Objects | An object keeps facts about one thing together.
@like
A library card has a name, a number and a date. All of them are about one person.
@teach
An object uses curly brackets. Each fact has a **key** (its name) and a **value**, with a colon between them.

Use a dot to read a fact: \`pet.name\`. You can change it, or add a new one, in the same way.

An object can have its own functions, called **methods**. Inside one, \`this\` means "this object".

You will often see an **array of objects**: a list where each thing has many facts.
@code
const pet = {
  name: "Milo",
  age: 4,
  speak() {
    return \`\${this.name} says meow\`;
  },
};
console.log(pet.name);
pet.age = 5;
pet.colour = "orange";
console.log(pet.age, pet.colour);
console.log(pet.speak());
@parts
name: "Milo", :: The key is name and the value is Milo. A comma ends each fact.
speak() { :: A function that belongs to this object.
this.name :: The name of this object.
pet.age = 5; :: Changes a fact.
pet.colour = "orange"; :: Adds a new fact.
@play
Add your own pet as a second object.
@quiz
const car = { doors: 4 }. How do you get the 4?
* car.doors
- car[0]
- doors.car
? Object first, then a dot, then the key.
@do
Make an object \`book\` with a \`title\` (text), \`pages\` (a number) and \`read\` (false). Then change \`read\` to true. Write the title in the console.
@start

@hint
\`const book = { title: "...", pages: 300, read: false };\`
@hint
Change it with \`book.read = true;\`
@answer
const book = { title: "Momo", pages: 300, read: false };
book.read = true;
console.log(book.title);
@check
typeof book.title === "string" && typeof book.pages === "number" :: Make \`book\` with a \`title\` and \`pages\`
/read\\s*:\\s*false/.test($src) && book.read === true :: Start \`read\` as false, and change it to true
$out.includes(book.title) :: Write the title
=== lesson | j-mapfilter | Map and filter | Make new arrays from old ones.
@like
In a juice factory, one machine throws out bad apples. The next one turns every apple into juice.
@teach
\`.filter(test)\` keeps only the things where the test is true. \`.map(change)\` turns every thing into something new. \`.find(test)\` gives the first one that fits.

You hand each of them a small function. It runs once for every thing in the array.

They don't change the old array. They give you a **new** one. So you can put one after the other.
@code
const prices = [5, 12, 8, 30];
const cheap = prices.filter((p) => p < 10);
const doubled = prices.map((p) => p * 2);
console.log(cheap);
console.log(doubled);
console.log(prices.find((p) => p > 10));

const labels = prices.filter((p) => p >= 10).map((p) => \`$\${p}\`);
console.log(labels);
@parts
prices.filter( :: Keep only some of them.
(p) => p < 10 :: The test. p is one price at a time.
prices.map( :: Change every one of them.
(p) => p * 2 :: What each price turns into.
prices.find((p) => p > 10) :: The first one that is more than 10: 12.
.map((p) => \`$\${p}\`) :: After filtering, turns what is left into text such as $12.
@play
Write \`prices\` in the console at the end. It hasn't changed.
@quiz
Which one keeps only some things from a list?
* filter
- map
- push
? \`filter\` keeps some of them. \`map\` changes all of them.
@do
From \`people\`, make \`adults\`, an array with the **names** of everyone who is 18 or older. Use \`filter\` and \`map\`.
@start
const people = [
  { name: "Ana", age: 31 },
  { name: "Ben", age: 12 },
  { name: "Cy", age: 18 },
];
@hint
First keep the right people: \`people.filter((p) => p.age >= 18)\`.
@hint
Then turn each person into their name: \`.map((p) => p.name)\`.
@answer
const people = [
  { name: "Ana", age: 31 },
  { name: "Ben", age: 12 },
  { name: "Cy", age: 18 },
];
const adults = people.filter((p) => p.age >= 18).map((p) => p.name);
console.log(adults);
@check
JSON.stringify(adults) === '["Ana","Cy"]' :: \`adults\` should be \`["Ana", "Cy"]\`
/\\.filter\\(/.test($src) && /\\.map\\(/.test($src) :: Use \`filter\` and \`map\`
people.length === 3 :: Don't change \`people\`
=== lesson | j-reduce | Sort and reduce | Put things in order, or turn a list into one value.
@like
A snowball rolls down a hill. With every turn it gets bigger, and at the bottom you have one big ball.
@teach
\`.sort()\` puts things in order. For numbers you **must** give it a rule: \`(a, b) => a - b\`. Without it, JavaScript sorts numbers like words, and 10 comes before 9!

\`.reduce()\` rolls a list into one value. It has two parts: a function, and a start value. The function gets what you have **so far** and the **next** thing, and gives back the new "so far".

Sort changes the array itself. Use \`.toSorted()\` if you want to keep the old one.
@code
const scores = [10, 9, 100, 1];
console.log(scores.toSorted());
console.log(scores.toSorted((a, b) => a - b));

const total = scores.reduce((sum, n) => sum + n, 0);
console.log(total);
@parts
scores.toSorted() :: Sorted like words: 1, 10, 100, 9. That is wrong for numbers!
(a, b) => a - b :: The rule for numbers, from small to big. Write b - a for big to small.
sum :: What we have so far.
n :: The next number.
sum + n :: The new "so far".
, 0); :: Where we start.
@play
Turn the order around with \`b - a\`.
@quiz
In reduce((sum, n) => sum + n, 0), what is the 0?
* The value to start with
- The first thing in the list
- The number of rounds
? Before the first round, \`sum\` is 0.
@do
Make \`total\`, the full price of the cart (price times count for each thing, added up). Make \`sorted\`, the cart from the most expensive price to the cheapest.
@start
const cart = [
  { name: "Tea", price: 3, count: 2 },
  { name: "Pot", price: 20, count: 1 },
  { name: "Cup", price: 5, count: 4 },
];
@hint
\`cart.reduce((sum, item) => sum + item.price * item.count, 0)\`
@hint
To compare objects, compare their prices: \`(a, b) => b.price - a.price\`.
@answer
const cart = [
  { name: "Tea", price: 3, count: 2 },
  { name: "Pot", price: 20, count: 1 },
  { name: "Cup", price: 5, count: 4 },
];
const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);
const sorted = cart.toSorted((a, b) => b.price - a.price);
console.log(total);
console.log(sorted);
@check
total === 46 :: \`total\` should be 46
sorted.map(i => i.name).join() === "Pot,Cup,Tea" :: \`sorted\` should go Pot, Cup, Tea
/reduce\\(/.test($src) :: Use \`reduce\` for the total
=== project | j-p3 | Project: a shopping cart | Functions, arrays and objects together.
@do
Build a cart. Start with an empty array \`cart\`. Write \`add(name, price)\`: if the thing is already in the cart, its \`count\` goes up by 1, otherwise it is added with a count of 1. Write \`remove(name)\`, which takes it out. Write \`total()\`, which returns the full price. Try them all.
@start
let cart = [];
@hint
Look for it first: \`const item = cart.find((i) => i.name === name);\`. If it isn't there, item is \`undefined\`.
@hint
Remove by keeping everything else: \`cart = cart.filter((i) => i.name !== name);\`
@answer
let cart = [];

function add(name, price) {
  const item = cart.find((i) => i.name === name);
  if (item) {
    item.count++;
  } else {
    cart.push({ name, price, count: 1 });
  }
}

function remove(name) {
  cart = cart.filter((i) => i.name !== name);
}

function total() {
  return cart.reduce((sum, i) => sum + i.price * i.count, 0);
}

add("Tea", 3);
add("Tea", 3);
add("Cup", 5);
console.log(total());
remove("Cup");
console.log(cart);
@check
(cart = [], add("x", 2), add("x", 2), cart.length === 1 && cart[0].count === 2) :: Adding the same thing twice should make its \`count\` 2
(cart = [], add("x", 2), add("x", 2), add("y", 5), total() === 9) :: \`total()\` should be price times count, added up
(cart = [], add("x", 2), add("y", 5), remove("x"), cart.length === 1 && cart[0].name === "y") :: \`remove\` should take out only that thing
$out.trim() :: Try your functions and write the results
=== world | Bring pages to life | Change the page, and listen to clicks and keys
=== lesson | j-dom | Find and change things | JavaScript can find any part of a page and change it.
@like
You point at someone in a crowd ("the one in the red hat") and then give them something. First find, then change.
@teach
\`document\` is the whole page. \`document.querySelector("...")\` finds the **first** thing that fits. In the quotes you write a CSS selector: \`h1\`, \`.big\` or \`#name\`.

What it finds is an **element**. \`.textContent\` is its text. \`.style\` changes its look. \`.classList\` adds or removes classes.

\`querySelectorAll\` finds **all** that fit. Then you can loop over them.

From here on, your code works on a real page. The HTML is already there.
@page
<h1>Good morning</h1>
<p class="info">It is quiet.</p>
<ul><li>Tea</li><li>Milk</li></ul>
@code
const title = document.querySelector("h1");
title.textContent = "Good night";
title.style.color = "navy";

const info = document.querySelector(".info");
info.textContent = \`There are \${document.querySelectorAll("li").length} things.\`;
@parts
document :: The whole page.
.querySelector("h1") :: Find the first h1.
title.textContent = :: Change the words inside it.
title.style.color = "navy"; :: Change a style. It works like CSS.
document.querySelectorAll("li") :: Find every li.
@play
Change the text of the first \`li\` as well.
@quiz
How do you find the thing with id="menu"?
* document.querySelector("#menu")
- document.querySelector("menu")
- document.find(id)
? Use the same selectors as in CSS. A \`#\` means id.
@do
Change the heading to \`Welcome back\` and make the paragraph's text \`green\`.
@taskpage
<h1>Hello</h1>
<p>You have mail.</p>
@start

@hint
Find the heading first, and then set its \`textContent\`.
@hint
\`document.querySelector("p").style.color = "green";\`
@answer
document.querySelector("h1").textContent = "Welcome back";
document.querySelector("p").style.color = "green";
@check
$text("h1") === "Welcome back" :: The heading should say \`Welcome back\`
$css("p", "color") === "rgb(0, 128, 0)" :: The paragraph should be green
=== lesson | j-events | Listen for clicks | An event is something that happens. You can wait for it.
@like
A shop bell rings when the door opens. The shopkeeper doesn't stare at the door. The bell tells them.
@teach
\`addEventListener("click", ...)\` means "when this is clicked, run this function". You hand it the function. The browser runs it later, each time it happens.

There are many events: \`click\`, \`input\` (someone types), \`submit\` (a form is sent), \`keydown\` (a key is pressed).

A normal plan: keep a number in a variable, change it on a click, and then show it on the page.
@page
<button>Like</button>
<p>0 likes</p>
@code
const button = document.querySelector("button");
const text = document.querySelector("p");
let likes = 0;

button.addEventListener("click", () => {
  likes++;
  text.textContent = \`\${likes} likes\`;
});
@parts
let likes = 0; :: Outside the function, so it isn't forgotten between clicks.
button.addEventListener( :: Tell the button to listen.
"click" :: What to listen for.
() => { :: The function to run each time. Nothing in it runs until someone clicks.
likes++; :: One more like.
text.textContent = \`\${likes} likes\`; :: Show the new number.
@play
Click the button in the preview. Then make every click add 10.
@quiz
Why is let likes = 0 outside the function?
* Inside, it would start at 0 again on every click
- Functions can't have variables
- It makes the button faster
? The function runs from the top on each click, so anything made inside starts fresh.
@do
Make the \`+\` button add 1 to the number, and the \`-\` button take 1 away.
@taskpage
<button id="minus">-</button>
<span id="number">0</span>
<button id="plus">+</button>
@start
let count = 0;
const number = document.querySelector("#number");
@hint
You need two listeners, one for \`#plus\` and one for \`#minus\`.
@hint
In each one, change \`count\` first. Then set \`number.textContent = count;\`.
@answer
let count = 0;
const number = document.querySelector("#number");

document.querySelector("#plus").addEventListener("click", () => {
  count++;
  number.textContent = count;
});
document.querySelector("#minus").addEventListener("click", () => {
  count--;
  number.textContent = count;
});
@check
(b => { b = Number($text("#number")); $("#plus").click(); $("#plus").click(); return Number($text("#number")) === b + 2; })() :: Two clicks on \`+\` should add 2
(b => { b = Number($text("#number")); $("#minus").click(); return Number($text("#number")) === b - 1; })() :: One click on \`-\` should take 1 away
=== lesson | j-create | Make new things | JavaScript can build new HTML while the page is open.
@like
With building bricks, you make a piece on the table first. Then you click it onto the castle.
@teach
Making something has three steps. **Make** it with \`document.createElement("li")\`. **Fill** it with \`textContent\`. **Attach** it with \`list.append(item)\`. Until you attach it, nobody can see it.

\`.remove()\` takes something off the page.

There is also \`innerHTML\`, which reads text as HTML. Never use it with words that a visitor typed, because they could sneak code into your page. \`textContent\` is safe.
@page
<ul></ul>
@code
const list = document.querySelector("ul");
const animals = ["Fox", "Owl", "Bear"];

for (const animal of animals) {
  const item = document.createElement("li");
  item.textContent = animal;
  item.addEventListener("click", () => item.remove());
  list.append(item);
}
@parts
document.createElement("li") :: Makes a new li. It isn't on the page yet.
item.textContent = animal; :: Fills it with a word.
item.addEventListener("click", () => item.remove()); :: Click an animal and it goes away.
list.append(item); :: Attaches it at the end of the list. Now you can see it.
@play
Click an animal in the preview. Then add more animals to the array.
@quiz
You made an element, but it doesn't show. What did you forget?
* To append it to something on the page
- To give it a colour
- To restart the browser
? An element that isn't attached is like a brick still on the table.
@do
Show each film from the array as an \`li\` in the list. Then write how many there are in the paragraph, like \`3 films\`.
@taskpage
<ul id="films"></ul>
<p id="count"></p>
@start
const films = ["Up", "Jaws", "Alien"];
@hint
Loop over the films. In each round: create, fill, append.
@hint
After the loop: \`\` document.querySelector("#count").textContent = \`\${films.length} films\`; \`\`
@answer
const films = ["Up", "Jaws", "Alien"];
const list = document.querySelector("#films");
for (const film of films) {
  const item = document.createElement("li");
  item.textContent = film;
  list.append(item);
}
document.querySelector("#count").textContent = \`\${films.length} films\`;
@check
$$("#films > li").map(l => l.textContent.trim()).join() === "Up,Jaws,Alien" :: Show the three films as \`li\`
$text("#count") === "3 films" :: The paragraph should say \`3 films\`
/createElement|innerHTML|insertAdjacent/.test($src) :: Let JavaScript make the items
=== mix | j-m4 | Light switch | One button, two states.
@do
Make a light switch. A click on the button adds the class \`dark\` to the \`body\`, and the next click removes it. The button says \`Turn off\` when it is light and \`Turn on\` when it is dark.
@taskpage
<button>Turn off</button>
<p>Can you see me?</p>
@css
.dark { background: #111; color: white; }
@start

@hint
\`document.body.classList.toggle("dark")\` adds the class, or removes it if it is already there.
@hint
\`toggle\` also tells you if the class is there now. Save that in a variable and use it to choose the words.
@answer
const button = document.querySelector("button");
button.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  button.textContent = dark ? "Turn on" : "Turn off";
});
@check
($("button").click(), document.body.classList.contains("dark")) :: The first click should add the class \`dark\`
$text("button") === "Turn on" :: When it is dark, the button should say \`Turn on\`
($("button").click(), !document.body.classList.contains("dark")) :: The next click should remove it
$text("button") === "Turn off" :: When it is light, the button should say \`Turn off\`
=== lesson | j-forms | Read what people type | Get words from a box and use them.
@like
You take a filled-in form from someone. You read it before you throw it away or file it.
@teach
\`.value\` is what is typed in a box. It is always text.

When a form is sent, the browser normally loads a new page. That would wipe out your work! \`event.preventDefault()\` stops it. The browser hands you the \`event\`, which holds facts about what happened.

Listen to \`submit\` on the **form**, not to \`click\` on the button. Then the Enter key works too. \`.trim()\` removes extra spaces.
@page
<form>
  <label>Name <input></label>
  <button>Say hi</button>
</form>
<p></p>
@code
const form = document.querySelector("form");
const input = document.querySelector("input");
const output = document.querySelector("p");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (name === "") {
    output.textContent = "Please type a name.";
    return;
  }
  output.textContent = \`Hi, \${name}!\`;
  input.value = "";
});
@parts
"submit" :: Happens when someone presses the button or the Enter key.
(event) :: The browser gives you facts about what happened.
event.preventDefault(); :: Don't load a new page.
input.value.trim() :: What was typed, without spaces around it.
return; :: Stops here, so the lines below don't run.
input.value = ""; :: Empties the box for the next name.
@play
Type a name in the preview and press Enter. Then try it with an empty box.
@quiz
Why do we call event.preventDefault()?
* To stop the browser from loading a new page
- To empty the form
- To check for mistakes
? Without it, the page reloads and everything you changed is gone.
@do
When the form is sent, add the text as a new \`li\` in the list, and empty the box. Don't add anything if the box is empty.
@taskpage
<form><input id="task" aria-label="Task"><button>Add</button></form>
<ul></ul>
@start
const form = document.querySelector("form");
const input = document.querySelector("#task");
const list = document.querySelector("ul");
@hint
Start with a \`submit\` listener and \`event.preventDefault()\`.
@hint
If \`input.value.trim()\` is empty, \`return\`. Otherwise create an li, fill it and append it.
@answer
const form = document.querySelector("form");
const input = document.querySelector("#task");
const list = document.querySelector("ul");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
  input.value = "";
});
@check
($("#task").value = "Read", $("form").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })) === false) :: Stop the page from loading again with \`preventDefault\`
$$("li").length === 1 && $text("li") === "Read" :: Add the text as an \`li\`
$("#task").value === "" :: Empty the box after adding
($("#task").value = "  ", $("form").dispatchEvent(new Event("submit", { cancelable: true })), $$("li").length === 1) :: Don't add anything when the box is empty
=== lesson | j-storage | Remember for next time | localStorage keeps things after the page is closed.
@like
Variables are like writing in sand. localStorage is a small notebook that stays in the visitor's browser.
@teach
\`localStorage.setItem("key", "value")\` saves. \`localStorage.getItem("key")\` reads it back. If there is nothing, you get \`null\`.

It can only hold **text**. To save an array or object, pack it with \`JSON.stringify()\`. To use it again, unpack it with \`JSON.parse()\`.

Never save passwords there, because other code on the page can read it. On this site, your practice notebook is emptied after each run.
@page
<p></p>
@code
const pet = { name: "Milo", age: 4 };
localStorage.setItem("pet", JSON.stringify(pet));

const saved = JSON.parse(localStorage.getItem("pet"));
document.querySelector("p").textContent = \`\${saved.name} is \${saved.age}\`;

const colour = localStorage.getItem("colour") ?? "blue";
console.log(colour);
@parts
localStorage.setItem("pet", :: Saves something under the name pet.
JSON.stringify(pet) :: Packs the object into text.
localStorage.getItem("pet") :: Reads the text back.
JSON.parse( :: Unpacks the text into an object.
?? "blue" :: If the left side is null (nothing saved), use "blue".
@play
Write \`localStorage.getItem("pet")\` in the console to see the packed text.
@quiz
How do you save an array in localStorage?
* Turn it into text with JSON.stringify first
- Save it directly
- You can't
? localStorage holds only text, so you pack it first.
@do
Save the array \`scores\` under the name \`scores\`. Then read it back into \`loaded\`, and show the first score in the paragraph.
@taskpage
<p></p>
@start
const scores = [120, 90, 45];
@hint
Save: \`localStorage.setItem("scores", JSON.stringify(scores));\`
@hint
Read: \`const loaded = JSON.parse(localStorage.getItem("scores"));\`
@answer
const scores = [120, 90, 45];
localStorage.setItem("scores", JSON.stringify(scores));
const loaded = JSON.parse(localStorage.getItem("scores"));
document.querySelector("p").textContent = loaded[0];
@check
localStorage.getItem("scores") === "[120,90,45]" :: Save the array as text under \`scores\`
Array.isArray(loaded) && loaded.length === 3 && loaded !== scores :: Read it back into \`loaded\`
$text("p") === "120" :: Show the first score in the paragraph
=== lesson | j-timers | Timers | Run something later, or again and again.
@like
\`setTimeout\` is an egg timer: it rings once. \`setInterval\` is a clock that ticks every second.
@teach
\`setTimeout(function, 1000)\` runs the function once, after 1000 milliseconds. That is one second.

\`setInterval(function, 1000)\` runs it every second, until you stop it with \`clearInterval\`. You need the number that \`setInterval\` gives you, so save it.

The code below a timer doesn't wait! It runs straight away, and the timer rings later.
@page
<h1>3</h1>
@code
const title = document.querySelector("h1");
let seconds = 3;

const timer = setInterval(() => {
  seconds--;
  title.textContent = seconds;
  if (seconds === 0) {
    clearInterval(timer);
    title.textContent = "Go!";
  }
}, 1000);
console.log("The countdown has started");
@parts
setInterval(() => { :: Do this again and again.
const timer = :: The number of this timer. We need it to stop it.
clearInterval(timer); :: Stop ticking.
}, 1000); :: Every 1000 milliseconds, which is one second.
console.log("The countdown has started"); :: Runs at once, before the first tick.
@play
Count down from 10, twice as fast.
@quiz
What shows first: console.log("A") inside setTimeout(..., 0), or console.log("B") on the next line?
* B
- A
- Both at the same time
? A timer always waits until the code that is running now is finished, even with 0.
@do
Show \`Loading...\` in the paragraph right away. After 300 milliseconds, change it to \`Ready!\`.
@taskpage
<p></p>
@start
const text = document.querySelector("p");
@hint
First set the text. Then start a \`setTimeout\`.
@hint
\`setTimeout(() => { text.textContent = "Ready!"; }, 300);\`
@answer
const text = document.querySelector("p");
text.textContent = "Loading...";
setTimeout(() => {
  text.textContent = "Ready!";
}, 300);
@check
$text("p") === "Loading..." :: It should say \`Loading...\` first
new Promise(r => setTimeout(() => r($text("p") === "Ready!"), 500)) :: Later it should say \`Ready!\`
/setTimeout\\(/.test($src) :: Use \`setTimeout\`
=== project | j-p4 | Project: a to-do app | A real app that remembers.
@do
Build a to-do app. Sending the form adds a task (never an empty one). A click on a task adds or removes the class \`done\`. The paragraph always shows how many are **not** done, like \`2 left\`. Every change is saved in localStorage under \`tasks\`.
@taskpage
<form><input aria-label="New task"><button>Add</button></form>
<ul></ul>
<p></p>
@css
.done { text-decoration: line-through; opacity: 0.5; }
li { cursor: pointer; }
@start
let tasks = [];

function draw() {

}
@hint
Keep the truth in the array, like \`{ text: "Read", done: false }\`. After every change, call \`draw()\` to build the list again from the array.
@hint
At the start of \`draw\`, empty the list: \`list.replaceChildren();\`. Then make one li for each task.
@hint
At the end of \`draw\`, save: \`localStorage.setItem("tasks", JSON.stringify(tasks));\`
@answer
let tasks = [];
const form = document.querySelector("form");
const input = document.querySelector("input");
const list = document.querySelector("ul");

function draw() {
  list.replaceChildren();
  for (const task of tasks) {
    const item = document.createElement("li");
    item.textContent = task.text;
    item.classList.toggle("done", task.done);
    item.addEventListener("click", () => {
      task.done = !task.done;
      draw();
    });
    list.append(item);
  }
  document.querySelector("p").textContent = \`\${tasks.filter((t) => !t.done).length} left\`;
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  draw();
});
draw();
@check
(["Read", "Cook", " "].forEach(t => { $("input").value = t; $("form").dispatchEvent(new Event("submit", { cancelable: true })); }), $$("li").length === 2) :: Sending the form adds a task, but never an empty one
$text("p") === "2 left" :: With two open tasks, it should say \`2 left\`
($("li").click(), $$("li")[0].classList.contains("done")) :: A click on a task should add the class \`done\`
$text("p") === "1 left" :: Then it should say \`1 left\`
JSON.parse(localStorage.getItem("tasks")).length === 2 :: Save the tasks in localStorage under \`tasks\`
($$("li")[0].click(), !$$("li")[0].classList.contains("done")) :: A second click should remove \`done\`
=== world | Expert JavaScript | The tools professionals use every day
=== lesson | j-destructure | Unpack and spread | Take things out of objects and arrays quickly.
@like
You open a suitcase and lay the socks here and the shirts there, in one go.
@teach
\`const { name, age } = person\` makes two variables from an object. The names must match the keys. This is called **destructuring**.

With arrays, the place decides: \`const [first, second] = list\`.

Three dots \`...\` **spread** things out. \`[...a, ...b]\` joins two arrays. \`{ ...person, age: 31 }\` makes a copy with one change. The old one stays as it was.

\`person.address?.city\` reads safely. If there is no address, you get \`undefined\` instead of an error.
@code
const person = { name: "Ana", age: 30, city: "Rome" };
const { name, ...rest } = person;
console.log(name, rest);

const [first, second] = ["gold", "silver", "bronze"];
console.log(first, second);

const older = { ...person, age: 31 };
console.log(person.age, older.age);
console.log(person.address?.street);
@parts
{ name, ...rest } :: Takes out the name. Everything else goes into rest.
[first, second] :: The first two things in the array.
{ ...person, age: 31 } :: A copy of person, but with a new age.
person.address?.street :: There is no address, so this is undefined, and not an error.
@play
Take the \`city\` out into its own variable too.
@quiz
What does [...a, 4] make?
* A new array with everything in a, and then 4
- An array inside an array
- It changes a
? The dots pour out what is in \`a\` into a new array.
@do
Write \`birthday(person)\`. It returns a **copy** with \`age\` one higher, and doesn't change the old one. Then use destructuring to get \`title\` out of \`book\`.
@start
const book = { title: "Momo", pages: 300 };
@hint
\`return { ...person, age: person.age + 1 };\`
@hint
\`const { title } = book;\`
@answer
const book = { title: "Momo", pages: 300 };
const birthday = (person) => ({ ...person, age: person.age + 1 });
const { title } = book;
console.log(title, birthday({ name: "Ana", age: 30 }));
@check
(p => birthday(p).age === 31 && birthday(p).name === "Ana")({ name: "Ana", age: 30 }) :: \`birthday\` should give back a copy with the age one higher
(p => (birthday(p), p.age === 30))({ name: "Ana", age: 30 }) :: The old person must not change
title === "Momo" && /\\{\\s*title[^}]*\\}\\s*=/.test($src) :: Get \`title\` with destructuring
=== lesson | j-errors | When things go wrong | Catch an error, so your program can go on.
@like
A trapeze artist has a net. They try not to fall. If they do, the net catches them and the show goes on.
@teach
An error stops your code. Put risky lines in \`try\`. If one fails, the computer jumps to \`catch\` instead of stopping.

\`error.message\` says what went wrong. \`finally\` runs at the end, whether it worked or not.

You can make your own error with \`throw new Error("...")\`. Do it when somebody uses your function in a wrong way. A clear error now is better than a strange mistake later.
@code
function half(n) {
  if (typeof n !== "number") {
    throw new Error("half needs a number");
  }
  return n / 2;
}

try {
  console.log(half(10));
  console.log(half("ten"));
  console.log("Never shown");
} catch (error) {
  console.log("Problem:", error.message);
} finally {
  console.log("All done");
}
@parts
throw new Error("half needs a number"); :: Makes an error on purpose and stops here.
try { :: Try these lines.
half("ten") :: This throws an error, so we jump straight to catch.
catch (error) :: Runs only if something failed. error holds the facts.
error.message :: The words of the error.
finally { :: Always runs at the end.
@play
Change \`"ten"\` to \`20\`. Now nothing fails.
@quiz
After an error inside try, what happens to the rest of the try part?
* It is skipped
- It runs again
- It runs after catch
? The computer jumps straight to \`catch\`.
@do
Write \`readJson(text)\`. It gives back the unpacked data. If the text isn't proper JSON, it gives back \`null\` instead of failing.
@start

@hint
\`JSON.parse(text)\` throws an error if the text is wrong.
@hint
Put \`return JSON.parse(text);\` in a \`try\`, and \`return null;\` in the \`catch\`.
@answer
function readJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
console.log(readJson('{"a": 1}'));
console.log(readJson("oops"));
@check
readJson('{"a": 1}').a === 1 :: Good JSON should be unpacked
readJson("oops") === null :: Bad JSON should give \`null\`
/catch/.test($src) :: Use \`try\` and \`catch\`
=== lesson | j-promises | Wait with await | Some jobs take time. await waits for them.
@like
You order food and get a buzzer. You don't stand at the counter. When the food is ready, the buzzer rings.
@teach
Getting something from the internet takes time. So the job gives you a **promise** at once: "you will get it later". That is the buzzer.

\`await\` waits for the promise and gives you the real thing. You can use it only in a function marked \`async\`.

While you wait, the rest of the page still works. That is the point!

\`fetch\` is the famous one. It gets data from a web address. It doesn't work here, because your practice code is cut off from the internet, so we make our own slow job.
@code
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getUser() {
  await wait(500);
  return { name: "Ana" };
}

async function start() {
  console.log("Loading...");
  const user = await getUser();
  console.log(\`Hello, \${user.name}\`);
}
start();
console.log("This runs while we wait");
@parts
new Promise((resolve) => :: Makes a promise. Call resolve when the job is done.
async function getUser() :: async means "this takes time". It always gives back a promise.
await wait(500); :: Wait half a second here.
const user = await getUser(); :: Wait for the promise, and then put the real user in the box.
console.log("This runs while we wait"); :: Doesn't wait, so it shows before Hello.
@play
Take away the \`await\` before \`getUser()\`. You get the buzzer instead of the food.
@quiz
What does await do?
* Waits for a promise and gives you its value
- Stops the whole page
- Makes the code faster
? Only this function waits. Everything else goes on.
@do
Write an async function \`makeTea\`. It writes \`Boiling\`, waits 200 milliseconds, writes \`Pouring\`, and gives back \`"Tea"\`. Call it and write what it gives you.
@start
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
@hint
\`async function makeTea() { }\` with \`await wait(200);\` in the middle.
@hint
Outside, you can write \`makeTea().then((tea) => console.log(tea));\` or use \`await\` in another async function.
@answer
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log("Boiling");
  await wait(200);
  console.log("Pouring");
  return "Tea";
}

async function start() {
  console.log(await makeTea());
}
start();
@check
/async/.test($src) && /await/.test($src) :: Use \`async\` and \`await\`
$out.trim().split("\\n").slice(0, 3).join() === "Boiling,Pouring,Tea" :: Write Boiling, then Pouring, then Tea
makeTea().then(t => t === "Tea") :: \`makeTea\` should give back \`"Tea"\`
=== mix | j-m5 | Try again | Combine await with try and catch.
@do
\`shaky()\` fails the first two times. Write an async function \`retry(job, times)\` that runs \`job\` with \`await\`. If it fails, try again, up to \`times\` times. Give back the answer when it works. If it never works, throw the last error.
@start
let calls = 0;
async function shaky() {
  calls++;
  if (calls < 3) throw new Error("No connection");
  return "Connected";
}

@hint
Use a loop from 1 to \`times\`, with a \`try\` inside it.
@hint
In the \`try\`: \`return await job();\`. In the \`catch\`: if this was the last try, \`throw error;\`.
@answer
let calls = 0;
async function shaky() {
  calls++;
  if (calls < 3) throw new Error("No connection");
  return "Connected";
}

async function retry(job, times) {
  for (let i = 1; i <= times; i++) {
    try {
      return await job();
    } catch (error) {
      if (i === times) throw error;
    }
  }
}

retry(shaky, 5).then((answer) => console.log(answer));
@check
(calls = 0, retry(shaky, 5).then(a => a === "Connected" && calls === 3)) :: \`retry(shaky, 5)\` should work on the third try
(calls = 0, retry(shaky, 2).then(() => false, e => e.message === "No connection")) :: \`retry(shaky, 2)\` should throw the last error
retry(async () => 7, 1).then(a => a === 7) :: It should work with any job
=== lesson | j-classes | Classes | A class is a plan for making many objects of the same kind.
@like
A cookie cutter isn't a cookie. It's the shape. With one cutter you make many cookies.
@teach
A **class** is the plan. \`new\` makes one real object from it.

\`constructor\` runs by itself when you use \`new\`. It puts the first values in place. \`this\` means "this object".

\`#money\` with a \`#\` is **private**. Only the class itself can touch it. That protects it from mistakes.

\`class Cat extends Animal\` starts with everything Animal has. \`super(...)\` calls the constructor of Animal.
@code
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}

class Cat extends Animal {
  #lives = 9;
  speak() {
    return \`\${this.name} says meow\`;
  }
  fall() {
    this.#lives--;
    return this.#lives;
  }
}

const milo = new Cat("Milo");
console.log(milo.speak());
console.log(milo.fall());
console.log(milo.name);
@parts
class Animal { :: A plan. Class names start with a big letter.
constructor(name) { :: Runs when you write new.
this.name = name; :: Saves the name in this object.
class Cat extends Animal { :: A Cat is an Animal, plus more.
#lives = 9; :: A private fact. Nobody outside the class can change it.
new Cat("Milo") :: Makes one real cat.
@play
Make a second cat. Let one of them fall twice.
@quiz
What does new do?
* Makes an object from a class
- Makes a new class
- Restarts the program
? The class is the plan, and \`new\` builds from it.
@do
Make a class \`Counter\` with a private \`#value\` that starts at 0. \`up()\` adds 1, and \`get value()\` gives the value back. Make \`StepCounter\`, which extends it and has \`upBy(n)\` that goes up n times.
@start

@hint
\`get value() { return this.#value; }\` lets others read it as \`counter.value\`, but not change it.
@hint
StepCounter can't touch \`#value\`, but it can call \`this.up()\` in a loop.
@answer
class Counter {
  #value = 0;
  up() {
    this.#value++;
  }
  get value() {
    return this.#value;
  }
}

class StepCounter extends Counter {
  upBy(n) {
    for (let i = 0; i < n; i++) {
      this.up();
    }
  }
}

const c = new StepCounter();
c.upBy(5);
console.log(c.value);
@check
(c => (c.up(), c.up(), c.value === 2))(new Counter()) :: \`up()\` should add 1, and \`value\` should show it
/#value/.test($src) :: Keep the value private with \`#value\`
(c => c instanceof Counter && (c.upBy(5), c.value === 5))(new StepCounter()) :: \`StepCounter\` should extend \`Counter\`, and \`upBy(5)\` should add 5
=== lesson | j-closures | Functions that remember | A function remembers the place where it was made.
@like
Someone leaves home with a packed lunch. Wherever they go, they still have what they took from home.
@teach
A function can use the variables around it, even later, when the outside function is finished. This is called a **closure**.

It lets you keep something hidden. Nobody can reach \`count\` from outside. They can only use the function you give them.

You have used closures already: every click listener that changes a variable outside it is one.
@code
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}

const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), a());
console.log(b());
@parts
let count = 0; :: Made fresh each time makeCounter runs.
return () => { :: Gives back a function, without running it.
count++; :: Uses the count from outside. It is still there!
const a = makeCounter(); :: a is now a function with its own count.
b() :: b has a different count, so it starts at 1.
@play
Let \`makeCounter\` take a number to start from.
@quiz
Why does b() give 1 and not 4?
* Each call of makeCounter makes its own count
- b was made later
- Functions forget everything
? \`a\` and \`b\` each carry their own lunch box.
@do
Write \`once(job)\`. It gives back a new function. The first time you call that, it runs \`job\` and gives back the answer. After that, it gives back the **same** answer without running \`job\` again.
@start

@hint
You need two variables outside the inner function: \`let done = false;\` and \`let answer;\`.
@hint
In the inner function: if not done, run the job, save the answer, and set done to true. Then return the answer.
@answer
function once(job) {
  let done = false;
  let answer;
  return () => {
    if (!done) {
      answer = job();
      done = true;
    }
    return answer;
  };
}

const roll = once(() => Math.random());
console.log(roll() === roll());
@check
typeof once(() => 1) === "function" :: \`once\` should give back a function
((n, f) => (f = once(() => ++n), f(), f(), f(), n === 1))(0) :: The job should run only one time
((n, f) => (f = once(() => ++n), f(), f() === 1))(0) :: Later calls should give the same answer
=== lesson | j-mapset | Map and Set | Two more boxes, for special jobs.
@like
A guest list has each name only once: that is a Set. A cloakroom gives you a ticket for each coat: that is a Map.
@teach
A **Set** holds each thing only once. \`[...new Set(list)]\` removes doubles from an array. \`.has(x)\` is very fast, even with a million things.

A **Map** connects a key to a value, like an object. But its keys can be anything, it knows its \`.size\`, and it keeps the order.

\`.set(key, value)\` saves and \`.get(key)\` reads.

\`Object.groupBy(list, rule)\` sorts things into groups for you.
@code
const names = ["Ana", "Ben", "Ana"];
console.log([...new Set(names)]);

const stock = new Map();
stock.set("tea", 4);
stock.set("tea", 5);
console.log(stock.get("tea"), stock.size);
for (const [name, count] of stock) {
  console.log(name, count);
}

const groups = Object.groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even"));
console.log(groups.even);
@parts
new Set(names) :: Each name only once.
[... :: Pours the set back into an array.
stock.set("tea", 5); :: Same key, so the old value is replaced.
stock.get("tea") :: Reads the value: 5.
const [name, count] of stock :: Each round gives a key and its value.
Object.groupBy( :: Puts each thing in a group. The rule says which group.
@play
Group the names by their first letter: \`(n) => n[0]\`.
@quiz
How do you count how many different things are in a list?
* new Set(list).size
- list.length
- list.different()
? The set drops the doubles, and \`.size\` counts what is left.
@do
Write \`countWords(text)\`. It gives back a **Map** with each word and how often it is there. Big and small letters count as the same word.
@start

@hint
\`text.toLowerCase().split(" ")\` gives you the words.
@hint
For each word: \`counts.set(word, (counts.get(word) ?? 0) + 1);\`
@answer
function countWords(text) {
  const counts = new Map();
  for (const word of text.toLowerCase().split(" ")) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}
console.log(countWords("The cat and the dog"));
@check
countWords("a b a") instanceof Map :: Give back a \`Map\`
countWords("a b a").get("a") === 2 && countWords("a b a").size === 2 :: \`a b a\` has a two times and b once
countWords("The cat and the dog").get("the") === 2 :: \`The\` and \`the\` are the same word
=== lesson | j-modules | Clean code and modules | Split big programs into small files, and check them.
@like
A big kitchen has stations: one for soup, one for bread. Each does its job well, and they pass plates to each other.
@teach
Real programs have many files, called **modules**. A file shares something with \`export\`, and another file takes it with \`import\`:

\`export function add(a, b) { ... }\` in \`maths.js\`, and \`import { add } from "./maths.js"\` in \`app.js\`.

There is only one file here, so you can't try that part. But you can practise what makes modules good: small functions that do **one** thing, take what they need, and **return** an answer. They are called **pure** functions. They are easy to test.

A test is code that checks code. Think about strange cases too: empty text, zero, nothing at all.
@code
const slug = (title) =>
  title.trim().toLowerCase().replaceAll(" ", "-");

function test(name, got, want) {
  const ok = got === want;
  console.log(\`\${ok ? "PASS" : "FAIL"} \${name}\`);
}

test("makes a slug", slug("My First Post"), "my-first-post");
test("removes extra spaces", slug("  Hi  "), "hi");
test("works with nothing", slug(""), "");
@parts
const slug = (title) => :: A pure function: the same title always gives the same answer, and nothing else changes.
.replaceAll(" ", "-") :: Swaps every space for a dash.
function test(name, got, want) { :: Compares what we got with what we want.
slug("") :: The strange case: no text at all.
@play
Break \`slug\` on purpose, and watch a test fail.
@quiz
What makes a function pure?
* It only uses what it is given, and only returns an answer
- It has no mistakes
- It is very short
? It changes nothing outside itself, so you can trust it and test it.
@do
Write a pure function \`initials(name)\`. \`"Ada King Lovelace"\` gives \`"AKL"\`, and empty text gives \`""\`. Then write at least three tests for it with the \`test\` function.
@start
function test(name, got, want) {
  console.log(\`\${got === want ? "PASS" : "FAIL"} \${name}\`);
}

@hint
\`name.split(" ")\` gives you the words. Use \`filter(Boolean)\` to throw away empty ones.
@hint
Then \`.map((w) => w[0].toUpperCase()).join("")\`.
@answer
function test(name, got, want) {
  console.log(\`\${got === want ? "PASS" : "FAIL"} \${name}\`);
}

const initials = (name) =>
  name.split(" ").filter(Boolean).map((w) => w[0].toUpperCase()).join("");

test("three names", initials("Ada King Lovelace"), "AKL");
test("small letters", initials("bo li"), "BL");
test("nothing", initials(""), "");
@check
initials("Ada King Lovelace") === "AKL" :: \`Ada King Lovelace\` should give \`AKL\`
initials("bo li") === "BL" :: Small letters should become big ones
initials("") === "" :: Empty text should give empty text
($out.match(/PASS/g) || []).length >= 3 && !$out.includes("FAIL") :: Write three tests that pass
=== project | j-p5 | Final project: a quiz game | A complete app, built the professional way.
@do
Build a quiz. Show the question in the \`h1\` and one button for each answer in \`#answers\`. A click on the right answer adds 1 to the score. After each click, show the next question. At the end, the \`h1\` says \`You got 2 of 2\`, with the real numbers, and there are no more answer buttons.
@taskpage
<h1></h1>
<div id="answers"></div>
@start
const questions = [
  { text: "What is 2 + 3?", answers: ["4", "5"], right: 1 },
  { text: "Which one is a fruit?", answers: ["Apple", "Chair", "Shoe"], right: 0 },
];
let current = 0;
let score = 0;

@hint
Write one function \`draw()\` that shows whatever \`current\` says. If there are no more questions, it shows the score.
@hint
In \`draw\`, empty the box with \`box.replaceChildren()\`. Then loop over the answers and make a button for each one. \`answers.forEach((answer, i) => ...)\` gives you the number too.
@hint
In the click listener: \`if (i === question.right) score++;\`, then \`current++;\`, then \`draw();\`.
@answer
const questions = [
  { text: "What is 2 + 3?", answers: ["4", "5"], right: 1 },
  { text: "Which one is a fruit?", answers: ["Apple", "Chair", "Shoe"], right: 0 },
];
let current = 0;
let score = 0;
const title = document.querySelector("h1");
const box = document.querySelector("#answers");

function draw() {
  box.replaceChildren();
  const question = questions[current];
  if (!question) {
    title.textContent = \`You got \${score} of \${questions.length}\`;
    return;
  }
  title.textContent = question.text;
  question.answers.forEach((answer, i) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => {
      if (i === question.right) score++;
      current++;
      draw();
    });
    box.append(button);
  });
}
draw();
@check
$text("h1") === "What is 2 + 3?" :: Show the first question in the \`h1\`
$$("#answers button").map(b => b.textContent.trim()).join() === "4,5" :: Show one button for each answer
($$("#answers button")[0].click(), $text("h1") === "Which one is a fruit?") :: After a click, show the next question
$$("#answers button").length === 3 :: The second question has three answers
($$("#answers button")[0].click(), $text("h1") === "You got 1 of 2") :: With one right answer, the end should say \`You got 1 of 2\`
$$("#answers button").length === 0 :: At the end there are no more answer buttons
`;export{e as default};