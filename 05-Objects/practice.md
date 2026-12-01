# Objects: Practice with solutions

## Questions

1. Object se name lo aur price par 10% discount copy banao.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
const p={name:"Book",price:200}; 
const sale={...p,price:p.price*.9}; 
console.log(sale);
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: objects ko app feature mein apply karo.
