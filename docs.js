/* PocketRPN documentation - the Help chapters and the About copy.
   Plain text; the app renders it. Edit this file, not index.html.

   Loaded by a plain <script src> tag rather than fetched, because that is the
   only way a page opened straight from disk (file://) can read a second file:
   fetch() and XHR are blocked there by every engine's own-origin policy, while
   a classic script loads exactly as decimal.min.js does. That single reason is
   what decides this file's shape - the text has to sit inside a JavaScript
   string - and it is why the extension is .js and not .md.

   The wrapper is String.raw`...`, which leaves backslashes alone, so prose can
   mention keys like \ or n\drop without escaping them. Two sequences are still
   JavaScript syntax and must never appear in the copy: a backtick, which would
   end the string, and dollar-brace, which would start a substitution. Either one
   is a parse error that empties every help page, so gjs tools/docs-test.js checks
   for both by name and stops there with the hint if the file will not parse.

   Markup the app understands (rules and rationale at md() in app.js):

     blank line          new paragraph
     ## Heading          section heading
     (there are no lists - a markdown '*' or '-' bullet prints as that character,
      and since blocks split on blank lines a whole list collapses into one
      paragraph of asterisks; use '**Label:** prose<br>' lines instead)
     **text**            bold - key names and literals
     _x_                 italic - variables (needs whitespace/punctuation before)
     [Help](#h_sto)      jump to another chapter; ids are the @names below
     [text](https://..)  external link, opened in a new tab
     <br>                line break inside a paragraph
     <sup> <sub> <b> <i> raw, for what the above cannot say (x<sup>y</sup>)
     [@web:text]         read only on the desktop landing page; dropped from the LCD Menu
     [@app:text]         read only in the LCD Menu; dropped from the landing page

   The two channel tags exist because one file now feeds two readers - the
   calculator's own screen, and the web page built around it (buildLanding()
   in app.js). Their rules are deliberately minimal (see docChannel() in
   app.js): only 'web' and 'app' are tags, so every other '[' - a markdown
   link above all - passes through exactly as typed; a body ends at the
   first unescaped ']', where backslash quotes a bracket (\] and \[) and is
   consumed; there is no nesting; an unclosed marker stays as typed rather
   than swallowing the rest of the chapter. Keep a marker inside one
   paragraph - dropping a body that spans a blank line would merge the
   paragraphs around it. A surviving body still gets full markup, so
   [@web:**Install** it](https://..) works as expected.

   HTML entities work as-is (&rarr; &times; &nbsp;). Any other tag is escaped and
   reads as the text typed. '@name' alone on a line opens a document; the name is
   the MENU_TREE key and what links point at, so renaming one moves a chapter.

   Rewriting this copy needs nothing else of you: run gjs tools/docs-test.js after
   editing and it checks structure, links and markup against whatever the text now
   says - the two parse killers above by name, every chapter MENU_TREE asks for,
   every (#id) link, bullets and tables, stray tags, and unclosed or multi-paragraph
   channel markers. It deliberately does not compare the wording to a stored
   snapshot: copy is meant to be reworded, and a test that fails on prose teaches
   people to delete the test. tools/docs-entities.py covers what gjs cannot (the
   HTML5 entity table), and tools/validate_docs.py renders every chapter in
   headless Firefox if you want to see the pages rather than trust the rules.
*/
var RPN_DOCS = String.raw`
@about
## PocketRPN

PocketRPN is a precision scientific calculator designed for phones, desktops, and tablets, drawing inspiration from the legendary RPN machines of the late 20th century. [@web: The fully functional calculator is embedded to the side, all operations run local in your browser.] Operating entirely offline, the engine maintains an internal precision of 40 digits (expandable to 64) and presents 15 on the display.

The keypad interface consists of a set of base functions, with inverse functions exposed via **Inv**, and related functions in that family exposed by **Fn** with their inverse functions accessed by **Fn** + **Inv** as a general layout rule. This makes it easy to find the function you are looking for. The stack manipulation suite includes the classic RPN standards alongside advanced tools like n pick, rot&darr;, n roll&darr;, nip, and depth, bridging the gap between traditional calculators and the logic of Forth and PostScript.

## The RPN Paradigm

Reverse Polish Notation (RPN) allows you to enter values in the order they are read, followed by the operation to be performed. Because each operator consumes its required values and immediately pushes the result back onto the stack, complex calculations flow naturally without the need for parentheses or an equals key.

While the values follow their reading order, the operators are applied based on the logic of the calculation. For example, in the expression **2 + 3 / 8**, the division must occur before the addition. Consequently, the input sequence is **2 ENTER 3 ENTER 8 / +**, resulting in **2.375**. In cases where the reading order and the order of application align, such as **1 / 2 + 8**, the sequence simply follows the line: **1 ENTER 2 / 8 +**, yielding **8.5**.

For those who prefer traditional input, the instrument also supports an **Algebraic entry mode**. In this mode, the entry line accepts standard mathematical expressions, handling operator precedence automatically. [@web: For a detailed exploration of the stack, Algebraic mode, and the built-in libraries, navigate to **Menu** &rarr; **Help**.]
@h_navigate
All operational feedback and results are centralized in the LCD at the top of the instrument. This display consists of three primary regions: the status annunciator, a scrollable stack with position 0 situated nearest the entry line, and the entry/edit line at the bottom. To ensure an uninterrupted workflow, the interface is designed without pop-ups or modal windows; should a key be pressed that cannot be executed in the current state, the machine refuses the input and the **ERR** annunciator flashes.

## The Status Annunciator

The top line of the display provides critical state information via a series of indicators. Each bed carries its own set of lamps: the scientific strip holds the angular unit (**DEG** or **RAD**) used by trigonometric functions, the notation style (**SCI** or **ENG**), the numeric format (**DEC**, **FRA**, or **MIX** for the [fraction view](#h_frac)) and the entry-mode lamp, while the programmer strip holds the word width, the bit-cursor readout and the overflow lamp. In each pair exactly one indicator remains lit to signal the active setting; the paired words run together on the strip, because only one of each pair can ever light. The entry-mode lamp is ONE shared slot whose word names the mode &mdash; **ALG** ([algebraic](#h_alg)) or **CMD** ([command line](#h_cmd)) &mdash; lit only while that mode is live and dark during standard RPN operation. The overflow lamp is **OVF** in the glass's accent orange: a wrap is a status, not a refusal, and red belongs to **ERR** alone.

## Mode Selection

The **Fn** and **Inv** keys act as shift-locks to expand the keypad's capabilities. Activating **Fn** selects a related function and tints the corresponding key purple; **Inv** selects an inverse or reciprocal and activates a red backlit glow at the key's edge. Both modes are indicated by a small green LED dot when armed. These keys can be used in combination to access a fourth layer of operations.

## Numeric Entry and Editing

Inputs appear in the entry line as they are keyed. The cursor may be navigated using the **&larr;** and **&rarr;** keys, which support key repeat when held, while **⌫** deletes to the left and **&plusmn;** toggles the sign of the value. Tapping the entry line allows you to position the cursor directly; dragging the cursor or using a mouse wheel enables side-scrolling for long numbers. While the cursor may move off-screen during a scroll, any subsequent cursor movement will automatically scroll the number to ensure the cursor is visible.

The **C** key clears the entry line. When modified by **Fn**, this becomes the **AC** (All Clear) command, which flushes the stack as well. Neither operation affects stored registers or system preferences.

## External Data Interface

The instrument provides several methods for extracting and importing data. Tapping a number in the stack copies its displayed value, including the exponent, which is then confirmed via **CPY**. Tapping the level number to the left of a row copies the full internal precision of the value; this is confirmed via **FULL** and **CPY**. To copy the current entry line—or the top of the stack if the line is empty—use the small box beneath the level numbers or the **Ctrl-C** peripheral command.

To import data, tap and hold in the entry line to paste a value, or use **Ctrl-V**. The engine filters the input to accept only digits, signs, and decimal points, ensuring that values like **-1.5e-3** are imported cleanly. Copying and pasting are read-only operations and do not alter the existing stack or entry line.

## Display Scaling and Navigation

The LCD supports dynamic scaling via pinch-to-zoom gestures, allowing you to cycle between 3 and 9 visible stack rows. As the row count increases or decreases, the font size scales down or up to fit. On desktop systems, **Ctrl + wheel** performs the same scaling, while the plain wheel scrolls through the stack history. The same two gestures work while the Menu is open, where they zoom the menu's own text (seventeen down to six body lines); the menu's text size is remembered across launches and never changes the stack behind it. A window offers only the sizes it can render distinctly - on a glass too small for the smallest size (or too large for the largest), that size is simply not offered, so every notch either changes the text or does nothing, with no invisible steps to scroll back through.

## Precision and Notation

By default, the engine computes with 40 digits of internal precision and displays 15, though both are adjustable under **Preferences** (display: 1–30; internal: 8–64). Adjustments to precision affect new calculations; values already residing on the stack retain the precision they possessed at the time of their computation.

Numeric display remains in plain format until it reaches the thresholds defined in **Preferences**: the *Large &rarr; sci at* limit (default 15 integer digits) or the *Small &rarr; sci at* limit (default 5 leading zeros). For instance, 0.00052 remains plain, whereas 0.0000001 is rendered as **1e-7**. **Engineering** notation follows these same thresholds but restricts exponents to multiples of three.

To avoid stack overflow in the display, numbers that exceed the row width are rendered with fewer significant digits. These digits become visible again when zooming out to a larger font size (lower row count). On desktop, resizing the application window will also increase the LCD width, allowing more digits to be displayed.

## Error Handling

When an invalid operation is attempted—such as calculating the square root of a negative number or calling an operator with an insufficient stack—the **ERR** indicator flashes briefly. To preserve the integrity of your work, the machine makes no changes to the stack, and any partially typed number is returned to the entry line.
@h_stack
At the heart of the instrument is the stack: a memory structure that stores working numbers in a Last-In, First-Out (LIFO) sequence. Values are pushed onto the active end—known as the **top**—and popped off from that same end. Because the operators always target the top of the stack, there is no need for parentheses or an equals key; the sequence of entry defines the calculation.

## Reading the Stack

To align the logic of the stack with the flow of input, the **top** (position 0) is situated directly above the entry line. As new values are added, they occupy position 0, and existing values are shifted upward to positions 1, 2, and so on. 

When a value is popped from the top, the remaining numbers "drop" one slot closer to the entry line: what was position 1 becomes the new position 0. The stack is dynamic and has no fixed depth, expanding to hold as many values as your calculation requires. This allows intermediate results to remain visible and accessible for subsequent operations or stack manipulation keys like **dup** and **over**.

## Entering Numbers and Auto-Push

To manually place a number on the stack, enter the value and press **ENTER**. However, the instrument is designed for efficiency: if you press an operator or function key while a number is still in the entry line, that value is automatically pushed onto the stack before the calculation executes. For example, if the stack contains **5** and you type **3** followed by **&times;**, the machine automatically pushes the **3** and multiplies it by the **5**, resulting in **15**.

Pressing **ENTER** with an empty entry line has no effect. To duplicate the current top value, use the **dup** key.

## Binary Operations

Operators that require two values (binary operators) pop the top two numbers from the stack and push a single result back in their place. The order of operations follows a simple rule: the value entered first is the first operand, and the value entered second is the second operand. 

For example, **7 ENTER 2 &minus;** results in 5, while **2 ENTER 7 &minus;** results in &minus;5. This same logic applies to all two-number keys, including those labelled _x_ and _y_: enter _x_, then _y_, then the operator.

It is important to distinguish between the order of **entry** and the order of **application**. In a written expression like **2 + 3 / 8**, the division must be applied before the addition. In RPN, this is reflected in the input sequence: **2 ENTER 3 ENTER 8 / +**, yielding **2.375**. Where the reading order and application order align, such as **1 / 2 + 8**, the sequence follows the line: **1 ENTER 2 / 8 +**, yielding **8.5**.

If two numbers are pushed in the wrong order, the **swap** key exchanges positions 0 and 1. If the stack contains fewer than two numbers when a binary operator is pressed, the machine refuses the input and the **ERR** annunciator flashes.

## Result Visualization

When a calculation is completed, position 0 is highlighted in orange to signal that it contains the result. Values pushed via **ENTER**, recalled from a register, or moved by stack keys remain unhighlighted. 

If a result—such as **&pi;** or a high-precision register recall—is too long to fit the entry line, the instrument displays the leading digits with the cursor at the far left. This ensures you see the most significant part of the number immediately, rather than the trailing digits.
@h_stackkeys
The top row of buttons provides a suite of tools for rearranging the stack without performing calculations. To visualize these operations, the stack is represented in the examples below as a sequence where the rightmost number is the top (position 0).

## Primary Manipulation Keys

**dup** duplicates position 0.
Example: 5 &rarr; 5&nbsp;&nbsp;5. This is essential when a value is required for multiple operations; for instance, **9 dup &times;** yields 81.

**over** copies position 1 and pushes it onto the top.
Example: 3&nbsp;&nbsp;7 &rarr; 3&nbsp;&nbsp;7&nbsp;&nbsp;3. This allows you to keep a deeper value accessible while you process the current top.

**swap** exchanges the positions of 0 and 1.
Example: 3&nbsp;&nbsp;7 &rarr; 7&nbsp;&nbsp;3. Use this to correct the order of two numbers entered in reverse.

**roll&darr;** shifts every number in the stack down one slot, wrapping the old position 0 to the deepest end of the stack. **Inv** activates **roll&uarr;**, which shifts the stack in the opposite direction.
Example: 1&nbsp;&nbsp;2&nbsp;&nbsp;3 &rarr; 3&nbsp;&nbsp;1&nbsp;&nbsp;2. This brings a deep value to the top without disturbing the relative order of the remaining elements.

**drop** removes position 0 from the stack.
Example: 4&nbsp;&nbsp;9 &rarr; 4.

## Advanced Stack Operations

By activating the **Fn** and **Inv** modes, the top row provides more granular control over the stack's depth and composition.

**nip** (**Fn** on **dup**) removes position 1 instead of position 0.
Example: 4&nbsp;&nbsp;9&nbsp;&nbsp;2 &rarr; 4&nbsp;&nbsp;2.

**tuck** (**Fn** + **Inv** on **dup**) duplicates position 0 and inserts the copy between positions 1 and 2.
Example: 3&nbsp;&nbsp;7 &rarr; 7&nbsp;&nbsp;3&nbsp;&nbsp;7.

**n pick** (**Fn** on **over**) copies a value from a specific depth and pushes it to the top. Enter the desired position number first; the engine consumes the count and pushes the value from that slot.
Example: 8&nbsp;&nbsp;3&nbsp;&nbsp;5&nbsp;&nbsp;2 &rarr; 8&nbsp;&nbsp;3&nbsp;&nbsp;5&nbsp;&nbsp;8 (where position 3 held 8).

**rot&darr;** and **rot&uarr;** (**Fn**, and **Fn** + **Inv**, on **swap**) perform a rotation of only the top three numbers, leaving any deeper values untouched.
Example (rot&darr;): 9&nbsp;&nbsp;1&nbsp;&nbsp;2&nbsp;&nbsp;3 &rarr; 9&nbsp;&nbsp;3&nbsp;&nbsp;1&nbsp;&nbsp;2.

**n roll&darr;** and **n roll&uarr;** (**Fn**, and **Fn** + **Inv**, on **roll&darr;**) rotate a specified number of elements. The count is consumed first, and then the top _n_ numbers are rotated.
Example: 1&nbsp;&nbsp;2&nbsp;&nbsp;3&nbsp;&nbsp;4&nbsp;&nbsp;3 &rarr; 1&nbsp;&nbsp;4&nbsp;&nbsp;2&nbsp;&nbsp;3 (rolling the top three).

**n drop** (**Fn** on **drop**) removes multiple values at once. The count is consumed first, followed by the deletion of _n_ numbers.
Example: 7&nbsp;&nbsp;8&nbsp;&nbsp;9&nbsp;&nbsp;2 &rarr; 7.

**depth** (**Fn** + **Inv** on **drop**) calculates the current number of levels in the stack and pushes that total onto position 0.
Example: 4&nbsp;&nbsp;9 &rarr; 4&nbsp;&nbsp;9&nbsp;&nbsp;2.

## Editing and History

**edit** pulls position 0 from the stack and places it into the entry line for modification. If a value is already present in the entry line when **edit** is pressed, the instrument follows its standard protocol: it pushes the current entry onto the stack before executing the edit command. Consequently, the value in the entry line is effectively preserved, and the stack's new top value is returned to the entry line. To edit a value from the stack while the entry line is occupied, simply clear the entry line first using **C**.

Because **edit** retrieves the value at full internal precision, no rounding is lost during the process. Pressing **ENTER** pushes the corrected value back onto the stack.

**Lst X** (**Inv** on **edit**) is a convenience feature that recalls the value that occupied position 0 immediately before the last calculation. For example, if **3 ENTER 8 &times;** yields 24, pressing **Lst X** brings the **8** back into the entry line for adjustment. Only arithmetic operations update **Lst X**; stack manipulation (rolling, dropping, etc.) does not. The line modes follow the same rule: in [ALG](#h_alg) Lst X is the operand of the expression's last operation in evaluation order (see its [Evaluation Rules](#h_alg)), and in [CMD](#h_cmd) every token runs against the stack, so Lst X follows exactly as it does here.

**undo** and **redo** (**Fn** on **edit**, and **Fn** + **Inv** on **edit**) roll the machine back through the stack's own history. Every operation that moves the stack &mdash; arithmetic, a stack key, a user function &mdash; files a snapshot of the stack and Lst X just before it runs, ten levels deep at most. **undo** steps back one level and **redo** steps forward again; the two faces dim while their log is empty, so an inert key is visible before you press it. The history is one timeline: anything you do after an undo &mdash; a new calculation, a stack key &mdash; starts writing at that level and dumps the redo entries above it. The log is runtime memory, never stored: **AC** empties it, and every launch begins with a clean one. Undo reaches the stack and Lst X only &mdash; stored registers are durable and are never rolled back, and the entry line is left exactly as you typed it. A user function is a single step: its whole body rolls back at once, never instruction by instruction.
@h_trigpow
The functional keys utilize a layered interface to maximize the efficiency of the keypad. Most operations target position 0 and push a single result; however, keys that explicitly name _x_ and _y_ target positions 1 and 0, respectively. By leveraging the **Fn** and **Inv** shift-locks, the instrument provides four distinct "faces" for each functional key.

## Trigonometric Functions

The engine supports standard, inverse, and hyperbolic trigonometric operations. The angular unit&mdash;Degrees or Radians&mdash;is indicated in the status annunciator and can be toggled via the **Deg/Rad** key.

**Normal Mode:** Access standard sine, cosine, and tangent via **sin**, **cos**, and **tan**.
**Inv Mode:** Access the inverse functions&mdash;**asin**, **acos**, and **atan**.
**Fn Mode:** Access hyperbolic functions&mdash;**sinh**, **cosh**, and **tanh**.
**Fn + Inv Mode:** Access inverse hyperbolic functions&mdash;**asinh**, **acosh**, and **atanh**.

## Powers and Logarithms

The instrument provides a comprehensive suite of exponential and logarithmic tools, grouped by mathematical family.

**Normal Mode:** Provides the natural logarithm (**ln**), common logarithm (**log** base 10), and square root (**&radic;x**).
**Inv Mode:** Provides exponential growth functions **e<sup>x</sup>** and **10<sup>x</sup>**, as well as the square (**x&sup2;**).
**Fn Mode:** Provides the binary logarithm (**log<sub>2</sub>**), cube root (**&sup3;&radic;x**), and the Gamma function (**&Gamma;(x)**).
**Fn + Inv Mode:** Provides the power of two (**2<sup>x</sup>**) and the inverse Gamma function (**inv&Gamma;**).

## The Gamma Function

The **&Gamma;(x)** function extends the concept of the factorial to real and complex numbers. For any positive integer _n_, **&Gamma;(n)** is equivalent to **(n-1)!**. The **inv&Gamma;** function provides the inverse of the Gamma function for positive values, allowing for the determination of the argument that produces a specific Gamma result.
@h_other
## Utility Operations

The instrument includes a variety of utility operations designed for common percentage and exponential tasks.

**Percentage Calculations:** The **%** key divides the current value by 100 (e.g., **50 %** yields 0.5). Activating **Inv** transforms this into the **&times;100** operator, which multiplies the value by 100. To calculate a percentage of a number, convert the percentage first and then multiply; for example, 18% of 240 is entered as **240 ENTER 18 % &times;**.

**Percentage Change:** Under the **Fn** mode, the **%&Delta;** key calculates the percentage change between two values. Enter the original value first, followed by the new value. For example, **30 ENTER 45 %&Delta;** yields 50, while a decrease is represented as a negative value: **45 ENTER 30 %&Delta;** yields &minus;33.33.

## Constants and Exponents

**The Pi Constant:** The **&pi;** key inserts the value of pi into the entry line at full internal precision. This value may be used immediately or edited as needed. Access to the broader constants library is available via **Fn** on the **&pi;** key (**Const**), which opens the [constants library](#h_consts).

**Scientific Exponents (EE):** The **EE** key facilitates the entry of very large or small numbers by inserting a scientific exponent marker (**e+**). For example, **2 EE 3** results in 2000, and **6 EE&minus; 5** results in 0.00006. Using **Inv** on this key (**EE&minus;**) initiates a negative exponent or toggles the sign of an existing one. Under **Fn**, this key provides direct access to the [functions library](#h_funcs).

## System Configuration

Operational modes are managed via the **Deg/Rad** and **Sci/Eng** keys. The **Deg/Rad** key sets the angular unit for trigonometry, while **Fn** on the same key toggles the notation style between Scientific and Engineering. The active mode is signaled by the corresponding lamp in the status annunciator.

Scientific notation presents a single digit before the decimal point. Engineering notation restricts the exponent to multiples of three (e.g., 12.3E&minus;9), aligning the output with standard SI prefixes such as kilo, milli, and micro.

Finally, **Inv** on this key (**RPN/ALG**) switches the entire entry paradigm between Reverse Polish Notation and [Algebraic mode](#h_alg), while **Fn+Inv** on it (**CMD**) opens [command-line mode](#h_cmd) from the RPN side. Every switch clears the entry line whatever it holds - a half-typed line belongs to the mode being left, and the target mode opens on a clean line: no evaluation, no commit, no refusal. The same rule governs the bed switch under **Menu** &rarr; **Mode**: only [CMD](#h_cmd) rides, with its line intact (see [the programmer bed](#h_prog)).
@h_alg
## Algebraic (ALG) Entry Mode

The instrument supports two distinct input paradigms. While RPN is the native logic of the machine, **Algebraic (ALG) mode** allows expressions to be entered in standard mathematical notation. This mode is toggled via **Inv** on the **Deg/Rad** key (which labels as **RPN/ALG** when the shift-lock is active); the active mode is signaled by the lit label on the key and the **ALG** lamp in the status annunciator, and the entry window itself wears a **pine-green wash** &mdash; the same composing-surface idiom as [CMD](#h_cmd)'s cobalt wash, in ALG's own hue: the tint says &ldquo;you are composing on this&rdquo;, and the color says which paradigm is listening. The wash leaves with the mode. This setting is persistent and can be managed under **Menu** &rarr; **Stored settings**.

In ALG mode, the entry line functions as a mathematical expression incorporating digits, operators (**+ &minus; &times; &divide; ^**), parentheses, commas, the **&pi;** constant, and function calls. To accommodate this, three of the top row's five keys are repurposed as the expression row, providing access to **(**, **)** and a comma; the remaining two (roll and drop) go blank and inert - ALG never pulls from or pushes to the stack, so a live stack verb there would break the rule, and the blank cells stay for whatever ALG might want someday. Because algebraic entry does not manipulate the stack in real-time, the expression row remains static; its keys maintain their plain color regardless of **Fn** or **Inv** states. **ENTER** evaluates the entire expression based on standard operator precedence (**^** first, followed by **&times; &divide;**, and finally **+ &minus;**), pushes the resulting value onto the stack, and archives the formula.

**Formula History:** The **edit** key jumps to the newest formula. **Inv** on the cursor pair then turns the **&larr;** and **&rarr;** keys into **&uarr;** and **&darr;**, walking the ring the way a terminal does: **&uarr;** steps into the older formulas - from a fresh line it enters at the newest, stashing whatever was in the line - and **&darr;** steps back toward the newer. Past the newest formula, **&darr;** returns to the fresh slot: a half-typed expression comes back verbatim, or the line goes blank. The ends clamp. On a physical keyboard the **ArrowUp** and **ArrowDown** keys step the same ring with no **Inv** needed - the shell's arrow history. Typing into the recalled formula, a committed **ENTER**, **C** (which also clears the line) or a mode switch ends the walk. The instrument maintains a history of the last 50 formulas; this memory is separate from the stack, survives across launches under **Menu** &rarr; **Stored settings** &rarr; **Remember history**, and is not cleared by **AC** - only that setting, and a **Reset all storage** command, empty it.

**Evaluation Rules:** The engine follows standard mathematical conventions with one specific hardware exception: negation binds more loosely than exponentiation. Consequently, **&minus;2^2** is evaluated as &minus;(2^2), resulting in &minus;4. To force the sign into the exponent, use parentheses: **(&minus;2)^2** yields 4. The **&plusmn;** key manages the leading sign of the number currently under the cursor.

**Lst X** follows the RPN rule exactly: when the expression commits, Lst X holds the operand of the LAST operation in evaluation order &mdash; for a binary operator, its right operand (**2+3*7** leaves 21, the right operand of the **&times;** that ran last, not the 3). A unary function takes its argument (**sin(30)** leaves 30), and a two-operand function takes the operand RPN would have had on top when the operation ran &mdash; the second field, except **logBase**, whose infix order flips, so its BASE is the one Lst X keeps (**logBase(2,8)** leaves 2). An expression that ran no operation &mdash; a lone number, a bare register recall or store, or a user-function call whose body ran none &mdash; leaves Lst X untouched, exactly like a plain push. A refused expression never moves it.

**Implicit Multiplication:** Multiplication is implied whenever a number is adjacent to a parenthesis, a constant, or a function (e.g., **2(3+5)** is treated as **2 &times; (3+5)**, and **2sin(30)** as **2 &times; sin(30)**). Function keys enter their name and an open parenthesis as a single atomic unit (e.g., **sin(**); the closing parenthesis must be entered manually. The cursor and the backspace key (**⌫**) treat the function call as a single unit.

**Prefix and Infix Operators:** The square root (**&radic;x**) and cube root (**Fn** on **&radic;x**) keys act as prefix operators, inserting a root glyph that binds tighter than addition (e.g., **&radic;4+3** is 5). **Inv** and **Fn+Inv** on the same key insert the explicit powers **^2** and **^3**. To accommodate the single-line display, these are written as plain text rather than superscripts. For nested powers, such as **5^2^2^2**, the engine uses right-associative evaluation (5^(2^(2^2))). 

Two-argument keys insert functional calls: **Inv** on **x<sup>y</sup>** inserts **root(** (index first, then a comma, then the radicand), and **Fn** on **x<sup>y</sup>** inserts **logBase(** (base first). The **x<sup>y</sup>** key itself remains a standard infix **^** operator.

**Percentages and Change:** The **%** key acts as a postfix operator, binding to the immediate preceding atom (e.g., **200%** is 2). **Inv** on **%** inserts an explicit **&times;100** operation, and **Fn** on **%** inserts the **pctChg(** call, following the two-argument definition (original value, then new value).

**Register Functions:** In ALG mode, registers are treated as functions rather than stack operations, and the functions are the NON-interactive verbs: **SSTO** and **SRCL**, on the main and Inv faces of the **STO** key (the interactive **STO**/**RCL** pair - the digit keys' register pick - is the RPN side's alone). **SSTO** inserts **SSTO(reg, value)**, which evaluates the expression, stores the result into the register, and allows that value to flow into the rest of the expression. **Inv** on **SSTO** inserts **SRCL(reg)** to recall a value at full precision. 

Registers are "live" within a single line: **SSTO(3,5)+SRCL(3)** evaluates to 10. However, nothing is permanently written to the register until the entire expression is successfully evaluated. If an expression fails to evaluate, no registers are modified.

**Error Handling:** An expression that cannot be evaluated is **refused**. The **ERR** annunciator flashes, the expression remains in the entry line, and the cursor is placed on the token at fault to facilitate correction.

**External Data:** Pasting accepts the standard algebraic alphabet&mdash;including operators, parentheses, commas, and register call tokens&mdash;and inserts them at the cursor. Switching between RPN and ALG clears the entry line and does not alter the stack or registers - a pending expression is never evaluated by the switch; commit it with **ENTER** first if you want its value; for stack-specific work such as **dup** or **swap**, the instrument must be returned to RPN mode.
@h_cmd
## Command Line (CMD) Mode

The third entry paradigm, and the machine's first step toward programmable work: **CMD mode** turns the entry line into a space-delimited command line that runs against the stack exactly the way RPN does. It is reached with **Fn+Inv** on the **Deg/Rad** key, whose face then reads **CMD**&mdash;a single word, not a pair, because it is a doorway rather than a choice between two states, and it wears the same word the annunciator lamp uses. The [programmer bed](#h_prog) can be borrowed as the line's token source while CMD is live - the hex digits, the logic words and the base ring, all filing into the line: see [CMD in the programmer bed](#h_prog). The face is painted only on the RPN side of the SCIENTIFIC bed: in ALG the same key keeps its **Sci/Eng** face under both modifiers, and on the programmer bed the key stays the width ring - CMD has no door there (see [CMD in the programmer bed](#h_prog)). While CMD is live, the **CMD** word on the key and the **CMD** lamp in the annunciator light together, and the entry window itself wears a **cobalt-blue wash** &mdash; the composing surface's own tint, the level-0 answer highlight's counterpart: orange says &ldquo;just computed&rdquo;, the blue says &ldquo;you are composing on this&rdquo;. The wash leaves with the mode. **Inv** on the key still switches to [ALG](#h_alg), and the entry-mode setting is remembered like any other.

**The Grammar:** The line is a postfix sequence of tokens read top to bottom&mdash;numbers push, operators consume their operands in the stack's own order, and function names act on whatever the line has already placed. **3 4 +** is 7; **5 sin** is the sine of 5; **8 2 logBase** is 3 (argument first, base last&mdash;the stack's own spoken order, exactly as the **Fn** on **x<sup>y</sup>** key asks for them). There are no parentheses, no commas and no implicit multiplication: the line is the program. Function keys insert their plain names (**sqrt**, **log**, **pow2**&hellip;) and the arithmetic keys their glyphs; the **x<sup>y</sup>** and **%** family keys file their words too&mdash;**root** (Inv on x<sup>y</sup>), **logBase** (Fn on x<sup>y</sup>), **pctChg** (Fn on %) and the pair **100 \*** (Inv on %). The top row files the stack verbs themselves: **dup**, **drop**, **swap**, **roll&darr;** and their Inv/Fn faces, each under the word its cap wears. Registers follow the same rule: **SSTO** files Y into the register X names (**42 3 SSTO** files 42 into register 3, consuming both), **SRCL** swaps X for the value the register number names, and **SCLR** clears the register X names and drops it. The interactive prefix **STO**/**RCL** verbs are NOT available in this mode - a bare **STO** or **RCL** in the line is a refused token - though the **SRCL** key face arms the register recall pick as a gesture rather than filing its token (see the Bed below). Constants insert their symbols, which the line resolves to library values at full precision.

**Typing:** The **ENTER** key wears the **SPACE** label in this mode: it types the delimiter between tokens, and **Fn** on it runs the whole line&mdash;the cap then reads **ENTER**, wearing the face the press answers to, as every Fn face on the bed does. On a physical keyboard the **Space** key types the space and the **Enter** key runs the line, whatever the caps read. A second space in a row is refused (ERR): the line is space-DELIMITED, so one space is one delimiter, and the line reads exactly as typed. Pressing an operator or function key flows without spacing work: a space is inserted before the token when the line needs one, and one follows it, so **1** then **+** then **3** builds **1 + 3** without a single deliberate SPACE. Digits and the decimal point land exactly as typed; the space between values is yours.

**Editing:** The backspace and cursor keys treat the line's tokens by kind. A **name** is a unit: a press inside or just past one deletes the whole of it, and the cursor pair steps over it whole - a function name is one word of the program, not a string of letters to pick through. A **number** is text: the pair steps through it one character at a time - decimal digits, hex letters, the dot and the exponent of a decimal literal - so a digit can be corrected in the middle of the token, and backspace deletes one character. A base-prefixed token keeps its prefix glued to its digits: backspace steps the digits, the last digit out carries the prefix with it ('0x' never stands alone), and a press beside the prefix takes the pair as the pair. A **space** is one character - one press removes one, and never the token it stood beside - but a space between two tokens is the line's grammar, and a press that would fuse them is allowed only when the fusion still reads: **12 34** fuses to **1234**, a number; **0x1C 0xA3** would read **0x1C0xA3**, no token at all, and the refusal says so with the reason in **Last error**. A half-typed line the tokenizer cannot read yet edits character-wise, space and all, as ALG does. **Inv** on the cursor pair walks the history ring the terminal way (see [Formula History](#h_alg)): **&uarr;** steps into older lines, **&darr;** back toward the newer - past the newest, **&darr;** returns to the line you were working on, stashed on the way in - and the hardware's **ArrowUp**/**ArrowDown** keys do the same with no **Inv** needed. **C** aborts the browse and empties the line.

The line carries the machine's whole vocabulary: the function names the keys wear, the stack verbs, the register words, the constant symbols - and the [Modes](#h_funcs) tokens (**w0**&hellip;**w64**, **set_signed**, **set_unsigned**, **set_deg**, **set_rad**, the **to_**/**from_** converters), which set the machine's state where they sit in the line, and the bit operations (**and**, **or**, **xor**, **not**, **shl**, **shr**, **nshl**, **nshr**), which run at the live width and refuse under **w0**. A line that sets a mode keeps it after the line runs - a mode change is a setting, not a scope - and a named function called from the line keeps none of them: a user function's settings live and die with its call, the boundary the [Modes chapter](#h_funcs) describes.

**Running:** A committed line executes atomically&mdash;every token runs, or the stack is left exactly as it was. A refusal flashes **ERR**, keeps the text for editing and parks the cursor on the token at fault. Successful lines join a history ring of their own (the last 50, stored like the ALG formulas under **Remember history**): **edit** jumps to the newest one in the line, ready to repeat or re-edit, and **Inv** on the cursor pair (or the hardware's **ArrowUp**/**ArrowDown**) walks the ring&mdash;the repeat-a-complex-sequence door, and the seed of macro recording. Running a line ends the walk, and the ring's head is the newest again.

**The Bed:** The top row files stack verbs into the line&mdash;**dup**, **over**, **swap**, **roll** and **drop** under their plain faces, and their Inv/Fn faces (**nip**, **tuck**, **rot&darr;**&hellip;) under the modifiers, because a macro is a stack sequence and the row is where the stack's verbs live; the stack itself is untouched until the line runs. The line carries the token the engine reads, not the glyph on the cap: the **rot&darr;** key files **rotDown**, **n pick** files **nPick**, **n drop** files **nDrop** - the cap shows the symbol, the line spells the word. The n-variants (**n pick**, **n drop**, **n roll&darr;**, **n roll&uarr;**) file their verbs the same way as every other stack key, so a count typed earlier in the line is what they consume when it runs. The **STO** key's four faces carry the store pair twice over: **FSTO** and **FRCL** on the main and Inv faces - the [User Functions](#h_funcs) store's two doors - and **SSTO**/**SRCL** on the Fn pair, their RPN non-CMD location; **SCLR** is the **C** key's Inv face, filed the same way. The function doors are interactive here: **FSTO** captures the current line as a function body and opens the naming field - the alpha keypad files the line under a name you type (a blank line is a refusal: ERR, and no field) - and **FRCL** opens the User Functions list, where selecting a row splices the function's body into the entry line. **SRCL** arms the REGISTER recall pick - a digit recalls that register's value into the line, to edit and re-save (**SSTO** still files its token; the register RECALL is the interactive one); an empty register's tag stays dim, so an invalid pick is visibly why nothing happened - the same silent no-op as always. Neither function door commits or clears the line, and the function store is its own space, never the registers (the full picture - naming, running, deleting - is under [User Functions](#h_funcs)). Switching back to RPN clears the pending line whatever it holds - the switch never runs it; commit the line with **Fn** + **ENTER** first if you want it to execute.
@h_keyboard
The instrument is designed for seamless use with a physical keyboard, providing a set of single-character shortcuts for every key on the pad. These shortcuts are mode-sensitive; a character triggers the operation currently displayed on the key's label. To manage the shift-locks, press **F** to latch the **Fn** state and **I** to latch the **Inv** state, mirroring the on-screen controls. 

Because the computer's Shift key is external to the calculator's logic, uppercase and lowercase characters are treated as distinct shortcuts. Consequently, the primary system keys (**C S P M X A I F**) are mapped to uppercase, while the mathematical operators are generally lowercase.

## Permanent Mappings

Certain keys maintain their function regardless of the active mode:<br>
**Digits** and **.** : Numeric entry.<br>
**ENTER** : Pushes the current value to the stack.<br>
**⌫** : Deletes a single character from the entry line.<br>
**Arrows** : Navigate the cursor; under **Fn**, they map to **FRA** and **MIX**; **ArrowUp**/**ArrowDown** step the history ring in the line modes (ALG and CMD).<br>
**+** , **&minus;** , **&times;** and **/** : Basic arithmetic operators.<br>
**P** : Enters the pi constant.<br>
**M** : Opens the system menu.<br>
**Ctrl-C / Ctrl-V** : Standard copy and paste operations.<br>
**Ctrl-&larr; / Ctrl-&rarr;** : Switch beds &mdash; &larr; brings the [Programmer Bed](#h_prog) into view, &rarr; returns to **Scientific**. The keyboard twin of the bed-switch swipe strip.

## Mode-Sensitive Mappings

The shortcuts for the mathematics and stack rows update dynamically based on the active shift-lock.

**Normal Mode:** **d** : dup &nbsp; **o** : over &nbsp; **w** : swap &nbsp; **r** : roll&darr; &nbsp; **p** : drop<br>**e** : edit &nbsp; **^** : x<sup>y</sup> &nbsp; **%** : percent &nbsp; **v** : &plusmn; &nbsp; **A** : Deg/Rad<br>**s** : sin &nbsp; **c** : cos &nbsp; **t** : tan &nbsp; **n** : ln &nbsp; **g** : log &nbsp; **q** : &radic;x &nbsp; **i** : 1/x &nbsp; **x** : EE

**Inv Mode:** **s c t** : asin, acos, atan<br>**n** : e<sup>x</sup> &nbsp; **g** : 10<sup>x</sup> &nbsp; **q** : x&sup2;<br>**^** : xth root &nbsp; **%** : &times;100 &nbsp; **x** : negative exponent (**EE&minus;**)<br>**r** : roll&uarr; &nbsp; **S** : RCL &nbsp; **C** : SCLR &nbsp; **L** : Lst X<br>**A** : Switches entry mode (**RPN/ALG**)

**Fn Mode:** **n** : nip &nbsp; **o** : n pick &nbsp; **w** : rot&darr; &nbsp; **r** : n roll&darr; &nbsp; **p** : n drop<br>**u** : undo &nbsp; **C** : All Clear &nbsp; **S** : SSTO<br>**s c t** : sinh, cosh, tanh<br>**G** : &Gamma;(x) &nbsp; **g** : log<sub>2</sub> &nbsp; **q** : cube root &nbsp; **f** : x!<br>**^** : log<sub>y</sub>(x) &nbsp; **%** : %&Delta; &nbsp; **v** : negate position 0 &nbsp; **X** : Sci/Eng<br>**P** : Constants library &nbsp; **x** : Functions library

**Fn + Inv Mode:** **k** : tuck &nbsp; **w** : rot&uarr; &nbsp; **r** : n roll&uarr; &nbsp; **d** : depth &nbsp; **y** : redo<br>**S** : SRCL<br>**s c t** : asinh, acosh, atanh<br>**G** : inv&Gamma;(x) &nbsp; **g** : 2<sup>x</sup> &nbsp; **q** : x&sup3; &nbsp; **f** : !x

## Menu and Interface Navigation

When a menu is active, standard keyboard mappings are overridden by menu-specific controls:<br>
**Arrows / PgUp / PgDn** : Navigate rows or scroll through help pages.<br>
**ENTER** : Commit an edit or open a submenu.<br>
**&larr; / ⌫ / Escape** : Navigate backward one level.<br>
**X** : Exit the menu system entirely.<br>
**Digits** : Select a register during a **STO** or **RCL** sequence.

## Shortcut Hints

To assist with these mappings, the instrument provides a visual guide. Under **Menu** &rarr; **Preferences** &rarr; **Key shortcuts**, every key is marked with its current shortcut character. An underlined letter indicates a shortcut requiring no Shift key, while a capital underlined letter requires Shift. Where a label does not contain the shortcut letter, the character appears in the upper-right corner of the key.

Latching **Fn** or **Inv** updates these markers dynamically. The **?** key toggles the visibility of these hints from anywhere outside the menu.
@h_frac
Fraction view allows the user to modify the visual representation of a value on the stack without altering its internal decimal precision. The active view is indicated by the lit lamp in the status annunciator (**DEC**, **MIX**, or **FRA**), and one of these three is always active.

The view can be cycled using **Fn** on the cursor keys. In this mode, the keys are recaptioned to name the view each press will select, allowing the user to step forward (**DEC** &rarr; **MIX** &rarr; **FRA**) or backward through the options. This direct-access control replaces the need for a preference menu.

A value is rendered as a fraction only when its stored digits exactly match a rational number p/q within the internal guard digits, where both p and q fit within six digits. Division is the most common source of these values; for example, **3 ENTER 5 &divide;** displays as **3/5**, and complex chains may recover fractions like **10/21** from forty digits of internal precision. Computed irrationals, such as **&radic;2** or **&pi;**, have no such representation and always remain in decimal format. Furthermore, a typed decimal is taken literally: **0.142857** is stored as 142857/1000000, not as 1/7.

Fraction view is strictly a presentation layer. The entry line and the **edit** function always display the decimal value. Tapping a stack row copies the visible fraction text, while tapping the level number copies the full-precision decimal. Registers and saved sessions always store values as decimals; switching the view simply changes how they are rendered upon recall. The choice of the default view upon launch is managed under **Menu** &rarr; **Preferences** &rarr; **Stored settings** &rarr; **Remember fraction**.
@h_prog
## The Programmer Bed

**Menu** &rarr; **Mode** switches the instrument between its two beds. The blank strip beside **ENTER** is the same switch as a gesture: a touch that starts on one blank cell and lifts on the other swipes the bed &mdash; right to left into **Programmer**, left to right back to **Scientific**. The bed changes on the lift, never under the finger. A swipe that overshoots the far cell &mdash; landing on **ENTER**, the mode key, or the glass beyond &mdash; still counts whenever the slide has committed: at least half the strip's width and more horizontal than vertical. A touch that lifts on the cell it started on cancels however far it travelled; an accidental fidget on the strip changes nothing. On a computer keyboard the same switch is a chord: **Ctrl+&larr;** slides the bed in from the right into **Programmer**, and **Ctrl+&rarr;** sends the machine back to **Scientific** &mdash; the arrow names the direction the bed travels, the same naming the swipe carries. There is no wraparound past either bed. **Scientific** is the home bed described throughout this manual. **Programmer** turns the same machine into an integer-word calculator: the stack still holds exact numbers, but the bed now speaks in bit patterns, number bases and bitwise operations. Switching beds repaints the keys and changes how every value is written; it never alters a stored number. Under **ALG** or **RPN** the bed switch is a mode switch, and the entry line is cleared whatever it holds; [CMD](#h_cmd) alone rides the bed, its line untouched in both directions.

### The key faces

The scientific block's function keys are repurposed, and the number pad keeps its digits:

* The six keys where **sin**, **cos**, **tan**, **&radic;x**, **1/x** and **&pi;** sit carry the hexadecimal digits **A**, **B**, **C**, **D**, **E** and **F**. They answer only while **HEX** is the live base; in any other base they are dimmed and inert, exactly as the number pad dims a digit the base cannot show.
* **x&#738;**, **%**, **ln** and **log** carry the logical operations **AND**, **OR**, **XOR** and **NOT**. Under **Fn** the same four keys carry the shifts, laid out as a grid: the top row shifts one bit (**&laquo;** left, **&raquo;** right), the bottom row takes the count from the stack (**n &laquo;**, **n &raquo;**). A count is unsigned &mdash; the direction lives in the key, never in the sign of a number &mdash; and a count of the word width or more shifts everything out.
* The **Mode** key (where **Deg/Rad** sat) shows the word width as four numbers &mdash; **8**, **16**, **32** and **64** &mdash; with the live one lit. One tap cycles the ring; the numbers are indicators, not targets.
* The **EE** key toggles signedness, **Sgn** for two's complement and **Unsg** for unsigned, the live one lit.
* **Fn** on the cursor keys cycles the number base &mdash; **DEC**, **HEX**, **OCT**, **BIN**, **IP** &mdash; in place of the fraction view, which the programmer bed does not use.
* The **dot** key is the bed's bit-grid door under **Fn**: **Fn** + **dot** opens and closes the **bit grid** (below) in every base, and while **Fn** is latched the cap reads **0b** so the promise is on the key before the press. Unlatched, the dot is a character and only the **IP** view has one (the octet separator); in every other base an unlatched dot is **dimmed and inert**, and while the grid is live it is dimmed too (the grid owns the entry surface, and its door is **Fn** + **dot**). Under [CMD](#h_cmd) the grid is suppressed entirely, so the dot sleeps under every latch state - **Fn** included - and its cap never changes (see [CMD in the programmer bed](#h_prog)).

The keys' **Inv** and **Fn+Inv** faces are unassigned in this bed - CMD is the Scientific bed's doorway alone, and the **Mode** key keeps its width ring under every latch state. A stray latch on any key simply shows the **Fn** cap again. The Inv and Fn tints follow the operation a key performs: a key that does something different under a latch takes that latch's tint, and a key that does the same thing stays plain. The four logic keys change operation under **Fn** (AND becomes a left shift, and so on), so they take the Fn tint; the hexadecimal digits, the word width and the signedness toggle do the same thing under every latch, so they carry no tint at all.

### Hardware keys

With **Menu** &rarr; **Preferences** &rarr; **Key shortcuts** on, the bed marks its own letters. The hexadecimal digits answer to lowercase **a** through **f**; capital **C** stays with the C key, so the case split carries the difference. The logical operations answer to their mnemonic capitals &mdash; **A** for AND, **O** for OR, **X** for XOR, **N** for NOT. The word width answers to **B** and signedness to **g**; because **g** appears in both words on that cap, it rides in the key's corner rather than underlining either one.

Under **Fn**, the four shift keys take letters of their own: **l** and **r** for the single-bit shifts (left, right), and **L** and **R** for the counted pair &mdash; the capitals reading "more bits shifted", the way **L** is the capital of **l** and shifts more. These marks appear only on the Fn page, where the caps do; on the normal page **A**, **O**, **X** and **N** still answer AND, OR, XOR and NOT.

The scientific letters that named a repurposed key are retired in this bed, so no badge is left naming a function the key no longer performs. The stack, register, cursor, operator and machine letters (C, S, M, I, F and the rest) are unaffected. The **Dup** and **Edit** keys wear their word form while hints are on, in every bed, so their letters **D** and **E** have a capital of their own to underline.

While the **bit grid** is live the hardware answers to it the same way the pad does: **0** and **1** set the selected cell, the **arrow keys** walk the selection, and the digits and letters the grid dims (2&ndash;9, A&ndash;F) answer nothing.

### Bases, prefixes and grouping

The live base is shown by the annunciator lamp and, on the entry line, by the tag at the left of the edit window. Values on the stack carry a prefix in the C convention &mdash; **0x** for hexadecimal, **0o** for octal, **0b** for binary &mdash; drawn in a muted bronze so the annotation reads as annotation and not as part of the number. Decimal values carry no prefix. Hexadecimal and binary group their digits (four hex digits, eight bits) with a narrow gap; octal and decimal are left plain.

### The IP view (dotted decimal)

The fifth base on the ring is **IP**: the word read and typed as **dotted decimal**, the way an IPv4 address is written. It is a spelling of the same word, not a different number &mdash; **0xC0A80101** is **192.168.1.1**, and **AABB** is **170.187** &mdash; so the stack, the arithmetic and the bit operations all behave exactly as they do in any other base. An octet is a **byte**: eight bits, written 0&ndash;255, most significant octet first. A 32-bit word reads four octets (**192.168.1.1**), a 16-bit word two (**170.187**), an 8-bit word one (**200**).

The view **gates the word to 32 bits, unsigned** while it is live &mdash; an address has no sign and no half-octet &mdash; and the width and signedness keys are dimmed there (they have nothing to toggle). The gate is a property of the view, not a stored setting: cycling the ring **out** of IP restores the width and signedness the word wore before you entered, so sweeping past IP on the way to another base never leaves the machine wearing IP's word state. A negative word reads as its magnitude with a minus in front (**-0.0.0.1**), or &mdash; with the **2's complement** setting (**Menu &rarr; Preferences**) on &mdash; as the 2's-complement pattern (**255.255.255.255** for &minus;1) &mdash; the same two readings the hex view offers &mdash; though the view's unsigned gate means negatives only arise if you force signedness back on.

Entry is dotted decimal: the **dot** key (live and unlatched only in this view) types the octet separator between digits, and **ENTER** pushes the word. The bit grid works here too &mdash; **Fn** + **dot** &mdash; so an address can be set one bit at a time and watched resolve into its octets.

A non-decimal base writes the word in that base. How a **negative** word reads is a choice: by default it is written as its **magnitude with a minus in front** &mdash; at 8 bits, &minus;4 reads as **-0x4** &mdash; because a 2's-complement pattern (0xFC) that has to be converted in your head to be read is not a display. The **2's complement** setting (**Menu &rarr; Preferences**, off by default) switches the stack to the machine's pattern for reading the bits directly. The entry line and the bit grid always use the magnitude; an unsigned word has no negative (the value IS the pattern), so the choice only bites in signed mode. Signedness still decides how a value reads in decimal and which values the logical operations will accept.

A 64-bit binary word is too wide for one line at any readable size, so it is set on **two lines inside one row** &mdash; the row height never changes, and the type inside it shrinks to fit. Narrower words, and every other base, stay on one line; a line that would overflow simply reduces its type, because in a word base the digits **are** the value and dropping any of them would change the number.

The two rules are both width rules and the stricter one wins. Pinch-to-zoom down to a few stack rows makes the row type big, and a stacked word that fit the glass at the default depth can be wider than the row at that depth, so the pair is measured against the row's width as well as its height and shrinks further until every bit is on the glass &mdash; the digits are never truncated, however few rows the zoom leaves.

### The bit grid (tap, select, set)

**Fn** + **dot** turns the entry line into a **grid of the word's bits**: grouped eight to a byte exactly like the binary rows on the stack, one row for an 8-, 16- or 32-bit word and two stacked rows for a 64-bit word. The grid carries no **0b** of its own &mdash; the annunciator lamp already names the base &mdash; and the gutter rail wears the **0b** instead of the copy chevrons while it is live (the rail still copies the whole word). Every digit is a tap target &mdash; press it and that one bit flips, on and off, as often as you like &mdash; and a tapped cell becomes the **selected** cell.

The grid is a **view of the entry line**, not a different mode: it shows the pending line's bit pattern, and every edit writes the new pattern back into the line as a literal of the live base, so **ENTER** pushes it, a recall still lands in it and **C** still clears it. Leaving the grid (**Fn** + **dot** again, or leaving the programmer bed) returns the line to text exactly as it was. The grid survives the base ring in every base &mdash; including the **IP** view, where it is the machine's own trick for setting an address one bit at a time &mdash; and the word is re-read and re-written in the new base exactly as any base change does.

A 64-bit word on a phone glass is an 11px target per bit, so the grid is also driven from the keys. The cursor **parks**: with no cell selected the grid is in its initial state and the pair does nothing visible. The first press wakes it at the edge opposite its direction of travel &mdash; the **left arrow enters at the LSB** (the grid's right end) and walks leftward, the **right arrow enters at the MSB** (the top row's left end) and walks rightward &mdash; so a press never lands on a cell the next press would immediately leave. Walking off either end **parks the cursor again**: one press past the far edge returns the grid to its initial, selection-free state, which is how the walk is turned off. Narrowing the word width out from under a selection parks it the same way &mdash; the cell it named no longer exists.

While a cell is selected the **annunciator names it** &mdash; **B0** through **B63**, B0 being the least-significant bit &mdash; so the walk can be followed by eye and ear together without watching an 11px cell. The lamp darkens the moment the cursor parks. The selected cell itself wears a soft shade with a high-contrast underline in the glass's accent orange (the shade pulses once as the cursor moves, so the eye catches it; under reduced motion the shade and underline simply appear). **Fn** on the pair still cycles the base ring while the grid is live &mdash; the word set bit by bit survives the base change intact.

With a cell selected, **0** and **1** **set** that cell's value rather than typing a digit: **1** puts the bit on, **0** takes it off, and the selection stays put so a run of digits keeps working the same cell. A tapped cell flips **and** becomes the selected cell, so the ring follows the finger.

With the cursor **parked** &mdash; no cell selected &mdash; the grid has nothing to set and no literal to type into, so **0** and **1** are dimmed and inert there too, exactly like **⌫** and the rest of the unused pad. The grid's digits answer only while the cursor is over a digit; wake it with a cursor key (or a tap) and they light up again.

In the grid the number pad narrows to the two values a bit has: **2**&ndash;**9** and the hex letters **A**&ndash;**F** are dimmed and inert, in every base &mdash; whatever the display mode, the grid's pad is 0, 1 and the cursor pair. **⌫** is dimmed there too: the grid is not a text line, so there is nothing for backspace to delete &mdash; its edit is the cell taps and the 0/1 keys, and **C** still clears the whole word. The dimming is the report; the keys answer nothing.

The grid is sized to **fill the entry line's width**: the widest row &mdash; 32 bits plus their group gaps &mdash; divided into the window is the largest type the glass can hold, at every stack-lines detent. For the stacked 64-bit pair that means the entry line's own height is pinned to the pair's: the stack rows give up the difference, and a detent too deep for the row floor simply shows fewer lines. A single row also answers to the line's height, so an 8-, 16- or 32-bit grid never grows taller than the room it has.

The grid answers in every base. In **DEC** it is the machine's own trick for entering a word one bit at a time &mdash; set the bits, press **ENTER**, and the word lands in decimal, read through the live signedness. In **HEX**, **OCT** and **BIN** it is the same pattern written in that base's grammar. The word width and the signedness keep their usual rules: changing either re-renders the grid, and the value the grid shows is always the pattern the live word holds.

### Word width, signedness and eligibility

The word width and the signedness together decide which values are **eligible**. A value is eligible when it is a whole number the live word can hold: at 8 bits signed, that is &minus;128 to 127; unsigned, 0 to 255. An eligible value is written in the live base and the logical operations accept it. An ineligible value &mdash; a fraction, or a whole number too large for the word &mdash; is written in decimal and the logical operations refuse it with an error, rather than quietly masking it, because a mask would silently rewrite an operand.

That gate governs **entry** too, in every base. A digit that would carry the entry line past the live word flashes **ERR** and is refused: at 8 bits signed you may type up to 127 (and down to &minus;128), and any digit beyond that &mdash; typed at the end or inserted against an existing digit &mdash; flashes **ERR** and leaves the line exactly as it was. **ENTER** carries the same gate: a line the word cannot hold (only reachable by toggling signedness under it, or by a paste) is refused with **ERR** and left on the line for you to fix, rather than silently pushed or silently dropped.

**&plusmn;** flips the sign of the entry line in every base &mdash; it reads the line in the live base and writes the signed magnitude back, so it works on the hex letters exactly as it does on decimal digits. It works in the **bit grid** too: flipping the sign flips the word's value, and the grid shows the new 2's-complement pattern (the most-significant bit is the sign, so it flips with it). An unsigned word has no negative, so **&plusmn;** is **dimmed** in the unsigned bed &mdash; the key is visibly inert before you press it, in the same language the out-of-base digits use.

Changing the base, the width or the signedness re-renders the stack and destroys nothing. Only the logical operations and the shifts produce a new number, and they wrap at the word width: the **OVF** lamp (in the glass's accent orange) lights whenever a result did not fit, and stays lit until the next operation that does.

Arithmetic assumes two's complement, which needs no special case for a negative number, and division truncates toward zero. There is no one's-complement mode: **NOT** forms the one's complement of a word's pattern, and the signed toggle forms the two's complement of a value, so both are one key away.

### CMD in the programmer bed

The programmer bed works on the RPN side of the machine; ALG returns to the scientific bed when you switch back under **Menu** &rarr; **Mode**, and either way the bed switch clears the entry line whatever it holds - the switch is a mode switch, not a commit. CMD is the exception, and it **rides**: switching to the bed while the command line is live keeps CMD live, the line is never cleared, and the bed becomes the line's token source. The entry window's cobalt wash stays lit - the bed says *which* calculator you are on, the wash says the line is composing - and the line is never interrupted: every key on the bed files its word into the line the way the scientific bed's keys do. CMD has no door of its own on this bed: the **Mode** key keeps its width ring's cap and cycle under every latch state, because CMD is the Scientific bed's doorway. To leave CMD, switch back to the Scientific bed (the bed switch is a keybed switch under CMD - the line rides, untouched); RPN-side, the usual **Fn+Inv** on **Deg/Rad** is the way out, and the machine returns to a word at the bed's width.

**The vocabulary.** The logic keys file **and**, **or**, **xor**, **not** and their **Fn** faces' shifts (**shl**, **shr**, **nshl**, **nshr**); the hex digits type into the line; the **EE** key files the token that flips the live setting - **set_unsigned** while signed is live, **set_signed** while unsigned - so a press always names a change; the store key wears the line's four faces (**FSTO**/**FRCL** under Inv, **SSTO**/**SRCL** under **Fn**), and **ENTER** wears **SPACE**/**ENTER** like any CMD visit. The stack verbs, the cursor pair and the history walk are the line's own, untouched.

**The base ring stays, and it spells.** **Fn** on the cursor keys still cycles the base - but under CMD the ring is the four spelling bases, **DEC &rarr; HEX &rarr; OCT &rarr; BIN**: the IP view is not on it (an address has no place in a line, and a line-mode entry into the bed drops a parked IP with the grid). The ring is an INPUT mode only: it prefixes the FIRST digit of a new numeric token with the base's prefix - **0x**, **0o** or **0b** - and never re-spells what is already in the line, so a macro can mix bases the way any language's source does (**w16 0xFF00 10 0b1010** is three bases deep). Bare digits are always decimal, ring or no ring. The prefix belongs to the token: it is inserted with the digit and removed with it - backspace steps the digits, and the last digit out carries the prefix, so a stray **0x** never stands in the line. Out-of-base digits are dimmed and inert exactly as in the bed (**BIN**: 0 and 1; **OCT**: 0&ndash;7; the hex letters only in **HEX**).

**The width key is a token door.** Tapping the width key with a standalone value left of the cursor - **0**, **8**, **16**, **32** or **64**, spelled in any base the ring can write (**16**, **0x10**, **0b10000** and **0o20** are all sixteen) - replaces the value with the mode token that names it: **w16**. The **w** value is always DECIMAL, because it is a function name, not a number in the live base (**0x16** is twenty-two, and the key stays inert). The value must be standalone - the line's start or a space before it, the cursor at its end or at a space after - and with no such value the key does nothing. The key is not the ring under the line: it files tokens into the line instead of moving the ring, so its cap lights **no number** while CMD is live in the bed - the same promise the width lamp makes - on every launch, remembered session or fresh.

**What is suppressed.** The bed's interactive features stand down while the line owns the glass: the **bit grid** (**Fn** + **dot**) is the pending WORD's bit view, and under CMD there is no word to lay out - the **dot** key stays dimmed and inert under every latch state, **Fn** included, because its door never opens. The entry gate is the one that governs a word, not a line: digits type freely, and the machine's eligibility (width, signedness) judges the line at **ENTER** - a bit operation with no width token in front of it refuses there, with **ERR** and the reason in **Last error**, exactly as the Functions menu's route has always behaved. The line is the program, and the line is never parsed for intent ahead of the run.

**The line owns the width.** On the RPN bed the bed itself is the width: the machine is in a word at the ring's setting, and the width lamp and the ring cap both read it. Under CMD the machine starts at **w0** - no word - and the line is what brings one: the width lamp reads **0**, and the width cap lights **no number** while the line is live, because the key is the line's token door now, not the ring (see above) - the lamp is the bed's live-width readout, and the cap stays quiet. A line that runs **w8** moves the machine to a word at 8, and the lamp follows it there; a bare **w0** drops it back. The ring setting underneath is untouched either way (it is where the bed returns to when CMD ends), but the lamp always names the width the machine is ACTUALLY at, never a width a bit operation would refuse.

The width ring, the signedness toggle and the bit operations are not the bed's property alone. The [Functions menu](#h_funcs) carries the bit operations under **Logic & Bits** on the scientific bed - where those keys are trigonometry - and the **Modes** category carries **w0**&hellip;**w64**, **set_signed** and **set_unsigned** as CMD tokens, sharing this bed's one word state: **w16** lights the 16 on this bed's width cap, and the two signedness words are the **EE** key's. **w0** sets the machine to plain decimal arithmetic and makes every bit operation refuse - the bed still writes its base, but the word semantics are off until a width token or the bed turns them back on.
@h_sto
The instrument provides ten primary registers (**0**&ndash;**9**) which serve as named memory slots for storing constants or intermediate results. These registers exist independently of the stack and remain unaffected by push or pop operations.

## Storing and Recalling

To store a value, press **STO** followed by a digit key. The instrument copies the current top of the stack (position 0) into the selected register; any value currently in the entry line is pushed onto the stack before the store operation occurs. Because this is a copy operation, the value remains on the stack after being stored. A successful store is confirmed by a brief Sto n notice appearing directly beneath the status annunciator; this notification is cleared by the next key press or by a short internal timer.

To recall a value, press **RCL** (**Inv** on **STO**) followed by a digit key. This loads the register's content into the entry line, where it may be edited, pushed with **ENTER**, or used immediately as an operand for a subsequent operator.

While the instrument awaits a register selection, the digit keys display status markers (**Sto** or **Rcl**). An orange marker indicates the register contains a value, while a grey marker indicates it is empty. A **RCL** operation targeting an empty register will result in no change to the entry line.

## Numerically Indexed Registers

Beyond the ten keyed slots, the instrument supports an expansive range of registers identified by any whole number (including negative integers). These are accessed via **SSTO** (**Fn** on **STO**) and **SRCL** (**Fn** + **Inv**).

**SSTO** consumes two values from the stack: the value to be stored and the register index. For example, the sequence **777 ENTER 42 ENTER SSTO** stores the value 777 into register 42 and removes both numbers from the stack. 

**SRCL** consumes the register index from the top of the stack and replaces it with the stored value. Unlike **RCL**, which writes to the entry line, **SRCL** writes directly to the stack, meaning the recalled value cannot be edited before use.

Registers accessed this way are identical to the keyed registers; for instance, **3 SSTO** and **STO 3** both target register 3. Registers outside the 0&ndash;9 range are visible only via **SRCL** or the Registers browser.

If a register operation fails&mdash;due to insufficient stack depth, a non-integer index, or an empty register&mdash;the **ERR** annunciator flashes and the stack remains unchanged. In the case of a failed **SRCL**, the register index is left on the stack to facilitate correction.

**Note:** In **Algebraic mode**, **SSTO** and **SRCL** become the functions **SSTO(reg, value)** and **SRCL(reg)** on the **STO** key's main and Inv faces. In **command-line mode**, **SSTO** joins the line as a token on the **STO** key's Fn face, while the Fn+Inv face **SRCL** instead arms the register recall pick - a digit recalls that register's value into the line, to edit and re-save - and the main and Inv faces carry **FSTO**/**FRCL**, the [User Functions](#h_funcs) store's two doors - FSTO names the current line, FRCL pulls a stored body into it. The interactive prefix **STO**/**RCL** pair belongs to RPN alone.

## Clearing Memory

When the **STO** command is active, the decimal key (**.**) serves as a clear trigger. Pressing **.** followed by a digit empties that specific register. Alternatively, pressing **⌫** (labeled **Clear 0-9**) empties all ten keyed registers simultaneously. These operations affect only registers 0&ndash;9.

The **SCLR** (**Inv** on **C**) command clears the register currently identified by the number at the top of the stack. Clearing an empty register is considered a successful operation; the register index is consumed, and no error is reported. An **ERR** is only triggered if the value on top of the stack cannot name a register (e.g., a fraction or NaN).

**AC** (**Fn** on **C**) clears the working stack but does not affect the registers. Stored values are persistent across sessions; management of this behavior is found under **Menu** &rarr; **Preferences** &rarr; **Stored settings**.

## The Registers Browser

The **Menu** &rarr; **Registers&hellip;** interface provides a complete list of every register currently holding a value, including those indexed numerically. The list is sorted by register number, with negative indices appearing first.

Tapping a row in the browser recalls the value by pushing it directly onto the stack. This ensures that any value currently being typed in the entry line is preserved; the current entry is committed to the stack first, and the recalled value is placed on top.

Each entry in the browser includes a clear (**&times;**) button for individual register deletion. The **Clear all registers** command empties both the keyed slots and all numerically indexed registers. To prevent accidental erasure, this command requires two consecutive **OK** confirmations; upon completion, the erasure is acknowledged by an orange **Clear** notice appearing beneath the status annunciator.
@h_menu
The **Menu** key, located at the right end of the scientific block, opens the system management interface. This overlay takes precedence over the display, while the stack remains preserved in the background. In addition to **Preferences** and this help system, the menu provides access to the [constants library](#h_consts), the [functions library](#h_funcs), the **Registers** browser, and the [backup items](#h_backup) - **Export** and **Import**.

The top row of the keypad is repurposed as a set of five softkeys: **Exit**, **Back**, **&uarr;**, **OK**, and **&darr;**. Navigation is handled by tapping a menu item directly or by using the arrow keys to highlight a row and pressing **OK**. For extended lists, the display supports vertical dragging; subpages are indicated by a **&lsaquo; back** heading. When adjusting a setting&mdash;whether entering a numeric value or cycling through options&mdash;changes are not committed until **OK** is pressed. Pressing **Back** (which assumes the label **Cancel** during edits) discards any pending changes.

## Preferences

**Display digits** (1 to 30) determines the number of digits rendered on the LCD. **Internal digits** (8 to 64) defines the precision the engine maintains for all internal calculations; these "guard digits" ensure that long computational chains remain accurate and resist drift. Adjusting either setting affects new calculations; existing values on the stack retain the precision they possessed at the time of their computation.

The thresholds for scientific notation are managed via **Large &rarr; sci at** and **Small &rarr; sci at**. The former defines the maximum number of integer digits a plain number may occupy, while the latter sets the number of leading zeros tolerated before the engine switches to exponent form. Both scientific and engineering notations honor these cutoffs. The **Edit zeros &rarr; sci** option allows the instrument to automatically apply scientific notation to a recall in the edit window once these thresholds are passed, preventing the display of excessive placeholder zeros.

Notation styles are set via the **Sci/Eng** key (**Fn** on **Deg/Rad**), and [fraction view](#h_frac) is toggled via **Fn** on the cursor keys.

## Display Configuration

The **Screen** submenu manages the visual characteristics of the LCD. **LCD brightness** and **LCD contrast** are five-step controls, with level 3 representing the factory default. These settings affect only the display panel; the keypad remains unaffected.

The visible stack depth (3 to 9 rows) has no settings row of its own: **pinch** on the glass (or **Ctrl + wheel** on desktop) is the control, and the choice is remembered. A glass too short for the chosen count shows fewer lines rather than cutting one in half. The Menu's text size works the same way - pinch or Ctrl+wheel while the Menu is open - and is likewise remembered without a row. **Glass shape** defines the aspect ratio of the display panel (default 7:4). A flatter ratio provides more room for the keypad, while a taller ratio increases the vertical space for the stack. Changing the shape moves the line-count detents automatically to hold the type size steady: a taller glass shows **more stack lines and more menu lines at the same type size**, never stretched type - the extra height is spent on lines, not on enlarging digits. When in landscape orientation, the layout shifts to two columns, supporting a limited set of flatter shapes (**2:1**, **12:5**, **14:5**).

The contents of the display scale proportionally with the window width. At any given stack-line setting, the number of lines and digits per line remains constant regardless of window size; resizing the window effectively scales the "picture" of the calculator rather than changing its internal layout.

## Key Feedback

The **Key feedback** setting determines the haptic or auditory confirmation of a key press. **Auto** (the factory default) delivers the best available feedback for the platform: vibration on mobile devices and a synthesized click on desktop browsers. **Vibrate** forces the use of the vibration motor, while **Click** exclusively uses the synthesized audio. **Off** disables all feedback. 

The instrument registers a press upon release; sliding a press off a key before releasing it will cancel the input and its associated feedback.

## Stored Settings

Individual toggles control which parameters are persisted across sessions: display size, angular unit, notation, fraction view, entry mode, registers, the stack, the ALG and CMD history rings, and the named user functions. Disabling an item ensures the instrument starts with factory defaults upon the next launch.

**Reset all storage** erases all saved settings, registers, stack values, history rings, and user functions. This destructive operation requires two consecutive **OK** confirmations to execute.

## Export and Import

The menu's **Export** and **Import** items move the machine's data off and back on - see [Backup: export & import](#h_backup) for the full story.

## Install

While the browser offers the app as installable and it is not installed yet, an **Install** strip rides along on the glass: one line under the first-run welcome card, and one at the top of this About page. Tapping it starts the browser's install flow (on iOS the toast answers with the Share &rarr; Add to Home Screen steps, since there is no prompt there). The strip hides itself once the app is installed, and a &times; beside the welcome-card strip dismisses the offer for the session.
@h_backup
The **Export** and **Import** items (**Menu** &rarr; **Export** / **Import**) move the machine's data off and back on. Every export is a single JSON document carrying a small header - the app name, a format version, and the **kind** of payload - so one **Import** item serves every kind: the instrument reads the header to say what it is importing before anything changes.

**Export** offers four kinds:

* **All** - the whole machine: every preference, the stack, last X, the registers, both history rings, the user functions, and the entry line as it stands.
* **State** - the machine as it stands: the stack, last X, the registers, both history rings, the angle mode and the entry line. Settings and user functions are not included.
* **Settings** - every preference: display digits, notation thresholds, the screen, key feedback, and the stored-settings flags.
* **User functions** - the named functions, each with its name, body and description, as stored.

Each export screen shows the exact JSON it will hand over. **Copy** puts that text on the clipboard - the **CPY** lamp confirms - and **Save file** writes it to a file named pocketrpn-&lt;kind&gt;-&lt;timestamp&gt;.json. Either route carries the same envelope, and both are single taps: producing a copy destroys nothing.

**Import** is one item for all kinds. **Choose file&hellip;** picks a saved export; **Paste clipboard** reads the export text off the clipboard. The instrument checks the header - app, format version, kind - and then names the payload on a summary screen: how many stack values, registers, history entries and functions it carries, and when it was exported. Nothing is written until **OK** is confirmed twice, the armed-OK idiom every destructive operation on this instrument uses; the machine then answers with an **Import complete** notice.

Import replaces the named data on the device and cannot be undone, so it is worth an **Export** of the current machine first. The payload is validated field by field on the way in - a corrupt value is refused while the rest are kept, exactly as at boot - and what lands is stored according to the **Remember** settings under Preferences. A file that is not a PocketRPN export, carries an unknown kind, or fails the version check is refused with a reason on the glass, and the machine is untouched.
@h_selftest
The built-in **Self-test** (**Menu** &rarr; **Self-test**) is a comprehensive validation suite that verifies the instrument's accuracy against a series of known test vectors. Each case consists of a sequence of key presses and a pre-calculated expected result.

To ensure a clean test, **Run self-test** captures a snapshot of the current state&mdash;including the stack, registers, history rings, user functions, and all settings&mdash;and puts the machine into a known initial state. After executing the test cases at full speed, the instrument restores the user's original state.

A one-line summary of pass and fail counts is provided upon completion, rendered as a machine notice beneath the status annunciator. The **Report** provides the full results, including success counts and detailed failure logs (expected vs. actual results). The **Failures** view isolates only the errors, while **Copy report** and **Save to file** allow for external analysis. **Clear results** erases the stored report and requires a second **OK** to confirm.

The self-test operates silently to avoid noise, though keys still visibly depress. Because the engine captures a snapshot before starting, a crash or restart mid-run will not affect the user's stored data; the report will simply be marked as "interrupted."

The test suite provides extensive coverage of individual functions, complex computational chains, all four shift-lock combinations, stack manipulation, and error-refusal cases. To ensure total accuracy, results are compared against what the LCD actually renders. If a value is correct but the display is width-limited, the runner performs a "deep copy" check of the internal value to verify the result. If the internal value is also incorrect, the case is marked as a failure.
@h_consts
The **Constants** library (**Menu** &rarr; **Constants**) provides a curated repository of fundamental values, organized by discipline: **Math**, **Physics & Mechanics**, **Electromagnetism**, **Chemistry**, **Engineering**, **Conversions**, and **Time**. Each entry includes a live preview of the value and a dedicated description page containing the symbol, the full-precision value, a definition, units, and the source of the data (defined, derived, or measured).

The library can be accessed directly via **Fn** on the **&pi;** key (**Const**), bypassing the main menu.

Selecting a constant loads its full-precision value into the entry line. If a value is already being typed, it is pushed to the stack first to prevent the constant from splicing into a partial number. In **Algebraic mode**, constants are inserted as symbols (e.g., **&pi;**, **e**, **c**) wherever possible. These symbols are treated as single editable tokens and are resolved to their full precision upon **ENTER**. Constants without unambiguous symbols are inserted as decimal text.

Conversion factors are provided as target per source (e.g., **Inch (cm/in)** inserts 2.54). Multiplying a value by this factor converts the unit from the source to the target.
@h_funcs
The **Functions** library (**Menu** &rarr; **Functions**) is the machine's whole vocabulary of named operations, organized into **Math**, **Trigonometry**, **Integers**, **Logic & Bits**, **Modes** and **User Functions** submenus. Each library function displays its signature (e.g., **gcd(x, y)**) and includes a description page detailing its definition and computational method.

**The catalog and the filter.** The library holds every function the machine speaks - including the ones the keypad wears - and hides, by default, the ones the bed you are on can already reach. In **Scientific** the trigonometric, logarithm and root families are on keys and stay out of the way, while the programmer bed's **logic and bit-shift operations** appear under **Logic & Bits**, reachable without switching beds; in **Programmer** the reverse holds - the bit operations wear keys and hide, and the trigonometric family the hex digits displaced appears under **Trigonometry** and **Math**. The filter is derived from the key faces themselves, so the menu can never disagree with the bed. **Menu** &rarr; **Preferences** &rarr; **Functions menu** switches between **Hide reachable** (the factory choice) and **Show all**, which lists every catalog row on both beds. The **Modes** category and **User Functions** are never filtered: no key wears them, and the second is your own shelf.

The library is accessible via **Fn** on the **EE** key (**Func**), bypassing the main menu.

Selecting a function executes it immediately. Functions with a single operand target the top of the stack; functions with two operands target positions 1 and 0. For example, to use **nCr**, enter the first value, press **ENTER**, enter the second value, and then select the function. Any value currently in the entry line is committed to the stack before the function runs. If a function is called with invalid arguments (e.g., a non-integer where one is required), the **ERR** annunciator flashes and the stack remains unchanged.

The **RAN#** function is a special case that pushes a pseudo-random value in the range [0, 1) onto the stack without consuming any existing values.

## The Modes category

The **Modes** rows are the machine's vocabulary for its own settings, and the tokens they spell are part of the [CMD grammar](#h_cmd) - a macro is where they earn their keep. None of them wears a key, so none of them ever hides.

**The width ring: w0, w8, w16, w32, w64.** Zero-argument words that set the machine's arithmetic state. **w8** (and its siblings) turn word arithmetic on: **+ &minus; &times; &divide;** become integer arithmetic in an N-bit word - whole-number operands, truncating division, results wrapped into the word with the **OVF** lamp set when they did not fit - and the [bit operations](#h_prog) become eligible at the width. **w0** turns the word off: arithmetic acts on exact decimals and the bit operations **refuse** - they have no width to work in, and a complement or mask invented for a 40-digit decimal value would be a lie. The width tokens are functions, not an argument: there is no **7 set_bits** to type, only the five widths the machine holds.

The width token moves the **semantics**, not the glass: on the scientific bed the stack still reads decimal under **w8**, and on the programmer bed **w0** drops the arithmetic to decimal while the bed keeps writing its base. The tokens and the bed share one setting - **w16** lights the 16 in the bed's width ring, and **set_unsigned** is the **EE** key's **Unsg** - because there is one word state in the machine, however many faces it has.

**Signedness: set_signed, set_unsigned.** The word's signedness - the top bit a sign or all magnitude - the same setting the programmer bed's **EE** key toggles.

**Angle: set_deg, set_rad.** The angle mode for every trig function and every inverse-trig result - the same setting the **Deg/Rad** key toggles. A macro that opens with **set_rad** computes its sines in radians for as long as the line runs; the setting persists afterwards like any mode setting - interactively, and within a user function until its call ends, when the boundary below puts the machine back as it found it.

**The converters: to_rad, from_rad, to_deg, from_deg.** Unary words that answer to the mode the **user** is in - the angle the machine was in when the current user-function call began, or the live mode on a bare line or an interactive key - rather than to whatever the body last set. Each consumes one value: **to_rad** reads X as an angle in the user's unit and answers in radians; **from_rad** takes X in radians and answers in the user's unit; **to_deg** and **from_deg** are the mirrors. When the two units are the same the conversion is the identity, so a macro can name both directions without knowing which mode the machine was left in. The round-trip idiom: a macro that opens **set_rad** and ends **from_rad** hands its angle answer back in the unit the user reads, whatever the machine's own setting was.

**The boundary: a function's settings live and die with its call.** Isolation is not a token's job, so there is no save/restore word to write and nothing to remember: **entering a user function snapshots the machine's width, signedness and angle, and leaving it - successfully, or refused - puts all three back.** The snapshot is taken at the OUTERMOST call only: a function that calls another does not re-save, so a nested chain cannot clobber the frame above it, and the machine comes back exactly as the first call found it. The boundary is the same wherever the call comes from - the menu, a name in a line, a call inside an expression - because it is a property of the call, not of the door. Inside the body the mode words work as they always do: they move the live state, visible to the body and to everything it calls; the frame only guarantees the machine is untouched afterwards. This is the stack's own contract, extended: a function gets the operands you placed and returns one value - and now it also returns the machine in the state it found.

**A worked macro, in.** The input is an angle in the user's unit and the body wants radians: in degrees mode, the line **90 set_rad to_rad sin** runs **set_rad** (the machine in radians for the body), **to_rad** reads 90 as degrees - the boundary's snapshot still says degrees, so the conversion happens - and places &pi;/2; **sin** runs in the live radian mode and answers 1. The converters consult the boundary's angle, so **to_rad** converts exactly when the user's mode and the body's differ, and passes through when they agree.

**A worked macro, out.** The body computes an angle and the user reads their own unit: **set_rad 0.5 atan from_rad** - with **0.5** on the stack. **set_rad** puts **atan** in radians (0.4636&hellip;), **from_rad** hands the angle back in the user's unit - 26.57&deg; in degrees mode, untouched in radians mode - and when the body ends the boundary puts the machine back in whatever mode the user was in. An angle in, an angle out, in the reader's unit, whatever the machine was left in.

## User Functions

**User Functions** are command lines you save and run later - the machine's first step toward user programs. Each is a NAMED function: a C-identifier name - a letter or an underscore first, then letters, digits and underscores - over a body that is a CMD line verbatim, plus an optional DESCRIPTION - the prose label the row's **?** page shows, the twin of a built-in function's description. The name IS the call: it has to tokenize, in CMD and in ALG alike. Functions live in their OWN space, separate from the registers: a user function is never a register value and vice versa.

**Saving** happens in [CMD mode](#h_cmd) with **FSTO** (the **STO** key's main face): the current line is captured as the body and the naming field opens - the alpha keypad over the LCD (the full layout, below). Typing a name and pressing **OK** steps to the description field; **OK** there files the function under the name. The description is optional - **OK** on an empty description files the function with none. The line itself is never committed or cleared by a store, and storing over an existing name silently replaces its body, like every store on this machine. A blank line is a refusal - **ERR** flashes and no field opens: there is no body to name.

**Recalling** works two ways. **FRCL** (Inv on **STO**) opens the User Functions list, and selecting a row splices the function's **body** into the entry line at the cursor, auto-spaced like any token - a shortcut to the function's text. Or **Menu &rarr; Functions &rarr; User Functions** lists every function (name on the left, body preview on the right); selecting a row puts the function to work, in the shape the live mode gives it (below). A row's **?** (or the **&rarr;** key) opens its description page - the name, the body and the description, the way a built-in function's page shows its own - and its **e** mark edits it (Editing, below).

**Running** a named function takes three shapes.<br>**RPN:** selecting the row from the menu runs the body against the stack immediately - the operands are already placed; a pending entry commits first, and a refusal hands it back, exactly like any other function key.<br>**CMD:** selecting the row files the bare name into the line - **3 7 8 to_frac** - and running the line executes it; a named function may appear anywhere in a line, and a function's body may itself call named functions (to a bounded depth; a self-referential chain is refused rather than run away).<br>**ALG:** selecting the row files the name and its open paren - **to_frac(** - and the arguments are typed inside: **to_frac(3, 7, 8)** evaluates as the call, and the result is a value the expression can use - **2&times;to_frac(3, 7, 8)** is a legal subexpression.

A function's body consumes whatever operands the call places and returns one value. In RPN and CMD the operands come off the stack you placed them on; in ALG they are the call's arguments. The body's machine settings follow the same contract: a **w**, **set_signed**/**set_unsigned** or **set_deg**/**set_rad** word inside the body moves the mode for the body's duration, and the call boundary puts the machine back exactly as it found it when the body ends - refused or not. A function cannot leak its mode settings, and cannot be undone by one nested inside it; see the [Modes chapter](#h_funcs) for the boundary's full rule.

**The naming field** is an alpha keypad - the bed becomes the keyboard while the field owns the LCD, laid out for program entry as much as for names. The base page carries a-z in order (the top row joins the letters), with the three symbol keys holding **@** (the **3** key), **_** (the **0** key) and the dot key kept as a dot; **Inv** shifts to A-Z and puts **#**, **"** and **,** on those three keys; **Fn** turns the number pad back into digits and fills the letter slots with the program symbols - braces, brackets, pipe, backslash, angle brackets, backtick, quote, slash, bang, dollar, percent, ampersand, asterisk; **Fn+Inv** carries the operator symbols (**~ ^ - + = ; : ?**) from the top left, and a key with no face on a page paints blank and dim rather than wearing its old cap. The number keys and the dot stay live on every page. **C** clears the field, **⌫** deletes, the sign key (relabeled **Esc**) backs out a level writing nothing, and **ENTER** is the space key where the field takes one - which an identifier never does, so there it commits instead; **Fn+ENTER** commits on any field, and the hardware Enter always commits. The cursor pair walks the caret through the text - and so do the hardware's **ArrowLeft**/**ArrowRight** keys - with typing and **⌫** following the caret and the ends clamping; the pair itself shows its arrows (up and down under **Inv**) but types nothing. The gate is the identifier rule itself: a key that cannot appear in a name does nothing, and OK refuses an empty name or one the machine already speaks - a built-in word such as **sin**, **e** or **min**, or another user function's - with an ERR whose reason waits in **Menu** &rarr; **Last error**, the edit surviving. After the commit the field lands on the User Functions list, where the new function's row (name on the left, body preview on the right, the registers' browser grammar) IS the confirmation.

**The description field** is the same alpha keypad with the identifier gate lifted: any printable character, up to 80, typed at the caret the cursor pair (or the hardware arrows) walks. **ENTER** wears the **SPACE** cap for the whole visit - the field takes spaces - so it adds a space to a started description, and on an empty field it is the skip: the function files with no description. The cap is static per field and never flips with the buffer or the caret. **Fn+ENTER** completes a started description, and so does the hardware Enter. After the description commits, the field lands on the User Functions list, where the function's row (name on the left, body preview on the right, the registers' browser grammar) IS the confirmation.

**Editing** is the row's **e** mark: the naming field opens seeded with the stored name, **OK** steps to the description field seeded with the stored description, and the commits re-file under whatever the fields now hold. A rename re-keys the store - the body and description ride the new name - and lines that called the old name refuse from then on, the name being the call. An edit may keep its own name; a collision with another function or a built-in word is refused at the name field, as at creation.

**Deleting** a named function is the registers browser's idiom: the row's **&times;** removes it, no confirm - one visible value, named on the row you are aiming at, and recoverable by naming the line again. **Storage** follows the session: named functions return at launch under **Menu** &rarr; **Stored settings** &rarr; **Remember functions** (on by default), and **Reset all storage** empties them in memory and on disk alike.

`;
