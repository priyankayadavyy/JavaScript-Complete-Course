# Error Handling: Practice with solutions

## Questions

1. Invalid numeric input par error throw aur catch karo.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
try {
    const n = Number("abc");
    if (!Number.isFinite(n)) throw new Error("Invalid number");
    } catch(e) {
        console.log(e.message);
        }
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: error handling ko app feature mein apply karo.
