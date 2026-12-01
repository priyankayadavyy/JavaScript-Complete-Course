# DOM Manipulation: Practice with solutions

## Questions

1. Click par paragraph update karo.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const b = document.querySelector("button"), 
p=document.querySelector("p"); 
b.addEventListener("click",()=>p.textContent = "Updated" );
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: dom manipulation ko app feature mein apply karo.
