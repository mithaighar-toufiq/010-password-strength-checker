# #10 Password Strength Checker (Beginner)

Built by MITHAIGHAR TOUFIQ

Check password strength locally: entropy estimate, crack-time estimate and a criteria checklist.

## Features
- Entropy in bits from character-pool size and length, with penalties for common passwords, repeats, keyboard/alphabet sequences, years and the capitalised-word+digits pattern
- Crack-time estimate for an offline attack at 10 billion guesses/second (average case)
- Live criteria checklist, strength meter, show/hide toggle, clear button
- The password is never stored and never sent anywhere; the page works fully offline

## How to run
Double-click `index.html`. Works offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript. No storage of any kind.

## Honest limitations
- Entropy and crack time are estimates, not guarantees; real attackers use dictionaries and leaked-password lists, which this small built-in common-password list only samples.
- A "strong" result does not make a reused password safe — use a unique password per site, ideally from a password manager.
