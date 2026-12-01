# DOM Manipulation

## Hinglish explanation

DOM HTML ka object tree hai. querySelector element chunta hai; textContent content update karta hai; event listener user interaction handle karta hai. Browser page mein run karein.

## Example and expected output

```js
const button=document.querySelector("button"); 
const output=document.querySelector("p"); 
button.addEventListener("click",() => output.textContent = "Clicked" );
```

```text
Click ke baad paragraph: Clicked
```

## Real-world use

DOM Manipulation ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. DOM kya represent karta hai?
2. textContent ko innerHTML se safer kyon maana jata hai?
3. Event bubbling kya hai?
