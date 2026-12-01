# Coding Problems

Attempt the problem first, then compare with the solution.

## 1. FizzBuzz

Print 1–15; multiples of 3 print `Fizz`, multiples of 5 print `Buzz`, both print `FizzBuzz`.

```js
for (let n = 1; n <= 15; n++) {
  console.log(n % 15 === 0 ? "FizzBuzz" : n % 3 === 0 ? "Fizz" : n % 5 === 0 ? "Buzz" : n);
}
```

## 2. Count vowels

```js
const countVowels = text => (text.match(/[aeiou]/gi) ?? []).length;
console.log(countVowels("JavaScript")); // 3
```

## 3. Remove duplicates

```js
const unique = values => [...new Set(values)];
console.log(unique([1, 1, 2, 3, 2])); // [1, 2, 3]
```

## Interview prompts

Explain time/space tradeoffs, empty input behavior, and how you would test boundary cases for each solution.
