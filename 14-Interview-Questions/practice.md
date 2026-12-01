# Interview Questions: Practice with solutions

## Questions

1. Duplicate remove karo; sync, promise, timeout log order batao.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const unique=values=>[...new Set(values)]; console.log(unique([1,1,2])); // Order: sync, promise, timeout.
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: interview questions ko app feature mein apply karo.
