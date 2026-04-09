export const topicMeta = {
  name: "JavaScript",
  difficulty: "Intermediate",
};

export const questions = [
  {
    id: 1,
    question: "Which keyword declares a block-scoped variable in modern JavaScript?",
    options: ["var", "let", "function", "define"],
    answer: "let",
    explanation: "`let` (and `const`) are block-scoped; `var` is function-scoped.",
  },
  {
    id: 2,
    question: "What does `typeof null` return in JavaScript?",
    options: ["null", "undefined", "object", "boolean"],
    answer: "object",
    explanation: "This is a long-standing language quirk: `typeof null === \"object\"`.",
  },
  {
    id: 3,
    question: "Which method creates a new array by transforming each element?",
    options: ["filter", "reduce", "map", "slice"],
    answer: "map",
    explanation: "`map` returns a new array with each element transformed.",
  },
  {
    id: 4,
    question: "What is the result of `[] + []` in JavaScript?",
    options: ["[]", "0", "NaN", "An empty string"],
    answer: "An empty string",
    explanation: "Both arrays coerce to empty strings, so concatenation yields `\"\"`.",
  },
  {
    id: 5,
    question: "Which statement is true about `const`?",
    options: [
      "The value can never change",
      "The binding cannot be reassigned",
      "It is hoisted like `var`",
      "It is only for numbers",
    ],
    answer: "The binding cannot be reassigned",
    explanation: "`const` prevents reassignment; object properties can still mutate.",
  },
  {
    id: 6,
    question: "What does a `Promise` represent?",
    options: [
      "A synchronous loop",
      "A future value of an async operation",
      "A CSS animation",
      "A DOM event only",
    ],
    answer: "A future value of an async operation",
    explanation: "Promises model eventual completion (success or failure) of async work.",
  },
  {
    id: 7,
    question: "Which operator checks both value and type equality?",
    options: ["==", "===", "=", "!="],
    answer: "===",
    explanation: "Strict equality (`===`) compares without type coercion.",
  },
  {
    id: 8,
    question: "What is a closure?",
    options: [
      "A way to close the browser tab",
      "A function remembering its outer lexical scope",
      "A private npm package",
      "A syntax error",
    ],
    answer: "A function remembering its outer lexical scope",
    explanation: "Closures capture variables from enclosing scopes they were created in.",
  },
  {
    id: 9,
    question: "Which method adds one or more elements to the end of an array?",
    options: ["shift", "unshift", "pop", "push"],
    answer: "push",
    explanation: "`push` appends to the end; `pop` removes from the end.",
  },
  {
    id: 10,
    question: "What does `JSON.parse` do?",
    options: [
      "Removes comments from code",
      "Turns a JSON string into a JavaScript value",
      "Minifies JavaScript files",
      "Validates HTML",
    ],
    answer: "Turns a JSON string into a JavaScript value",
    explanation: "`JSON.parse` deserializes JSON text into JS objects/arrays/primitives.",
  },
];
