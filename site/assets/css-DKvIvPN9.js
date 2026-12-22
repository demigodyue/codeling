var e=`=== world | First styles | Pick a part of the page and change how it looks
=== lesson | c-what | What is CSS? | CSS is the code that decides how a web page looks.
@like
HTML builds the house: walls, doors, windows. CSS paints it and picks the furniture. The house is the same, but it feels very different.
@teach
CSS is a list of **rules**. A rule says two things: **which** part of the page, and **what** to change.

The page's HTML stays in its own place. You write the rules in a separate file, and the browser puts the two together.

In these lessons the HTML is already made. You only write the CSS.
@page
<h1>Good morning</h1>
<p>Coffee is ready.</p>
@code
h1 {
  color: blue;
}
@parts
h1 :: The selector. It says which part to change: every h1 on the page.
{ :: Opens the rule. Everything until the closing bracket belongs to h1.
color :: The property. It is the thing you want to change. This one is the colour of the letters.
: :: Separates the thing you change from its new value.
blue :: The value. It is what you change it to.
; :: Ends this line, like a full stop ends a sentence.
} :: Closes the rule.
@play
Change \`blue\` to \`tomato\`, \`green\` or \`purple\`. Browsers know about 140 colour names.
@quiz
In p { color: red; }, what is the selector?
* p
- color
- red
? The selector comes first. It says which part of the page the rule is for.
@do
Make the paragraph green. Leave the heading as it is.
@start
p {

}
@hint
You need a property and a value between the brackets.
@hint
The line is \`color: green;\`.
@answer
p {
  color: green;
}
@check
$css('p', 'color') === 'rgb(0, 128, 0)' :: Make the paragraph \`green\`
$css('h1', 'color') === 'rgb(0, 0, 0)' :: Leave the heading black
=== lesson | c-colors | Colours | You can mix any colour you want with numbers.
@like
A painter mixes a few paints to get every colour. A screen mixes three lights: red, green and blue.
@teach
\`color\` changes the letters. \`background-color\` changes what is behind them.

Names like \`red\` are easy, but there are few of them. A **hex code** can make over 16 million colours. It starts with \`#\` and has six characters: two for red, two for green, two for blue.

Each pair goes from \`00\` (light off) to \`ff\` (light fully on). So \`#000000\` is black and \`#ffffff\` is white. You don't need to work them out. Any colour picker gives them to you.
@page
<h1>Sunset Café</h1>
<p>Open late</p>
@code
h1 {
  color: #ffffff;
  background-color: #c2410c;
}
@parts
color: #ffffff; :: White letters. All three lights are fully on.
background-color :: The colour behind the letters.
#c2410c :: A dark orange. c2 is a lot of red, 41 is a little green, 0c is almost no blue.
@play
Change \`c2410c\` to \`0c41c2\`. You swapped the red and the blue!
@quiz
What colour is #000000?
* Black
- White
- Red
? All three lights are off, so the screen is dark.
@do
Give the heading a black background, and make its letters yellow with the code \`#ffff00\`.
@start
h1 {

}
@hint
You need two lines: \`background-color\` and \`color\`.
@hint
Black is \`black\` or \`#000000\`. End each line with \`;\`.
@answer
h1 {
  background-color: black;
  color: #ffff00;
}
@check
$css('h1', 'background-color') === 'rgb(0, 0, 0)' :: Make the background black
$css('h1', 'color') === 'rgb(255, 255, 0)' :: Make the letters \`#ffff00\`
=== lesson | c-class | Classes | A class lets you style some things and not others.
@like
In a sports game, all players are people. The ones in red shirts are one team. A class is the shirt.
@teach
\`p\` changes **every** paragraph. Often you want only some. In the HTML, those have a group name: \`class="note"\`.

In CSS, write a **dot** before the name: \`.note\`. The dot means "class".

If something has an \`id\`, write a \`#\` instead: \`#top\`. An id is for one single thing. Most people use classes for nearly everything.
@page
<p>Milk is in the fridge.</p>
<p class="note">Buy eggs!</p>
<p class="note">Feed the cat!</p>
<p id="end">Bye</p>
@code
.note {
  background-color: gold;
}
#end {
  color: gray;
}
@parts
.note :: The dot means class. This finds everything with class="note".
background-color: gold; :: Both notes get a yellow background.
#end :: The # means id. This finds the one thing with id="end".
@play
Remove the dot before \`note\`. Nothing matches now, because there is no \`<note>\` tag.
@quiz
How do you select everything with class="big"?
* .big
- big
- #big
? A dot means class. A \`#\` means id. No sign means a tag name.
@do
Make only the things with the class \`sold\` red.
@taskpage
<ul>
  <li>Lamp</li>
  <li class="sold">Chair</li>
  <li class="sold">Desk</li>
</ul>
@start

@hint
The selector is a dot and then the class name.
@hint
\`.sold { color: red; }\`
@answer
.sold {
  color: red;
}
@check
$$('.sold').every(e => getComputedStyle(e).color === 'rgb(255, 0, 0)') :: Make both sold things red
$css('li', 'color') === 'rgb(0, 0, 0)' :: The lamp should stay black
/\\.sold/.test($src) :: Use the class selector \`.sold\`
=== mix | c-m1 | Traffic light | Three classes, three colours.
@do
Colour the traffic light. Give \`.stop\` a red background, \`.wait\` an orange background and \`.go\` a green background. Make all three paragraphs have white letters, with **one** rule.
@taskpage
<p class="stop">Stop</p>
<p class="wait">Wait</p>
<p class="go">Go</p>
@start

@hint
You need four rules: one for \`p\`, and one for each class.
@hint
The rule for all three is \`p { color: white; }\`.
@answer
p {
  color: white;
}
.stop {
  background-color: red;
}
.wait {
  background-color: orange;
}
.go {
  background-color: green;
}
@check
$css('.stop', 'background-color') === 'rgb(255, 0, 0)' :: Make \`.stop\` red
$css('.wait', 'background-color') === 'rgb(255, 165, 0)' :: Make \`.wait\` orange
$css('.go', 'background-color') === 'rgb(0, 128, 0)' :: Make \`.go\` green
$$('p').every(p => getComputedStyle(p).color === 'rgb(255, 255, 255)') :: Make all the letters white
($src.match(/[^-]color\\s*:\\s*(white|#fff)/g) || []).length === 1 :: Write \`color: white\` only once
=== lesson | c-text | Size and fonts | Change how big your letters are and what shape they have.
@like
The same word can be shouted or whispered. Font size is how loud your words look.
@teach
\`font-size\` is how big the letters are. \`px\` means pixels, the tiny dots on a screen. Normal text is \`16px\`.

\`rem\` is a better unit. \`1rem\` is the visitor's own normal size, so \`2rem\` is twice that. If someone needs big letters, your page grows with them.

\`font-family\` is the shape of the letters. List a few, with a comma between them. The browser uses the first one it has. \`font-weight\` is how thick they are, from 100 to 900.
@page
<h1>The Daily News</h1>
<p>Rain is coming.</p>
@code
h1 {
  font-size: 3rem;
  font-family: Georgia, serif;
  font-weight: 400;
}
@parts
font-size: 3rem; :: Three times the normal size.
Georgia, :: The first choice of letter shape.
serif; :: The backup: any font with small feet on the letters. The other common one is sans-serif, without feet.
font-weight: 400; :: Normal thickness. 700 is bold.
@play
Change \`serif\` and \`Georgia\` to \`monospace\`. Every letter is now the same width.
@quiz
Why is rem often better than px for text?
* It grows when the visitor chooses bigger letters
- It is always bigger
- It loads faster
? \`rem\` follows the visitor's own setting, which helps people with weak eyes.
@do
Make the paragraph twice the normal size, using \`rem\`, and make it bold.
@start
p {

}
@hint
Twice the normal size is \`2rem\`.
@hint
Bold is \`font-weight: 700;\`.
@answer
p {
  font-size: 2rem;
  font-weight: 700;
}
@check
$css('p', 'font-size') === '32px' :: Make the text twice the normal size
/\\drem/.test($src) :: Use the unit \`rem\`
Number($css('p', 'font-weight')) >= 700 :: Make it bold
=== lesson | c-align | Lines of text | Give your text space so it is easy to read.
@like
Reading a page with no space between the lines is like walking through a crowd. A bit of room makes it easy.
@teach
\`text-align\` moves text to the \`left\`, \`center\` or \`right\`.

\`line-height\` is the space from one line to the next. \`1.5\` means one and a half times the letter size. That is a good number for paragraphs.

\`max-width\` stops lines from getting too long. Lines of about 65 letters are easiest to read. \`65ch\` means "65 characters wide".
@page
<h1>A long walk</h1>
<p>We left the house before the sun came up. The road was quiet and the air was cold. After an hour we saw the first birds, and the sky turned from black to blue to gold. Nobody said a word.</p>
@code
h1 {
  text-align: center;
}
p {
  line-height: 1.6;
  max-width: 45ch;
}
@parts
text-align: center; :: Puts the heading in the middle.
line-height: 1.6; :: Room between the lines. There is no unit: it means 1.6 times the letter size.
max-width: 45ch; :: Never wider than about 45 characters. ch is short for character.
@play
Set the line-height to \`1\`, then to \`3\`. Which is easier to read?
@quiz
What does line-height: 2 do?
* Makes each line twice as tall as the letters
- Makes the letters bigger
- Shows only 2 lines
? The letters stay the same size. Only the space around them grows.
@do
Make this paragraph easy to read: a line height of 1.5, a max width of \`40ch\`, and text on the left. Put the heading in the center.
@start

@hint
You need one rule for \`h1\` and one for \`p\`.
@hint
Text is on the left already, so you only need \`line-height\` and \`max-width\` for the paragraph.
@answer
h1 {
  text-align: center;
}
p {
  line-height: 1.5;
  max-width: 40ch;
}
@check
$css('h1', 'text-align') === 'center' :: Center the heading
$css('p', 'line-height') === '24px' :: Set the paragraph's \`line-height\` to \`1.5\`
/max-width\\s*:\\s*40ch/.test($src) :: Set its \`max-width\` to \`40ch\`
['start','left'].includes($css('p', 'text-align')) :: Keep the paragraph on the left
=== lesson | c-combine | Finding things inside things | Put selectors together to find exactly what you want.
@like
"The books" is a lot of books. "The books on the kitchen table" is just a few. Say more, and you find less.
@teach
A **space** means "inside". \`nav a\` finds links inside a nav, and no other links.

A **comma** means "and also". \`h1, h2\` gives both the same style.

No space means "both at once". \`p.big\` finds paragraphs that also have the class big.

Styles also pass down from parent to child. Set a \`color\` on \`body\`, and everything inside gets it. This is called **inheritance**.
@page
<nav><a href="#a">Home</a> <a href="#b">Shop</a></nav>
<h2>News</h2>
<p>Read <a href="#c">this story</a>.</p>
@code
body {
  color: navy;
}
nav a {
  color: green;
}
h1, h2 {
  font-family: sans-serif;
}
@parts
body :: The whole visible page. Everything inside gets the colour navy.
nav a :: Links inside the nav. The space means "inside".
h1, h2 :: Both kinds of heading. The comma means "and also".
@play
Change \`nav a\` to \`p a\`. A different link turns green.
@quiz
What does .menu a find?
* Links inside something with class="menu"
- Links that have class="menu"
- Every link, and every menu
? The space means inside. For a link that has the class itself, write \`a.menu\`.
@do
Make only the links **inside the footer** white. With one rule, make both the \`header\` and the \`footer\` have a \`navy\` background.
@taskpage
<header><h1>Shop</h1></header>
<p><a href="#x">A normal link</a></p>
<footer><a href="#y">Contact</a></footer>
@start

@hint
"Inside" is a space: \`footer a\`.
@hint
"And also" is a comma: \`header, footer\`.
@answer
header, footer {
  background-color: navy;
}
footer a {
  color: white;
}
@check
$css('footer a', 'color') === 'rgb(255, 255, 255)' :: Make the footer link white
$css('p a', 'color') !== 'rgb(255, 255, 255)' :: Don't change the normal link
['header','footer'].every(s => $css(s, 'background-color') === 'rgb(0, 0, 128)') :: Give the header and footer a \`navy\` background
/(header\\s*,\\s*footer|footer\\s*,\\s*header)/.test($src) :: Use a comma to put them in one rule
=== project | c-p1 | Project: style an article | Turn a plain page into one people want to read.
@do
Style this article. Give the whole page a font family and a background colour. Center the title and make it at least \`2.5rem\`. Give the paragraphs a line height of at least 1.5 and a max width in \`ch\`. Make the \`.lead\` paragraph bigger than the others. Give links your own colour.
@taskpage
<h1>How bread is made</h1>
<p class="lead">Bread needs only four things: flour, water, salt and time.</p>
<p>First you mix them. Then you wait. The dough grows slowly, because tiny living things called yeast are eating and making gas.</p>
<p>Read more on <a href="#yeast">yeast</a>.</p>
@start

@hint
Styles on \`body\` pass down to everything: use it for the font and the background.
@hint
Write rules for \`h1\`, \`p\`, \`.lead\` and \`a\`.
@hint
\`.lead { font-size: 1.3rem; }\` is bigger than the normal \`1rem\`.
@answer
body {
  font-family: Georgia, serif;
  background-color: #eef4f7;
}
h1 {
  text-align: center;
  font-size: 3rem;
}
p {
  line-height: 1.6;
  max-width: 60ch;
}
.lead {
  font-size: 1.4rem;
}
a {
  color: #b3261e;
}
@check
/body\\s*{[^}]*font-family/.test($src) :: Set a \`font-family\` on \`body\`
$css('body', 'background-color') !== 'rgba(0, 0, 0, 0)' :: Give \`body\` a background colour
$css('h1', 'text-align') === 'center' && parseFloat($css('h1', 'font-size')) >= 40 :: Center the title and make it 2.5rem or bigger
parseFloat($css('p:nth-of-type(2)', 'line-height')) >= 24 :: Give paragraphs a line height of 1.5 or more
/max-width\\s*:\\s*\\d+ch/.test($src) :: Give paragraphs a max width in \`ch\`
parseFloat($css('.lead', 'font-size')) > parseFloat($css('p:nth-of-type(2)', 'font-size')) :: Make \`.lead\` bigger
$css('a', 'color') !== 'rgb(0, 0, 238)' :: Give links your own colour
=== world | The box model | Everything on a page is a box
=== lesson | c-padding | Padding | Padding is the space inside a box, around the content.
@like
When you send a glass by post, you put soft paper around it inside the box. That is padding.
@teach
Every single thing on a page is a **box**, even one word. Give something a background colour and you can see its box.

\`padding\` adds space **inside** the box, between the content and the edge. The background fills that space too.

You can set the sides apart: \`padding-top\`, \`padding-right\`, \`padding-bottom\`, \`padding-left\`. Or write two values at once: the first is top and bottom, the second is left and right.
@page
<p class="tag">New!</p>
<p class="wide">Free delivery today</p>
@code
.tag {
  background-color: gold;
  padding: 20px;
}
.wide {
  background-color: skyblue;
  padding: 8px 40px;
}
@parts
padding: 20px; :: 20 pixels of space on all four sides, inside the box.
8px :: Space at the top and the bottom.
40px :: Space on the left and the right.
@play
Change \`20px\` to \`0\`, then to \`60px\`, and watch the yellow part grow.
@quiz
What does padding: 5px 30px mean?
* 5px top and bottom, 30px left and right
- 5px left, 30px right
- 5px inside, 30px outside
? With two values, the first is top and bottom and the second is the sides.
@do
Give the box 24px of space inside on every side, and a \`lavender\` background.
@taskpage
<div class="box">Hello</div>
@start
.box {

}
@hint
Use \`padding\` with one value.
@hint
\`padding: 24px;\` and \`background-color: lavender;\`
@answer
.box {
  padding: 24px;
  background-color: lavender;
}
@check
$css('.box', 'padding') === '24px' :: Give it \`24px\` of padding on every side
$css('.box', 'background-color') === 'rgb(230, 230, 250)' :: Give it a \`lavender\` background
=== lesson | c-border | Borders and round corners | A border is a line around the box.
@like
Padding is the soft paper. The border is the cardboard box itself.
@teach
A border needs three things: how **thick**, what **style**, and what **colour**. You can write them in one line.

Common styles are \`solid\`, \`dashed\` and \`dotted\`. If you leave the style out, no line shows at all!

\`border-radius\` makes the corners round. A small number is a little round. \`50%\` turns a square box into a circle.
@page
<p class="card">Meeting at 3</p>
<div class="dot"></div>
@code
.card {
  border: 3px solid black;
  border-radius: 12px;
  padding: 16px;
}
.dot {
  width: 80px;
  height: 80px;
  background-color: tomato;
  border-radius: 50%;
}
@parts
3px :: How thick the line is.
solid :: The style: one line with no gaps.
black :: The colour of the line.
border-radius: 12px; :: Rounds the corners.
width: 80px; :: How wide the box is. The dot has no words, so it needs a size.
border-radius: 50%; :: Rounds so much that the square becomes a circle.
@play
Change \`solid\` to \`dashed\`, \`dotted\` or \`double\`.
@quiz
Why does border: 2px red show nothing?
* The style, such as solid, is missing
- 2px is too thin to see
- Red is not a colour
? A border always needs a style. Write \`border: 2px solid red\`.
@do
Make a round badge: 100px wide, 100px tall, a circle, with a 4px solid blue border.
@taskpage
<div class="badge"></div>
@start
.badge {

}
@hint
You need \`width\`, \`height\`, \`border-radius\` and \`border\`.
@hint
A circle is \`border-radius: 50%;\`.
@answer
.badge {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid blue;
}
@check
$css('.badge', 'width') === '100px' && $css('.badge', 'height') === '100px' :: Make it 100px wide and 100px tall
$css('.badge', 'border-top-left-radius') === '50%' || parseFloat($css('.badge', 'border-top-left-radius')) >= 50 :: Round it into a circle
$css('.badge', 'border-top') === '4px solid rgb(0, 0, 255)' :: Give it a \`4px solid blue\` border
=== lesson | c-margin | Margin | Margin is the space outside a box, between it and its neighbours.
@like
Padding is the space inside your coat. Margin is the space you leave between you and the next person in a queue.
@teach
\`margin\` pushes other things away. The background never fills it, so it always looks empty.

It uses the same short forms as padding. \`margin: 10px 20px\` is top and bottom, then the sides.

There is one great trick. Give a box a width and set its left and right margin to \`auto\`. The browser shares the empty space equally, and the box sits in the **middle**.
@page
<div class="card">One</div>
<div class="card">Two</div>
@code
.card {
  background-color: lightgreen;
  padding: 16px;
  width: 200px;
  margin: 24px auto;
}
@parts
padding: 16px; :: Space inside. It is green.
width: 200px; :: The box needs a width, or there is no empty space to share.
24px :: Space above and below each card.
auto :: Shares the left-over space on both sides, so the card sits in the middle.
@play
Change \`auto\` to \`0\`. The cards jump to the left.
@quiz
You want more space between two buttons. What do you change?
* margin
- padding
- border
? Margin is outside the box, so it pushes the neighbours away.
@do
Make the box 300px wide and put it in the middle of the page, with 40px of space above and below it.
@taskpage
<div class="box">I want to be in the middle</div>
@start
.box {
  background-color: pink;

}
@hint
Set the \`width\` first.
@hint
Then use two values: \`margin: 40px auto;\`
@answer
.box {
  background-color: pink;
  width: 300px;
  margin: 40px auto;
}
@check
$css('.box', 'width') === '300px' :: Make it \`300px\` wide
$css('.box', 'margin-top') === '40px' && $css('.box', 'margin-bottom') === '40px' :: Leave \`40px\` above and below
Math.abs($('.box').getBoundingClientRect().left + 150 - document.documentElement.clientWidth / 2) < 2 :: Put it in the middle
=== mix | c-m2 | A price card | Use padding, border and margin on one card.
@do
Style the card. It must be 260px wide and in the middle, with 24px of padding, a 2px solid border in any colour, and corners rounded by 16px. Center the text, and make the \`.price\` at least \`2rem\`.
@taskpage
<div class="card">
  <h2>Monthly</h2>
  <p class="price">$9</p>
  <p>Stop any time</p>
</div>
@start
.card {

}
@hint
\`.card\` needs \`width\`, \`margin\`, \`padding\`, \`border\`, \`border-radius\` and \`text-align\`.
@hint
\`margin: 0 auto;\` puts it in the middle.
@answer
.card {
  width: 260px;
  margin: 0 auto;
  padding: 24px;
  border: 2px solid teal;
  border-radius: 16px;
  text-align: center;
}
.price {
  font-size: 2.5rem;
}
@check
$css('.card', 'width') === '260px' :: Make the card \`260px\` wide
Math.abs(($('.card').getBoundingClientRect().left + $('.card').getBoundingClientRect().right) / 2 - document.documentElement.clientWidth / 2) < 2 :: Put it in the middle
$css('.card', 'padding') === '24px' :: Add \`24px\` of padding
/^2px solid/.test($css('.card', 'border-top')) :: Add a \`2px solid\` border
$css('.card', 'border-top-left-radius') === '16px' :: Round the corners by \`16px\`
$css('.card', 'text-align') === 'center' :: Center the text
parseFloat($css('.price', 'font-size')) >= 32 :: Make the price \`2rem\` or bigger
=== lesson | c-sizing | How big is a box really? | One line makes box sizes easy to understand.
@like
You buy a shelf that says 100 cm. At home it is 110 cm, because they didn't count the edges. Annoying! CSS does that too, unless you tell it not to.
@teach
Normally, \`width\` counts only the **content**. Padding and border are added on top. A 200px box with 20px of padding is really 240px wide.

\`box-sizing: border-box\` changes this. Now \`width\` counts everything up to the border, and 200px means 200px.

Almost every website puts this at the top of its CSS. The \`*\` selector means "everything".
@page
<div class="a">Without</div>
<div class="b">With</div>
@code
div {
  width: 200px;
  padding: 20px;
  background-color: plum;
  margin-bottom: 10px;
}
.b {
  box-sizing: border-box;
}
@parts
width: 200px; :: Both boxes ask for 200 pixels.
padding: 20px; :: Adds 20 on the left and 20 on the right.
.b :: Only the second box gets the fix.
box-sizing: border-box; :: Count the padding and border as part of the width.
@play
Change \`.b\` to \`*\`. Now both boxes are the same size.
@quiz
A box has width 100px, padding 10px and no border-box. How wide is it on screen?
* 120px
- 100px
- 110px
? 100 for the content, 10 on the left and 10 on the right.
@do
Fix **everything** on the page with one \`*\` rule, so the box is exactly 300px wide with its padding.
@taskpage
<div class="box">Exactly 300 wide, please</div>
@start
.box {
  width: 300px;
  padding: 30px;
  background-color: gold;
}
@hint
Write a new rule at the top. Its selector is \`*\`.
@hint
\`* { box-sizing: border-box; }\`
@answer
* {
  box-sizing: border-box;
}
.box {
  width: 300px;
  padding: 30px;
  background-color: gold;
}
@check
/\\*\\s*(,[^{]*)?{[^}]*box-sizing/.test($src) :: Use the \`*\` selector
$('.box').offsetWidth === 300 :: The whole box should be 300px wide
$css('.box', 'padding-left') === '30px' :: Keep the 30px of padding
=== lesson | c-display | Blocks, lines and hiding | Display decides how a box sits next to others.
@like
A big sofa takes the whole wall. Cups stand side by side on a shelf. Display decides if something is a sofa or a cup.
@teach
\`block\` boxes take a whole line: headings, paragraphs, divs. \`inline\` boxes sit in the line of text: links, spans.

Inline boxes ignore \`width\` and \`height\`. If you want a box that sits in a line **and** can have a size, use \`inline-block\`.

\`display: none\` removes something from the page completely, as if it was never there.
@page
<a href="#1" class="btn">Yes</a>
<a href="#2" class="btn">No</a>
<p class="secret">You can't see me</p>
@code
.btn {
  display: inline-block;
  width: 100px;
  padding: 12px;
  background-color: teal;
  color: white;
  text-align: center;
}
.secret {
  display: none;
}
@parts
display: inline-block; :: Sits in a line, but can have a width like a block.
width: 100px; :: This works only because of inline-block.
display: none; :: Gone. It takes no space at all.
@play
Change \`inline-block\` to \`block\`. Each button now takes its own line.
@quiz
You set a width on a link and nothing happens. Why?
* Links are inline, and inline boxes ignore width
- Links can't be styled
- Width needs a colour first
? Give it \`display: inline-block\` and the width works.
@do
Make the links look like buttons: \`inline-block\`, 120px wide, 10px of padding. Hide the paragraph with the class \`old\`.
@taskpage
<a href="#1">Play</a>
<a href="#2">Stop</a>
<p class="old">Old news</p>
@start
a {
  background-color: gold;

}
@hint
Add \`display\`, \`width\` and \`padding\` to the \`a\` rule.
@hint
Then write \`.old { display: none; }\`.
@answer
a {
  background-color: gold;
  display: inline-block;
  width: 120px;
  padding: 10px;
}
.old {
  display: none;
}
@check
$css('a', 'display') === 'inline-block' :: Make the links \`inline-block\`
$css('a', 'width') === '120px' :: Make them \`120px\` wide
$css('a', 'padding') === '10px' :: Give them \`10px\` of padding
$css('.old', 'display') === 'none' :: Hide \`.old\`
=== lesson | c-shadow | Shadows and backgrounds | Shadows lift things up, and backgrounds can be more than one colour.
@like
Hold a book above a table and it makes a soft shadow. The higher it is, the softer and bigger the shadow gets.
@teach
\`box-shadow\` takes four things in order: how far **right**, how far **down**, how **blurry**, and the **colour**.

Real shadows are never fully black. \`rgb(0 0 0 / 20%)\` is black that you can see through. The last number is how strong it is.

\`linear-gradient\` fades from one colour into another. It goes in \`background\`, because it counts as a picture.
@page
<div class="card">Lifted up</div>
<div class="sky">Evening</div>
@code
.card {
  padding: 24px;
  margin-bottom: 30px;
  box-shadow: 0 8px 20px rgb(0 0 0 / 20%);
}
.sky {
  padding: 24px;
  color: white;
  background: linear-gradient(navy, purple);
}
@parts
0 8px 20px :: Not to the side at all, 8 pixels down, and 20 pixels of blur.
rgb(0 0 0 / 20%) :: Black with only 20% strength, so it looks soft.
linear-gradient(navy, purple) :: Starts navy at the top and fades to purple at the bottom.
@play
Write \`to right, \` before \`navy\`. The fade goes sideways.
@quiz
In box-shadow: 0 4px 10px gray, what is 10px?
* How blurry the shadow is
- How far down it is
- How dark it is
? The order is: right, down, blur, colour.
@do
Give the card a shadow that is 0 to the side, 4px down and 12px blurry, in a see-through black. Give it a background that fades between two colours.
@taskpage
<div class="card">My card</div>
@start
.card {
  padding: 30px;

}
@hint
The shadow is \`box-shadow: 0 4px 12px rgb(0 0 0 / 25%);\`.
@hint
The background is \`background: linear-gradient(...)\` with two colour names.
@answer
.card {
  padding: 30px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 25%);
  background: linear-gradient(pink, orange);
}
@check
/0px 4px 12px/.test($css('.card', 'box-shadow')) :: Set the shadow to \`0 4px 12px\`
/rgba\\(0, 0, 0, 0?\\.\\d+\\)/.test($css('.card', 'box-shadow')) :: Use black you can see through
/linear-gradient/.test($css('.card', 'background-image')) :: Fade the background with \`linear-gradient\`
=== project | c-p2 | Project: a profile card | Design a card like the ones in real apps.
@do
Design this profile card. Use \`border-box\` on everything. The card needs a width, padding, round corners and a shadow, and must sit in the middle. Turn the picture into a circle (it needs the same width and height). Make the link look like a button, with padding, a background and round corners.
@taskpage
<div class="card">
  <img src="cat.svg" alt="Milo the cat">
  <h2>Milo</h2>
  <p>Professional sleeper</p>
  <a href="#follow">Follow</a>
</div>
@start
* {
  box-sizing: border-box;
}
@hint
Center the text in the card and the picture will be centered too.
@hint
For the picture: \`width: 120px; height: 120px; border-radius: 50%; object-fit: cover;\`. The last one stops it from being squashed.
@hint
The link needs \`display: inline-block\` for its padding to work well.
@answer
* {
  box-sizing: border-box;
}
.card {
  width: 280px;
  margin: 30px auto;
  padding: 24px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgb(0 0 0 / 20%);
}
img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}
a {
  display: inline-block;
  padding: 10px 24px;
  background-color: teal;
  color: white;
  border-radius: 99px;
}
@check
$('.card').offsetWidth < 500 && parseFloat($css('.card', 'padding-left')) > 0 :: Give the card a width and padding
Math.abs(($('.card').getBoundingClientRect().left + $('.card').getBoundingClientRect().right) / 2 - document.documentElement.clientWidth / 2) < 2 :: Put it in the middle
parseFloat($css('.card', 'border-top-left-radius')) > 0 && $css('.card', 'box-shadow') !== 'none' :: Give it round corners and a shadow
$('img').offsetWidth === $('img').offsetHeight && $css('img', 'border-top-left-radius') !== '0px' :: Turn the picture into a circle
$css('a', 'background-color') !== 'rgba(0, 0, 0, 0)' && parseFloat($css('a', 'padding-left')) > 0 && parseFloat($css('a', 'border-top-left-radius')) > 0 :: Make the link look like a button
=== world | Layout | Put boxes next to each other, exactly where you want them
=== lesson | c-flex | Flexbox | Flexbox puts boxes in a row and shares out the space.
@like
Imagine books on a shelf. You can push them together, spread them out, or put them in the middle. The shelf decides, not the books.
@teach
Put \`display: flex\` on the **parent**: the box that holds the others. Its children line up in a row at once.

\`gap\` is the space between them. \`justify-content\` moves them along the row. \`align-items\` moves them up and down.

The most used values are \`center\`, \`space-between\` (push to the ends) and \`flex-start\`.
@page
<div class="row">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
</div>
@code
.row {
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
  height: 200px;
  background-color: aliceblue;
}
.box {
  padding: 20px;
  background-color: orange;
}
@parts
display: flex; :: Goes on the parent. Now the children stand in a row.
gap: 16px; :: Space between the children, but not at the ends.
justify-content: center; :: Along the row: put them in the middle.
align-items: center; :: Up and down: put them in the middle.
@play
Change \`justify-content\` to \`space-between\`, then to \`flex-end\`.
@quiz
Where do you write display: flex?
* On the box that holds the others
- On each child
- On the body only
? The parent is the shelf. It controls how its children line up.
@do
Make a menu bar. Put the logo at the left end and the links at the right end, lined up in the middle from top to bottom.
@taskpage
<nav class="bar">
  <h1>Logo</h1>
  <a href="#x">Sign in</a>
</nav>
@start
.bar {

}
@hint
Start with \`display: flex;\`.
@hint
\`justify-content: space-between;\` pushes them to the ends. \`align-items: center;\` lines them up.
@answer
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
@check
$css('.bar', 'display') === 'flex' :: Make the bar \`flex\`
$css('.bar', 'justify-content') === 'space-between' :: Push the two parts to the ends
$css('.bar', 'align-items') === 'center' :: Line them up in the middle
=== lesson | c-flexgrow | Growing and wrapping | Let boxes stretch to fill the row, or move to a new line.
@like
On a sofa, one person can spread out and take all the free space. If too many people come, some sit on a second sofa.
@teach
\`flex: 1\` on a child means "take the free space". If every child has it, they are all the same width.

\`flex-wrap: wrap\` lets boxes move to a new line when the row is full. Without it, they get squeezed.

\`flex-direction: column\` turns the row into a stack, from top to bottom.
@page
<div class="row">
  <div class="side">Menu</div>
  <div class="main">The main part takes the rest</div>
</div>
@code
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.side {
  width: 100px;
  background-color: khaki;
}
.main {
  flex: 1;
  background-color: lightblue;
}
@parts
flex-wrap: wrap; :: If there isn't enough room, go to the next line.
width: 100px; :: The menu keeps this width.
flex: 1; :: Grow and take all the space that is left.
@play
Give \`.side\` a \`flex: 1\` too, and take out its width. Now they share equally.
@quiz
Three children all have flex: 1. How wide are they?
* Each gets one third of the row
- The first one takes everything
- Each is 1 pixel wide
? They all want one share of the free space, so they get equal shares.
@do
Make the search box fill all the free space next to the button, with a gap of 8px.
@taskpage
<form class="search">
  <input aria-label="Search">
  <button>Go</button>
</form>
@start

@hint
\`.search\` needs \`display: flex\` and a \`gap\`.
@hint
The input needs \`flex: 1\`.
@answer
.search {
  display: flex;
  gap: 8px;
}
input {
  flex: 1;
}
@check
$css('.search', 'display') === 'flex' && $css('.search', 'column-gap') === '8px' :: Make the form \`flex\` with an \`8px\` gap
$css('input', 'flex-grow') === '1' :: Let the input grow with \`flex: 1\`
$css('button', 'flex-grow') === '0' :: Leave the button small
=== lesson | c-grid | Grid | Grid makes rows and columns at the same time.
@like
An egg box has places in rows and columns. Each egg drops into the next free place.
@teach
Flexbox is best for one row. **Grid** is best when you need rows **and** columns.

\`grid-template-columns\` says how many columns and how wide. \`fr\` means "one share of the free space". So \`1fr 1fr\` is two equal columns.

\`repeat(3, 1fr)\` is a short way to write \`1fr 1fr 1fr\`. The children fill the places in order, and new rows appear by themselves.
@page
<div class="shop">
  <div>Tea</div><div>Cup</div><div>Pot</div>
  <div>Milk</div><div>Sugar</div><div>Spoon</div>
</div>
@code
.shop {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.shop div {
  padding: 20px;
  background-color: mistyrose;
}
@parts
display: grid; :: Goes on the parent, like flex.
grid-template-columns :: Describes the columns.
repeat(3, 1fr); :: Three columns, each one equal share.
gap: 12px; :: Space between all the boxes, in both directions.
@play
Change the columns to \`2fr 1fr\`. The first column is twice as wide.
@quiz
How many columns does repeat(4, 1fr) make?
* 4
- 1
- 5
? The first number is how many times to repeat.
@do
Show the photos in a grid with **two** equal columns and a gap of 10px.
@taskpage
<div class="photos">
  <img src="cat.svg" alt="Cat" width="100">
  <img src="cake.svg" alt="Cake" width="100">
  <img src="mountain.svg" alt="Mountain" width="100">
  <img src="cat.svg" alt="Cat again" width="100">
</div>
@start
.photos {

}
@hint
You need \`display\`, \`grid-template-columns\` and \`gap\`.
@hint
Two equal columns is \`1fr 1fr\` or \`repeat(2, 1fr)\`.
@answer
.photos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
@check
$css('.photos', 'display') === 'grid' :: Make \`.photos\` a \`grid\`
$css('.photos', 'grid-template-columns').split(' ').length === 2 && new Set($css('.photos', 'grid-template-columns').split(' ')).size === 1 :: Make two equal columns
$css('.photos', 'row-gap') === '10px' && $css('.photos', 'column-gap') === '10px' :: Add a gap of \`10px\`
=== mix | c-m3 | A page layout | Flexbox for the header, grid for the content.
@do
Lay out this page. In the header, push the title and link to the two ends with flexbox. In \`.content\`, use grid to make the side part 200px wide and let the main part take the rest, with a 24px gap.
@taskpage
<header><h1>Blog</h1><a href="#rss">Follow</a></header>
<div class="content">
  <aside>About me</aside>
  <main>My newest story</main>
</div>
@start

@hint
The header is just like the menu bar you made before.
@hint
Different columns are written one after the other: \`grid-template-columns: 200px 1fr;\`
@answer
header {
  display: flex;
  justify-content: space-between;
}
.content {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
}
@check
$css('header', 'display') === 'flex' && $css('header', 'justify-content') === 'space-between' :: Push the header parts to the ends with flexbox
$css('.content', 'display') === 'grid' :: Make \`.content\` a grid
$('aside').offsetWidth === 200 :: Make the first column \`200px\`
/200px\\s+1fr/.test($src) :: Let the second column take the rest with \`1fr\`
$css('.content', 'column-gap') === '24px' :: Add a \`24px\` gap
=== lesson | c-position | Position | Take a box out of the line and put it exactly where you want.
@like
Most stickers go in a row in the sticker book. But you can also stick one on the corner of your laptop.
@teach
\`position: absolute\` lifts a box out of the page. Then \`top\`, \`right\`, \`bottom\` and \`left\` say how far it is from each edge.

From the edge of **what**? Of the closest parent that has \`position: relative\`. So put \`relative\` on the parent, and \`absolute\` on the child.

\`position: fixed\` sticks to the screen, even when you scroll. \`z-index\` decides who is on top: the higher number wins.
@page
<div class="photo">
  <img src="mountain.svg" alt="A mountain" width="240">
  <span class="new">New</span>
</div>
@code
.photo {
  position: relative;
  width: 240px;
}
.new {
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: red;
  color: white;
  padding: 4px 10px;
}
@parts
position: relative; :: The parent stays where it is. It becomes the frame that the child measures from.
position: absolute; :: The child is lifted out and can go anywhere in the frame.
top: 8px; :: 8 pixels from the top edge of the frame.
right: 8px; :: 8 pixels from the right edge.
@play
Move the label to the bottom left corner.
@quiz
An absolute box flies to the corner of the whole page. What did you forget?
* position: relative on the parent
- z-index on the child
- display: flex
? Without a relative parent, it measures from the page.
@do
Put the red dot in the **top right** corner of the bell button, 0 from both edges.
@taskpage
<button class="bell">🔔<span class="dot"></span></button>
@start
.bell {
  font-size: 40px;

}
.dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: red;

}
@hint
The button needs \`position: relative\`.
@hint
The dot needs \`position: absolute\`, \`top: 0\` and \`right: 0\`.
@answer
.bell {
  font-size: 40px;
  position: relative;
}
.dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: red;
  position: absolute;
  top: 0;
  right: 0;
}
@check
$css('.bell', 'position') === 'relative' :: Make the button \`relative\`
$css('.dot', 'position') === 'absolute' :: Make the dot \`absolute\`
$css('.dot', 'top') === '0px' && $css('.dot', 'right') === '0px' :: Put it at \`top: 0\` and \`right: 0\`
=== lesson | c-media | Fit every screen | Media queries change the page when the screen is small or big.
@like
Water takes the shape of any glass. A good page does the same on a phone, a tablet and a big screen.
@teach
A **media query** is an "if" for CSS. \`@media (min-width: 600px)\` means "if the screen is at least 600 pixels wide, use these rules too".

Start with the phone. Write the simple version first. Then add a query for bigger screens. This is called **mobile first**.

The rules go inside the brackets of the query, so there are brackets inside brackets.
@page
<div class="shop"><div>Tea</div><div>Cup</div><div>Pot</div></div>
@code
.shop {
  display: grid;
  gap: 10px;
}
.shop div {
  background-color: palegreen;
  padding: 20px;
}
@media (min-width: 600px) {
  .shop {
    grid-template-columns: repeat(3, 1fr);
  }
}
@parts
display: grid; :: On a phone, this gives one column. That is the simple version.
@media (min-width: 600px) { :: If the screen is 600 pixels wide or more, also use what is inside.
grid-template-columns: repeat(3, 1fr); :: On wide screens, change to three columns.
@play
Change \`600px\` to \`200px\`. The three columns now show in a smaller preview too.
@quiz
What does @media (min-width: 800px) mean?
* Use these rules when the screen is 800px or wider
- Use these rules when the screen is smaller than 800px
- Make the screen 800px wide
? min-width means "at least this wide".
@do
Make the text \`1rem\` on small screens and \`2rem\` when the screen is 700px or wider.
@taskpage
<p>Hello, any screen</p>
@start
p {
  font-size: 1rem;
}
@hint
Leave the first rule. Add a media query under it.
@hint
Inside \`@media (min-width: 700px) { }\`, write a full rule for \`p\`.
@answer
p {
  font-size: 1rem;
}
@media (min-width: 700px) {
  p {
    font-size: 2rem;
  }
}
@check
$css('p', 'font-size') === '16px' :: On a small screen, the text is \`1rem\` :: 400
$css('p', 'font-size') === '32px' :: On a screen 800px wide, the text is \`2rem\` :: 800
/@media[^{]*min-width/.test($src) :: Use a \`min-width\` media query
=== lesson | c-fluid | Sizes that bend | Some sizes change smoothly with the screen, with no media query.
@like
A rubber band stretches, but only so far. \`clamp\` is a rubber band for sizes.
@teach
\`%\` is a part of the parent's size. \`vw\` is 1% of the screen's width, and \`vh\` is 1% of its height.

\`clamp(small, ideal, big)\` has three numbers. It uses the middle one, but never goes under the first or over the last.

For grids there is a famous line: \`repeat(auto-fit, minmax(150px, 1fr))\`. It means "fit as many columns as you can, each at least 150px wide". It works on every screen.
@page
<h1>Big ideas</h1>
<div class="grid"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>
@code
h1 {
  font-size: clamp(1.5rem, 8vw, 4rem);
}
.grid {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
}
.grid p {
  background-color: wheat;
  padding: 16px;
}
@parts
1.5rem, :: Never smaller than this.
8vw, :: The size it wants: 8% of the screen's width.
4rem :: Never bigger than this.
auto-fit, :: Make as many columns as fit.
minmax(120px, 1fr) :: Each column is at least 120 pixels, and grows to share the rest.
@play
Drag the edge of your browser window, or change \`120px\` to \`300px\`.
@quiz
What does clamp(1rem, 5vw, 3rem) never do?
* Go over 3rem
- Change with the screen
- Use 2rem
? The last number is the biggest it can be, and the first is the smallest.
@do
Make the title bend between \`2rem\` and \`5rem\`, aiming for \`10vw\`. Make the cards an auto-fit grid with columns of at least \`200px\`.
@taskpage
<h1>Travel</h1>
<div class="cards"><div>Japan</div><div>Peru</div><div>Kenya</div></div>
@start

@hint
The title is \`font-size: clamp(2rem, 10vw, 5rem);\`.
@hint
The cards need \`display: grid\` and \`repeat(auto-fit, minmax(200px, 1fr))\`.
@answer
h1 {
  font-size: clamp(2rem, 10vw, 5rem);
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
@check
Math.abs(parseFloat($css('h1', 'font-size')) - 40) < 2 :: At 400px wide, the title should be 10% of the screen :: 400
$css('h1', 'font-size') === '80px' :: On a wide screen it should stop at \`5rem\` :: 1000
$css('.cards', 'grid-template-columns').split(' ').length === 1 :: On a narrow screen the cards should be in one column :: 300
$css('.cards', 'grid-template-columns').split(' ').filter(w => w !== '0px').length === 3 :: On a wide screen there should be three columns :: 1000
=== project | c-p3 | Project: a shop page | A full layout that works on phones and computers.
@do
Lay out this shop. The header is a flex row with the ends pushed apart. The products are an auto-fit grid with a gap. Each \`.item\` is \`relative\`, with its \`.sale\` label \`absolute\` in a corner. The \`footer\` text is centered. On screens 700px or wider, the \`body\` gets at least 40px of padding.
@taskpage
<header><h1>Kiosk</h1><a href="#cart">Cart</a></header>
<main>
  <div class="item"><span class="sale">Sale</span><h2>Lamp</h2></div>
  <div class="item"><h2>Chair</h2></div>
  <div class="item"><h2>Desk</h2></div>
</main>
<footer>Thank you</footer>
@start

@hint
Do one part at a time: header, main, item, sale, footer, then the media query.
@hint
For the sale label: \`position: absolute; top: 8px; right: 8px;\`.
@answer
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
main {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}
.item {
  position: relative;
  padding: 24px;
  background-color: aliceblue;
}
.sale {
  position: absolute;
  top: 8px;
  right: 8px;
}
footer {
  text-align: center;
}
@media (min-width: 700px) {
  body {
    padding: 40px;
  }
}
@check
$css('header', 'display') === 'flex' && $css('header', 'justify-content') === 'space-between' :: Make the header a flex row with the ends apart
$css('main', 'display') === 'grid' && parseFloat($css('main', 'column-gap')) > 0 :: Make the products a grid with a gap
$css('main', 'grid-template-columns').split(' ').length === 1 :: On a phone the products are in one column :: 320
$css('main', 'grid-template-columns').split(' ').filter(w => w !== '0px').length >= 3 :: On a wide screen they sit side by side :: 1000
$css('.item', 'position') === 'relative' && $css('.sale', 'position') === 'absolute' :: Put the sale label in a corner of its item
$css('footer', 'text-align') === 'center' :: Center the footer text
parseFloat($css('body', 'padding-left')) >= 40 :: On a wide screen the body has 40px of padding :: 1000
parseFloat($css('body', 'padding-left')) < 40 :: On a phone it has less :: 320
=== world | Movement and states | Make the page react and move smoothly
=== lesson | c-hover | When the mouse is over it | Pseudo-classes style something only at certain moments.
@like
A shop door lights up when you walk near it. The rest of the time it is dark.
@teach
\`:hover\` means "while the mouse is over it". Write it right after the selector, with no space.

\`:focus-visible\` means "while the keyboard is on it". Always style this too, because some people don't use a mouse. Never remove the outline without putting something better there.

\`:active\` is while you press it down. \`:disabled\` is for buttons that are switched off.
@page
<button>Buy now</button>
<button disabled>Sold out</button>
@code
button {
  padding: 12px 24px;
  background-color: teal;
  color: white;
}
button:hover {
  background-color: darkslategray;
}
button:focus-visible {
  outline: 4px solid orange;
}
button:disabled {
  opacity: 0.4;
}
@parts
button:hover :: Only while the mouse is over the button.
button:focus-visible :: When someone reaches it with the Tab key.
outline: 4px solid orange; :: A line around the box. It doesn't push other things away, unlike a border.
opacity: 0.4; :: How see-through it is. 1 is solid and 0 is invisible.
@play
Move your mouse over the button. Then press Tab in the preview to see the orange line.
@quiz
Why style :focus-visible?
* So keyboard users can see where they are
- So the page loads faster
- Because :hover doesn't work without it
? Phones and keyboards have no hover, but focus always matters.
@do
Make the link turn \`crimson\` when the mouse is over it, and give it a 3px solid outline when the keyboard is on it.
@taskpage
<a href="#menu">See the menu</a>
@start
a {
  color: navy;
}
@hint
Write two new rules: \`a:hover\` and \`a:focus-visible\`.
@hint
The outline is \`outline: 3px solid crimson;\`. Any colour is fine.
@answer
a {
  color: navy;
}
a:hover {
  color: crimson;
}
a:focus-visible {
  outline: 3px solid crimson;
}
@check
/a:hover\\s*{[^}]*[^-]color\\s*:\\s*crimson/.test($src) :: Change the colour to \`crimson\` in \`a:hover\`
/a:focus(-visible)?\\s*{[^}]*outline\\s*:\\s*3px\\s+solid/.test($src) :: Add a \`3px solid\` outline in \`a:focus-visible\`
$css('a', 'color') === 'rgb(0, 0, 128)' :: Keep it navy the rest of the time
=== lesson | c-transition | Smooth changes | A transition turns a jump into a smooth movement.
@like
A lift doesn't jump from floor 1 to floor 2. It moves, speeds up and slows down.
@teach
\`transition\` says **what** to animate, **how long**, and **how** it speeds up. Put it on the normal rule, not on \`:hover\`. Then it is smooth both ways.

\`s\` is seconds and \`ms\` is thousandths of a second. Good times are 150ms to 300ms. Longer feels slow.

\`ease-out\` starts fast and slows down. It feels quick, so it is great for buttons.
@page
<button>Hover me</button>
@code
button {
  padding: 16px 32px;
  background-color: gold;
  transition: background-color 200ms ease-out;
}
button:hover {
  background-color: tomato;
}
@parts
transition: :: Goes on the normal button, so it works when the mouse comes and when it leaves.
background-color :: The thing that changes smoothly.
200ms :: How long it takes: one fifth of a second.
ease-out :: Fast at the start, slow at the end.
@play
Change \`200ms\` to \`2s\`. Now you can really see it, but it feels slow.
@quiz
Where should the transition go?
* On the normal rule
- Only on :hover
- On the body
? On the normal rule, it is smooth when you enter and when you leave.
@do
Make the box change its \`opacity\` smoothly in 300ms when the mouse is over it. It should go to \`0.5\`.
@taskpage
<div class="box">Fade me</div>
@start
.box {
  padding: 30px;
  background-color: skyblue;

}
@hint
Add \`transition: opacity 300ms;\` to \`.box\`.
@hint
Then write \`.box:hover { opacity: 0.5; }\`.
@answer
.box {
  padding: 30px;
  background-color: skyblue;
  transition: opacity 300ms ease-out;
}
.box:hover {
  opacity: 0.5;
}
@check
$css('.box', 'transition-duration') === '0.3s' :: Make the transition \`300ms\`, on the normal rule
/opacity|all/.test($css('.box', 'transition-property')) :: Animate \`opacity\`
/\\.box:hover\\s*{[^}]*opacity\\s*:\\s*0?\\.5/.test($src) :: Set \`opacity: 0.5\` on \`:hover\`
=== lesson | c-transform | Move, grow and turn | Transform changes how a box looks without pushing its neighbours.
@like
Hold up a photo and turn it. The photo moves, but the table under it stays the same.
@teach
\`translate\` moves, \`scale\` changes the size, and \`rotate\` turns. \`deg\` is short for degrees. A full circle is 360deg.

You can put more than one in a \`transform\`, with a space between them.

Animate \`transform\` and \`opacity\` when you can. The computer's graphics chip handles them, so they stay smooth. Animating \`width\` or \`margin\` makes the browser move everything again and again.
@page
<div class="a">Move</div>
<div class="b">Grow</div>
<div class="c">Turn</div>
@code
div {
  display: inline-block;
  padding: 20px;
  margin: 20px;
  background-color: violet;
}
.a { transform: translateY(-15px); }
.b { transform: scale(1.4); }
.c { transform: rotate(20deg); }
@parts
translateY(-15px) :: Moves it up. Y is up and down. Minus means up, plus means down.
scale(1.4) :: Makes it 1.4 times as big.
rotate(20deg) :: Turns it 20 degrees, like the hand of a clock.
@play
Give \`.a\` two at once: \`transform: translateY(-15px) rotate(10deg);\`
@quiz
Which one is smoothest to animate?
* transform
- width
- margin
? Transform doesn't push other boxes, so the browser has much less work.
@do
Make the card rise 8px and grow to 1.05 when the mouse is over it, smoothly in 200ms.
@taskpage
<div class="card">Lift me</div>
@start
.card {
  padding: 30px;
  background-color: honeydew;

}
@hint
The transition goes on \`.card\`. The transform goes on \`.card:hover\`.
@hint
Up is a minus: \`transform: translateY(-8px) scale(1.05);\`
@answer
.card {
  padding: 30px;
  background-color: honeydew;
  transition: transform 200ms ease-out;
}
.card:hover {
  transform: translateY(-8px) scale(1.05);
}
@check
$css('.card', 'transition-duration') === '0.2s' && /transform|all/.test($css('.card', 'transition-property')) :: Animate \`transform\` in \`200ms\`
/:hover\\s*{[^}]*translateY\\(\\s*-8px/.test($src) :: Move it up with \`translateY(-8px)\`
/:hover\\s*{[^}]*scale\\(\\s*1\\.05/.test($src) :: Grow it with \`scale(1.05)\`
=== mix | c-m4 | The perfect button | A button that feels good to use.
@do
Design a button with round corners and padding, and a smooth transition of at most 300ms. On hover it changes its background. While pressed (\`:active\`) it shrinks to 0.96. When the keyboard is on it, it has an outline.
@taskpage
<button>Start</button>
@start
button {

}
@hint
You need four rules: \`button\`, \`button:hover\`, \`button:active\` and \`button:focus-visible\`.
@hint
To animate two things, use a comma: \`transition: transform 150ms, background-color 150ms;\`
@answer
button {
  padding: 14px 28px;
  border-radius: 12px;
  background-color: gold;
  transition: transform 150ms ease-out, background-color 150ms ease-out;
}
button:hover {
  background-color: orange;
}
button:active {
  transform: scale(0.96);
}
button:focus-visible {
  outline: 3px solid navy;
}
@check
parseFloat($css('button', 'border-top-left-radius')) > 0 && parseFloat($css('button', 'padding-left')) >= 10 :: Give it round corners and padding
(d => d > 0 && d <= 0.3)(parseFloat($css('button', 'transition-duration'))) :: Add a transition of 300ms or less
/button:hover\\s*{[^}]*background/.test($src) :: Change the background on \`:hover\`
/button:active\\s*{[^}]*scale\\(\\s*0?\\.96/.test($src) :: Shrink to \`scale(0.96)\` on \`:active\`
/button:focus(-visible)?\\s*{[^}]*outline/.test($src) :: Add an outline on \`:focus-visible\`
=== lesson | c-keyframes | Animations | Keyframes let things move by themselves.
@like
A flip book is many drawings shown fast. With CSS you draw only the first and last page, and the browser draws the rest.
@teach
A transition needs a change, like a hover. An **animation** can start by itself, repeat, and have many steps.

First describe it with \`@keyframes\` and a name you choose. \`from\` is the start and \`to\` is the end. You can also use \`0%\`, \`50%\` and \`100%\`.

Then use it: \`animation: name time\`. Add \`infinite\` to repeat for ever, and \`alternate\` to go back and forth.
@page
<div class="ball"></div>
@code
@keyframes bounce {
  from { transform: translateY(0); }
  to { transform: translateY(80px); }
}
.ball {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: tomato;
  animation: bounce 600ms ease-in infinite alternate;
}
@parts
@keyframes bounce :: Describes an animation and names it bounce.
from { transform: translateY(0); } :: The start: in its normal place.
to { transform: translateY(80px); } :: The end: 80 pixels lower.
600ms :: How long one trip takes.
infinite :: Never stop.
alternate :: Go down, then back up, instead of jumping to the start.
@play
Take out \`alternate\` and see the ball jump. Then try \`linear\` instead of \`ease-in\`.
@quiz
What is the name in @keyframes for?
* You use it in the animation property to start it
- It shows on the page
- It must be the same as the class
? The name joins the two parts: the description and the thing that uses it.
@do
Make the star spin forever. Make keyframes called \`spin\` that turn from 0 to 360 degrees, and use them with a time of 2s.
@taskpage
<div class="star" style="display:inline-block;font-size:60px">⭐</div>
@start

@hint
\`@keyframes spin { from { ... } to { transform: rotate(360deg); } }\`
@hint
Then \`.star { animation: spin 2s linear infinite; }\`
@answer
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.star {
  animation: spin 2s linear infinite;
}
@check
/@keyframes\\s+spin/.test($src) && /rotate\\(\\s*360deg/.test($src) :: Make \`@keyframes spin\` that turn to \`360deg\`
$css('.star', 'animation-name') === 'spin' :: Use \`spin\` on \`.star\`
$css('.star', 'animation-duration') === '2s' :: Make it take \`2s\`
$css('.star', 'animation-iteration-count') === 'infinite' :: Make it \`infinite\`
=== lesson | c-motion | Movement for everyone | Some people feel sick when things move, so let them turn it off.
@like
Some people love roller coasters. Others get sick on a swing. Let each person choose.
@teach
Phones and computers have a setting called "reduce motion". CSS can check for it with \`prefers-reduced-motion: reduce\`.

You don't need to remove everything. Stop the big movements, and keep gentle fades.

There is a query for dark mode too: \`prefers-color-scheme: dark\`. You check what the visitor likes, and respect it.
@page
<div class="logo">Wave</div>
@code
@keyframes wave {
  50% { transform: rotate(12deg); }
}
.logo {
  display: inline-block;
  padding: 20px;
  background-color: aqua;
  animation: wave 1s infinite;
}
@media (prefers-reduced-motion: reduce) {
  .logo {
    animation: none;
  }
}
@parts
50% { transform: rotate(12deg); } :: Only the middle is written. The start and end are the normal look.
@media (prefers-reduced-motion: reduce) :: If the visitor asked for less movement.
animation: none; :: Turn the animation off.
@play
Add a \`prefers-color-scheme: dark\` query that makes the \`body\` background black.
@quiz
Who decides if motion is reduced?
* The visitor, in their device settings
- The browser company
- You, for everybody
? The visitor sets it once, and good websites listen.
@do
This page moves a lot. Turn the animation off for people who asked for less movement.
@taskpage
<div class="sign">Big sale!</div>
@start
@keyframes shake {
  50% { transform: translateX(30px); }
}
.sign {
  animation: shake 300ms infinite;
}
@hint
Add a media query at the bottom: \`@media (prefers-reduced-motion: reduce) { }\`
@hint
Inside it, write a full \`.sign\` rule with \`animation: none;\`.
@answer
@keyframes shake {
  50% { transform: translateX(30px); }
}
.sign {
  animation: shake 300ms infinite;
}
@media (prefers-reduced-motion: reduce) {
  .sign {
    animation: none;
  }
}
@check
/@media[^{]*prefers-reduced-motion\\s*:\\s*reduce/.test($src) :: Add a \`prefers-reduced-motion: reduce\` query
/prefers-reduced-motion[^{]*{\\s*\\.sign\\s*{[^}]*animation\\s*:\\s*none/.test($src) :: Turn off the animation on \`.sign\` inside it
/animation\\s*:\\s*shake/.test($src) :: Keep the animation for everyone else
=== lesson | c-pseudo | Extra bits with before and after | CSS can add small decorations that aren't in the HTML.
@like
A baker can put a cherry on every cake without changing the recipe.
@teach
\`::before\` adds something at the start of a box, and \`::after\` at the end. They have **two** colons.

They need \`content\`, or nothing shows. It can be text in quotes, or empty \`""\` if you only want a shape.

Use them for decoration only. Some people won't see or hear them, so keep real information in the HTML.

\`:nth-child(even)\` picks every second child. It is perfect for striped lists.
@page
<ul>
  <li>Wash</li><li>Cook</li><li>Eat</li><li>Sleep</li>
</ul>
@code
li {
  list-style: none;
  padding: 8px;
}
li::before {
  content: "✔ ";
  color: green;
}
li:nth-child(even) {
  background-color: whitesmoke;
}
@parts
list-style: none; :: Takes away the normal dots.
li::before :: Something extra at the start of every li.
content: "✔ "; :: What to add. Without content, nothing appears.
li:nth-child(even) :: Items number 2, 4, 6 and so on.
@play
Change \`even\` to \`odd\`, and the ✔ to another sign.
@quiz
Your ::after shows nothing. What is the most likely reason?
* The content property is missing
- after only works on links
- It needs three colons
? \`content\` is always needed, even if it is empty: \`content: "";\`
@do
Add a star \`★\` before every \`h2\`, and give every **odd** table row a \`beige\` background.
@taskpage
<h2>Films</h2>
<table>
  <tr><td>Up</td></tr><tr><td>Jaws</td></tr><tr><td>Alien</td></tr>
</table>
@start

@hint
\`h2::before\` needs \`content: "★ ";\`.
@hint
The rows are \`tr:nth-child(odd)\`.
@answer
h2::before {
  content: "★ ";
}
tr:nth-child(odd) {
  background-color: beige;
}
@check
$css('h2', 'content', '::before').includes('★') :: Add \`★\` with \`h2::before\`
$css('tr:nth-child(1)', 'background-color') === 'rgb(245, 245, 220)' && $css('tr:nth-child(3)', 'background-color') === 'rgb(245, 245, 220)' :: Make odd rows \`beige\`
$css('tr:nth-child(2)', 'background-color') !== 'rgb(245, 245, 220)' :: Leave even rows alone
=== project | c-p4 | Project: a loading screen | An animation you made yourself.
@do
Make three dots that bounce one after the other. The dots sit in a row with a gap (flexbox). Each is a circle with an animation that never stops. The second and third dot start a little later (\`animation-delay\`). Turn the movement off for people who asked for less.
@taskpage
<div class="loader"><span></span><span></span><span></span></div>
@start
.loader {

}
span {

}
@hint
In a flex row, the spans can have a width and a height.
@hint
\`span:nth-child(2) { animation-delay: 150ms; }\`, and more for the third.
@answer
@keyframes hop {
  50% { transform: translateY(-20px); }
}
.loader {
  display: flex;
  gap: 10px;
  padding: 40px;
}
span {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: teal;
  animation: hop 800ms ease-in-out infinite;
}
span:nth-child(2) {
  animation-delay: 150ms;
}
span:nth-child(3) {
  animation-delay: 300ms;
}
@media (prefers-reduced-motion: reduce) {
  span {
    animation: none;
  }
}
@check
$css('.loader', 'display') === 'flex' && parseFloat($css('.loader', 'column-gap')) > 0 :: Put the dots in a flex row with a gap
$('span').offsetWidth > 0 && $('span').offsetWidth === $('span').offsetHeight && $css('span', 'border-top-left-radius') !== '0px' :: Make the dots circles
/@keyframes/.test($src) && /infinite/.test($src) :: Make an animation that never stops
/nth-child\\(\\s*2\\s*\\)\\s*{[^}]*animation-delay/.test($src) && /nth-child\\(\\s*3\\s*\\)\\s*{[^}]*animation-delay/.test($src) :: Start dots 2 and 3 later with \`animation-delay\`
/prefers-reduced-motion/.test($src) :: Respect people who want less movement
=== world | Expert CSS | The tools professionals use every day
=== lesson | c-vars | Your own variables | Save a value once and use it everywhere.
@like
If everyone in a play calls the hero "the king", you can change the actor without changing the script.
@teach
A **custom property** is a name for a value. It starts with two dashes: \`--brand\`. You use it with \`var(--brand)\`.

Put them in \`:root\`, which means the whole page. Then every rule can use them.

Change the value in one place, and the whole site changes. That is how dark mode and themes work.
@page
<h1>Fresh Juice</h1>
<button>Order</button>
@code
:root {
  --brand: seagreen;
  --space: 16px;
}
h1 {
  color: var(--brand);
}
button {
  background-color: var(--brand);
  color: white;
  padding: var(--space);
}
@parts
:root :: The very top of the page. Variables here work everywhere.
--brand: seagreen; :: Makes a variable called --brand and puts a colour in it.
--space: 16px; :: Variables can hold sizes too.
var(--brand) :: Use the value that is inside --brand.
@play
Change \`seagreen\` to \`hotpink\`. The heading and the button change together.
@quiz
How do you use a variable called --gap?
* var(--gap)
- --gap
- $gap
? Write \`var( )\` around the name, with both dashes.
@do
Make a variable called \`--main\` with the colour \`indigo\`. Use it for the heading's colour and the box's background.
@taskpage
<h1>Night Shop</h1>
<div class="box">Hello</div>
@start

@hint
First: \`:root { --main: indigo; }\`
@hint
Then use \`var(--main)\` in the \`h1\` rule and in the \`.box\` rule.
@answer
:root {
  --main: indigo;
}
h1 {
  color: var(--main);
}
.box {
  background-color: var(--main);
}
@check
$css(':root', '--main').trim() === 'indigo' :: Make \`--main\` in \`:root\`
$css('h1', 'color') === 'rgb(75, 0, 130)' :: Use it for the heading's colour
$css('.box', 'background-color') === 'rgb(75, 0, 130)' :: Use it for the box's background
($src.match(/var\\(\\s*--main/g) || []).length >= 2 :: Use \`var(--main)\` both times
=== lesson | c-specificity | Who wins? | When two rules disagree, CSS has a way to choose.
@like
A house rule says "no shoes". Then your mum says "you can wear them today". The rule that is about **you** wins.
@teach
When rules fight, the more **specific** one wins. An id beats a class, and a class beats a tag name.

If they are equally strong, the one written **last** wins.

\`!important\` beats almost everything. It feels easy, but soon you need it everywhere. Try to use one class for each style, and you will rarely have a fight.
@page
<p class="note" id="first">What colour am I?</p>
@code
#first {
  color: green;
}
.note {
  color: red;
}
p {
  color: blue;
}
@parts
#first :: An id. This is the strongest of the three, so green wins, even though it is written first.
.note :: A class. It beats p, but loses to the id.
p :: A tag name. This is the weakest, even though it is last.
@play
Delete the \`#first\` rule and press Run. Then delete \`.note\`. The next strongest takes over.
@quiz
p { color: blue } comes after .note { color: red }. What colour is <p class="note">?
* Red, because a class is stronger
- Blue, because it is last
- Purple, a mix
? Being last only matters when both are equally strong.
@do
The warning should be red, but it is gray. Fix it **without** \`!important\` and without changing the first rule. Add a stronger rule.
@taskpage
<div class="box"><p class="warning">Danger!</p></div>
@start
.box p {
  color: gray;
}
.warning {
  color: red;
}
@hint
\`.box p\` is a class and a tag, so it is stronger than \`.warning\` alone.
@hint
Make yours stronger with two classes: \`.box .warning\`.
@answer
.box p {
  color: gray;
}
.box .warning {
  color: red;
}
@check
$css('.warning', 'color') === 'rgb(255, 0, 0)' :: The warning should be red
!/!important/.test($src) :: Don't use \`!important\`
/\\.box p\\s*{\\s*color:\\s*gray/.test($src) :: Leave the \`.box p\` rule as it was
=== lesson | c-nesting | Rules inside rules | Nesting keeps rules that belong together in one place.
@like
You keep all your socks in one drawer, instead of one sock in every room.
@teach
You can write a rule **inside** another rule. The inside one only works inside the outside one.

The \`&\` sign means "the thing I am inside". So \`&:hover\` inside \`.card\` is the same as \`.card:hover\`.

You can nest media queries too. Don't go deeper than two or three levels, or it gets hard to read.
@page
<div class="card"><h2>Title</h2><p>Some words</p></div>
@code
.card {
  padding: 20px;
  background-color: seashell;

  h2 {
    color: sienna;
  }
  &:hover {
    background-color: bisque;
  }
}
@parts
.card { :: The outside rule. Everything in here is about the card.
h2 { :: The same as .card h2. Only headings inside a card.
&:hover { :: The & is the card itself, so this is the same as .card:hover.
@play
Add a nested rule for \`p\` that makes it \`gray\`.
@quiz
Inside .menu, what does &:hover mean?
* .menu:hover
- Everything inside .menu, on hover
- The whole page, on hover
? The \`&\` stands for the outside selector.
@do
Write these three rules as **one** nested rule. The result must look the same.
@taskpage
<nav class="menu"><a href="#1">Home</a></nav>
@start
.menu {
  padding: 10px;
}
.menu a {
  color: green;
}
.menu:hover {
  background-color: ivory;
}
@hint
Move the \`a\` rule inside \`.menu { }\`, without writing \`.menu\` again.
@hint
The hover rule becomes \`&:hover { }\` inside.
@answer
.menu {
  padding: 10px;

  a {
    color: green;
  }
  &:hover {
    background-color: ivory;
  }
}
@check
$css('.menu', 'padding') === '10px' && $css('.menu a', 'color') === 'rgb(0, 128, 0)' :: It should look the same as before
($src.match(/\\.menu/g) || []).length === 1 :: Write \`.menu\` only once
/&:hover\\s*{[^}]*ivory/.test($src) :: Use \`&:hover\` for the hover rule
=== mix | c-m5 | Light and dark | One set of rules, two themes.
@do
Build a theme with variables. In \`:root\`, set \`--bg\` to \`white\` and \`--ink\` to \`black\`. In \`.dark\`, set them the other way round. Then write **one** rule for \`.panel\` that uses both for its background and colour.
@taskpage
<div class="panel">Day</div>
<div class="dark"><div class="panel">Night</div></div>
@start

@hint
Variables can be set again on any box. Everything inside that box gets the new value.
@hint
\`.panel { background-color: var(--bg); color: var(--ink); }\`
@answer
:root {
  --bg: white;
  --ink: black;
}
.dark {
  --bg: black;
  --ink: white;
}
.panel {
  background-color: var(--bg);
  color: var(--ink);
  padding: 20px;
}
@check
$css('.panel', 'background-color') === 'rgb(255, 255, 255)' && $css('.panel', 'color') === 'rgb(0, 0, 0)' :: The first panel is black on white
$css('.dark .panel', 'background-color') === 'rgb(0, 0, 0)' && $css('.dark .panel', 'color') === 'rgb(255, 255, 255)' :: The night panel is white on black
($src.match(/\\.panel/g) || []).length === 1 :: Write only one rule for \`.panel\`
=== lesson | c-gridareas | Name your grid places | Draw your layout with words.
@like
A seating plan has names on it. You don't say "row 2, seat 3". You say "Grandma sits here".
@teach
\`grid-template-areas\` lets you draw the page with names. Each line in quotes is a row. Each word is a column.

Repeat a name to make it wider. Then give each child its place with \`grid-area\`.

You can change the whole layout in a media query, just by drawing a new plan.
@page
<div class="page">
  <header>Top</header><nav>Menu</nav><main>Story</main>
</div>
@code
.page {
  display: grid;
  gap: 8px;
  grid-template-columns: 120px 1fr;
  grid-template-areas:
    "top top"
    "menu story";
}
header { grid-area: top; background: gold; }
nav { grid-area: menu; background: pink; }
main { grid-area: story; background: aqua; }
@parts
grid-template-areas: :: The drawing of the layout.
"top top" :: The first row. Top is in both columns, so it is wide.
"menu story" :: The second row: menu on the left, story on the right.
grid-area: top; :: Puts the header in the place called top. There are no quotes here.
@play
Swap the words to \`"story menu"\`. The menu moves to the other side.
@quiz
What does "head head head" mean in a grid with 3 columns?
* head covers all three columns
- There are three headers
- It is a mistake
? Using the same name again makes that area bigger.
@do
Draw this layout with two equal columns: \`a\` covers the whole top row. Below it are \`b\` on the left and \`c\` on the right.
@taskpage
<div class="page"><div class="one">A</div><div class="two">B</div><div class="three">C</div></div>
@start
.page {
  display: grid;
  grid-template-columns: 1fr 1fr;

}
.one { grid-area: a; }
.two { grid-area: b; }
.three { grid-area: c; }
@hint
You need \`grid-template-areas\` with two rows in quotes.
@hint
The first row is \`"a a"\`.
@answer
.page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "a a"
    "b c";
}
.one { grid-area: a; }
.two { grid-area: b; }
.three { grid-area: c; }
@check
$css('.page', 'grid-template-areas') === '"a a" "b c"' :: Draw two rows: \`"a a"\` and \`"b c"\`
$('.one').offsetWidth === $('.page').offsetWidth :: \`a\` covers the whole top row
$('.two').offsetTop === $('.three').offsetTop && $('.two').offsetLeft < $('.three').offsetLeft :: \`b\` is on the left and \`c\` on the right
=== lesson | c-container | Boxes that know their size | Container queries look at the box, not at the screen.
@like
A plant grows to fit its pot, not to fit the whole garden.
@teach
A media query looks at the whole screen. But the same card can sit in a wide place or a narrow place on one page.

\`container-type: inline-size\` on the parent says "measure me". Then \`@container (min-width: 400px)\` checks the width of **that box**.

A box can't measure itself. So the parent is the container, and the rules change what is inside it.
@page
<div class="wrap" style="width:250px"><div class="card">Narrow</div></div>
<div class="wrap" style="width:450px"><div class="card">Wide</div></div>
@code
.wrap {
  container-type: inline-size;
  margin-bottom: 12px;
}
.card {
  padding: 12px;
  background-color: lightpink;
}
@container (min-width: 400px) {
  .card {
    padding: 40px;
    background-color: lightgreen;
  }
}
@parts
container-type: inline-size; :: "Measure my width." It goes on the parent. Inline size is another word for width.
@container (min-width: 400px) :: If the measured parent is 400 pixels or wider.
padding: 40px; :: The card inside a wide parent gets more space.
@play
Change \`400px\` to \`200px\`. Both cards turn green.
@quiz
What does @container look at?
* The width of the parent box
- The width of the screen
- The size of the letters
? That is why the same card can look different in two places on one page.
@do
Make the text \`2rem\` when its \`.slot\` is 300px or wider. In a narrow slot it stays \`1rem\`.
@taskpage
<div class="slot" id="small" style="width:200px"><p>Small</p></div>
<div class="slot" id="large" style="width:400px"><p>Large</p></div>
@start
p {
  font-size: 1rem;
}
@hint
First tell \`.slot\` to be measured, with \`container-type\`.
@hint
Then \`@container (min-width: 300px) { p { font-size: 2rem; } }\`.
@answer
.slot {
  container-type: inline-size;
}
p {
  font-size: 1rem;
}
@container (min-width: 300px) {
  p {
    font-size: 2rem;
  }
}
@check
$css('.slot', 'container-type') === 'inline-size' :: Make \`.slot\` a container
$css('#small p', 'font-size') === '16px' :: Text in the narrow slot stays \`1rem\`
$css('#large p', 'font-size') === '32px' :: Text in the wide slot is \`2rem\`
=== lesson | c-has | Smart selectors | Modern CSS can choose a parent by what is inside it.
@like
"Find the lunch boxes that have an apple in them." You look inside, but you choose the box.
@teach
\`:has()\` picks something because of what is **inside** it. \`.card:has(img)\` means "cards that have a picture".

\`:not()\` picks everything except something. \`li:not(.done)\` means "items that aren't done".

\`:is()\` makes long lists short. \`:is(h1, h2, h3) a\` means links in any of those headings.

Before \`:has()\`, you needed JavaScript for this.
@page
<label><input type="checkbox" checked> Milk</label><br>
<label><input type="checkbox"> Bread</label>
@code
label:has(input:checked) {
  color: gray;
  text-decoration: line-through;
}
label:not(:has(input:checked)) {
  font-weight: 700;
}
@parts
label:has(input:checked) :: Labels that have a ticked box inside.
text-decoration: line-through; :: Draws a line through the words.
label:not(:has(input:checked)) :: Labels that don't have a ticked box inside.
@play
Tick and untick the boxes in the preview. No JavaScript is needed!
@quiz
What does article:has(h2) choose?
* Articles with an h2 inside
- Every h2 inside an article
- Articles without an h2
? The thing before the colon is chosen. The part in brackets is the test.
@do
Give every \`.card\` that has a picture a \`gold\` background. Make every \`li\` that does **not** have the class \`done\` bold.
@taskpage
<div class="card"><img src="cat.svg" alt="Cat" width="60"></div>
<div class="card" id="plain">No picture</div>
<ul><li class="done">Eat</li><li id="todo">Sleep</li></ul>
@start

@hint
The first is \`.card:has(img)\`.
@hint
The second is \`li:not(.done)\`.
@answer
.card:has(img) {
  background-color: gold;
}
li:not(.done) {
  font-weight: 700;
}
@check
$css('.card', 'background-color') === 'rgb(255, 215, 0)' :: The card with a picture is \`gold\`
$css('#plain', 'background-color') === 'rgba(0, 0, 0, 0)' :: The other card is not
Number($css('#todo', 'font-weight')) >= 700 && Number($css('.done', 'font-weight')) < 700 :: Only the item that isn't done is bold
/:has\\(/.test($src) && /:not\\(/.test($src) :: Use \`:has()\` and \`:not()\`
=== project | c-p5 | Final project: design a full page | Use everything you know, and make it yours.
@do
Design this whole page. Use at least three variables in \`:root\`. Set \`border-box\` on everything. The nav is flex, and the \`.features\` are a grid that is one column on phones and three on wide screens. The title size bends with \`clamp\`. The button has a smooth transition, a hover style and a focus outline. Respect people who want less motion.
@taskpage
<nav><strong>Orbit</strong><a href="#go">Join</a></nav>
<main>
  <h1>Learn the stars</h1>
  <p>A small lesson every night.</p>
  <button>Start tonight</button>
  <div class="features">
    <div>Maps</div><div>Stories</div><div>Photos</div>
  </div>
</main>
@start
:root {

}
* {
  box-sizing: border-box;
}
@hint
Choose your colours first, and save them as variables.
@hint
Then go from top to bottom: body, nav, h1, button, features.
@hint
\`repeat(auto-fit, minmax(200px, 1fr))\` gives you one column on phones and three on wide screens.
@answer
:root {
  --ink: #16213e;
  --sky: #dfe9f5;
  --star: #f4b400;
}
* {
  box-sizing: border-box;
}
body {
  color: var(--ink);
  background-color: var(--sky);
  font-family: sans-serif;
}
nav {
  display: flex;
  justify-content: space-between;
}
h1 {
  font-size: clamp(2rem, 8vw, 5rem);
}
button {
  padding: 14px 28px;
  border-radius: 12px;
  background-color: var(--star);
  transition: transform 180ms ease-out;
}
button:hover {
  transform: translateY(-3px);
}
button:focus-visible {
  outline: 3px solid var(--ink);
}
.features {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
@media (prefers-reduced-motion: reduce) {
  button {
    transition: none;
  }
}
@check
new Set($src.match(/--[\\w-]+(?=\\s*:)/g)).size >= 3 && /var\\(/.test($src) :: Make and use three variables
$css('main', 'box-sizing') === 'border-box' :: Use \`border-box\` on everything
$css('nav', 'display') === 'flex' :: Make the nav flex
$css('.features', 'grid-template-columns').split(' ').length === 1 && $css('.features', 'display') === 'grid' :: One column of features on a phone :: 340
$css('.features', 'grid-template-columns').split(' ').filter(w => w !== '0px').length === 3 :: Three columns on a wide screen :: 1000
/h1\\s*{[^}]*clamp\\(/.test($src) :: Bend the title with \`clamp\`
parseFloat($css('button', 'transition-duration')) > 0 && /button:hover/.test($src) :: Give the button a smooth hover
/button:focus(-visible)?\\s*{[^}]*outline/.test($src) :: Give it a focus outline
/prefers-reduced-motion/.test($src) :: Respect people who want less motion
`;export{e as default};