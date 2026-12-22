var e=`=== world | Your first page | What a web page is made of, and how to write words on it
=== lesson | h-what | What is a web page? | A web page is a text file that a browser turns into something you can see.
@like
Think of a recipe card. The card is only writing, but a cook reads it and makes a cake. You write the card. The browser (Chrome, Safari, Edge) is the cook.
@teach
**Code** is writing that a computer can follow. The code for web pages is called **HTML**.

In HTML you wrap your words in **tags**. A tag is a small label between \`<\` and \`>\`. It tells the browser what your words are: a title, a paragraph, a button.

Most tags come in twos. One opens and one closes. The closing one has a slash: \`</p>\`.
@code
<p>Hello, world!</p>
@parts
<p> :: The opening tag. The letter p is short for paragraph, which is a block of writing. It says "a paragraph starts here".
Hello, world! :: Your words. This is the only part people see on the page.
</p> :: The closing tag. It is the same as the opening tag, but with a slash. It says "the paragraph ends here".
@play
Change the words between the tags to anything you like, then press Run.
@quiz
What does a tag do?
* It tells the browser what your words are
- It makes the computer faster
- It hides your words
? A tag is a label. \`<p>\` tells the browser "this is a paragraph".
@do
Write a paragraph that says anything you want. Use an opening tag, your words, and a closing tag.
@start

@hint
You need three pieces: \`<p>\`, your words, and \`</p>\`.
@hint
Look at the example again. Keep the tags and change only the words.
@answer
<p>I am learning to code.</p>
@check
$('p') :: Make a paragraph with \`<p>\`
$text('p').length > 0 :: Put some words inside it
/<\\/p>/i.test($src) :: Close it with \`</p>\`
=== lesson | h-headings | Headings | Headings are the big titles that tell people what a page is about.
@like
Look at a newspaper. The biggest words tell you the main story. Smaller titles split the page into parts. You can find what you want without reading everything.
@teach
HTML has six sizes of heading, from \`<h1>\` (the most important) to \`<h6>\` (the least).

Use **one** \`<h1>\` on a page, for the main title. Use \`<h2>\` for the titles of the parts below it.

Pick a heading for what it **means**, not for how big it looks. You will learn to change sizes later, with CSS.
@code
<h1>My Pets</h1>
<h2>Cats</h2>
<p>I have two cats.</p>
@parts
<h1> :: Heading number 1, the main title of the page. The h means heading.
My Pets :: The words of the title.
<h2> :: Heading number 2, a smaller title for one part of the page.
<p>I have two cats.</p> :: A normal paragraph that belongs to the "Cats" part.
@play
Add another part below: an \`<h2>\` that says Dogs and a paragraph about dogs.
@quiz
Which tag is for the main title of a page?
* <h1>
- <h6>
- <p>
? Number 1 is the most important. The numbers go down to \`<h6>\`, the least important.
@do
Make a page about a hobby. Give it one main title, one smaller title, and one paragraph.
@start

@hint
The main title uses \`<h1>\`. The smaller title uses \`<h2>\`.
@hint
Write three lines. Each one has an opening tag, words, and a closing tag with a slash.
@answer
<h1>Fishing</h1>
<h2>Why I like it</h2>
<p>It is quiet by the river.</p>
@check
$$('h1').length === 1 && $text('h1') :: Make exactly one \`<h1>\` with words in it
$('h2') && $text('h2') :: Make an \`<h2>\` with words in it
$('p') && $text('p') :: Make a paragraph with words in it
=== lesson | h-breaks | New lines and spaces | The browser ignores the extra spaces and new lines you type.
@like
Imagine packing a suitcase. Your helper squeezes all the empty space out. To keep a gap, you have to put in a real divider.
@teach
If you press Enter ten times in your code, the browser shows just **one** space. So you can lay out your code neatly without changing the page.

To move to a new line inside a paragraph, use \`<br>\`. It is short for "break".

To draw a line across the page, use \`<hr>\`. These two tags have **nothing inside them**, so they have no closing tag.
@code
<p>Roses are red,<br>
violets are blue.</p>
<hr>
<p>The end.</p>
@parts
<br> :: A line break. The words after it start on a new line. It has no closing tag.
violets are blue. :: Still part of the same paragraph, but shown on the second line.
<hr> :: Draws a line across the page. Use it when the topic changes.
@play
Take out the \`<br>\` and press Run. See how both lines join together?
@quiz
You press Enter five times inside a paragraph. What does the browser show?
* One space
- Five empty lines
- An error
? The browser squeezes spaces and new lines into one space. Use \`<br>\` for a new line.
@do
Write your address or a short poem in **one** paragraph, on at least three lines. Then draw a line under it.
@start
<p></p>
@hint
Three lines need two breaks. Put a \`<br>\` at the end of the first and second line.
@hint
The line across the page is \`<hr>\`. Put it after the closing \`</p>\`.
@answer
<p>12 Hill Road<br>
Kathmandu<br>
Nepal</p>
<hr>
@check
$$('p br').length >= 2 :: Use \`<br>\` at least two times inside the paragraph
$('p') && $text('p').length > 5 :: Write some words on your lines
$('hr') :: Draw a line with \`<hr>\`
=== mix | h-m1 | Make a joke page | Use titles, paragraphs and line breaks together.
@do
Make a page with a joke. It needs a main title, a paragraph with the question, a line across the page, and a second paragraph with the answer. The answer must be on two lines.
@start

@hint
You need these tags, in order: \`<h1>\`, \`<p>\`, \`<hr>\`, \`<p>\`.
@hint
Put a \`<br>\` in the middle of the second paragraph.
@answer
<h1>Joke of the day</h1>
<p>Why did the computer go to the doctor?</p>
<hr>
<p>Because it had<br>a virus!</p>
@check
$text('h1') :: Give the page a main title with \`<h1>\`
$$('p').length >= 2 :: Write two paragraphs
$('p ~ hr') :: Put an \`<hr>\` after the first paragraph
$('hr ~ p br') :: Put a \`<br>\` inside the last paragraph
=== lesson | h-strong | Important words | You can mark words as important or give them a special voice.
@like
When you read aloud, you say some words louder. In writing, we make those words stand out instead.
@teach
\`<strong>\` means "this is important". Browsers show it in **bold**.

\`<em>\` means "say this word with feeling". It is short for emphasis. Browsers show it leaning over, in italics.

These tags go **inside** a paragraph, around just a few words. Putting one tag inside another is called **nesting**. Close the inside tag first.
@code
<p>The plate is <strong>very hot</strong>.</p>
<p>I <em>really</em> mean it.</p>
@parts
<strong> :: Important words start here.
very hot :: These words show in bold.
</strong> :: Important words end here. It closes before the paragraph does, because it is inside.
<em> :: Say the next words with feeling. They show in italics.
@play
Move the \`<strong>\` tags so that a different word is bold.
@quiz
Which one is nested the right way?
* <p>Be <strong>careful</strong></p>
- <p>Be <strong>careful</p></strong>
- <strong><p>Be careful</strong></p>
? The tag that opened last must close first, like boxes inside boxes.
@do
Write a safety warning in a paragraph. Make the most important words strong, and use \`<em>\` on one other word.
@start
<p></p>
@hint
Write the sentence first. Then put \`<strong>\` before the important words and \`</strong>\` after them.
@hint
Do the same with \`<em>\` and \`</em>\` around a different word.
@answer
<p><strong>Do not touch</strong> the stove. It is <em>extremely</em> hot.</p>
@check
$('p strong') && $text('p strong') :: Put \`<strong>\` around important words, inside the paragraph
$('p em') && $text('p em') :: Put \`<em>\` around another word, inside the paragraph
$$('p').length === 1 :: Keep it all in one paragraph
=== lesson | h-comments | Notes to yourself | A comment is a note in your code that nobody sees on the page.
@like
It's like a sticky note on the back of a painting. The painter can read it, but visitors only see the front.
@teach
A comment starts with \`<!--\` and ends with \`-->\`. The browser skips everything in between.

Use comments to remind yourself what a part is for. You can also wrap old code in a comment to switch it off without deleting it.

Don't put secrets in comments. Visitors can't see them on the page, but anyone can open the page's code and read them.
@code
<!-- The title of my shop -->
<h1>Corner Bakery</h1>
<!-- <p>Closed today</p> -->
@parts
<!-- :: The start of a comment. Everything after it is hidden from the page.
The title of my shop :: The note. It is only for people who read the code.
--> :: The end of the comment. The page starts showing things again.
<!-- <p>Closed today</p> --> :: A paragraph that is switched off. Take away the comment marks to bring it back.
@play
Remove the \`<!--\` and \`-->\` around the last paragraph and see it appear.
@quiz
Who can read a comment?
* Anyone who looks at the code
- Everyone who visits the page
- Nobody at all
? Comments don't show on the page, but the code of every web page can be opened and read.
@do
The bakery is out of cake. Switch off the cake paragraph with a comment, without deleting it.
@start
<h1>Menu</h1>
<p>Bread</p>
<p>Cake</p>
@hint
Put \`<!--\` right before \`<p>Cake</p>\`.
@hint
Put \`-->\` right after it.
@answer
<h1>Menu</h1>
<p>Bread</p>
<!-- <p>Cake</p> -->
@check
$$('p').length === 1 :: Only one paragraph should still show
$text('p') === 'Bread' :: Bread should still be on the menu
/<!--[\\s\\S]*Cake[\\s\\S]*-->/.test(document.documentElement.innerHTML) :: Keep the cake line in your code, inside a comment
=== lesson | h-skeleton | The full page | Every real page has the same skeleton around your content.
@like
A letter has an envelope and the page inside. The envelope has facts about the letter. The page has the message. HTML has both parts too.
@teach
So far the browser has filled in the skeleton for you. Real pages write it out.

\`<head>\` is the envelope. It holds facts **about** the page, such as the name on the browser tab. \`<body>\` is the message. It holds everything people **see**.

You don't have to remember this by heart. Most people copy it from an old page every time.
@code
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My page</title>
  </head>
  <body>
    <h1>Welcome!</h1>
  </body>
</html>
@parts
<!DOCTYPE html> :: Tells the browser "this is a modern web page". It is always the first line.
<html lang="en"> :: Wraps the whole page. The lang="en" part says the words are in English.
<head> :: Facts about the page. Nothing in here shows on the page itself.
<meta charset="utf-8"> :: Lets the page use every letter and symbol, such as é, 日 and 😀.
<title>My page</title> :: The name on the browser tab, and in search results.
<body> :: Everything people see goes in here.
@play
Change the words in \`<title>\` and in \`<h1>\`. Only the \`<h1>\` changes in the preview, because the title goes on the tab.
@quiz
Where do you put a paragraph that people should read?
* Inside <body>
- Inside <head>
- Before <!DOCTYPE html>
? The body holds everything people see. The head only holds facts about the page.
@do
Build a full page. Give it a tab name, and put a heading and a paragraph where people can see them.
@start
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">

  </head>
  <body>

  </body>
</html>
@hint
The tab name goes in \`<title>\`, inside the head.
@hint
Put an \`<h1>\` and a \`<p>\` between \`<body>\` and \`</body>\`.
@answer
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Sam's page</title>
  </head>
  <body>
    <h1>Hi, I'm Sam</h1>
    <p>Welcome to my page.</p>
  </body>
</html>
@check
document.title.trim() :: Add a \`<title>\` with words in it
/<head>[\\s\\S]*<title>[\\s\\S]*<\\/head>/i.test($src) :: Keep the title inside the head
$('body h1') && $text('h1') :: Put a heading in the body
$('body p') && $text('p') :: Put a paragraph in the body
=== project | h-p1 | Project: a page about you | Your first complete web page.
@do
Build a full page that introduces you, or someone you made up. Use everything from this world: the skeleton, a tab name, one main title, two smaller titles, at least three paragraphs, and one important word. Leave one comment for yourself.
@start
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title></title>
  </head>
  <body>

  </body>
</html>
@hint
Start with the \`<h1>\`. Then write one part at a time: an \`<h2>\`, then a paragraph under it.
@hint
Ideas for parts: "Things I like", "Where I live", "What I want to build".
@hint
A comment looks like this: \`<!-- add a photo later -->\`.
@answer
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Maya</title>
  </head>
  <body>
    <!-- add a photo later -->
    <h1>About Maya</h1>
    <p>I am learning to build websites.</p>
    <h2>Things I like</h2>
    <p>I <strong>love</strong> noodles.</p>
    <h2>Where I live</h2>
    <p>In a small town by the sea.</p>
  </body>
</html>
@check
document.title.trim() :: Give the tab a name with \`<title>\`
$$('h1').length === 1 :: Use one main title
$$('h2').length >= 2 :: Use two smaller titles
$$('p').length >= 3 :: Write three paragraphs
$('strong') :: Mark one important word with \`<strong>\`
/<!--[\\s\\S]*?-->/.test(document.documentElement.innerHTML) :: Leave a comment for yourself
=== world | Links, pictures and lists | Join pages together and show more than words
=== lesson | h-links | Links | A link takes people to another page when they click it.
@like
A link is like a door. The sign on the door is what people see. Behind the door is the place it leads to.
@teach
The link tag is \`<a>\`, short for anchor. On its own it does nothing, because it doesn't know where to go.

You tell it with an **attribute**. An attribute is extra information inside the opening tag. It has a name, an equals sign, and a value in quotes.

For links the attribute is \`href\`. That is where the door leads.
@code
<a href="https://example.com">Visit my friend</a>
@parts
<a :: The start of the link tag.
href= :: The name of the attribute. It means "where this link goes".
"https://example.com" :: The address of the other page. It must be inside quotes.
Visit my friend :: The words people click on. Say where the link goes, not just "click here".
</a> :: The end of the link. Words after this are normal again.
@play
Change the address and the words. Click the link in the preview to see where it would go.
@quiz
In <a href="cats.html">Cats</a>, which part do people see?
* Cats
- cats.html
- href
? People see the words between the tags. The \`href\` is the hidden address.
@do
Make a paragraph with a link in it. The link must go to \`https://wikipedia.org\`.
@start
<p></p>
@hint
Put the whole \`<a ...>words</a>\` inside the paragraph.
@hint
The opening tag is \`<a href="https://wikipedia.org">\`.
@answer
<p>I read things on <a href="https://wikipedia.org">Wikipedia</a>.</p>
@check
$('p a') :: Put an \`<a>\` inside the paragraph
/^https:\\/\\/(www\\.)?wikipedia\\.org\\/?$/.test($('a').getAttribute('href')) :: Set \`href\` to \`https://wikipedia.org\`
$text('a') :: Put words between \`<a>\` and \`</a>\`
=== lesson | h-images | Pictures | The img tag shows a picture from a file.
@like
A photo frame doesn't hold paint. It holds a photo you put in it. \`<img>\` is the frame, and you tell it which photo to use.
@teach
\`<img>\` is short for image. It has nothing inside it, so it has **no closing tag**.

\`src\` means source: the name of the picture file. \`alt\` means alternative text: words that describe the picture.

Blind people hear the \`alt\` words read aloud. Everyone sees them if the picture can't load. So always write them.

This site has three pictures for you to use: \`cat.svg\`, \`mountain.svg\` and \`cake.svg\`.
@code
<img src="cat.svg" alt="An orange cat looking at you" width="200">
@parts
<img :: The image tag. No closing tag is needed.
src="cat.svg" :: The source: which picture file to show.
alt="An orange cat looking at you" :: Words that describe the picture for people who can't see it.
width="200" :: How wide to show it, in pixels. A pixel is one tiny dot on your screen. The height follows by itself.
@play
Show the mountain instead. Change the \`alt\` words so they still match the picture.
@quiz
Why do we write alt text?
* So people who can't see the picture still know what it shows
- To make the picture load faster
- To put a title under the picture
? Screen readers say the alt text aloud, and browsers show it when a picture is missing.
@do
Show the picture \`cake.svg\`, 150 pixels wide, with words that describe it.
@start

@hint
You need three attributes inside one \`<img>\` tag: \`src\`, \`alt\` and \`width\`.
@hint
Put a space between each attribute. Every value goes in quotes.
@answer
<img src="cake.svg" alt="A birthday cake with one candle" width="150">
@check
$('img')?.getAttribute('src') === 'cake.svg' :: Set \`src\` to \`cake.svg\`
$('img').alt.trim().length > 3 :: Describe the picture with \`alt\`
$('img').getAttribute('width') === '150' :: Set \`width\` to \`150\`
=== lesson | h-lists | Lists | Lists put things in order, or in a simple group.
@like
A shopping list can be in any order. The steps to bake a cake can't. HTML has a tag for each kind.
@teach
\`<ul>\` is an **unordered** list. It shows dots. Use it when the order doesn't matter.

\`<ol>\` is an **ordered** list. It shows numbers, and the browser counts for you.

Inside both, each thing goes in its own \`<li>\`, short for list item.
@code
<ul>
  <li>Milk</li>
  <li>Eggs</li>
</ul>
<ol>
  <li>Mix</li>
  <li>Bake</li>
</ol>
@parts
<ul> :: Starts a list with dots. The u is for unordered.
<li>Milk</li> :: One item in the list.
</ul> :: Ends the list with dots.
<ol> :: Starts a list with numbers. The o is for ordered.
<li>Mix</li> :: The first step. The browser writes the number 1 by itself.
@play
Add one more item to each list. Notice that the numbers fix themselves.
@quiz
You are writing steps to change a tyre. Which list fits?
* <ol>, because the order matters
- <ul>, because it is shorter
- No list, just <br>
? Steps must be done in order, so use an ordered list.
@do
Write how to make tea as a numbered list with at least three steps.
@start

@hint
Start with \`<ol>\` and end with \`</ol>\`.
@hint
Each step is \`<li>words</li>\`, between those two tags. Don't type the numbers.
@answer
<ol>
  <li>Boil the water</li>
  <li>Pour it over the tea</li>
  <li>Wait three minutes</li>
</ol>
@check
$('ol') :: Use an ordered list, \`<ol>\`
$$('ol > li').length >= 3 :: Put at least three \`<li>\` steps in it
$$('ol > li').every(l => l.textContent.trim() && !/^\\d/.test(l.textContent.trim())) :: Write words in every step, and let the browser add the numbers
=== mix | h-m2 | Favourite place | Mix a picture, a list and a link.
@do
Make a page about a place. Show \`mountain.svg\` with alt text, a list with dots of three things to pack, and a link to \`https://openstreetmap.org\` with clear words.
@start
<h1>My favourite place</h1>
@hint
Use \`<img>\`, then \`<ul>\`, then \`<a>\`.
@hint
A list with dots is \`<ul>\`, with three \`<li>\` inside.
@answer
<h1>My favourite place</h1>
<img src="mountain.svg" alt="A snowy mountain in the sun" width="300">
<ul>
  <li>Warm coat</li>
  <li>Water</li>
  <li>Map</li>
</ul>
<a href="https://openstreetmap.org">Find it on the map</a>
@check
$('img')?.getAttribute('src') === 'mountain.svg' :: Show \`mountain.svg\`
$('img').alt.trim() :: Describe the picture with \`alt\`
$$('ul > li').length >= 3 :: Make a \`<ul>\` with three items
$('a')?.href.startsWith('https://openstreetmap.org') :: Link to \`https://openstreetmap.org\`
$text('a') && !/^click here$/i.test($text('a')) :: Use link words that say where it goes
=== lesson | h-nested | Lists inside lists | An item in a list can hold its own smaller list.
@like
A box of chocolates can hold smaller boxes. Each small box belongs to the big one.
@teach
To put a list inside a list, open the new list **inside an \`<li>\`**, before that \`<li>\` closes.

We push inside lines to the right with spaces. This is called **indenting**. The browser doesn't care, but it lets you see what is inside what.
@code
<ul>
  <li>Fruit
    <ul>
      <li>Apple</li>
      <li>Banana</li>
    </ul>
  </li>
  <li>Bread</li>
</ul>
@parts
<li>Fruit :: This item starts here, but doesn't close yet. It has something inside.
<li>Apple</li> :: An item of the small list inside Fruit.
<li>Bread</li> :: The next big item. It starts only after Fruit has closed, below its small list.
@play
Give Bread its own small list too, with two kinds of bread.
@quiz
Where does the small list go?
* Inside an <li> of the big list
- After the </ul> of the big list
- Inside the <head>
? The small list belongs to one item, so it goes inside that item.
@do
Make a list of two animals. Give the **first** animal a small list with two of its foods.
@start
<ul>
  <li>Rabbit</li>
  <li>Bear</li>
</ul>
@hint
Move the first \`</li>\` down, so there is room for a new \`<ul>\` before it.
@hint
The order is: \`<li>Rabbit\`, then the whole small \`<ul>\`, then \`</li>\`.
@answer
<ul>
  <li>Rabbit
    <ul>
      <li>Carrots</li>
      <li>Grass</li>
    </ul>
  </li>
  <li>Bear</li>
</ul>
@check
$$('body > ul > li').length === 2 :: Keep two animals in the big list
$('body > ul > li:first-child > ul') :: Put a \`<ul>\` inside the first \`<li>\`
$$('body > ul > li:first-child > ul > li').length >= 2 :: Give the small list two foods
=== lesson | h-jump | Jump around a page | A link can also jump to a place on the same page.
@like
The contents page of a book tells you which page to turn to. These links turn to that page for you.
@teach
First give the place a name, with the \`id\` attribute. An id is like a name badge. Two things on one page can't have the same id.

Then make a link whose \`href\` is a \`#\` followed by that name.

Links can do other jobs too. \`mailto:\` starts an email, and \`tel:\` starts a phone call.
@code
<a href="#shops">Go to shops</a>
<p>Lots of writing here.</p>
<h2 id="shops">Shops</h2>
<a href="mailto:hi@example.com">Email us</a>
@parts
href="#shops" :: The # means "on this page". It looks for the thing named shops.
id="shops" :: The name badge. It has no # here, only the name.
mailto:hi@example.com :: Opens the visitor's email app with this address filled in.
@play
Rename the id to \`stores\`. The link stops working until you change it too.
@quiz
A heading has id="food". Which link jumps to it?
* <a href="#food">
- <a href="food">
- <a id="#food">
? The link needs a \`#\` before the name. The id itself has no \`#\`.
@do
Add a link at the top that jumps to the Contact heading.
@start
<h1>My shop</h1>
<p>We sell plants of all sizes.</p>
<h2>Contact</h2>
<p>Call us any time.</p>
@hint
Give the Contact heading a name badge: \`<h2 id="contact">\`.
@hint
Then the link at the top is \`<a href="#contact">Contact us</a>\`.
@answer
<a href="#contact">Contact us</a>
<h1>My shop</h1>
<p>We sell plants of all sizes.</p>
<h2 id="contact">Contact</h2>
<p>Call us any time.</p>
@check
$('h2').id :: Give the Contact heading an \`id\`
$('a[href^="#"]') :: Make a link whose \`href\` starts with \`#\`
$('a').getAttribute('href') === '#' + $('h2').id :: The link and the id must use the same name
$('a').compareDocumentPosition($('h2')) & 4 :: Put the link above the Contact heading
=== lesson | h-figure | Pictures with captions | A caption is a line of words that belongs to a picture.
@like
In a museum, each painting has a small card next to it. The card and the painting go together.
@teach
\`<figure>\` keeps a picture and its caption together. \`<figcaption>\` is the caption.

A caption is not the same as \`alt\`. Everyone reads the caption. The alt text is for people who can't see the picture. The caption adds a fact, and the alt describes what is there.
@code
<figure>
  <img src="mountain.svg" alt="A white mountain top under the sun" width="240">
  <figcaption>The view from our camp, day 3.</figcaption>
</figure>
@parts
<figure> :: A holder that keeps the picture and its words together.
alt="A white mountain top under the sun" :: Describes the picture for people who can't see it.
<figcaption>The view from our camp, day 3.</figcaption> :: The caption. Everyone sees it under the picture.
@play
Write a new caption that tells a story about the picture.
@quiz
What is the difference between a caption and alt text?
* Everyone sees the caption. Alt text is for people who can't see the picture
- There is no difference
- A caption goes in the head
? They do two jobs, so good pages have both.
@do
Show \`cat.svg\` in a figure with a caption.
@start

@hint
Start with \`<figure>\` and \`</figure>\`. Everything else goes between them.
@hint
Put the \`<img>\` first and the \`<figcaption>\` after it. Don't forget the alt text.
@answer
<figure>
  <img src="cat.svg" alt="An orange cat" width="240">
  <figcaption>Milo, the king of the sofa.</figcaption>
</figure>
@check
$('figure img')?.getAttribute('src') === 'cat.svg' :: Put \`cat.svg\` inside a \`<figure>\`
$('figure img').alt.trim() :: Give the picture alt text
$text('figure figcaption') :: Add a \`<figcaption>\` inside the figure
=== project | h-p2 | Project: a recipe page | A page with pictures, lists and jump links.
@do
Build a recipe page. It needs a main title, a picture of the cake in a figure with a caption, a list with dots of at least three ingredients, and a numbered list of at least three steps. At the top, add a link that jumps to the steps.
@start
<h1></h1>
@hint
Build it from top to bottom: title, jump link, figure, \`<h2>\` and \`<ul>\`, \`<h2>\` and \`<ol>\`.
@hint
Put an \`id\` on the heading above your steps, and link to it with \`#\`.
@answer
<h1>Birthday cake</h1>
<a href="#steps">Skip to the steps</a>
<figure>
  <img src="cake.svg" alt="A cake with white icing and a blue candle" width="300">
  <figcaption>Enough for eight people.</figcaption>
</figure>
<h2>Ingredients</h2>
<ul>
  <li>Flour</li>
  <li>Sugar</li>
  <li>Eggs</li>
</ul>
<h2 id="steps">Steps</h2>
<ol>
  <li>Mix everything</li>
  <li>Bake for 30 minutes</li>
  <li>Let it cool</li>
</ol>
@check
$text('h1') :: Give the recipe a title
$('figure img')?.getAttribute('src') === 'cake.svg' && $('figure img').alt.trim() :: Show \`cake.svg\` in a figure, with alt text
$text('figcaption') :: Give the picture a caption
$$('ul > li').length >= 3 :: List three ingredients with dots
$$('ol > li').length >= 3 :: List three steps with numbers
$('a[href^="#"]') && document.getElementById($('a[href^="#"]').getAttribute('href').slice(1)) :: Add a link that jumps to an \`id\` on the page
=== world | Page layout | Group your content so people and computers understand it
=== lesson | h-div | Boxes: div and span | A div is a plain box for grouping things together.
@like
When you move house, you put kitchen things in one box and books in another. The box adds nothing. It just keeps things together.
@teach
\`<div>\` is a box for big pieces. It starts on a new line and takes the full width. We call that a **block**.

\`<span>\` is a wrapper for a few words inside a line. It stays in the line. We call that **inline**.

They look like nothing by themselves. They become useful when you style them with CSS.

\`class\` is a group name you give to things. Many things can share a class, and CSS uses it to find them.
@code
<div class="card">
  <h2>Milo</h2>
  <p>Age: <span class="age">4</span></p>
</div>
@parts
<div class="card"> :: A box. Its group name is card, so you can have many cards.
<h2>Milo</h2> :: Things inside the box.
<span class="age"> :: Wraps just the number, without breaking the line.
</div> :: The end of the box.
@play
Copy the whole box and paste it below. Change the name and age for a second pet.
@quiz
What is the main difference between div and span?
* A div is a big block, a span wraps words inside a line
- A span is only for numbers
- A div has no closing tag
? Block things take a whole line. Inline things sit inside a line.
@do
Make **two** boxes with the class \`card\`. Put a heading and a paragraph in each one.
@start

@hint
One box is \`<div class="card">\` … \`</div>\`.
@hint
Finish one box completely, then copy it and change the words.
@answer
<div class="card">
  <h2>Tea</h2>
  <p>Hot and calm.</p>
</div>
<div class="card">
  <h2>Coffee</h2>
  <p>Strong and quick.</p>
</div>
@check
$$('div.card').length >= 2 :: Make two \`<div class="card">\` boxes
$$('div.card').every(c => c.querySelector('h1,h2,h3')) :: Put a heading in each box
$$('div.card').every(c => c.querySelector('p')) :: Put a paragraph in each box
=== lesson | h-semantic | The parts of a page | Special boxes tell the browser what each part is for.
@like
In a house, every room is a box, but we call them kitchen, bedroom and bathroom. The names tell you what each one is for.
@teach
You could build a whole page from \`<div>\`. But then nobody knows what each box does. HTML has boxes with **meaning**.

\`<header>\` is the top. \`<nav>\` holds the main links. \`<main>\` is the reason the page exists, and you use it once. \`<footer>\` is the bottom.

They look the same as a \`<div>\`. But screen readers can jump straight to \`<main>\`, and search engines understand the page better.
@code
<header>
  <h1>City Library</h1>
  <nav><a href="#hours">Hours</a></nav>
</header>
<main>
  <p id="hours">Open 9 to 5.</p>
</main>
<footer>
  <p>Made by Ana</p>
</footer>
@parts
<header> :: The top part of the page, often the name and the menu.
<nav> :: Short for navigation. It holds the main links.
<main> :: The most important content. Use it only once on a page.
<footer> :: The bottom part. Often who made it and how to reach them.
@play
Add a second link to the \`<nav>\`.
@quiz
Why use <main> instead of <div>?
* It tells people and programs which part matters most
- It makes the text bigger
- <div> is not allowed any more
? They look the same. The difference is meaning.
@do
This page uses only \`<div>\`. Change the four boxes to \`header\`, \`nav\`, \`main\` and \`footer\`.
@start
<div>
  <h1>Pizza Place</h1>
  <div><a href="#menu">Menu</a></div>
</div>
<div>
  <p id="menu">Cheese pizza, 8 dollars.</p>
</div>
<div>
  <p>Call us: 555 0100</p>
</div>
@hint
Change both the opening tag and its closing tag.
@hint
The small box around the link is the \`nav\`. It stays inside the \`header\`.
@answer
<header>
  <h1>Pizza Place</h1>
  <nav><a href="#menu">Menu</a></nav>
</header>
<main>
  <p id="menu">Cheese pizza, 8 dollars.</p>
</main>
<footer>
  <p>Call us: 555 0100</p>
</footer>
@check
$('header h1') :: Put the title in a \`<header>\`
$('header nav a') :: Put the link in a \`<nav>\` inside the header
$$('main').length === 1 && $('main #menu') :: Put the menu in one \`<main>\`
$('footer p') :: Put the phone number in a \`<footer>\`
!$('div') :: Change every \`<div>\`
=== lesson | h-section | Sections and articles | Split long pages into parts that make sense.
@like
A magazine has parts, like Sport and Food. Each part holds stories. You could cut out one story and it would still make sense.
@teach
\`<section>\` is one part of a page about one topic. It almost always starts with a heading.

\`<article>\` is a piece that makes sense **by itself**: a news story, a blog post, a review.

\`<aside>\` is extra information on the side, such as a tip. The page still works without it.
@code
<main>
  <section>
    <h2>News</h2>
    <article>
      <h3>New bridge opens</h3>
      <p>It took two years to build.</p>
    </article>
  </section>
  <aside>Tip: buses are free today.</aside>
</main>
@parts
<section> :: One topic of the page: News.
<h2>News</h2> :: The title of this section.
<article> :: One full story. It makes sense alone.
<h3>New bridge opens</h3> :: One level smaller than the section title, because it is inside it.
<aside> :: Extra information that isn't part of the main story.
@play
Add a second \`<article>\` to the News section.
@quiz
Which one should be an <article>?
* A blog post
- The menu links
- The line that says who made the page
? A blog post makes sense if you read it alone somewhere else.
@do
Make a section called Reviews with a heading, and put two articles in it. Each article needs its own heading and a paragraph.
@start
<main>

</main>
@hint
Inside \`<main>\`, open a \`<section>\` and give it an \`<h2>\`.
@hint
Then add two \`<article>\` boxes inside the section, each with an \`<h3>\` and a \`<p>\`.
@answer
<main>
  <section>
    <h2>Reviews</h2>
    <article>
      <h3>Great soup</h3>
      <p>I ate three bowls.</p>
    </article>
    <article>
      <h3>Too noisy</h3>
      <p>Good food, but loud music.</p>
    </article>
  </section>
</main>
@check
$('main section > h2') :: Put a \`<section>\` with an \`<h2>\` in the main part
$$('section article').length >= 2 :: Put two \`<article>\` boxes in the section
$$('article').every(a => a.querySelector('h3') && a.querySelector('p')) :: Give every article an \`<h3>\` and a \`<p>\`
=== mix | h-m3 | Club page | Build a page with the right box for every part.
@do
Build a page for a club. Use a header with a title and a nav with **two** links that jump to two sections. Put the two sections in main, each with an id and a heading. Finish with a footer.
@start

@hint
Write the empty boxes first: \`<header>\`, \`<main>\` and \`<footer>\`. Then fill them.
@hint
Each section looks like \`<section id="about"><h2>About</h2>…</section>\`, and its link has \`href="#about"\`.
@answer
<header>
  <h1>Chess Club</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#join">Join</a>
  </nav>
</header>
<main>
  <section id="about">
    <h2>About</h2>
    <p>We play every Friday.</p>
  </section>
  <section id="join">
    <h2>Join</h2>
    <p>Just come along.</p>
  </section>
</main>
<footer><p>See you soon</p></footer>
@check
$('header h1') :: Put the club name in the header
$$('nav a').length >= 2 :: Put two links in the nav
$$('main section[id] h2').length >= 2 :: Put two sections with an \`id\` and an \`<h2>\` in main
$$('nav a').every(a => document.getElementById(a.getAttribute('href').slice(1))) :: Every link must jump to a real \`id\`
$('footer') :: Finish with a footer
=== lesson | h-tables | Tables | A table shows facts in rows and columns.
@like
A bus timetable is a grid. Read across for one bus, and down for one stop.
@teach
You build a table **row by row**. \`<tr>\` is a table row. Inside a row, \`<td>\` is one box of data and \`<th>\` is a heading box.

\`<thead>\` holds the heading row and \`<tbody>\` holds the rest. \`<caption>\` gives the table a title.

Use tables only for facts that need a grid. Don't use them to arrange a page.
@code
<table>
  <caption>Bus times</caption>
  <thead>
    <tr><th scope="col">Bus</th><th scope="col">Leaves</th></tr>
  </thead>
  <tbody>
    <tr><td>12</td><td>9:00</td></tr>
    <tr><td>40</td><td>9:15</td></tr>
  </tbody>
</table>
@parts
<table> :: The whole grid.
<caption>Bus times</caption> :: The title of the table.
<thead> :: The part with the heading row.
<th scope="col">Bus</th> :: A heading box. scope="col" says it is the title of the column below it.
<tr><td>12</td><td>9:00</td></tr> :: One full row with two boxes of data.
@play
Add a third bus. You need one new \`<tr>\` with two \`<td>\` in it.
@quiz
What does <tr> make?
* One row
- One column
- One box
? tr is short for table row. The boxes inside it are \`<td>\` and \`<th>\`.
@do
Make a table of two friends and their ages. It needs a heading row and two data rows.
@start
<table>

</table>
@hint
The first row holds two \`<th>\`: Name and Age.
@hint
Each friend is a row: \`<tr><td>Ana</td><td>30</td></tr>\`.
@answer
<table>
  <thead>
    <tr><th>Name</th><th>Age</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>30</td></tr>
    <tr><td>Ben</td><td>27</td></tr>
  </tbody>
</table>
@check
$$('table tr').length >= 3 :: Make three rows with \`<tr>\`
$$('table tr:first-child th').length === 2 :: Put two \`<th>\` headings in the first row
$$('tr').filter(r => r.querySelectorAll('td').length === 2).length >= 2 :: Give each friend a row with two \`<td>\`
=== lesson | h-span | Wide boxes in a table | One box can stretch over many columns or rows.
@like
On a calendar, a week-long holiday is one long bar across many days. You don't write "holiday" seven times.
@teach
\`colspan="2"\` makes a box as wide as 2 columns. \`rowspan="2"\` makes it as tall as 2 rows.

Count carefully. If a box takes up 2 columns, that row needs **one box fewer**.
@code
<table border="1">
  <tr><th colspan="2">Monday</th></tr>
  <tr><td>Maths</td><td>Art</td></tr>
  <tr><td rowspan="2">Lunch</td><td>Music</td></tr>
  <tr><td>Sport</td></tr>
</table>
@parts
border="1" :: Draws simple lines so we can see the boxes. Later you will do this with CSS.
colspan="2" :: This box is 2 columns wide, so the row has only one box.
rowspan="2" :: This box is 2 rows tall. It reaches down into the next row.
<tr><td>Sport</td></tr> :: Only one box here, because Lunch already fills the first place.
@play
Change \`colspan="2"\` to \`colspan="1"\` and see the gap it leaves.
@quiz
A table has 3 columns. One row has a single box. What should its colspan be?
* 3
- 1
- 2
? One box must cover all 3 columns, so it is \`colspan="3"\`.
@do
Add a last row to this table. It must have **one** box that says "Total: 5" and covers both columns.
@start
<table border="1">
  <tr><th>Fruit</th><th>How many</th></tr>
  <tr><td>Apple</td><td>2</td></tr>
  <tr><td>Pear</td><td>3</td></tr>
</table>
@hint
Add a new \`<tr>\` before \`</table>\`, with only one \`<td>\` in it.
@hint
The box starts with \`<td colspan="2">\`.
@answer
<table border="1">
  <tr><th>Fruit</th><th>How many</th></tr>
  <tr><td>Apple</td><td>2</td></tr>
  <tr><td>Pear</td><td>3</td></tr>
  <tr><td colspan="2">Total: 5</td></tr>
</table>
@check
$$('tr').length === 4 :: Add one new row
$$('tr:last-child > *').length === 1 :: Put only one box in it
$('tr:last-child > *').colSpan === 2 :: Make the box cover 2 columns with \`colspan\`
/total: ?5/i.test($text('tr:last-child')) :: Write "Total: 5" in it
=== lesson | h-entities | Special characters | Some symbols need a code name, because HTML uses them itself.
@like
If you want to write a quote mark inside a quote, readers get confused about where it ends. HTML has the same trouble with \`<\`.
@teach
When the browser sees \`<\`, it thinks a tag is starting. To **show** a \`<\`, write its code name: \`&lt;\` (less than). For \`>\` write \`&gt;\` (greater than).

Code names start with \`&\` and end with \`;\`. The \`&\` sign itself is \`&amp;\`.

\`<code>\` is a tag for showing computer code. \`<pre>\` keeps your spaces and new lines just as you typed them.
@code
<p>5 &lt; 10, and 10 &gt; 5</p>
<p>Fish &amp; chips &copy; 2026</p>
<p>Use the <code>&lt;p&gt;</code> tag.</p>
@parts
&lt; :: Shows the sign <. The letters mean less than.
&gt; :: Shows the sign >. The letters mean greater than.
&amp; :: Shows the sign &. The letters are short for ampersand, the name of that sign.
&copy; :: Shows the copyright sign ©.
<code>&lt;p&gt;</code> :: Shows the text <p> in a computer-style font, without making a real paragraph.
@play
Add \`&hearts;\` somewhere and press Run.
@quiz
How do you show the text <b> on a page?
* &lt;b&gt;
- <b>
- "<b>"
? Writing \`<b>\` makes a real tag. The code names show the signs instead.
@do
Write a paragraph that shows this exact text to the visitor: \`The <br> tag makes a new line\`
@start
<p></p>
@hint
You can't type \`<br>\` directly, or you will get a real line break.
@hint
Write \`&lt;br&gt;\` where the tag name should show.
@answer
<p>The &lt;br&gt; tag makes a new line</p>
@check
!$('br') :: There should be no real \`<br>\` on the page
$text('p').replace(/\\.$/, '') === 'The <br> tag makes a new line' :: Visitors should read: The <br> tag makes a new line
=== project | h-p3 | Project: a sports team site | A full page with every part in the right box.
@do
Build a page for a team. Use a header with a nav, a main with two sections, a table of at least three matches with a heading row and a caption, one article about a match, and a footer with a © sign.
@start

@hint
Make the skeleton first: \`<header>\`, \`<main>\` with two \`<section>\`, and \`<footer>\`.
@hint
Section one can hold the table. Section two can hold the article.
@hint
The © sign is \`&copy;\`.
@answer
<header>
  <h1>River Rockets</h1>
  <nav><a href="#matches">Matches</a> <a href="#news">News</a></nav>
</header>
<main>
  <section id="matches">
    <h2>Matches</h2>
    <table>
      <caption>This month</caption>
      <thead><tr><th>Team</th><th>Score</th></tr></thead>
      <tbody>
        <tr><td>Hill Hawks</td><td>3 to 1</td></tr>
        <tr><td>Lake Lions</td><td>2 to 2</td></tr>
        <tr><td>Bay Bears</td><td>0 to 1</td></tr>
      </tbody>
    </table>
  </section>
  <section id="news">
    <h2>News</h2>
    <article>
      <h3>We beat the Hawks!</h3>
      <p>Three goals in ten minutes.</p>
    </article>
  </section>
</main>
<footer><p>&copy; River Rockets</p></footer>
@check
$('header h1') && $('header nav a') :: Make a header with a title and a nav
$$('main section').length >= 2 :: Put two sections in main
$text('table caption') :: Give the table a caption
$('table th') && $$('table tr').filter(r => r.querySelector('td')).length >= 3 :: Give it headings and three match rows
$('article p') && $('article').querySelector('h2,h3,h4') :: Write an article with a heading and a paragraph
$text('footer').includes('©') :: Put a © sign in the footer
=== world | Forms | Let people type, choose and send things
=== lesson | h-input | Text boxes | An input is a box people can type in.
@like
A paper form has a line that says "Name" and an empty space after it. A web form is the same: a label and a box.
@teach
\`<form>\` wraps all the questions. \`<input>\` makes one box. It has no closing tag.

\`<label>\` is the words that say what the box is for. Join them by giving the input an \`id\`, and the label a matching \`for\`.

When they are joined, clicking the words puts the cursor in the box. Screen readers read the label aloud too.
@code
<form>
  <label for="name">Your name</label>
  <input id="name" name="name" type="text" placeholder="Sam">
</form>
@parts
<form> :: Holds all the boxes that are sent together.
for="name" :: Joins this label to the box whose id is name.
<input id="name" :: The box. Its id matches the label.
name="name" :: The name used when the answer is sent. Without it, the answer isn't sent at all.
type="text" :: What kind of box. Text is for any short writing.
placeholder="Sam" :: A pale example inside the box. It goes away when you type. It doesn't replace a label.
@play
Click the words "Your name" in the preview. The cursor jumps into the box.
@quiz
A label has for="city". What must the input have?
* id="city"
- for="city"
- type="city"
? The label's \`for\` must match the input's \`id\`.
@do
Make a form with a labelled box that asks for a favourite food.
@start
<form>

</form>
@hint
You need a \`<label for="food">\` and an \`<input id="food">\`.
@hint
Give the input \`name="food"\` and \`type="text"\` as well.
@answer
<form>
  <label for="food">Favourite food</label>
  <input id="food" name="food" type="text">
</form>
@check
$('form input') :: Put an \`<input>\` inside the form
$('form label') && $text('label') :: Add a \`<label>\` with words
$('input').id && $('label').htmlFor === $('input').id :: Make the label's \`for\` match the input's \`id\`
$('input').name :: Give the input a \`name\`
=== lesson | h-types | Kinds of boxes | The type decides what a box accepts.
@like
A coin slot takes coins. A letter box takes letters. The shape of the hole tells you what fits.
@teach
Change the \`type\` and the browser helps you. \`email\` checks for an @ sign. \`number\` allows only numbers. \`date\` opens a calendar. \`password\` hides what you type.

On a phone, the type also changes the keyboard. An email box shows the @ key.

\`min\` and \`max\` set the smallest and biggest number you accept.
@code
<form>
  <label for="mail">Email</label>
  <input id="mail" name="mail" type="email">
  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="1" max="120">
  <label for="day">Birthday</label>
  <input id="day" name="day" type="date">
</form>
@parts
type="email" :: The browser checks that the text looks like an email address.
type="number" :: Only numbers. It also shows small up and down arrows.
min="1" :: The smallest number allowed.
max="120" :: The biggest number allowed.
type="date" :: Opens a calendar to pick a day.
@play
Change one type to \`password\`, \`color\` or \`range\` and see what you get.
@quiz
Which type hides the letters while you type?
* password
- hidden-text
- text
? \`type="password"\` shows dots so nobody can read over your shoulder.
@do
Make a sign-up form with two labelled boxes: an email box and a password box.
@start
<form>

</form>
@hint
Each box needs its own label. The \`for\` and \`id\` must match.
@hint
Use \`type="email"\` for one and \`type="password"\` for the other.
@answer
<form>
  <label for="e">Email</label>
  <input id="e" name="email" type="email">
  <label for="p">Password</label>
  <input id="p" name="password" type="password">
</form>
@check
$('input[type=email]') :: Add a box with \`type="email"\`
$('input[type=password]') :: Add a box with \`type="password"\`
$$('input').every(i => i.labels.length) :: Give every box a label
=== lesson | h-button | Buttons and must-fill boxes | A button sends the form, and the browser can check it first.
@like
At a post office, the clerk checks that you wrote the address before taking your letter.
@teach
\`<button type="submit">\` sends the form. Submit is another word for "hand in".

Add the word \`required\` to a box that must be filled in. If it is empty, the browser stops and tells the visitor.

\`required\` has no value. Just the word is enough. These are called **yes or no attributes**.
@code
<form>
  <label for="nick">Nickname</label>
  <input id="nick" name="nick" required minlength="3">
  <button type="submit">Join</button>
</form>
@parts
required :: This box can't be empty. No equals sign is needed.
minlength="3" :: The answer must have at least 3 letters.
<button type="submit">Join</button> :: Sends the form. The words say what will happen.
@play
Press Join in the preview while the box is empty. The browser stops you.
@quiz
What does required do?
* Stops the form from being sent while the box is empty
- Fills in the box for you
- Makes the box red
? The browser checks the box when you press the button, and shows a message if it is empty.
@do
Finish this form. Make the message box required, and add a button that says Send.
@start
<form>
  <label for="msg">Message</label>
  <input id="msg" name="msg">
</form>
@hint
Add the word \`required\` inside the \`<input>\` tag, before the \`>\`.
@hint
Add \`<button type="submit">Send</button>\` before \`</form>\`.
@answer
<form>
  <label for="msg">Message</label>
  <input id="msg" name="msg" required>
  <button type="submit">Send</button>
</form>
@check
$('#msg').required :: Make the box \`required\`
$('form button')?.type === 'submit' :: Add a submit button inside the form
/^send$/i.test($text('button')) :: The button should say Send
=== mix | h-m4 | Pizza order | Build a form that checks itself.
@do
Make an order form with three labelled boxes: a name that must be filled in, an email, and how many pizzas (a number from 1 to 10). Add a button.
@start
<form>

</form>
@hint
Three pairs of \`<label>\` and \`<input>\`, then one \`<button>\`.
@hint
The pizza box is \`type="number" min="1" max="10"\`.
@answer
<form>
  <label for="n">Name</label>
  <input id="n" name="name" required>
  <label for="e">Email</label>
  <input id="e" name="email" type="email">
  <label for="c">How many?</label>
  <input id="c" name="count" type="number" min="1" max="10">
  <button type="submit">Order</button>
</form>
@check
$('input[required]') :: Make the name box \`required\`
$('input[type=email]') :: Add an email box
$('input[type=number]')?.min === '1' && $('input[type=number]').max === '10' :: Add a number box from 1 to 10
$$('input').length >= 3 && $$('input').every(i => i.labels.length) :: Give every box a label
$('form button') :: Add a button
=== lesson | h-choices | Choosing | Tick boxes, round buttons and menus let people choose.
@like
On an ice cream form you can tick many toppings, but you choose only one cone size.
@teach
\`type="checkbox"\` is a tick box. People can tick none, one or many.

\`type="radio"\` is a round button. People can choose **one** from a group. Buttons are in the same group when they have the same \`name\`.

\`value\` is the answer that is sent. For choices, you can put the input **inside** its label. Then you don't need \`for\` and \`id\`.
@code
<form>
  <label><input type="checkbox" name="nuts"> Add nuts</label>
  <label><input type="radio" name="size" value="s"> Small</label>
  <label><input type="radio" name="size" value="l"> Large</label>
</form>
@parts
<label><input type="checkbox" name="nuts"> Add nuts</label> :: The box is inside its label, so they are joined already.
type="radio" :: A round button. Only one in its group can be on.
name="size" :: The group name. Both radio buttons have it, so choosing one turns the other off.
value="s" :: The answer that is sent when Small is chosen.
@play
Change one radio's name to something else. Now you can choose both, which is wrong!
@quiz
How does the browser know that radio buttons belong together?
* They have the same name
- They are next to each other
- They have the same value
? Same name means same group. Each one still has a different value.
@do
Ask "Tea or coffee?" with two radio buttons in one group. Then add one tick box for sugar.
@start
<form>

</form>
@hint
Give both radio buttons \`name="drink"\`, with a different \`value\` for each.
@hint
Put every input inside a \`<label>\` with its words.
@answer
<form>
  <label><input type="radio" name="drink" value="tea"> Tea</label>
  <label><input type="radio" name="drink" value="coffee"> Coffee</label>
  <label><input type="checkbox" name="sugar"> Sugar</label>
</form>
@check
$$('input[type=radio]').length >= 2 :: Add two radio buttons
$$('input[type=radio]').every(r => r.name && r.name === $('input[type=radio]').name) :: Give both the same \`name\`
new Set($$('input[type=radio]').map(r => r.getAttribute('value'))).size >= 2 :: Give each a different \`value\`
$('input[type=checkbox]') :: Add a tick box
$$('input').every(i => i.labels.length) :: Give every choice a label
=== lesson | h-select | Menus and big text boxes | A select is a drop-down menu. A textarea is a box for long writing.
@like
A drop-down menu is like a drawer. It stays closed and small until you need it.
@teach
\`<select>\` makes the menu. Each choice in it is an \`<option>\`. The first option is chosen at the start.

\`<textarea>\` is a box with many lines. Unlike \`<input>\`, it **does** need a closing tag. \`rows\` sets how many lines tall it is.

Use radio buttons for 2 to 4 choices, and a menu for more.
@code
<form>
  <label for="country">Country</label>
  <select id="country" name="country">
    <option value="">Choose one</option>
    <option value="jp">Japan</option>
    <option value="np">Nepal</option>
  </select>
  <label for="story">Your story</label>
  <textarea id="story" name="story" rows="4"></textarea>
</form>
@parts
<select id="country" name="country"> :: The menu. The id joins it to its label.
<option value="">Choose one</option> :: The first line, with an empty value. It means nothing is chosen yet.
<option value="jp">Japan</option> :: People see Japan. The form sends jp.
<textarea id="story" name="story" rows="4"></textarea> :: A box 4 lines tall. The closing tag is needed even when it is empty.
@play
Add your own country to the menu.
@quiz
Which tag needs a closing tag?
* <textarea>
- <input>
- <br>
? \`<textarea>\` can have text inside it, so it must be closed.
@do
Make a feedback form: a labelled menu with at least three choices, and a labelled big text box.
@start
<form>

</form>
@hint
The menu is a \`<select>\` with three \`<option>\` inside.
@hint
Both need an \`id\`, and a label with a matching \`for\`.
@answer
<form>
  <label for="rate">How was it?</label>
  <select id="rate" name="rate">
    <option value="3">Great</option>
    <option value="2">Fine</option>
    <option value="1">Bad</option>
  </select>
  <label for="why">Tell us why</label>
  <textarea id="why" name="why" rows="5"></textarea>
</form>
@check
$$('select option').length >= 3 :: Make a \`<select>\` with three options
$('select').labels.length :: Give the menu a label
$('textarea') && $('textarea').labels.length :: Add a \`<textarea>\` with a label
=== lesson | h-fieldset | Group questions | A fieldset puts a frame and a title around questions that belong together.
@like
A school form has parts with a box around them: "About the student", "About the parents".
@teach
\`<fieldset>\` is the frame. \`<legend>\` is its title. It comes first inside the frame.

This matters most for radio buttons. Without a legend, a screen reader says "Yes" and "No", but not the question!

\`disabled\` on a fieldset switches off everything in it.
@code
<form>
  <fieldset>
    <legend>Do you eat meat?</legend>
    <label><input type="radio" name="meat" value="y"> Yes</label>
    <label><input type="radio" name="meat" value="n"> No</label>
  </fieldset>
</form>
@parts
<fieldset> :: The frame around one group of questions.
<legend>Do you eat meat?</legend> :: The title of the group. For radio buttons, it is the question.
@play
Add the word \`disabled\` inside the \`<fieldset>\` tag. Nothing can be clicked now.
@quiz
What is a legend?
* The title of a fieldset
- A famous form
- A list of all inputs
? The legend tells people what the whole group is about.
@do
Make a group called "Contact me by" with two radio buttons: Phone and Email.
@start
<form>

</form>
@hint
Start with \`<fieldset>\`, then \`<legend>Contact me by</legend>\`.
@hint
Both radio buttons share one \`name\`, such as \`by\`.
@answer
<form>
  <fieldset>
    <legend>Contact me by</legend>
    <label><input type="radio" name="by" value="phone"> Phone</label>
    <label><input type="radio" name="by" value="email"> Email</label>
  </fieldset>
</form>
@check
$('form fieldset') :: Use a \`<fieldset>\`
/contact me by/i.test($text('fieldset > legend')) :: Add a \`<legend>\` that says Contact me by
$$('fieldset input[type=radio]').length === 2 :: Put two radio buttons inside
$$('input').every(r => r.name && r.name === $('input').name && r.labels.length) :: Give them the same \`name\`, and a label each
=== project | h-p4 | Project: an event sign-up | A complete form that people could really use.
@do
Build a sign-up form for an event. It needs: a name and an email (both must be filled in), a menu to choose the day, a group with a legend and at least two radio buttons, a tick box to agree to the rules, a big text box, and a button. Every box needs a label.
@start
<h1></h1>
<form>

</form>
@hint
Do one question at a time, and press Run after each.
@hint
The day is a \`<select>\`. The group is a \`<fieldset>\` with a \`<legend>\`.
@hint
The tick box can be required too: \`<input type="checkbox" name="ok" required>\`.
@answer
<h1>Summer picnic</h1>
<form>
  <label for="n">Name</label>
  <input id="n" name="name" required>
  <label for="e">Email</label>
  <input id="e" name="email" type="email" required>
  <label for="d">Day</label>
  <select id="d" name="day">
    <option>Saturday</option>
    <option>Sunday</option>
  </select>
  <fieldset>
    <legend>Food</legend>
    <label><input type="radio" name="food" value="veg"> Vegetarian</label>
    <label><input type="radio" name="food" value="meat"> Meat</label>
  </fieldset>
  <label for="x">Anything else?</label>
  <textarea id="x" name="extra"></textarea>
  <label><input type="checkbox" name="ok" required> I agree to the rules</label>
  <button type="submit">Sign me up</button>
</form>
@check
$('input[type=email][required]') && $$('input[required]').length >= 2 :: Make the name and email \`required\`
$$('select option').length >= 2 :: Add a menu of days
$('fieldset legend') && $$('fieldset input[type=radio]').length >= 2 :: Add a fieldset with a legend and two radio buttons
$('input[type=checkbox]') :: Add a tick box for the rules
$('textarea') :: Add a big text box
$$('input,select,textarea').every(i => i.labels.length) :: Give every box a label
$('form button') :: Add a button
=== world | Expert HTML | Make pages that everyone can use and find
=== lesson | h-meta | Facts for search and phones | Meta tags tell search engines and phones about your page.
@like
A book has a short text on the back cover. You read it to decide if you want the book. Search engines show a text like that too.
@teach
\`<meta>\` tags go in the \`<head>\`. Nobody sees them on the page, but programs read them.

\`description\` is the short text under your page's name in search results. Keep it to one or two sentences.

\`viewport\` makes the page fit a phone. Without it, phones show a tiny version of the desktop page. **Every page needs it.**
@code
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Easy soup recipes for busy people.">
    <title>Soup Time</title>
  </head>
  <body><h1>Soup Time</h1></body>
</html>
@parts
name="viewport" :: This fact is about the screen.
width=device-width :: Make the page as wide as the device it is on.
initial-scale=1 :: Start at normal size, not zoomed in or out.
name="description" :: This fact is a short text about the page.
content="Easy soup recipes for busy people." :: The text that can show in search results.
@play
Write a better description for this page. Would it make you click?
@quiz
A page looks tiny on phones. What is probably missing?
* The viewport meta tag
- The description
- A bigger heading
? The viewport tag tells phones to use their real width.
@do
Add the two missing meta tags to this page: \`viewport\` and \`description\`.
@start
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dog Walkers</title>
  </head>
  <body><h1>Dog Walkers</h1></body>
</html>
@hint
Both go in the head. Both have a \`name\` and a \`content\`.
@hint
The viewport content is \`width=device-width, initial-scale=1\`.
@answer
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="We walk your dog while you work.">
    <title>Dog Walkers</title>
  </head>
  <body><h1>Dog Walkers</h1></body>
</html>
@check
/width=device-width/.test($('meta[name=viewport]')?.content) :: Add a \`viewport\` tag with \`width=device-width\`
$('meta[name=description]')?.content.trim().length > 10 :: Add a \`description\` with a real sentence
document.title :: Keep the title
=== lesson | h-aria | Pages for everyone | Small additions help people who use a screen reader or a keyboard.
@like
A ramp next to the stairs helps people in wheelchairs. It also helps people with prams and heavy bags.
@teach
A **screen reader** is a program that reads pages aloud for people who can't see them. The right tags do most of the work.

Sometimes a button only has a picture or a sign in it, such as ×. Give it a name with \`aria-label\`.

Use \`alt=""\` (empty) when a picture is only decoration, so screen readers skip it. And use a real \`<button>\` for actions, because a \`<div>\` can't be reached with the keyboard.
@code
<button aria-label="Close the window">×</button>
<img src="cake.svg" alt="" width="80">
<nav aria-label="Main menu">
  <a href="#home">Home</a>
</nav>
@parts
aria-label="Close the window" :: The name a screen reader says. Without it, it would say "times" or nothing.
× :: What people see.
alt="" :: Empty on purpose. It means "this picture is only decoration, skip it".
<nav aria-label="Main menu"> :: Names this menu, which helps when a page has more than one.
@play
Press the Tab key in the preview. The button and the link can both be reached.
@quiz
Why not make a button out of a <div>?
* Keyboard users can't reach it and screen readers don't call it a button
- A div can't have words in it
- A div is always blue
? A real \`<button>\` works with a mouse, keyboard, touch and screen reader for free.
@do
Fix this page. Make the fake button real, give it a name for screen readers, and give the cat picture alt text.
@start
<div>🔍</div>
<img src="cat.svg" width="100">
@hint
Change \`<div>\` to \`<button>\`, and the closing tag too.
@hint
Add \`aria-label="Search"\` to the button.
@answer
<button aria-label="Search">🔍</button>
<img src="cat.svg" alt="An orange cat" width="100">
@check
$('button') && !$('div') :: Change the \`<div>\` to a \`<button>\`
$('button').getAttribute('aria-label')?.trim() :: Name the button with \`aria-label\`
$('img').alt.trim() :: Give the picture \`alt\` text
=== lesson | h-details | Open and close | Details hides extra text until someone wants it.
@like
A pop-up card looks flat until you open it. The surprise is inside.
@teach
\`<details>\` is a box that opens and closes. \`<summary>\` is the part that always shows. Click it to open the rest.

It works without any other code. It is perfect for questions and answers.

Add \`open\` if it should start open.
@code
<details>
  <summary>Do you deliver?</summary>
  <p>Yes, every day until 8 pm.</p>
</details>
<details open>
  <summary>Can I pay by card?</summary>
  <p>Yes, all cards work.</p>
</details>
@parts
<details> :: The box that opens and closes.
<summary>Do you deliver?</summary> :: Always visible. Clicking it opens the box.
<p>Yes, every day until 8 pm.</p> :: Hidden until the box is open.
<details open> :: This one starts open.
@play
Click the questions in the preview. Then add a third question.
@quiz
Which part of a <details> box always shows?
* The <summary>
- The first <p>
- Nothing
? The summary is the handle that people click.
@do
Make a small help page with **three** questions that open and close. The first one should start open.
@start
<h1>Questions</h1>
@hint
Each question is a \`<details>\` with a \`<summary>\` and a \`<p>\`.
@hint
Add the word \`open\` to the first \`<details>\` only.
@answer
<h1>Questions</h1>
<details open>
  <summary>Where are you?</summary>
  <p>Next to the station.</p>
</details>
<details>
  <summary>Are dogs welcome?</summary>
  <p>Yes!</p>
</details>
<details>
  <summary>Do you have wifi?</summary>
  <p>Yes, it is free.</p>
</details>
@check
$$('details').length >= 3 :: Make three \`<details>\` boxes
$$('details').every(d => d.querySelector('summary')?.textContent.trim() && d.querySelector('p')) :: Give each one a \`<summary>\` and a \`<p>\`
$$('details').findIndex(d => d.open) === 0 && $$('details[open]').length === 1 :: Only the first one starts \`open\`
=== mix | h-m5 | Fix the broken page | Find what is wrong and repair it.
@do
This page has five problems: it has no language, no viewport tag, two main titles, a picture without alt text, and a box without a label. Fix them all.
@start
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Cat Hotel</title>
  </head>
  <body>
    <h1>Cat Hotel</h1>
    <img src="cat.svg" width="200">
    <h1>Book a room</h1>
    <form>
      Cat name
      <input id="cat" name="cat">
      <button>Book</button>
    </form>
  </body>
</html>
@hint
The language goes in the \`<html>\` tag: \`lang="en"\`.
@hint
The second \`<h1>\` should be an \`<h2>\`. Change its closing tag too.
@hint
Wrap "Cat name" in \`<label for="cat">\`.
@answer
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Cat Hotel</title>
  </head>
  <body>
    <h1>Cat Hotel</h1>
    <img src="cat.svg" alt="A happy orange cat" width="200">
    <h2>Book a room</h2>
    <form>
      <label for="cat">Cat name</label>
      <input id="cat" name="cat">
      <button>Book</button>
    </form>
  </body>
</html>
@check
document.documentElement.lang :: Say which language the page is in
/width=device-width/.test($('meta[name=viewport]')?.content) :: Add the viewport tag
$$('h1').length === 1 && $('h2') :: Keep one \`<h1>\` and make the other an \`<h2>\`
$('img').alt.trim() :: Describe the picture
$('#cat').labels.length :: Give the box a label
=== lesson | h-media | Sound and video | HTML can play sound and video without extra programs.
@like
A DVD player has buttons on the front. The disc goes inside. \`<video>\` is the player and \`<source>\` is the disc.
@teach
\`<video>\` and \`<audio>\` work the same way. Add \`controls\` to show the play button. Without it, nobody can press play!

\`<source>\` says which file to play. You can list more than one, and the browser plays the first one it understands.

\`<track>\` adds subtitles. \`poster\` is the picture shown before the video starts. Please don't make sound play by itself, because people hate that.

The files below don't exist here, so the player stays empty. The code is still right.
@code
<video controls width="320" poster="mountain.svg">
  <source src="trip.mp4" type="video/mp4">
  <track kind="captions" src="trip.vtt" srclang="en" label="English">
  Sorry, your browser can't play this.
</video>
@parts
controls :: Shows the play, pause and sound buttons.
poster="mountain.svg" :: The picture you see before the video starts.
<source src="trip.mp4" type="video/mp4"> :: The video file, and what kind of file it is.
<track kind="captions" :: Subtitles, for people who can't hear or have the sound off.
Sorry, your browser can't play this. :: Only shows in very old browsers that don't know the video tag.
@play
Remove \`controls\` and press Run. The play button is gone.
@quiz
What happens if you forget controls?
* People can't press play
- The video is louder
- The video plays backwards
? \`controls\` shows the buttons. Without it there is only a picture.
@do
Add a sound player for the file \`song.mp3\`, with buttons. Use \`<audio>\` and \`<source>\`. The type is \`audio/mpeg\`.
@start

@hint
\`<audio>\` works just like \`<video>\`, but has no width or poster.
@hint
Put \`<source src="song.mp3" type="audio/mpeg">\` inside it.
@answer
<audio controls>
  <source src="song.mp3" type="audio/mpeg">
</audio>
@check
$('audio')?.controls :: Make an \`<audio>\` player with \`controls\`
$('audio source')?.getAttribute('src') === 'song.mp3' :: Add a \`<source>\` for \`song.mp3\`
$('audio source').type === 'audio/mpeg' :: Set its type to \`audio/mpeg\`
=== lesson | h-pictures | Fast pictures | Send small pictures to small screens and load them only when needed.
@like
You wouldn't carry a wall poster home if you only need a stamp. Phones shouldn't download giant pictures either.
@teach
Pictures are often the slowest part of a page. Three small things help a lot.

\`loading="lazy"\` waits to load a picture until you scroll near it. Use it for pictures lower down the page, but not at the top.

\`width\` and \`height\` let the browser save the space early, so the page doesn't jump around.

\`<picture>\` lets you offer different files. The browser takes the first \`<source>\` that fits.
@code
<picture>
  <source media="(max-width: 600px)" srcset="cat.svg">
  <img src="mountain.svg" alt="My holiday" width="300" height="200" loading="lazy">
</picture>
@parts
<picture> :: A holder with choices. The browser picks one.
media="(max-width: 600px)" :: Use this choice when the screen is 600 pixels wide or less.
srcset="cat.svg" :: The file for this choice.
<img src="mountain.svg" :: The normal picture. It is always needed, and always last.
width="300" height="200" :: Saves the right space before the picture arrives.
loading="lazy" :: Wait until the visitor scrolls near it.
@play
Change 600 to 100. On your screen the other picture may show now.
@quiz
Which picture should not use loading="lazy"?
* The big one at the top of the page
- One near the bottom
- One in the footer
? Visitors see the top at once, so that picture should load straight away.
@do
Make this picture faster. Give it a width of 300, a height of 200, and lazy loading.
@start
<p>Scroll down for my cake.</p>
<img src="cake.svg" alt="A cake with a candle">
@hint
Add three attributes inside the \`<img>\` tag.
@hint
They are \`width="300"\`, \`height="200"\` and \`loading="lazy"\`.
@answer
<p>Scroll down for my cake.</p>
<img src="cake.svg" alt="A cake with a candle" width="300" height="200" loading="lazy">
@check
$('img').getAttribute('width') === '300' && $('img').getAttribute('height') === '200' :: Set the width to 300 and the height to 200
$('img').getAttribute('loading') === 'lazy' :: Add \`loading="lazy"\`
$('img').alt :: Keep the alt text
=== lesson | h-data | Hidden notes for code | Data attributes store extra facts on a tag.
@like
A price sticker has numbers for you and a barcode for the machine. The barcode means nothing to you, but the till can read it.
@teach
You can make your own attributes. Their names must start with \`data-\`. The browser does nothing with them, but JavaScript and CSS can read them.

\`<template>\` holds HTML that doesn't show at all. JavaScript can copy it as many times as it needs.

\`<time>\` writes a date for people, with a version that computers can read in \`datetime\`.

This is the last step before you add JavaScript, which makes pages move and react.
@code
<button data-product="tea" data-price="3">Buy tea</button>
<p>Opens on <time datetime="2027-01-15">15 January</time></p>
<template id="row">
  <li>New item</li>
</template>
@parts
data-product="tea" :: Your own fact, stored on the button. JavaScript can read it.
data-price="3" :: Another fact. You can have as many as you like.
<time datetime="2027-01-15"> :: The date for computers: year, month, day.
15 January :: The date for people.
<template id="row"> :: Hidden HTML that waits for JavaScript to copy it.
@play
Take the \`<li>\` out of the template and press Run. Now it shows.
@quiz
Which one is a correct attribute of your own?
* data-color="red"
- mycolor="red"
- color-data="red"
? Your own attributes always start with \`data-\`.
@do
Make a list of two films. Give each \`<li>\` a \`data-year\`. Then write today's date in a \`<time>\` tag with a \`datetime\`.
@start

@hint
One film looks like \`<li data-year="1999">The Matrix</li>\`.
@hint
The date for computers is written like \`2026-12-22\`.
@answer
<ul>
  <li data-year="1999">The Matrix</li>
  <li data-year="2016">Your Name</li>
</ul>
<p>Written on <time datetime="2026-12-22">22 December</time></p>
@check
$$('li').length >= 2 && $$('li').every(l => /^\\d{4}$/.test(l.dataset.year)) :: Give two \`<li>\` a \`data-year\` with four numbers
/^\\d{4}-\\d{2}-\\d{2}/.test($('time')?.getAttribute('datetime')) :: Add a \`<time>\` with a \`datetime\` like \`2026-12-22\`
$text('time') :: Write the date for people inside the tag
=== project | h-p5 | Final project: a small business site | Put all your HTML together in one professional page.
@do
Build a complete page for a business you make up. It needs: the full skeleton with a language, title, viewport and description, a header with a named nav, a main with at least three sections, a figure with a caption, a table or list of prices, three questions that open and close, a contact form with labels and a required box, and a footer.
@start
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">

  </head>
  <body>

  </body>
</html>
@hint
Work from top to bottom. Finish the head, then the header, then one section at a time.
@hint
Section ideas: About (with the figure), Prices (with a table or list), Questions (with \`<details>\`), Contact (with the form).
@hint
Look back at your old projects. Copying your own code is what real developers do.
@answer
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Fresh cakes baked every morning in the old town.">
    <title>Old Town Cakes</title>
  </head>
  <body>
    <header>
      <h1>Old Town Cakes</h1>
      <nav aria-label="Main menu"><a href="#prices">Prices</a> <a href="#contact">Contact</a></nav>
    </header>
    <main>
      <section id="about">
        <h2>About</h2>
        <figure>
          <img src="cake.svg" alt="A white cake with a candle" width="300" height="200">
          <figcaption>Our most loved cake.</figcaption>
        </figure>
      </section>
      <section id="prices">
        <h2>Prices</h2>
        <table>
          <tr><th>Cake</th><th>Price</th></tr>
          <tr><td>Small</td><td>12</td></tr>
          <tr><td>Large</td><td>20</td></tr>
        </table>
      </section>
      <section id="questions">
        <h2>Questions</h2>
        <details><summary>Do you deliver?</summary><p>Yes.</p></details>
        <details><summary>Any without nuts?</summary><p>Most of them.</p></details>
        <details><summary>When are you open?</summary><p>8 to 6.</p></details>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <form>
          <label for="m">Your email</label>
          <input id="m" name="email" type="email" required>
          <button type="submit">Send</button>
        </form>
      </section>
    </main>
    <footer><p>&copy; Old Town Cakes</p></footer>
  </body>
</html>
@check
document.documentElement.lang && document.title.trim() :: Set the language and the title
$('meta[name=viewport]') && $('meta[name=description]')?.content.trim() :: Add the viewport and description
$('header nav[aria-label] a') :: Put a nav with an \`aria-label\` in the header
$$('main section').length >= 3 :: Put three sections in main
$('figure img[alt]') && $text('figcaption') :: Add a figure with alt text and a caption
$$('table td, main ul li, main ol li').length >= 2 :: Show prices in a table or list
$$('details summary').length >= 3 :: Add three questions with \`<details>\`
$('form [required]') && $$('form input, form textarea, form select').every(i => i.labels.length) :: Add a form with labels and a required box
$('footer') :: Finish with a footer
`;export{e as default};