# Arrays

## Hinglish explanation

Array ordered list hai.
index 0 se.
map transform karta hai.
filter select karta hai.
reduce aggregate karta hai.

## Example and expected output

```js
const nums=[1,2,3,4]; 
console.log(nums.map(n=>n*2)); 
console.log(nums.filter(n=>n%2===0)); 
console.log(nums.reduce((a,n)=>a+n,0));
```

```text
[ 2, 4, 6, 8 ]
[ 2, 4 ]
10
```

## Real-world use

Arrays ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. map, filter aur reduce kya return karte hain?
2. find aur filter mein kya difference hai?
3. Array ko mutate kiye bina sort kaise karoge?

`push`/`pop` end par add/remove karte hain; 
`slice` original ko preserve karta hai, 
`splice` mutate karta hai. 
`some` aur `every` boolean checks hain; 
`find` first matching item deta hai. Numeric sorting mein comparator dein: `[10, 2].sort((a, b) => a - b)`.
