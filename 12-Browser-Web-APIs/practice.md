# Browser and Web APIs: Practice with solutions

## Questions

1. Object JSON ke roop mein save karke read karo.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const o={theme:"dark"}; 
localStorage.setItem ("prefs",JSON.stringify(o)); 
console.log (JSON.parse( localStorage.getItem("prefs")).theme);
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: browser and web apis ko app feature mein apply karo.
