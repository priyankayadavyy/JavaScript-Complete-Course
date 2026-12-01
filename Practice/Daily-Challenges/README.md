# Daily JavaScript Challenges

Use these short prompts for deliberate practice. Expected solutions are included so learners can self-check.

## Challenge 1: Sum an array

```js
const sum = values => values.reduce((total, value) => total + value, 0);
console.log(sum([2, 3, 5])); // 10
```

## Challenge 2: Capitalize a name

```js
const capitalize = text => text ? text[0].toUpperCase() + text.slice(1).toLowerCase() : "";
console.log(capitalize("aSHA")); // Asha
```

## Challenge 3: Safe division

```js
function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
try { console.log(divide(12, 3)); } catch (error) { console.log(error.message); }
```

**Interview questions:** What should empty input return for sum? Why guard division by zero? How would you test Unicode names?
