# Practical Projects

## Hinglish overview

Chhote projects se concepts ko jodkar seekho: input lo, state update karo, aur result DOM mein dikhayo. Har project `index.html` standalone hai; browser mein open karke use karein. Calculator, todo list, quiz aur weather lookup apne project folder mein hain.

## Projects and expected behavior

| Project | Try it | Expected result |
|---|---|---|
| Calculator | 12 + 3 | 15; division by zero gets a message |
| Todo | Add a task, check it, delete it | Task appears, marks complete, then is removed |
| Quiz | Answer each question | Feedback and final score appear |
| Weather | Search a city online | Current temperature and humidity appear, or a useful error |

## Real-world use

These patterns build toward dashboards, task trackers, learning tools, and API-backed user interfaces. Weather uses Open-Meteo and needs internet access.

## Interview questions

1. Why use `textContent` for user-visible text?
2. Why does a fetch request need error handling?
3. How would you persist todo items after reloading?

## Practice with solutions

1. Add a clear button to the calculator.

   **Solution:** Add a button and attach a click listener that sets both inputs and the result text to an empty string.

2. Persist todo tasks.

   **Solution:** Store a JSON array in `localStorage` after each change; load and render it on startup. Validate parsed data inside `try/catch`.

3. Prevent repeated quiz answers.

   **Solution:** Keep an `answered` boolean, ignore later clicks once true, and reset it when rendering the next question.
