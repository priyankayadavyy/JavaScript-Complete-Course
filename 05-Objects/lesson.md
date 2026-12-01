# Objects

## Hinglish explanation

Object related key-value data ko group karta hai. Methods behavior rakhte hain. Spread shallow copy karta hai. JSON.stringify/parse serialization ke liye hai.

## Example and expected output

```js
const user={ name:"Ravi",greet(){
    return `Hi ${this.name}`;
    }}; 
const { name }= user; 
console.log(user.greet(),name);
```

```text
Hi Ravi Ravi
```

## Real-world use

Objects ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Object destructuring kaise kaam karta hai?
2. Shallow copy aur deep copy mein kya difference hai?
3. JSON mein function values kyon preserve nahi hoti?

Dot notation (`user.name`) simple keys ke liye; 
bracket notation (`user[key]`) dynamic keys ke liye. `Object.keys`, `Object.values`, aur `Object.entries` object data iterate karte hain. `JSON.stringify` functions/undefined properties ko JSON mein preserve nahi karta.
