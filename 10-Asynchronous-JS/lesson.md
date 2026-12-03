# Async JavaScript, Promises and async/await

## Hinglish explanation

Async operation baad mein finish ho sakta hai. Promise future value hai. async/await promise flow ko readable banata hai; fetch network response deta hai.

## Example and expected output

```js
const wait = ms => new Promise(
  resolve=>setTimeout(resolve,ms)); 
  async function run(){
    console.log("start"); 
    await wait(10); 
    console.log("done");} run();
```

```text
start, phir thodi der baad done
```

## Real-world use

Async JavaScript, Promises and async/await ka use real apps mein input, data, UI ya repeated business logic ko reliably handle karne ke liye hota hai.

## Interview questions

1. Promise ke teen states kya hain?
2. async function hamesha kya return karta hai?
3. Promise microtask aur setTimeout callback ka order kya hota hai?

`fetch(url)` Promise deta hai. HTTP 404/500 par Promise reject nahi hota, isliye `response.ok` check karein. `Promise.all` independent requests parallel wait karta hai; `Promise.allSettled` sab outcomes deta hai.

```js
async function loadUser() {
  const response = await fetch("https://example.com/user");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
```

Network example hai, ise endpoint ke badle real API URL ke saath use karein.
