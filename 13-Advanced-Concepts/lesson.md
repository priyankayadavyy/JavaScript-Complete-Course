# Advanced Concepts

## Hinglish explanation

Prototype chain property lookup/inheritance deta hai. Classes isi model ka syntax hain. Generators yield karke pause/resume hote hain. Unreachable objects garbage collector clean karta hai.

## Example and expected output

```js
class Counter{#n=0; next(){return ++this.#n;}} const c=new Counter(); console.log(c.next(),c.next()); function* ids(){yield 1;yield 2;} console.log([...ids()]);
```

```text
1 2
[ 1, 2 ]
```

## Real-world use

Advanced Concepts ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Prototype chain property lookup kaise karti hai?
2. JavaScript class methods kahan store hote hain?
3. Generator aur normal function mein kya difference hai?

Execution context mein function ke local variables hote hain; lexical scope code ke nesting se resolve hota hai. Class methods prototype par hote hain, jabki instance fields har instance par. Generator `next()` se `{ value, done }` deta hai. Unreachable objects ko garbage collector reclaim kar sakta hai; retained references memory leak bana sakte hain.
