# Strings and Numbers

## Hinglish explanation

Strings immutable text hain. Number floating point hai; paisa paise/cents mein store karna behtar. Input ko Number() se parse aur validate karein.

## Example and expected output

```js
console.log("  hello ".trim().toUpperCase()); 
console.log(Number("42")+1); 
console.log((19.995).toFixed(2));
```

```text
HELLO
43
20.00
```

## Real-world use

Strings and Numbers ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. String immutable hone ka matlab?
2. Number("12px") aur parseInt("12px") ka result?
3. Money calculations mein floating-point issue kaise avoid karte hain?
