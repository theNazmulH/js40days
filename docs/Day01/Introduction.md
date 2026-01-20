---
title: 'Day 01 - Introduction to JavaScript'
description: 'Deep dive introduction to JavaScript, its nature, history, and how scripts are loaded in the browser.'
---

<div align="center">

# ✨ Introduction to JavaScript 🚀

</div>

---

## What is JavaScript?

### Simple Definition

**JavaScript** is a programming language used to make web pages interactive.  
It can control content, handle user actions, and manage multimedia such as audio and video.

JavaScript primarily runs in the browser to enhance user experience, but it can also run on the **server** using environments like **Node.js**.

---

### Simple Definition (Technical)

**JavaScript is a high-level, object-oriented, multi-paradigm programming language.**

---

### Elaborated Definition

**JavaScript** is a:

- High-level
- Prototype-based, object-oriented
- Multi-paradigm (procedural, OOP, functional)
- Interpreted or Just-In-Time compiled
- Dynamic and single-threaded
- Garbage-collected language

It supports **first-class functions** and uses a **non-blocking event loop** concurrency model.

JavaScript is widely used for scripting web pages and is also supported by databases such as **MongoDB** and **CouchDB** as a scripting or query language.

---

## History of JavaScript

![JavaScript History](https://i.imgur.com/y5xA9rw.png)

---

## Ways to Include JavaScript in HTML

There are **four main ways** to include JavaScript in HTML.  
Each approach affects **HTML parsing**, **script downloading**, and **execution timing**.

### Legend

| Color | Meaning                     |
| ----- | --------------------------- |
| 🟫    | HTML parsing & DOM building |
| 🟥    | Script downloading          |
| 🟩    | Script execution            |

![Script Loading Legend](https://i.imgur.com/gfI5IAi.png)

---

## 1. Script in the `<head>`

### How it works

- 🟫 HTML parsing starts
- 🟥 Parsing **stops** to download script
- 🟩 Script executes immediately

### Drawback

This method **blocks HTML parsing** and delays rendering.  
Avoid unless the script is **critical**.

```html
<!DOCTYPE html>
<html>
    <head>
        <script>
            console.log('Hello from internal JS');
        </script>
    </head>
    <body></body>
</html>
```

::: tip Note
When a script is placed inside the `<head>`, the browser pauses HTML parsing to download and execute the JavaScript.  
At this point, the DOM is not fully built, so JavaScript cannot safely interact with later DOM elements.
:::

---

## 2. Script at the End of `<body>`

![Script at Body End](https://i.imgur.com/K8CJR4V.png)

### How it works

- 🟫 HTML parsing completes first
- 🟥 Script downloads afterward
- 🟩 Script executes after DOM is ready

### Advantage

This avoids blocking HTML rendering and is a **commonly used approach**.

```html
<!DOCTYPE html>
<html>
    <body>
        <script src="main.js"></script>
    </body>
</html>
```

::: warning Limitation
DOM elements appear before JavaScript runs.  
Any content that depends on JavaScript will initially render empty until the script executes.
:::

---

## 3. `<script async>`

### Behavior

- 🟫 HTML parsing continues
- 🟥 Script downloads in parallel
- 🟩 Executes immediately after download

### Use Case

Best for scripts **independent of the DOM**, such as analytics or ads.

---

## 4. `<script defer>`

### Behavior

- 🟫 HTML parsing continues
- 🟥 Script downloads in parallel
- 🟩 Executes **after DOM is fully built**

### Ideal Choice

Best option for scripts that **depend on DOM elements** without blocking rendering.

---

## Best Practice Summary

| Scenario               | Recommended               |
| ---------------------- | ------------------------- |
| DOM-dependent scripts  | `<script defer>`          |
| Independent scripts    | `<script async>`          |
| Simple pages           | Script at end of `<body>` |
| Critical early scripts | Avoid blocking `<head>`   |

---
