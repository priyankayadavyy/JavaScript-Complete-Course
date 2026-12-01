# Scope, Closures, this: Practice with solutions

## Questions

1. Closure counter likho.
2. Empty ya invalid input par expected behavior kya hona chahiye?
3. Ek real feature socho jahan yeh concept kaam aaye.

## Solutions

1.

```js
function counter(){
    let n=0;
    return ()=>++n;
    } 
    const inc = counter(); 
    console.log ( inc(), inc());
```

2. Input validate karo aur invalid case ko clearly handle karo.
3. Is module ka real-world use: scope, closures, this ko app feature mein apply karo.
