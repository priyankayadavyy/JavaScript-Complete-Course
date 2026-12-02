# ES6+ Features

## Hinglish explanation

let/const, template literals, destructuring, spread/rest, optional chaining, nullish coalescing, modules modern JS ko expressive banate hain.

## Example and expected output

```js
const user={profile:{name:"Mina"}}; 
const {profile:{name}}=user; 
console.log(`${name}: ${user.theme?.color ?? "blue"}`); 
console.log([... [1,2],3]);
```

```text
Mina: blue
[ 1, 2, 3 ]
```

## Real-world use

ES6+ Features ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. let aur const block scope kya hai?
2. Nullish coalescing aur OR operator mein difference?
3. Named export aur default export mein kya farq hai?

`Map` arbitrary key types rakhta hai; 
`Set` unique values rakhta hai. 
ES modules mein `export`/`import` se code files mein divide hota hai; 
browser mein `<script type="module">` chahiye.

```js
const tags = new Set(["js", "js", "web"]);
const scores = new Map([["Asha", 90]]);
console.log(tags.size, scores.get("Asha"));
```

Output: `2 90`.
