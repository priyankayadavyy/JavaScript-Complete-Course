# Scope, Closures, this

## Hinglish explanation

Scope variable access define karta hai. Closure outer scope yaad rakhta hai. this call-site par nirbhar karta hai; arrow function apna this nahi banata.

## Example and expected output

```js
function make () {
    let n=0;
    return ()=>++n;
    } 
    const next=make(); 
    console.log( next(), next());
```

```text
1 2
```

## Real-world use

Scope, Closures, this ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Closure kya hai aur kab useful hai?
2. Lexical scope kya hota hai?
3. Arrow function ka this normal function se kaise alag hai?
