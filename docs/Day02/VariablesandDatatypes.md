# ✨ Variables and Datatypes ✨

## 🧠 What is a Variable?

A **variable** is a kind of **container** that stores data or a value.  
Simply put — a variable is a named space where information can be stored temporarily for later use.

---

## 🎯 Example (with Analogy)

Imagine you have a **drawer** in your room, and you put a **label** on it —  
👉 “Money Drawer”

| Real-life Example         | Programming Example |
| ------------------------- | ------------------- |
| Drawer                    | Variable            |
| Label                     | Variable name       |
| Amount of money           | Value               |
| Putting or changing money | Assign / Reassign   |

---

## 💡 JavaScript Example

```js
let moneyDrawer = 500;
moneyDrawer = 1000;
console.log(moneyDrawer); // 1000
```

---

## 🧾 Variable Anatomy

1. **Name / Label**
2. **Value**
3. **Memory Location**

---

## 💾 Memory Model (Conceptual)

### Stack Memory

- Stores primitive values
- Fast access
- Fixed size

### Heap Memory

- Stores objects, arrays, functions
- Dynamic size
- Referenced from stack

```js
let count = 42;

let user = {
    name: 'John',
    age: 30,
};
```

> ⚠️ Exact memory placement depends on the JS engine.

---

## 🔢 JavaScript Data Types

### Primitive Types

| Type      | Example             |
| --------- | ------------------- |
| Number    | `42`                |
| String    | `"Hello"`           |
| Boolean   | `true`              |
| Undefined | `let x;`            |
| Null      | `null`              |
| Symbol    | `Symbol("id")`      |
| BigInt    | `9007199254740991n` |

```js
let age = 25;
let name = 'JS';
let active = true;
let data = null;
```

⚠️ **Interview Trap**

```js
typeof null; // "object" (JavaScript bug)
```

---

### Reference Types

| Type     | Example        |
| -------- | -------------- |
| Object   | `{}`           |
| Array    | `[]`           |
| Function | `function(){}` |

```js
let arr = [1, 2, 3];
let fn = function () {};
```

---

## 🔍 typeof Operator

```js
typeof 42; // number
typeof 'text'; // string
typeof true; // boolean
typeof {}; // object
typeof []; // object
typeof function () {}; // function
```

---

## 🧪 Knowledge Check

<details>
<summary>Why is this invalid?</summary>

```js
let 2ndPlace = "Silver";
```

✅ Variable names cannot start with numbers.

</details>

---

## 🧱 var vs let vs const

| Feature   | var      | let   | const |
| --------- | -------- | ----- | ----- |
| Scope     | Function | Block | Block |
| Redeclare | ✅       | ❌    | ❌    |
| Reassign  | ✅       | ✅    | ❌    |
| Hoisting  | Yes      | TDZ   | TDZ   |

---

## 🔄 Type Coercion

```js
'5' + 3; // "53"
10 - '4'; // 6
true + 1; // 2
```

<details>
<summary>Output?</summary>

```js
console.log(10 + '20');
console.log('10' - 5);
console.log(true + true);
```

✅ "1020", 5, 2

</details>

---

## 🏋️ Practice Tasks

1. Declare variables using `var`, `let`, `const`
2. Store personal info and log it
3. Try type coercion examples
4. Use `typeof` on mixed arrays
5. Swap two variables without temp
6. Create a book object
7. Primitive vs reference copy
8. Hoisting test with var/let/const
9. Number ↔ String conversion
10. Rectangle area calculator

---

## 🎯 Interview Notes

- Functions are **first-class citizens**
- Arrays are objects
- `typeof null` is a bug
- `const` prevents reassignment, not mutation

---

## ✅ Summary

- Variables store data
- JS has primitive & reference types
- Memory works via stack & heap (conceptually)
- Understanding coercion avoids bugs

---

💯 **Practice daily — mastery comes from repetition.**
