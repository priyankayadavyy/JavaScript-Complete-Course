# Error Handling

## Hinglish explanation

try/catch exceptions handle karta hai; finally cleanup ke liye hamesha chal sakta hai. Invalid input par meaningful Error throw karein.

## Example and expected output

```js
try { 
    const n=Number("20"); 
    if(!Number.isFinite(n)) throw new Error("Invalid number"); 
    console.log(n); 
    } 
    catch(e) { 
        console.log(e.message); 
        } finally { 
            console.log("finished"); 
            }
```

```text
20
finished
```

## Real-world use

Error Handling ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. try/catch kis errors ko catch kar sakta hai?
2. finally kab execute hota hai?
3. Custom Error class kab banaoge?
