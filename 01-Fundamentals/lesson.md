# JavaScript Fundamentals

## Introduction and setup

JavaScript (JS) web pages ko interactive banata hai aur Node.js jaise runtime ke through server par bhi chal sakta hai. HTML structure, CSS styling, aur JS behavior deta hai. VS Code aur current Node.js install karke `node -v` check karein. `node 01-introduction.js` se example run karein.

## Variables

`const` ko default rakhein; jab value reassign karni ho tab `let`. `var` function-scoped hota hai aur beginners ko unexpected behavior de sakta hai, isliye naye code mein avoid karein.

## Data types

Primitive types: string, number, bigint, boolean, undefined, symbol, null. Objects (including arrays and functions) structured data hain. JavaScript dynamically typed hai: variable ko alag type ki value assign ho sakti hai. `typeof null` historical behavior ke kaaran `"object"` deta hai.

## Operators and conversion

Arithmetic (`+ - * / %`), comparison (`>`, `===`), logical (`&&`, `||`, `!`) aur assignment operators common hain. `===` use karein. `Number("42")` explicit conversion hai; invalid conversion `NaN` deta hai. Empty string falsy, non-empty `"0"` truthy hota hai.

## Comments

`//` short note aur `/* ... */` multi-line explanation ke liye. Comment code ko explain kare, obvious syntax ko repeat na kare.

## Examples and output

Run each `.js` example with Node. Example: `node 03-data-types.js`.

```js
const name = "Asha";
let score = 10;
score += 5;
console.log(`Hi ${name}: ${score}`);
console.log(Number("20") + 1, typeof null);
```

```text
Hi Asha: 15
21 object
```

## Real-world use

Variables hold form input, types describe values, operators calculate totals, and conversion turns text input into usable numbers.

## Interview questions

1. `const`, `let`, and `var` mein scope aur reassignment ka difference?
2. `null` aur `undefined` kya represent karte hain?
3. `==` ke bajaye `===` kab prefer karte hain?
