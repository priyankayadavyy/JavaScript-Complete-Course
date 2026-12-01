# Conditions and Loops

## Hinglish explanation

if/else aur switch decisions lete hain; for/while repetition karte hain. Strict equality (===) type conversion surprises se bachata hai.

## Example and expected output

```js
const score=82; console.log(score>=70 ? "Pass" : "Retry"); for(let i=1;i<=3;i++) console.log(i);
```

```text
Pass
1
2
3
```

## Real-world use

Conditions and Loops ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Truthy/falsy values kya hain?
2. switch kab use karna useful hai?
3. for aur while loops mein kya difference hai?

`switch` fixed alternatives ke liye readable hota hai. `break` current loop/switch rokta hai; `continue` current iteration skip karta hai. `while` tab useful hai jab iteration count fixed na ho; `do...while` body ko kam se kam ek baar chalata hai.

```js
let attempts = 0;
while (attempts < 2) attempts++;
console.log(attempts);
switch ("paid") {
  case "paid": console.log("Ship order"); break;
  default: console.log("Wait for payment");
}
```

Output: `2` then `Ship order`.
