# Arrays: Practice with solutions

## Questions

1. Even numbers chuno aur sum nikalo.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const a=[1,2,3,4,5,6].filter(n=>n%2===0); 
console.log(a,a.reduce((x,n)=>x+n,0));
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: arrays ko app feature mein apply karo.
