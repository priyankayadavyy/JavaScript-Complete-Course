# Interview Questions

## Hinglish explanation

Answer mein simple definition, example, aur pitfall do. Output questions ko scope, coercion aur async order stepwise trace karke solve karo.

## Example and expected output

```js
console.log(typeof null); console.log(Boolean(""),Boolean("0")); Promise.resolve().then(()=>console.log("promise")); console.log("sync");
```

```text
object
false true
sync
promise
```

## Real-world use

Interview Questions ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. typeof null kya hai aur kyon?
2. NaN === NaN ka result kya aur Number.isNaN ka use?
3. Promise callback aur synchronous log ka order predict kaise karoge?
