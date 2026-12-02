# ES6+ Features: Practice with solutions

## Questions

1. Array copy mein item add karo; missing name ka default do.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const a=[1,2], 
copy=[...a,3]; 
const greet=(name="Guest")=>`Hi ${name}`; 
console.log(copy,greet());
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: es6+ features ko app feature mein apply karo.
