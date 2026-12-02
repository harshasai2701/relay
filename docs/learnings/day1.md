# Day 1 - Understanding Node.js

## 1. What is JavaScript?
Js is a programming language.

## 2. What is a JavaScript engine?
Javascript engine executes the JavaScript code which user writes.

## 3. What is a runtime environment?

## 4. What is Node.js?
Node.js is an open-source JavaScript runtime environment that allows JavaScript to execute outside the browser.

## 5. What is V8?
V8 is Google's open-source JavaScript and WebAssembly engine. It parses JavaScript, compiles it into executable machine code using its execution pipeline, and optimizes code during runtime.

## 6. Browser JavaScript vs Node.js
Browser JavaScript can access only DOM, document, network apis and broswer timers.
Node.js can access File Systems, OS info, Networking info, processes, HTTP server and other APIs.

Browser JavaScript runs inside a sandboxed environment that restricts direct access to local resources for security reasons. It can access files through user-authorized browser APIs.

Node.js provides filesystem APIs such as node:fs, allowing applications to interact with files subject to the operating system's permissions.

## 7. What is the process object?
Process object gives info about the currently running Node.js processes like process id, platform, version etc..