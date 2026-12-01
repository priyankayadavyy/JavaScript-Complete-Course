# Functions

## Hinglish explanation

Function reusable instructions hain. Parameters inputs aur return output hai.
Arrow syntax concise hai.
callback function ko argument ke roop mein pass karte hain.

## Example and expected output

```js
function greet(name="Guest"){
  return `Hi, ${name}`;
  } 
  const double=n=>n*2; 
  console.log(greet("Asha"),double(4));
```

```text
Hi, Asha 8
```

## Real-world use

Functions ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Function declaration aur function expression mein kya farq hai?
2. Default parameter aur rest parameter kaise kaam karte hain?
3. Callback function kya hota hai?

Function declaration is hoisted; 
function expression variable mein assign hota hai. Default parameter missing value ko handle karta hai. 
Rest parameter (`...values`) multiple arguments ko array banata hai. 
Callback example: `[1, 2].map(n => n * 2)`. Recursion mein function apne aap ko call karta hai; 
base case zaroori hai.

```js
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(4));
```

Output: `24`.
