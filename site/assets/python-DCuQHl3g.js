var e=`=== world | First steps | Talk to the computer and remember things
=== lesson | p-print | Say hello | A program is a list of jobs. The computer does them one by one.
@like
Give a friend a note: "1. Open the door. 2. Say hello." They do line 1, then line 2. A computer reads your code in the same way.
@teach
**Code** is a list of jobs written in a language the computer understands. **Python** is one of the easiest of those languages to read.

\`print\` is a job. It means "show this on the screen". It has nothing to do with paper!

Words must be inside **quotes**. The quotes tell Python "this is text, not a job". Text is called a **string**.
@code
print("Hello, world!")
print("I am a computer.")
@parts
print :: The name of the job: show something on the screen.
( :: Opens the brackets. Whatever is inside is given to the job.
"Hello, world!" :: The text to show. The quotes don't appear on the screen.
) :: Closes the brackets.
print("I am a computer.") :: A second job. It runs after the first one is finished.
@play
Change the words inside the quotes to anything you like, and press Run.
@quiz
What does print("Hi") do?
* Shows Hi on the screen
- Sends Hi to a printer
- Saves Hi in a file
? \`print\` shows things on the screen. The quotes are not shown.
@do
Write a program that shows two lines. The first line must be \`Hello\` and the second line can be your name.
@start

@hint
You need two \`print\` lines, one under the other.
@hint
The first line is \`print("Hello")\`.
@answer
print("Hello")
print("Sam")
@check
_out.split("\\n")[0].strip() == "Hello" :: The first line should be \`Hello\`
len(_out.split()) >= 2 and len(_out.strip().split("\\n")) >= 2 :: Show your name on a second line
=== lesson | p-variables | Variables | A variable is a name for something you want to remember.
@like
Think of a box with a label on it. You put something in the box. Later you say the label, and you get what is inside.
@teach
\`=\` puts a value in the box. Read it as "gets": \`age = 30\` is "age gets 30".

When you use the name later, write it **without** quotes. With quotes, it is just text.

You can put something new in the box at any time. The old thing is gone.

Names can have letters, numbers and \`_\`, but no spaces. They can't start with a number.
@code
name = "Sam"
print(name)
name = "Ana"
print(name)
@parts
name :: The label on the box. You choose it.
= :: Puts the thing on the right into the box on the left.
"Sam" :: What goes in the box.
print(name) :: No quotes, so Python opens the box and shows Sam.
name = "Ana" :: Puts something new in the box. Sam is gone now.
@play
Write quotes around \`name\` in one of the prints. What does it show now?
@quiz
After colour = "red" and then colour = "blue", what is in colour?
* blue
- red
- redblue
? The box holds one thing. The last value you put in is the one that stays.
@do
Make a variable called \`city\` and put the name of a city in it. Then print the variable.
@start

@hint
The first line is \`city = "..."\` with a city between the quotes.
@hint
To show it, write \`print(city)\` without quotes around city.
@answer
city = "Kathmandu"
print(city)
@check
isinstance(city, str) and city.strip() :: Make a variable called \`city\` with text in it
city in _out :: Print what is in \`city\`
"print(city" in _src.replace(" ", "") :: Use the name \`city\` in the print, not the text itself
=== lesson | p-numbers | Numbers and maths | Python is also a very good calculator.
@like
Quotes make something text. Without quotes, a number is a real number, and you can count with it.
@teach
Use \`+\` to add, \`-\` to take away, \`*\` to multiply and \`/\` to divide.

\`//\` divides and throws away the part after the dot. \`%\` gives you **what is left over**. \`**\` is "to the power of".

Python follows the maths rules: \`*\` and \`/\` come before \`+\` and \`-\`. Use brackets to do something first.

A whole number is called an **int**. A number with a dot is called a **float**.
@code
apples = 7
friends = 2
print(apples + 3)
print(apples / friends)
print(apples // friends)
print(apples % friends)
@parts
apples = 7 :: No quotes, so this is a real number.
apples + 3 :: Adds 3. It shows 10. The box still holds 7.
apples / friends :: Divides. It shows 3.5.
apples // friends :: Divides and keeps only the whole part: 3 each.
apples % friends :: What is left over: 1 apple.
@play
Change it to 17 apples and 5 friends. How many are left over?
@quiz
What is 10 % 3?
* 1
- 3
- 3.33
? 3 fits into 10 three times, which makes 9. There is 1 left over.
@do
You have 50 dollars. A ticket costs 12. Make \`tickets\` (how many you can buy, as a whole number) and \`change\` (the money left). Print both.
@start
money = 50
price = 12
@hint
How many whole times does 12 fit in 50? That is \`//\`.
@hint
What is left over is \`%\`.
@answer
money = 50
price = 12
tickets = money // price
change = money % price
print(tickets)
print(change)
@check
tickets == 4 :: \`tickets\` should be 4
change == 2 :: \`change\` should be 2
"4" in _out and "2" in _out :: Print both
=== mix | p-m1 | Shopping sum | Use variables and maths together.
@do
A shirt costs 20 and socks cost 4. You buy 2 shirts and 3 socks. Make a variable called \`total\` with the full price. Work it out in code, not in your head, and print it.
@start
shirt = 20
socks = 4
@hint
Two shirts is \`shirt * 2\`.
@hint
\`total = shirt * 2 + socks * 3\`
@answer
shirt = 20
socks = 4
total = shirt * 2 + socks * 3
print(total)
@check
total == 52 :: \`total\` should be 52
"shirt" in _src.split("total", 1)[1] and "socks" in _src.split("total", 1)[1] :: Use the \`shirt\` and \`socks\` variables in your sum
"52" in _out :: Print the total
=== lesson | p-strings | Join words together | An f-string puts variables inside your text.
@like
A birthday card says "Dear ____, you are ____ today!" You fill in the gaps for each person.
@teach
Put the letter \`f\` before the first quote. Then you can write a variable inside \`{ }\`, and Python fills in the gap.

You can do maths in the gaps too.

Text can also do small jobs. \`.upper()\` makes big letters, \`.lower()\` makes small letters, and \`len(text)\` counts the letters. The dot means "do this job **on** that text".
@code
name = "Mia"
age = 9
print(f"{name} is {age} years old.")
print(f"Next year: {age + 1}")
print(name.upper())
print(len(name))
@parts
f" :: The f means "this text has gaps to fill in".
{name} :: A gap. Python puts the value of name here.
{age + 1} :: You can do maths inside a gap.
name.upper() :: Makes a copy in big letters: MIA. The brackets mean "do it now".
len(name) :: Counts the letters: 3. len is short for length.
@play
Take away the \`f\` in front of the first text. Now the gaps are just shown as they are.
@quiz
x = 5. What does print(f"I have {x}") show?
* I have 5
- I have {x}
- I have x
? The \`f\` makes Python fill the gap with the value of \`x\`.
@do
Make two variables, \`animal\` and \`count\`. Use an f-string to print a sentence like \`I saw 3 cats\`.
@start

@hint
\`animal\` is text, so it needs quotes. \`count\` is a number, so it doesn't.
@hint
\`print(f"I saw {count} {animal}")\`
@answer
animal = "cats"
count = 3
print(f"I saw {count} {animal}")
@check
isinstance(animal, str) and isinstance(count, int) :: Make \`animal\` (text) and \`count\` (a number)
str(count) in _out and animal in _out :: Print a sentence with both in it
"{count}" in _src.replace(" ", "") and "{animal}" in _src.replace(" ", "") :: Use an f-string with \`{count}\` and \`{animal}\`
=== lesson | p-input | Ask a question | input() waits for an answer and gives it to you.
@like
A waiter asks "What would you like?" and writes down what you say. Then the kitchen can use it.
@teach
\`input("question")\` shows the question and waits. The answer comes back, so put it in a variable.

The answer is **always text**, even if it looks like a number. To do maths, turn it into a number with \`int( )\`.

On this site, type the answers in the **Answers** box before you run, one on each line.
@code
name = input("Your name? ")
age = int(input("Your age? "))
print(f"Hi {name}! In 10 years you will be {age + 10}.")
@stdin
Sam
30
@parts
input("Your name? ") :: Shows the question and waits for the answer.
name = :: Saves the answer, so you can use it later.
int( :: Turns text into a whole number. int is short for integer, which means whole number.
{age + 10} :: Works only because age is a number now.
@play
Change the answers in the Answers box and run it again.
@quiz
Someone types 5 into input(). What do you get?
* The text "5"
- The number 5
- Nothing
? It is always text. Use \`int()\` to turn it into a number.
@do
Ask for two numbers. Print them added together.
@stdin
12
30
@start

@hint
Use \`int(input("..."))\` two times, with two different variable names.
@hint
Then \`print(a + b)\`.
@answer
a = int(input("First number? "))
b = int(input("Second number? "))
print(a + b)
@check
_src.count("input(") >= 2 :: Ask two questions with \`input\`
"42" in _out :: With 12 and 30, it should show 42
"1230" not in _out :: Turn the answers into numbers with \`int\`
=== lesson | p-types | Kinds of values | Every value has a type, and the type decides what you can do with it.
@like
You can pour water but not a brick. What a thing is decides what you can do with it.
@teach
You know three types: \`str\` (text), \`int\` (whole number) and \`float\` (number with a dot). The fourth is \`bool\`: it is only ever \`True\` or \`False\`.

\`type(x)\` tells you the type. You can change types with \`str()\`, \`int()\` and \`float()\`.

A \`#\` starts a **comment**. Python skips everything after it on that line. Use it for notes to yourself.
@code
# Different kinds of values
price = "15"          # text!
print(type(price))
print(price * 2)      # text two times
print(int(price) * 2) # real maths
raining = True
print(type(raining))
@parts
# Different kinds of values :: A comment. It is a note for people, and Python skips it.
"15" :: This looks like a number, but the quotes make it text.
type(price) :: Tells you what kind of value it is. It shows str.
price * 2 :: Text times 2 is the text two times: 1515.
int(price) * 2 :: Turned into a number first, so the answer is 30.
True :: A bool. It is written with a big first letter and no quotes.
@play
Add a line that prints \`type(3.5)\`.
@quiz
What does print("3" + "4") show?
* 34
- 7
- An error
? They are both text, so Python sticks them together.
@do
\`a\` and \`b\` are text. Make \`total\`, a real number with both added, and print it.
@start
a = "8"
b = "7"
@hint
Change each one with \`int()\` before you add.
@hint
\`total = int(a) + int(b)\`
@answer
a = "8"
b = "7"
total = int(a) + int(b)
print(total)
@check
total == 15 :: \`total\` should be the number 15
a == "8" and b == "7" :: Leave \`a\` and \`b\` as they are
"15" in _out :: Print it
=== project | p-p1 | Project: a story machine | Ask for words and make a funny story.
@do
Ask three questions with \`input\`: a name, a place and a number. Then print a story of at least **three lines** that uses all of them. Do some maths with the number, and show one word in big letters.
@stdin
Zoe
Paris
3
@start

@hint
Save each answer in its own variable. Turn the number into an \`int\`.
@hint
Use f-strings for the story. Big letters: \`{name.upper()}\`.
@answer
name = input("A name? ")
place = input("A place? ")
number = int(input("A number? "))
print(f"One day, {name} went to {place}.")
print(f"{name.upper()}! shouted {number * 100} people.")
print(f"They ate {number + 2} cakes and went home.")
@check
_src.count("input(") >= 3 :: Ask three questions
"Zoe" in _out and "Paris" in _out :: Use the name and the place in your story
"int(" in _src.replace(" ", "") :: Turn the number into an \`int\`
".upper()" in _src :: Show a word in big letters
_src.count("print(") >= 3 :: Print at least three lines
=== world | Decisions and loops | Let the program choose, and repeat without getting tired
=== lesson | p-if | If | An if runs some code only when something is true.
@like
"If it is raining, take an umbrella." You check first. Then you decide.
@teach
After \`if\` comes a question with the answer True or False. Then a colon \`:\`.

The lines below are pushed in by **4 spaces**. This is called **indenting**. It shows which lines belong to the if. When the lines go back to the left, the if is over.

To compare: \`>\` bigger, \`<\` smaller, \`>=\` bigger or the same, \`==\` the same, \`!=\` not the same. One \`=\` puts something in a box. Two \`==\` ask a question.
@code
age = 20
if age >= 18:
    print("You can vote.")
    print("Bring your card.")
print("Goodbye")
@parts
if :: Starts the question.
age >= 18 :: The question: is age 18 or more? The answer is True.
: :: Means "then do this".
    print("You can vote.") :: Pushed in, so it runs only when the answer is True.
print("Goodbye") :: Not pushed in, so it always runs.
@play
Change the age to 12 and run it again.
@quiz
Which one asks if x is the same as 5?
* x == 5
- x = 5
- x != 5
? One \`=\` puts 5 in x. Two \`==\` compare them.
@do
Finish the program. If \`temperature\` is more than 30, print \`Too hot\`. Always print \`Done\` at the end.
@start
temperature = 35
@hint
Start with \`if temperature > 30:\` and don't forget the colon.
@hint
Push the first print in with 4 spaces. The last print is not pushed in.
@answer
temperature = 35
if temperature > 30:
    print("Too hot")
print("Done")
@check
"if temperature" in _src :: Use an \`if\` that checks \`temperature\`
"Too hot" in _out :: With 35, it should print \`Too hot\`
_out.strip().endswith("Done") :: Print \`Done\` at the end
any(l.startswith("print") and "Done" in l for l in _src.split("\\n")) :: \`Done\` should not be inside the if
=== lesson | p-else | Else and elif | Say what to do when the answer is no.
@like
At a crossing: if the light is green, walk. If it is yellow, get ready. Otherwise, stop.
@teach
\`else\` means "otherwise". It runs when the if was False. It has no question of its own.

\`elif\` is short for "else if". It asks another question, but only if the ones before were False.

Python goes from top to bottom and does the **first** one that is True. Then it skips the rest.
@code
score = 75
if score >= 90:
    print("Amazing")
elif score >= 60:
    print("You passed")
else:
    print("Try again")
@parts
if score >= 90: :: The first question. 75 isn't 90 or more, so Python goes on.
elif score >= 60: :: The second question. 75 is 60 or more, so this one runs.
else: :: Runs only if everything above was False.
@play
Try the scores 95, 60 and 10.
@quiz
How many parts of an if, elif, else can run?
* Only one
- All that are true
- Always two
? Python takes the first true one and skips the rest.
@do
Print \`Free\` if \`age\` is under 5, \`Half price\` if it is under 18, and \`Full price\` for everyone else.
@start
age = 12
@hint
Three parts: \`if age < 5:\`, \`elif age < 18:\` and \`else:\`.
@hint
Each print is pushed in under its own line.
@answer
age = 12
if age < 5:
    print("Free")
elif age < 18:
    print("Half price")
else:
    print("Full price")
@check
_out.strip() == "Half price" :: With 12, it should print only \`Half price\`
"elif" in _src and "else" in _src :: Use \`elif\` and \`else\`
"Free" in _src and "Full price" in _src :: Write all three answers
=== lesson | p-logic | And, or, not | Join small questions into a bigger one.
@like
"You can play if your homework is done **and** your room is clean." Both must be true.
@teach
\`and\` is True only if **both** sides are True. \`or\` is True if **at least one** side is True. \`not\` turns True into False.

Write each question in full. \`x == 1 or 2\` is wrong. \`x == 1 or x == 2\` is right.

There is a short way to check a range: \`10 <= x <= 20\`.
@code
age = 25
has_ticket = True
if age >= 18 and has_ticket:
    print("Come in")
day = "Sunday"
if day == "Saturday" or day == "Sunday":
    print("Weekend!")
if not has_ticket:
    print("Buy a ticket")
@parts
age >= 18 and has_ticket :: Both must be True.
day == "Saturday" or day == "Sunday" :: One of them is enough.
not has_ticket :: The opposite. has_ticket is True, so this is False.
@play
Set \`has_ticket\` to \`False\` and see which lines change.
@quiz
True and False gives...
* False
- True
- An error
? \`and\` needs both to be True.
@do
Print \`Ride\` if \`height\` is at least 120 **and** \`scared\` is not True. Otherwise print \`Wait\`.
@start
height = 130
scared = False
@hint
\`not scared\` is True when scared is False.
@hint
\`if height >= 120 and not scared:\`
@answer
height = 130
scared = False
if height >= 120 and not scared:
    print("Ride")
else:
    print("Wait")
@check
_out.strip() == "Ride" :: With these values it should print \`Ride\`
" and " in _src :: Use \`and\` to join the two questions
"height" in _src.split("if", 1)[1] and "scared" in _src.split("if", 1)[1] :: Check both \`height\` and \`scared\`
"Wait" in _src :: Print \`Wait\` otherwise
=== mix | p-m2 | Login check | Decide who may come in.
@do
Ask for a name and a password. If the name is \`admin\` and the password is \`1234\`, print \`Welcome\`. If only the name is right, print \`Wrong password\`. Otherwise print \`Who are you?\`
@stdin
admin
0000
@start
name = input("Name? ")
password = input("Password? ")
@hint
Check the hardest one first: both are right.
@hint
Answers are text, so compare with text: \`password == "1234"\`.
@answer
name = input("Name? ")
password = input("Password? ")
if name == "admin" and password == "1234":
    print("Welcome")
elif name == "admin":
    print("Wrong password")
else:
    print("Who are you?")
@check
_out.strip().endswith("Wrong password") :: With admin and 0000, it should print \`Wrong password\`
"Welcome" not in _out :: It must not let the wrong password in
"Welcome" in _src and "Who are you?" in _src :: Write all three answers
"elif" in _src and "else" in _src :: Use \`elif\` and \`else\`
=== lesson | p-for | For loops | A for loop does the same thing again and again.
@like
A teacher reads out names from a list. "Ana? Here! Ben? Here!" It's the same job for each name.
@teach
\`range(5)\` counts five numbers: 0, 1, 2, 3, 4. It starts at **0** and stops **before** 5.

\`for i in range(5):\` means "do the lines below five times, and each time put the next number in \`i\`".

\`range(1, 6)\` counts from 1 to 5. A third number is the step: \`range(0, 10, 2)\` counts 0, 2, 4, 6, 8.
@code
for i in range(3):
    print("Knock", i)
for n in range(1, 6):
    print(n * 10)
@parts
for i in :: Each time around, i gets the next value.
range(3): :: Gives 0, 1 and 2. That is three times.
    print("Knock", i) :: The pushed-in line runs every time. A comma in print puts a space between things.
range(1, 6): :: Starts at 1 and stops before 6.
@play
Change it to count to 10. Then try \`range(10, 0, -1)\` to count down.
@quiz
Which numbers does range(4) give?
* 0, 1, 2, 3
- 1, 2, 3, 4
- 0, 1, 2, 3, 4
? It starts at 0 and gives 4 numbers. It stops before 4.
@do
Print the 7 times table, from \`7\` to \`70\`, with one number on each line. Use a loop.
@start

@hint
You need the numbers 1 to 10, so use \`range(1, 11)\`.
@hint
Inside the loop, print the number times 7.
@answer
for n in range(1, 11):
    print(n * 7)
@check
"for " in _src and "range(" in _src :: Use a \`for\` loop with \`range\`
_out.split() == [str(7 * n) for n in range(1, 11)] :: Print 7, 14, 21 and so on, up to 70
=== lesson | p-while | While loops | A while loop goes on as long as something is true.
@like
"Keep stirring while the soup is too hot." You don't know how many times. You check each time.
@teach
Use \`for\` when you know how many times. Use \`while\` when you don't.

Something inside the loop must **change**, or it never ends! That is called an infinite loop. This site stops it for you after a few seconds.

\`x += 1\` is a short way to write \`x = x + 1\`. \`break\` jumps out of a loop at once.
@code
money = 10
while money >= 3:
    print("Buy a snack. Money:", money)
    money -= 3
print("Left:", money)
@parts
while money >= 3: :: Check. If it is True, do the lines below. Then check again.
money -= 3 :: Take away 3. This is the change that lets the loop end.
print("Left:", money) :: Runs once, after the loop is over.
@play
Change the price from 3 to 2 (in both places).
@quiz
What happens if nothing changes inside a while loop?
* It never stops
- It runs once
- Python fixes it
? The question stays True for ever, so the loop goes round for ever.
@do
Start \`n\` at 100. While \`n\` is more than 5, print it and then cut it in half with \`//= 2\`.
@start
n = 100
@hint
The first line of the loop is \`while n > 5:\`.
@hint
Inside: first \`print(n)\`, then \`n //= 2\`.
@answer
n = 100
while n > 5:
    print(n)
    n //= 2
@check
"while " in _src :: Use a \`while\` loop
_out.split() == ["100", "50", "25", "12", "6"] :: It should print 100, 50, 25, 12, 6
n == 3 :: At the end \`n\` should be 3
=== lesson | p-loopif | Count and collect | Put an if inside a loop to count or add things up.
@like
At the door of a party you hold a counter. Each time a guest comes in, you click it once.
@teach
Make a variable **before** the loop, starting at 0. Change it **inside** the loop. Use it **after** the loop.

An \`if\` inside a loop is pushed in 4 spaces, and the lines inside the if are pushed in 8.

A number is even if it has nothing left over when you divide by 2: \`n % 2 == 0\`.
@code
total = 0
evens = 0
for n in range(1, 7):
    total += n
    if n % 2 == 0:
        evens += 1
print("Sum:", total)
print("Even numbers:", evens)
@parts
total = 0 :: Starts empty, before the loop.
total += n :: Adds each number to the total: 1, then 3, then 6...
if n % 2 == 0: :: Is there nothing left over when we divide by 2? Then n is even.
        evens += 1 :: Pushed in twice, because it is in the if, which is in the loop.
print("Sum:", total) :: After the loop, the total is ready.
@play
Move \`total = 0\` inside the loop. Why is the answer wrong now?
@quiz
Where do you set the counter to 0?
* Before the loop
- Inside the loop
- After the loop
? Inside the loop, it would go back to 0 every time.
@do
Add up all the numbers from 1 to 100 that you can divide by 3 with nothing left over. Put the answer in \`total\` and print it.
@start
total = 0
@hint
Loop over \`range(1, 101)\`.
@hint
Inside: \`if n % 3 == 0:\` and then \`total += n\`.
@answer
total = 0
for n in range(1, 101):
    if n % 3 == 0:
        total += n
print(total)
@check
total == 1683 :: \`total\` should be 1683
"1683" in _out :: Print it
"for " in _src or "while " in _src or "sum(" in _src :: Let the computer do the counting
=== project | p-p2 | Project: guess the number | Your first real game.
@do
Make a guessing game. The secret number is 7. Keep asking \`Guess?\` until the answer is right. If the guess is too small, print \`Higher\`. If it is too big, print \`Lower\`. When it is right, print \`Correct!\` and how many tries it took.
@stdin
3
9
7
@start
secret = 7
@hint
Use a \`while\` loop. \`while True:\` goes on until you \`break\`.
@hint
Count the tries: \`tries = 0\` before the loop and \`tries += 1\` inside it.
@hint
Inside the loop: ask, count, then \`if\`, \`elif\`, \`else\`. In the right case, print and \`break\`.
@answer
secret = 7
tries = 0
while True:
    guess = int(input("Guess? "))
    tries += 1
    if guess < secret:
        print("Higher")
    elif guess > secret:
        print("Lower")
    else:
        print(f"Correct! It took {tries} tries.")
        break
@check
"while " in _src :: Use a \`while\` loop
"Higher" in _out and "Lower" in _out :: Say \`Higher\` for 3 and \`Lower\` for 9
_out.count("Correct!") == 1 :: Say \`Correct!\` once for 7
"3" in _out.split("Correct!")[1] :: Say that it took 3 tries
=== world | Collections and functions | Keep many things together and make your own commands
=== lesson | p-lists | Lists | A list keeps many things in one variable.
@like
A train has many wagons. Each wagon has a number, and you can add more at the end.
@teach
A list goes in square brackets \`[ ]\`, with commas between the things.

Each place has a number, called an **index**. Counting starts at **0**! The first thing is \`[0]\`, the second is \`[1]\`. \`[-1]\` is the last one.

\`.append(x)\` adds something to the end. \`len(list)\` counts the things. \`x in list\` asks if something is there.
@code
fruits = ["apple", "pear", "plum"]
print(fruits[0])
print(fruits[-1])
fruits.append("kiwi")
print(len(fruits))
print("pear" in fruits)
@parts
["apple", "pear", "plum"] :: Three things in one list.
fruits[0] :: The first thing: apple. Counting starts at 0.
fruits[-1] :: The last thing. Minus counts from the end.
fruits.append("kiwi") :: Adds kiwi at the end.
len(fruits) :: How many things there are now: 4.
"pear" in fruits :: Asks if pear is in the list. The answer is True.
@play
Try \`print(fruits[10])\` and read the message.
@quiz
colours = ["red", "green", "blue"]. What is colours[1]?
* green
- red
- blue
? Counting starts at 0, so \`[1]\` is the second thing.
@do
Make a list called \`films\` with three films. Add one more with \`append\`. Then print the **first** film, and how many films there are.
@start

@hint
\`films = ["...", "...", "..."]\`, then \`films.append("...")\`.
@hint
The first is \`films[0]\`. The count is \`len(films)\`.
@answer
films = ["Up", "Jaws", "Alien"]
films.append("Coco")
print(films[0])
print(len(films))
@check
isinstance(films, list) and len(films) == 4 :: \`films\` should have 4 films at the end
".append(" in _src :: Add the fourth one with \`append\`
films[0] in _out and "4" in _out :: Print the first film and the number of films
=== lesson | p-listloop | Loop over a list | A for loop can visit everything in a list.
@like
You walk down a row of plants and water each one. You don't need to count them first.
@teach
\`for fruit in fruits:\` puts each thing in \`fruit\`, one after the other. Use the plural for the list and the singular for one thing. It reads like English!

\`enumerate(list)\` gives you the number **and** the thing.

You can also take a piece of a list. \`list[1:3]\` is from place 1 up to, but not including, place 3. This is called a **slice**.
@code
names = ["Ana", "Ben", "Cy", "Di"]
for name in names:
    print("Hello", name)
for number, name in enumerate(names, 1):
    print(number, name)
print(names[1:3])
@parts
for name in names: :: Each time, name is the next person in the list.
enumerate(names, 1): :: Gives a number and a name each time. The 1 means start counting at 1.
number, name :: Two boxes, one for each.
names[1:3] :: A slice: places 1 and 2. That is Ben and Cy.
@play
Add your own name to the list. The loops need no change.
@quiz
What is the best way to do something with every item?
* for item in items:
- Write one line per item
- while items:
? The loop works for 3 things or 3 million.
@do
Print the names that are longer than 3 letters, and nothing else.
@start
names = ["Bo", "Alice", "Tom", "Diana"]
@hint
Loop over the names, and use an \`if\` inside.
@hint
\`if len(name) > 3:\`
@answer
names = ["Bo", "Alice", "Tom", "Diana"]
for name in names:
    if len(name) > 3:
        print(name)
@check
"for " in _src :: Use a loop
_out.split() == ["Alice", "Diana"] :: Print only Alice and Diana
"len(" in _src :: Check the length with \`len\`
=== lesson | p-dicts | Dictionaries | A dictionary finds things by name, not by number.
@like
In a phone book you look up a **name** and find a **number**. You don't ask for "person 37".
@teach
A dictionary uses curly brackets \`{ }\`. Each entry has a **key** (what you look up) and a **value** (what you find), with a colon between them.

\`d["key"]\` gets a value. \`d["key"] = value\` adds it or changes it.

If the key isn't there, you get an error. \`d.get("key", 0)\` is safer: it gives you 0 instead.
@code
ages = {"Ana": 30, "Ben": 25}
print(ages["Ana"])
ages["Cy"] = 41
print(ages.get("Zed", "not found"))
for name, age in ages.items():
    print(name, "is", age)
@parts
{"Ana": 30, "Ben": 25} :: Two entries. The key comes first, then a colon, then the value.
ages["Ana"] :: Looks up Ana and finds 30.
ages["Cy"] = 41 :: Adds a new entry. If Cy was there already, it would change.
ages.get("Zed", "not found") :: Looks for Zed. If it isn't there, it gives "not found".
ages.items() :: Gives every key with its value.
@play
Change Ben's age with one line: \`ages["Ben"] = 26\`.
@quiz
stock = {"tea": 4}. How do you get 4?
* stock["tea"]
- stock[0]
- stock[4]
? You look things up by their key, not by their place.
@do
Make a dictionary called \`prices\` with \`tea\` for 3 and \`cake\` for 5. Add \`soup\` for 6 with a new line. Then print the price of tea and cake together.
@start

@hint
\`prices = {"tea": 3, "cake": 5}\`
@hint
Add with \`prices["soup"] = 6\`. Then print \`prices["tea"] + prices["cake"]\`.
@answer
prices = {"tea": 3, "cake": 5}
prices["soup"] = 6
print(prices["tea"] + prices["cake"])
@check
prices == {"tea": 3, "cake": 5, "soup": 6} :: \`prices\` should have tea 3, cake 5 and soup 6
"8" in _out :: Print the price of tea and cake together
"prices[" in _src.split("print", 1)[1] :: Look the prices up in the dictionary
=== mix | p-m3 | Count the votes | Use a list, a loop and a dictionary.
@do
Count the votes. Make a dictionary called \`counts\` with how many votes each pet got. Then print each pet with its number.
@start
votes = ["cat", "dog", "cat", "fish", "dog", "cat"]
counts = {}
@hint
Loop over the votes. For each one, add 1 to its number in \`counts\`.
@hint
A pet that isn't there yet has 0: \`counts[v] = counts.get(v, 0) + 1\`
@answer
votes = ["cat", "dog", "cat", "fish", "dog", "cat"]
counts = {}
for v in votes:
    counts[v] = counts.get(v, 0) + 1
for pet, number in counts.items():
    print(pet, number)
@check
counts == {"cat": 3, "dog": 2, "fish": 1} :: \`counts\` should be cat 3, dog 2, fish 1
"for " in _src :: Let a loop do the counting
"cat" in _out and "3" in _out and "fish" in _out :: Print each pet with its number
=== lesson | p-functions | Functions | A function is your own command.
@like
"Make tea" is short. But it means: boil water, get a cup, add tea, pour, wait. You explain it once, and then you only say the name.
@teach
\`def\` is short for "define". It means "here is how you do this job". The lines pushed in below are the steps.

Making a function doesn't run it! You run it by writing its name with brackets. That is called **calling** it.

In the brackets you can ask for things the job needs. These are called **parameters**.
@code
def greet(name):
    print(f"Hello, {name}!")
    print("Nice to see you.")

greet("Ana")
greet("Ben")
@parts
def :: Short for define: "I will explain a new command".
greet :: The name of your command.
(name): :: What the job needs. When you call it, name gets a value.
greet("Ana") :: Calls the function. Now name is "Ana" and the steps run.
greet("Ben") :: Uses it again, with no copying.
@play
Call it once more with your own name.
@quiz
You wrote a function, but nothing happens. Why?
* You didn't call it
- Functions need a password
- def runs only at night
? \`def\` only explains the job. Write the name with brackets to run it.
@do
Make a function called \`shout\` that takes \`text\` and prints it in big letters with \`!\` at the end. Call it with \`"hello"\`.
@start

@hint
\`def shout(text):\` and then a pushed-in print.
@hint
\`print(text.upper() + "!")\`. Then call \`shout("hello")\`, not pushed in.
@answer
def shout(text):
    print(text.upper() + "!")

shout("hello")
@check
callable(shout) :: Make a function called \`shout\`
"HELLO!" in _out :: Calling it with \`hello\` should print \`HELLO!\`
_src.count("shout(") >= 2 :: Call your function
=== lesson | p-return | Return | Return gives an answer back.
@like
Ask a friend to count your coins. They don't shout the number into the air. They come back and **give** you the answer, so you can use it.
@teach
\`print\` only **shows** something. \`return\` **gives a value back** to the place where you called the function. Then you can save it or use it again.

\`return\` also ends the function. Lines after it don't run.

A parameter can have a normal value: \`tip=10\`. If you leave it out when calling, it is 10.
@code
def add_tip(price, tip=10):
    return price + price * tip / 100

bill = add_tip(50)
print(bill)
print(add_tip(50, 20))
@parts
tip=10 :: If you don't give a tip, it is 10.
return :: Gives the answer back and ends the function.
bill = add_tip(50) :: The answer comes back and goes into bill: 55.0.
add_tip(50, 20) :: Now the tip is 20, so the answer is 60.0.
@play
Change \`return\` to \`print\`. Now \`bill\` is \`None\`, which means nothing.
@quiz
What is the difference between print and return?
* print shows it, return gives it back to use
- They are the same
- return is only for numbers
? If you want to use the answer later, you need \`return\`.
@do
Make a function called \`area\` that takes \`width\` and \`height\` and **returns** the two multiplied. Save \`area(4, 5)\` in a variable called \`room\`, and print it.
@start

@hint
One line inside: \`return width * height\`.
@hint
\`room = area(4, 5)\`
@answer
def area(width, height):
    return width * height

room = area(4, 5)
print(room)
@check
area(4, 5) == 20 and area(3, 3) == 9 :: \`area\` should return the width times the height
room == 20 :: Save \`area(4, 5)\` in \`room\`
"20" in _out :: Print it
=== lesson | p-comprehension | Lists in one line | Make a new list from an old one in a single line.
@like
A machine in a factory: bottles go in on one side, and full bottles come out on the other.
@teach
You often loop over a list to build a new one. Python has a short way, called a **list comprehension**.

\`[n * 2 for n in numbers]\` reads as: "n times 2, for every n in numbers".

Add an \`if\` at the end to keep only some of them.

\`sum()\`, \`min()\`, \`max()\` and \`sorted()\` also work on whole lists.
@code
numbers = [4, 9, 1, 6]
doubled = [n * 2 for n in numbers]
big = [n for n in numbers if n > 5]
print(doubled)
print(big)
print(sorted(numbers), max(numbers), sum(numbers))
@parts
n * 2 :: What goes into the new list each time.
for n in numbers :: Where n comes from.
if n > 5 :: Keep only the ones where this is True.
sorted(numbers) :: A new list in order: [1, 4, 6, 9].
max(numbers) :: The biggest one: 9.
sum(numbers) :: All of them added: 20.
@play
Make a list of every number squared: \`n ** 2\`.
@quiz
What is [x + 1 for x in [1, 2, 3]]?
* [2, 3, 4]
- [1, 2, 3, 1]
- 7
? Each number goes in, gets 1 more, and comes out into a new list.
@do
Make a list called \`loud\` with every word in big letters, and a list called \`short\` with only the words of 3 letters or fewer. Print both.
@start
words = ["cat", "house", "sun", "garden"]
@hint
\`loud = [w.upper() for w in words]\`
@hint
For \`short\`, add \`if len(w) <= 3\` at the end.
@answer
words = ["cat", "house", "sun", "garden"]
loud = [w.upper() for w in words]
short = [w for w in words if len(w) <= 3]
print(loud)
print(short)
@check
loud == ["CAT", "HOUSE", "SUN", "GARDEN"] :: \`loud\` should have every word in big letters
short == ["cat", "sun"] :: \`short\` should be cat and sun
_src.count(" for ") >= 2 and "CAT" in _out :: Use two comprehensions, and print both lists
=== project | p-p3 | Project: a to-do app | Functions that work on a list.
@do
Build a to-do list. Make an empty list \`tasks\`. Write three functions: \`add(name)\` adds a dictionary with \`name\` and \`done\` (False), \`finish(name)\` sets that task to done, and \`left()\` **returns** how many are not done. Add three tasks, finish one, and print how many are left.
@start
tasks = []
@hint
One task looks like this: \`{"name": "Wash up", "done": False}\`.
@hint
In \`finish\`, loop over the tasks. If \`task["name"] == name\`, set \`task["done"] = True\`.
@hint
In \`left\`, count: \`return len([t for t in tasks if not t["done"]])\`.
@answer
tasks = []

def add(name):
    tasks.append({"name": name, "done": False})

def finish(name):
    for task in tasks:
        if task["name"] == name:
            task["done"] = True

def left():
    return len([t for t in tasks if not t["done"]])

add("Wash up")
add("Read")
add("Sleep")
finish("Read")
print(left(), "tasks left")
@check
len(tasks) >= 3 and all("name" in t and "done" in t for t in tasks) :: Add three tasks with \`name\` and \`done\`
sum(1 for t in tasks if t["done"]) == 1 :: Finish exactly one of them
left() == len(tasks) - 1 :: \`left()\` should return how many are not done
str(len(tasks) - 1) in _out :: Print how many are left
[add("zz test"), finish("zz test")] and tasks[-1]["done"] is True :: \`add\` and \`finish\` should work for any task
=== world | Real programs | Handle mistakes, use modules, and work with files
=== lesson | p-try | When things go wrong | Try lets your program handle an error and keep going.
@like
A tightrope walker has a net. They try not to fall. But if they do, the net catches them and the show goes on.
@teach
An error stops your program. Sometimes you can't avoid it: a person types "abc" when you want a number.

Put the risky line in \`try\`. If it fails, Python jumps to \`except\` instead of stopping.

Say **which** error you expect, like \`ValueError\`. Then other mistakes, such as a spelling mistake, still show up.
@code
text = "abc"
try:
    number = int(text)
    print("Your number is", number)
except ValueError:
    print("That is not a number.")
print("The program goes on.")
@parts
try: :: Try these lines. They might fail.
int(text) :: This fails, because "abc" isn't a number. Python jumps straight to except.
except ValueError: :: Only for this kind of error: a value that doesn't fit.
print("The program goes on.") :: Still runs, because the error was caught.
@play
Change \`text\` to \`"42"\` and run it again.
@quiz
When do the lines under except run?
* Only when the try part fails
- Always
- Never
? If nothing goes wrong, Python skips them.
@do
Write a function \`safe_divide(a, b)\` that returns \`a / b\`. If \`b\` is 0, catch the \`ZeroDivisionError\` and return \`0\`.
@start

@hint
Put \`return a / b\` inside a \`try\`.
@hint
Then \`except ZeroDivisionError:\` with \`return 0\`.
@answer
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return 0
@check
safe_divide(10, 4) == 2.5 :: \`safe_divide(10, 4)\` should be 2.5
safe_divide(5, 0) == 0 :: \`safe_divide(5, 0)\` should be 0
"except ZeroDivisionError" in _src :: Catch the \`ZeroDivisionError\`
=== lesson | p-import | Modules | Python comes with boxes of ready-made tools.
@like
You don't make your own hammer. You open the toolbox and take one out.
@teach
A **module** is a box of tools somebody already made. \`import\` opens the box. Then use a tool with a dot: \`random.choice()\`.

\`random\` picks things by chance. \`math\` has more maths. \`datetime\` knows about dates.

\`from math import sqrt\` takes out just one tool, so you don't need the dot.
@code
import random
from math import sqrt
from datetime import date

print(random.randint(1, 6))
print(random.choice(["rock", "paper", "scissors"]))
print(sqrt(81))
print(date(2027, 1, 1) - date(2026, 12, 25))
@parts
import random :: Opens the toolbox called random. Imports go at the top.
from math import sqrt :: Takes only the tool sqrt, which finds a square root.
random.randint(1, 6) :: A whole number from 1 to 6, like a dice. Both ends count.
random.choice( :: Picks one thing from a list by chance.
date(2027, 1, 1) - date(2026, 12, 25) :: Taking one date from another gives the days between them.
@play
Run it a few times. The first two lines change, and the others don't.
@quiz
How do you use randint after import random?
* random.randint(1, 10)
- randint(1, 10)
- import.randint(1, 10)
? Say which box it comes from, then a dot, then the tool.
@do
Throw 10 dice. Put the 10 numbers in a list called \`rolls\`. Then print the list and its sum.
@start
import random
@hint
A comprehension works well: \`[... for i in range(10)]\`.
@hint
Each throw is \`random.randint(1, 6)\`.
@answer
import random
rolls = [random.randint(1, 6) for i in range(10)]
print(rolls)
print(sum(rolls))
@check
len(rolls) == 10 and all(1 <= r <= 6 for r in rolls) :: \`rolls\` should have 10 numbers from 1 to 6
"random." in _src :: Use the \`random\` module
str(sum(rolls)) in _out :: Print the sum
=== lesson | p-files | Files | Save things so they are still there tomorrow.
@like
Variables are like writing on a wet window. They disappear. A file is like writing in a notebook.
@teach
\`open("name.txt", "w")\` opens a file to **write**. \`"r"\` is to **read** and \`"a"\` is to **add** at the end. Careful: \`"w"\` empties the file first!

Use \`with\`. It closes the file for you when you are done, even if something goes wrong.

\`\\n\` means "new line" inside text. Files don't start new lines by themselves. On this site, your files live only until the program ends.
@code
with open("list.txt", "w") as file:
    file.write("milk\\n")
    file.write("eggs\\n")

with open("list.txt") as file:
    for line in file:
        print(line.strip())
@parts
with open( :: Opens the file, and closes it by itself at the end.
"w" :: Write. It makes the file if it isn't there, and empties it if it is.
as file: :: The name we use for the open file.
milk\\n :: The \\n is a new line. You type it as two characters, but it counts as one.
for line in file: :: Reads the file one line at a time.
line.strip() :: Takes the new line off the end, so there are no empty lines between.
@play
Change the second \`"w"\`... there isn't one! Reading is normal when you leave the letter out. Try adding a third thing to the file.
@quiz
You want to add to a diary without losing the old pages. Which letter?
* "a"
- "w"
- "r"
? \`"a"\` is for append, which means add at the end. \`"w"\` would erase everything.
@do
Write the three names to a file called \`names.txt\`, one on each line. Then open it again, read it, and print how many lines it has.
@start
names = ["Ana", "Ben", "Cy"]
@hint
Loop inside the \`with\`: \`file.write(name + "\\n")\`.
@hint
\`len(file.readlines())\` gives the number of lines.
@answer
names = ["Ana", "Ben", "Cy"]
with open("names.txt", "w") as file:
    for name in names:
        file.write(name + "\\n")

with open("names.txt") as file:
    print(len(file.readlines()))
@check
open("names.txt").read().split() == ["Ana", "Ben", "Cy"] :: \`names.txt\` should have the three names, one on each line
_src.count("open(") >= 2 :: Open the file two times: to write and to read
"3" in _out :: Print the number of lines
=== mix | p-m4 | Safe calculator | A program that never crashes.
@do
Write a function \`calc(a, sign, b)\`. \`a\` and \`b\` arrive as text. Return the answer for \`+\`, \`-\`, \`*\` and \`/\`. If something isn't a number, return \`"Not a number"\`. If someone divides by zero, return \`"Can't divide by zero"\`.
@start
def calc(a, sign, b):

@hint
Turn \`a\` and \`b\` into numbers with \`float()\` inside a \`try\`.
@hint
You can have two \`except\` parts: one for \`ValueError\` and one for \`ZeroDivisionError\`.
@answer
def calc(a, sign, b):
    try:
        a = float(a)
        b = float(b)
        if sign == "+":
            return a + b
        if sign == "-":
            return a - b
        if sign == "*":
            return a * b
        return a / b
    except ValueError:
        return "Not a number"
    except ZeroDivisionError:
        return "Can't divide by zero"
@check
calc("2", "+", "3") == 5 and calc("9", "-", "4") == 5 :: \`+\` and \`-\` should work
calc("2", "*", "3") == 6 and calc("9", "/", "2") == 4.5 :: \`*\` and \`/\` should work
calc("cat", "+", "3") == "Not a number" :: Text that isn't a number should give \`Not a number\`
calc("1", "/", "0") == "Can't divide by zero" :: Dividing by zero should give \`Can't divide by zero\`
=== lesson | p-json | JSON | JSON is a way to save lists and dictionaries as text.
@like
You take a tent apart, put it in a bag, and build it again at the camp. JSON packs your data into text and unpacks it later.
@teach
Files and websites can only send **text**. **JSON** is a way to write lists and dictionaries as text. Almost every program in the world can read it.

\`json.dumps(data)\` packs: data becomes text. \`json.loads(text)\` unpacks: text becomes data. The \`s\` at the end stands for string.

JSON looks almost like Python. But it says \`true\` instead of \`True\`, and \`null\` instead of \`None\`.
@code
import json

pet = {"name": "Milo", "age": 4, "tame": True}
text = json.dumps(pet)
print(text)

back = json.loads('{"name": "Rex", "toys": ["ball", "bone"]}')
print(back["toys"][0])
@parts
json.dumps(pet) :: Packs the dictionary into text.
json.loads( :: Unpacks text into a dictionary.
'{"name": "Rex", "toys": ["ball", "bone"]}' :: JSON text. The outside quotes are single, because JSON uses double quotes inside.
back["toys"][0] :: First gets the list of toys, then the first thing in it.
@play
Print \`type(text)\` and \`type(back)\`.
@quiz
What does json.loads do?
* Turns text into Python data
- Loads a file from the internet
- Turns data into text
? loads unpacks, and dumps packs.
@do
Unpack the text into \`data\`. Then print the name of every player with more than 10 points.
@start
import json
text = '[{"name": "Ana", "points": 12}, {"name": "Ben", "points": 7}, {"name": "Cy", "points": 20}]'
@hint
\`data = json.loads(text)\` gives you a list of dictionaries.
@hint
Loop over it: \`if player["points"] > 10:\`.
@answer
import json
text = '[{"name": "Ana", "points": 12}, {"name": "Ben", "points": 7}, {"name": "Cy", "points": 20}]'
data = json.loads(text)
for player in data:
    if player["points"] > 10:
        print(player["name"])
@check
data[1]["name"] == "Ben" :: Unpack the text into \`data\`
_out.split() == ["Ana", "Cy"] :: Print only Ana and Cy
"json.loads(" in _src :: Use \`json.loads\`
=== lesson | p-sets | Sets and tuples | Two more ways to keep things together.
@like
A guest list has each name only once, even if two people wrote it down. That is a set. A birthday is day, month and year, and never changes. That is a tuple.
@teach
A **set** has no doubles and no order. Make one with \`set(list)\` or \`{1, 2, 3}\`. It is very fast at answering "is this in there?".

Sets can compare: \`a & b\` is what both have. \`a | b\` is everything together. \`a - b\` is what only \`a\` has.

A **tuple** is a list that can't change. It uses round brackets: \`(3, 5)\`. You can unpack it: \`x, y = (3, 5)\`.
@code
guests = ["Ana", "Ben", "Ana", "Cy"]
unique = set(guests)
print(len(unique))

mine = {"tea", "milk"}
yours = {"milk", "cake"}
print(mine & yours)

point = (3, 5)
x, y = point
print(x + y)
@parts
set(guests) :: Takes away the doubles. Ana is there only once now.
mine & yours :: What is in both: milk.
(3, 5) :: A tuple. You can't add to it or change it.
x, y = point :: Unpacks it: x is 3 and y is 5.
@play
Try \`mine | yours\` and \`mine - yours\`.
@quiz
How do you remove doubles from a list?
* set(my_list)
- my_list.unique()
- my_list - doubles
? A set can hold each thing only once.
@do
Make \`both\`, a set with the people who are in **both** clubs. Make \`count\`, the number of **different** people in the two clubs together. Print them.
@start
chess = ["Ana", "Ben", "Cy", "Ana"]
music = ["Cy", "Di", "Ana"]
@hint
Turn both lists into sets first.
@hint
\`both = set(chess) & set(music)\`. For everyone together, use \`|\` and then \`len\`.
@answer
chess = ["Ana", "Ben", "Cy", "Ana"]
music = ["Cy", "Di", "Ana"]
both = set(chess) & set(music)
count = len(set(chess) | set(music))
print(both)
print(count)
@check
both == {"Ana", "Cy"} :: \`both\` should be Ana and Cy
count == 4 :: \`count\` should be 4 different people
"4" in _out :: Print them
=== lesson | p-textwork | Work with text | Cut, clean and rebuild text.
@like
Cut a sentence into words with scissors, throw some away, and glue the rest back together.
@teach
\`.split()\` cuts text into a list of words. \`.split(",")\` cuts at every comma. \`" ".join(list)\` glues a list back together, with a space between.

\`.strip()\` removes spaces at both ends. \`.replace("a", "b")\` swaps one piece for another.

Text works like a list of letters. \`text[0]\` is the first letter, and \`text[::-1]\` is the text backwards.
@code
line = "  red, green ,blue "
parts = [p.strip() for p in line.split(",")]
print(parts)
print(" and ".join(parts))
word = "level"
print(word == word[::-1])
print("banana".count("a"))
@parts
line.split(",") :: Cuts the text at each comma into three pieces.
p.strip() :: Removes the extra spaces around each piece.
" and ".join(parts) :: Glues the pieces with " and " between them.
word[::-1] :: The word backwards. Here it is the same: level.
"banana".count("a") :: Counts how often a is in it: 3.
@play
Change \`level\` to your own name.
@quiz
What does "a-b-c".split("-") give?
* ["a", "b", "c"]
- "abc"
- ["a-b-c"]
? It cuts at every dash and gives you a list.
@do
Write a function \`initials(name)\` that returns the first letter of every word, in big letters. \`initials("ada king lovelace")\` should return \`"AKL"\`.
@start

@hint
Cut the name with \`.split()\`. Take \`[0]\` of each word.
@hint
\`return "".join([w[0].upper() for w in name.split()])\`
@answer
def initials(name):
    return "".join([w[0].upper() for w in name.split()])

print(initials("ada king lovelace"))
@check
initials("ada king lovelace") == "AKL" :: \`initials("ada king lovelace")\` should be \`AKL\`
initials("Bo Li") == "BL" :: It should work for other names too
=== project | p-p4 | Project: a contact book | Save data to a file and load it again.
@do
Write a contact book. \`save(contacts)\` writes a dictionary to \`contacts.json\`. \`load()\` reads it and returns it, or returns an empty dictionary if there is no file yet. \`search(contacts, text)\` returns a list of the names that contain the text, no matter if the letters are big or small. Show that it works.
@start
import json
@hint
\`file.write(json.dumps(contacts))\` saves, and \`json.loads(file.read())\` loads.
@hint
In \`load\`, catch the \`FileNotFoundError\` and return \`{}\`.
@hint
In \`search\`, compare small letters with small letters: \`text.lower() in name.lower()\`.
@answer
import json

def save(contacts):
    with open("contacts.json", "w") as file:
        file.write(json.dumps(contacts))

def load():
    try:
        with open("contacts.json") as file:
            return json.loads(file.read())
    except FileNotFoundError:
        return {}

def search(contacts, text):
    return [name for name in contacts if text.lower() in name.lower()]

book = load()
book["Ana Silva"] = "555 0101"
book["Ben Tan"] = "555 0102"
save(book)
print(search(load(), "an"))
@check
[save({"Zoe": "1"})] and load() == {"Zoe": "1"} :: \`load()\` should give back what \`save()\` wrote
search({"Ana Silva": "1", "Ben": "2"}, "ANA") == ["Ana Silva"] :: \`search\` should find names with big or small letters
search({"Ana": "1"}, "x") == [] :: \`search\` should return an empty list when nothing fits
[__import__("os").remove("contacts.json")] and load() == {} :: \`load()\` should return \`{}\` when there is no file
_out.strip() :: Show that it works with a print
=== world | Expert Python | Build bigger programs from your own building blocks
=== lesson | p-classes | Classes | A class is a plan for making your own kind of thing.
@like
A cookie cutter is not a cookie. It is the shape. With one cutter you can make many cookies, and each can have different icing.
@teach
A **class** is the cutter. Each thing you make from it is an **object**.

\`__init__\` runs by itself when you make a new object. It puts the first values in place. It has two underscores on each side.

\`self\` means "this object". \`self.name\` is **this** dog's name. A function inside a class is called a **method**, and its first parameter is always \`self\`.
@code
class Dog:
    def __init__(self, name):
        self.name = name
        self.energy = 10

    def play(self):
        self.energy -= 3
        print(f"{self.name} plays! Energy: {self.energy}")

rex = Dog("Rex")
bella = Dog("Bella")
rex.play()
rex.play()
print(bella.energy)
@parts
class Dog: :: The plan for a new kind of thing. Class names start with a big letter.
def __init__(self, name): :: Runs when you make a new Dog. init is short for initialise, which means set up.
self.name = name :: Saves the name inside this dog.
def play(self): :: Something every dog can do.
rex = Dog("Rex") :: Makes one real dog. Python fills in self for you.
rex.play() :: Tells rex to play. Only rex gets tired.
print(bella.energy) :: Bella has her own energy. It is still 10.
@play
Add a method \`rest\` that gives 5 energy back.
@quiz
What does self mean?
* The object the method is working on
- The class itself
- The computer
? In \`rex.play()\`, self is rex. In \`bella.play()\`, self is bella.
@do
Make a class \`Counter\`. It starts with \`value\` at 0. The method \`click()\` adds 1, and \`reset()\` sets it back to 0. Make one, click it 3 times and print its value.
@start

@hint
In \`__init__(self)\`, write \`self.value = 0\`.
@hint
\`def click(self):\` and then \`self.value += 1\`.
@answer
class Counter:
    def __init__(self):
        self.value = 0

    def click(self):
        self.value += 1

    def reset(self):
        self.value = 0

c = Counter()
c.click()
c.click()
c.click()
print(c.value)
@check
Counter().value == 0 :: A new \`Counter\` should start at 0
(lambda c: [c.click(), c.click(), c.value][-1])(Counter()) == 2 :: \`click()\` should add 1
(lambda c: [c.click(), c.reset(), c.value][-1])(Counter()) == 0 :: \`reset()\` should set it back to 0
"3" in _out :: Click one 3 times and print its value
=== lesson | p-inherit | Classes from classes | A new class can start with everything an old one has.
@like
A taxi is a car with a meter. You don't invent the wheels again. You start with a car and add what is new.
@teach
\`class Taxi(Car):\` means "a Taxi is a Car, plus more". It gets all of Car's methods for free. This is called **inheritance**.

If you write a method with the same name, yours is used instead. \`super()\` means "the class I came from", so you can still use the old one.

\`__str__\` decides what \`print(object)\` shows.
@code
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def __str__(self):
        return f"{self.name} says {self.speak()}"

class Cat(Animal):
    def speak(self):
        return "Meow"

class Kitten(Cat):
    def speak(self):
        return super().speak() + "?"

for pet in [Animal("Blob"), Cat("Milo"), Kitten("Pip")]:
    print(pet)
@parts
class Cat(Animal): :: A Cat is an Animal. It already has a name and __str__.
return "Meow" :: Cat's own speak replaces the one from Animal.
super().speak() + "?" :: Asks Cat for its answer, and adds a question mark.
def __str__(self): :: What to show when someone prints the object.
@play
Add a \`Dog\` class and put a dog in the list.
@quiz
class Bird(Animal): pass. What can a Bird do?
* Everything an Animal can
- Nothing
- Only fly
? It inherits everything. \`pass\` means "nothing to add".
@do
Make a class \`Student\` that comes from \`Person\`. It also has a \`school\`. Change \`intro()\` so it returns the old sentence plus \` I go to \` and the school.
@start
class Person:
    def __init__(self, name):
        self.name = name

    def intro(self):
        return f"I am {self.name}."

@hint
In Student's \`__init__(self, name, school)\`, first call \`super().__init__(name)\`.
@hint
\`return super().intro() + f" I go to {self.school}."\`
@answer
class Person:
    def __init__(self, name):
        self.name = name

    def intro(self):
        return f"I am {self.name}."

class Student(Person):
    def __init__(self, name, school):
        super().__init__(name)
        self.school = school

    def intro(self):
        return super().intro() + f" I go to {self.school}."

print(Student("Ana", "MIT").intro())
@check
issubclass(Student, Person) :: \`Student\` should come from \`Person\`
Student("Ana", "MIT").name == "Ana" and Student("Ana", "MIT").school == "MIT" :: A student should have a \`name\` and a \`school\`
Student("Ana", "MIT").intro().rstrip(".") == "I am Ana. I go to MIT" :: \`intro()\` should be: I am Ana. I go to MIT.
"super()" in _src :: Use \`super()\`
=== lesson | p-lambda | Functions as values | You can hand a function to another function.
@like
You tell a helper: "Sort these books." They ask: "By what?" You answer: "By size." That answer is a tiny function.
@teach
A function is a value too. You can put it in a variable, or give it to another function. Leave out the brackets, because you don't want to run it yet.

A **lambda** is a small function with no name, on one line. \`lambda x: x * 2\` takes x and gives back x times 2.

You use them most with \`sorted\`, \`max\` and \`min\`. The \`key\` says what to compare.
@code
people = [("Ana", 31), ("Ben", 25), ("Cy", 40)]
by_age = sorted(people, key=lambda p: p[1])
print(by_age)
oldest = max(people, key=lambda p: p[1])
print(oldest[0])

def twice(job, value):
    return job(job(value))

print(twice(lambda n: n + 10, 1))
@parts
key= :: "Compare by this."
lambda p: p[1] :: Takes a person p, and gives back their age.
max(people, key=lambda p: p[1]) :: The person with the biggest age.
def twice(job, value): :: Here job is a function that somebody hands in.
job(job(value)) :: Runs it, and then runs it again on the answer: 1, 11, 21.
@play
Sort the people by name instead: \`p[0]\`. Add \`reverse=True\` to turn the order around.
@quiz
What does (lambda x: x + 1)(5) give?
* 6
- 5
- lambda
? It takes 5 and gives back 5 + 1.
@do
Sort \`words\` by **length**, longest first, into \`ordered\`. Then put the word with the most letters \`a\` in \`most_a\`. Print both.
@start
words = ["kiwi", "banana", "fig", "apple", "papaya tree"]
@hint
\`sorted(words, key=..., reverse=True)\`. For the length you can hand over \`len\` itself.
@hint
\`max(words, key=lambda w: w.count("a"))\`
@answer
words = ["kiwi", "banana", "fig", "apple", "papaya tree"]
ordered = sorted(words, key=len, reverse=True)
most_a = max(words, key=lambda w: w.count("a"))
print(ordered)
print(most_a)
@check
ordered == ["papaya tree", "banana", "apple", "kiwi", "fig"] :: \`ordered\` should go from the longest to the shortest
most_a == "banana" :: \`most_a\` should be \`banana\`
"key=" in _src.replace(" ", "") :: Use \`key=\`
=== mix | p-m5 | Bank account | A class that protects its money.
@do
Make a class \`Account\` with an \`owner\` and a \`balance\` that starts at 0. \`deposit(amount)\` adds money. \`withdraw(amount)\` takes money away, but if there isn't enough, it must \`raise ValueError("Not enough money")\`. Printing the account shows something like \`Ana: 50\`.
@start

@hint
\`raise\` makes an error on purpose, so that nobody can use the class in a wrong way.
@hint
In \`withdraw\`, check first: \`if amount > self.balance:\`.
@answer
class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Not enough money")
        self.balance -= amount

    def __str__(self):
        return f"{self.owner}: {self.balance}"

a = Account("Ana")
a.deposit(80)
a.withdraw(30)
print(a)
@check
Account("Bo").balance == 0 and Account("Bo").owner == "Bo" :: A new account has an owner and a balance of 0
(lambda a: [a.deposit(80), a.withdraw(30), a.balance][-1])(Account("Bo")) == 50 :: \`deposit\` and \`withdraw\` should change the balance
"raise ValueError" in _src :: Raise a \`ValueError\` when there isn't enough money
(lambda a: [a.deposit(5), str(a)][-1])(Account("Bo")) == "Bo: 5" :: Printing it should show \`Bo: 5\`
=== lesson | p-generators | Generators | A generator makes values one at a time, only when you ask.
@like
A vending machine doesn't throw out all its drinks at once. You press the button, and you get one.
@teach
\`yield\` is like \`return\`, but the function doesn't end. It **pauses**, and goes on from there next time.

Because it makes one value at a time, it can go on for ever and still use almost no memory.

\`next()\` asks for one value. A \`for\` loop asks until there are no more.
@code
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for number in countdown(3):
    print(number)

def forever():
    n = 1
    while True:
        yield n
        n *= 2

powers = forever()
print(next(powers), next(powers), next(powers))
@parts
yield n :: Hands out n and pauses here. Next time it goes on from this line.
for number in countdown(3): :: The loop asks for a value each time, until the function ends.
while True: :: Goes on for ever. That is fine here, because it only runs when asked.
next(powers) :: Asks for one more value.
@play
Print \`next(powers)\` five more times.
@quiz
What does yield do that return doesn't?
* Pauses the function so it can go on later
- Ends the program
- Prints the value
? After \`return\`, a function is finished. After \`yield\`, it waits for the next time.
@do
Write a generator \`evens()\` that gives 0, 2, 4, 6 and so on, for ever. Use a loop to print the first **five**.
@start

@hint
Start with \`n = 0\`, then \`while True:\` with \`yield n\` and \`n += 2\`.
@hint
Make it once: \`e = evens()\`. Then print \`next(e)\` in a \`for\` loop with \`range(5)\`.
@answer
def evens():
    n = 0
    while True:
        yield n
        n += 2

e = evens()
for i in range(5):
    print(next(e))
@check
"yield" in _src :: Use \`yield\`
(lambda g: [next(g) for _ in range(4)])(evens()) == [0, 2, 4, 6] :: \`evens()\` should give 0, 2, 4, 6...
_out.split() == ["0", "2", "4", "6", "8"] :: Print the first five
=== lesson | p-decorators | Decorators | Wrap a function to give it something extra.
@like
Gift wrap doesn't change the gift. It adds something around it.
@teach
A **decorator** takes a function and gives back a new one that does a little more.

Inside it, you write a \`wrapper\`. It does something, calls the old function, and hands back the answer.

\`@name\` above a function wraps it. \`*args\` means "whatever you were given", so it works with any function.

Take your time with this one. It is hard for everybody at first.
@code
def announce(func):
    def wrapper(*args):
        print(f"Starting {func.__name__}")
        answer = func(*args)
        print("Finished")
        return answer
    return wrapper

@announce
def add(a, b):
    return a + b

print(add(2, 3))
@parts
def announce(func): :: Takes a function called func.
def wrapper(*args): :: The new function around it. *args collects everything it is given.
answer = func(*args) :: Runs the old function with the same things.
return wrapper :: Gives back the new function. No brackets: we hand it over, we don't run it.
@announce :: Wraps the function below. It is the same as add = announce(add).
@play
Put \`@announce\` above another function of your own.
@quiz
What does @timer above a function do?
* Replaces it with timer(function)
- Deletes the function
- Writes a comment
? The \`@\` line hands the function to the decorator and keeps what comes back.
@do
Write a decorator \`twice\` that runs a function two times. Use it on a function \`knock\` that prints \`Knock\`, and call \`knock()\` once.
@start

@hint
The wrapper calls \`func(*args)\` two times.
@hint
Don't forget \`return wrapper\` at the end of the decorator.
@answer
def twice(func):
    def wrapper(*args):
        func(*args)
        func(*args)
    return wrapper

@twice
def knock():
    print("Knock")

knock()
@check
"@twice" in _src :: Use \`@twice\` above \`knock\`
_out.split() == ["Knock", "Knock"] :: One call should print \`Knock\` two times
(lambda box: [twice(lambda x: box.append(x))(7), box][-1])([]) == [7, 7] :: \`twice\` should work with any function
=== lesson | p-testing | Types and tests | Check your code with code.
@like
Before a plane flies, someone goes through a checklist. Every time. Not because they are bad pilots, but because everyone forgets things.
@teach
\`assert\` checks that something is True. If it isn't, the program stops with an error. Good programmers write these checks for every function.

Think about strange cases: an empty list, zero, a minus number. Mistakes hide there.

**Type hints** say what goes in and what comes out: \`def f(x: int) -> str\`. Python doesn't force them, but editors use them to warn you.
@code
def average(numbers: list[float]) -> float:
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

assert average([2, 4]) == 3
assert average([5]) == 5
assert average([]) == 0
print("All tests passed")
@parts
numbers: list[float] :: A hint: numbers should be a list of numbers.
-> float: :: A hint: the answer is a number.
if not numbers: :: An empty list counts as False. Without this line, we would divide by zero.
assert average([2, 4]) == 3 :: "This must be True." If it is, nothing happens.
assert average([]) == 0 :: Tests the strange case.
@play
Break the function on purpose: change \`/\` to \`*\`. The first test catches it.
@quiz
When does assert do something you can see?
* When the check is False
- When the check is True
- Always
? Silence is good news. A False check stops the program.
@do
Write \`is_palindrome(text: str) -> bool\`. It is True if the text reads the same backwards, ignoring spaces and big letters. Write at least three \`assert\` tests, then print \`OK\`.
@start

@hint
First clean the text: \`text.lower().replace(" ", "")\`.
@hint
Then compare it with itself backwards: \`clean == clean[::-1]\`.
@answer
def is_palindrome(text: str) -> bool:
    clean = text.lower().replace(" ", "")
    return clean == clean[::-1]

assert is_palindrome("level")
assert is_palindrome("Never odd or even")
assert not is_palindrome("hello")
print("OK")
@check
is_palindrome("Never odd or even") is True :: \`Never odd or even\` is one
is_palindrome("hello") is False :: \`hello\` is not
_src.count("assert ") >= 3 :: Write three \`assert\` tests
"-> bool" in _src :: Add the type hints
"OK" in _out :: Print \`OK\` at the end
=== project | p-p5 | Final project: a text adventure | A full game with classes, data and tests.
@do
Build a small adventure. Make a class \`Room\` with a \`name\` and a dictionary \`exits\`. Make a class \`Player\` with a \`room\` and a \`bag\` (a list). \`player.move(direction)\` changes the room and returns True, or returns False if there is no exit. \`player.take(thing)\` adds to the bag, but never the same thing twice. Then play: read directions with \`input\` until the answer is \`quit\`, and print the room each time.
@stdin
north
west
quit
@start

@hint
A room's exits connect a direction to another Room: \`hall.exits["north"] = kitchen\`.
@hint
In \`move\`: \`if direction in self.room.exits:\`, then change \`self.room\` and return True.
@hint
The game: \`while True:\`, read the answer, \`break\` on \`quit\`, otherwise move and print.
@answer
class Room:
    def __init__(self, name):
        self.name = name
        self.exits = {}

class Player:
    def __init__(self, room):
        self.room = room
        self.bag = []

    def move(self, direction):
        if direction in self.room.exits:
            self.room = self.room.exits[direction]
            return True
        return False

    def take(self, thing):
        if thing not in self.bag:
            self.bag.append(thing)

hall = Room("Hall")
kitchen = Room("Kitchen")
hall.exits["north"] = kitchen
kitchen.exits["south"] = hall

player = Player(hall)
player.take("lamp")
print("You are in the", player.room.name)
while True:
    way = input("Where to? ")
    if way == "quit":
        break
    if not player.move(way):
        print("You can't go that way.")
    print("You are in the", player.room.name)
print("Bye! Your bag:", player.bag)
@check
Room("Cave").name == "Cave" and Room("Cave").exits == {} :: A \`Room\` has a \`name\` and empty \`exits\`
(lambda a, b: [a.exits.update({"up": b}), (lambda p: p.move("up") is True and p.room is b)(Player(a))][-1])(Room("A"), Room("B")) :: \`move\` goes through an exit and returns True
Player(Room("A")).move("down") is False :: \`move\` returns False when there is no exit
(lambda p: [p.take("key"), p.take("key"), p.bag][-1])(Player(Room("A"))) == ["key"] :: \`take\` never adds the same thing twice
"while " in _src and "quit" in _src :: Keep asking until the answer is \`quit\`
_out.count("\\n") >= 3 :: Print the room while playing
`;export{e as default};