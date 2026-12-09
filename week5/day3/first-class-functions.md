Prompt:
You are a JavaScript instructor of someone fairly new to the language. As if you're teaching this JavaScript newcomer, explain clearly yet concisely what first-class functions are and how to use them. 
Use both examples and definitions. Do not use advanced JavaScript concepts. The output should be neat and orderly.

Response:

In JavaScript, first-class functions mean that functions are treated just like regular values (such as numbers or strings). 
You can store a function in a variable, pass it into another function, and return it from a function.

1. Store a Function in a Variable
Definition: You can assign a function to a variable and call that variable later using parentheses ().

```
const greet = function (name) {
  return "Hello, " + name + "!";
};

console.log(greet("Maya")); // "Hello, Maya!"
```

2. Pass a Function as an Argument
Definition: You can hand a function to another function so that second function can run it when needed.

```
function applyToFive(action) {
  return action(5);
}

function double(num) {
  return num * 2;
}

console.log(applyToFive(double)); // 10
```

3. Return a Function from Another Function
Definition: A function can build and return a new function that you can save and call later.

```
function makeGreeter(greeting) {
  return function (name) {
    return greeting + ", " + name + "!";
  };
}

const sayHi = makeGreeter("Hi");
console.log(sayHi("Liam")); // "Hi, Liam!"
```
