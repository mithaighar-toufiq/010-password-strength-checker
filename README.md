<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=10%20PASSWORD%20STRENGTH%20CHECKER%20%28BEGINNER%29&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Check%20password%20strength%20locally%3A%20entropy%20estimate%2C%20crack-time%20estimate%20and%20a%20criteria%20chec&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Crack-time%20estimate%20for%20an%20offline%20attack%20at%2010%20billion%20gues;Live%20criteria%20checklist%2C%20strength%20meter%2C%20show%2Fhide%20toggle%2C%20c;The%20password%20is%20never%20stored%20and%20never%20sent%20anywhere%3B%20the%20pa)](https://github.com/mithaighar-toufiq/010-password-strength-checker)

![Language](https://img.shields.io/badge/JavaScript-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/010-password-strength-checker?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Check password strength locally: entropy estimate, crack-time estimate and a criteria checklist

## Features

| Feature | Details |
|---|---|
| **Feature** | Crack-time estimate for an offline attack at 10 billion guesses/second (average case) |
| **Feature** | Live criteria checklist, strength meter, show/hide toggle, clear button |
| **Feature** | The password is never stored and never sent anywhere; the page works fully offline |

## How It Works

```mermaid
flowchart LR
    A[User] --> B["10 Password Strength Checker (Beginner)"]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
