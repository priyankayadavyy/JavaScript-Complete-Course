# Browser and Web APIs

## Hinglish explanation

Web APIs browser capabilities hain, language core nahi. localStorage strings rakhta hai; geolocation/clipboard permissions aur secure context maang sakte hain.

## Example and expected output

```js
// Browser console: localStorage.setItem("theme","dark"); console.log(localStorage.getItem("theme"));
const params=new URLSearchParams("?q=js"); 
console.log(params.get("q"));
```

```text
dark
js
```

## Real-world use

Browser and Web APIs ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. localStorage aur sessionStorage lifetime mein kaise alag?
2. Geolocation API se pehle user permission kyon chahiye?
3. Web API aur JavaScript language feature mein kya farq?

`setTimeout` delayed work aur `setInterval` repeated work schedule karte hain; interval ko `clearInterval` se stop karein. `navigator.geolocation.getCurrentPosition` user permission ke baad location deta hai (HTTPS/localhost required in modern browsers). Clipboard API bhi secure context aur user gesture maang sakti hai. Sensitive secrets browser storage mein save na karein.

```js
const timer = setTimeout(() => console.log("Later"), 1000);
clearTimeout(timer); // callback run hone se pehle cancel
```

Browser demo: open this folder's `index.html`.
Save button writes and reads a theme in local storage.
Location button prompts for permission; coordinates appear only if access is granted.
