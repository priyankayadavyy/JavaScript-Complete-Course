// Prefer const; use let when reassignment is required. Avoid var in new code.
const course = "JavaScript";
let lessonsCompleted = 0;
lessonsCompleted += 1;
console.log(course, lessonsCompleted);
