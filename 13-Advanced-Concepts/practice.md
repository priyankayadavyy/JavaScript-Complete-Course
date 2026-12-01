# Advanced Concepts: Practice with solutions

## Questions

1. 2, 3, 4 yield karne wala generator banao.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
function* range(){yield 2;yield 3;yield 4;} console.log([...range()]);
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: advanced concepts ko app feature mein apply karo.
