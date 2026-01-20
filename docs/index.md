---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
    name: '40 In-Depth Lectures'
    text: ''
    tagline: A comprehensive JavaScript learning series focused on deep understanding rather than speed. This collection of 40 carefully structured lectures explores JavaScript internals, language behavior, runtime mechanics, and modern patterns. Designed to be studied over several months, each document builds conceptual clarity step by step.
    actions:
        - theme: brand
          text: Start Learning
          link: /Day01/Introduction.md
        - theme: alt
          text: About Me
          link: https://www.nazmul.me

features:
    - title: JavaScript Internals
      details: Understand how JavaScript works under the hood — execution context, call stack, lexical environment, scope chain, hoisting behavior, and memory management. Focuses on why JavaScript behaves the way it does, not just what it does.
    - title: How the Language Behaves
      details: Deep exploration of this binding, closures, prototypes, coercion, equality rules, and function behavior. Learn how small changes in code affect execution and avoid hidden pitfalls in real-world applications.
    - title: Async JavaScript Explained
      details: A clear breakdown of asynchronous JavaScript — event loop, microtasks, macrotasks, promises, async/await, and browser vs Node.js behavior. Understand scheduling, timing, and execution order with practical examples.
---

<style>

.main .tagline,
.heading .text,
.heading .name{
  max-width: 100% !important;
  width: 100% !important;
  text-align: center;
  
}
.main .actions {
    justify-content: center;
}
</style>
