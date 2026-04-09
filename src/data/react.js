export const topicMeta = {
  name: "React",
  difficulty: "Intermediate",
};

export const questions = [
  {
    id: 1,
    question: "What hook is used to manage state in a function component?",
    options: ["useEffect", "useState", "useRef", "useContext"],
    answer: "useState",
    explanation: "`useState` is the primary hook for local component state.",
  },
  {
    id: 2,
    question: "What does React use to decide what changed in the UI?",
    options: ["The real DOM only", "A virtual DOM diff", "Canvas pixels", "WebSockets"],
    answer: "A virtual DOM diff",
    explanation: "React reconciles a virtual tree against the previous render to update efficiently.",
  },
  {
    id: 3,
    question: "Which hook runs side effects after render?",
    options: ["useMemo", "useReducer", "useEffect", "useId"],
    answer: "useEffect",
    explanation: "`useEffect` is for subscriptions, data fetching, timers, and DOM sync.",
  },
  {
    id: 4,
    question: "What is the correct way to update state based on the previous value?",
    options: [
      "setCount(count + 1) always",
      "setCount((c) => c + 1)",
      "count++",
      "state = state + 1",
    ],
    answer: "setCount((c) => c + 1)",
    explanation: "Functional updates avoid stale closures when multiple updates batch.",
  },
  {
    id: 5,
    question: "What are props?",
    options: [
      "Internal state only",
      "Inputs passed from parent to child",
      "CSS class names",
      "Router paths",
    ],
    answer: "Inputs passed from parent to child",
    explanation: "Props are read-only data flowing down the component tree.",
  },
  {
    id: 6,
    question: "Which API shares state across many components without prop drilling?",
    options: ["useRef", "Context", "useId", "memo"],
    answer: "Context",
    explanation: "React Context lets descendants subscribe to a provided value.",
  },
  {
    id: 7,
    question: "What key rule must hooks follow?",
    options: [
      "Only call hooks inside React functions or custom hooks",
      "Call hooks after async awaits freely",
      "Call hooks inside loops unconditionally",
      "Hooks can be called from class methods",
    ],
    answer: "Only call hooks inside React functions or custom hooks",
    explanation: "Hooks must be called unconditionally at the top level of React functions.",
  },
  {
    id: 8,
    question: "What does `key` help React do in lists?",
    options: [
      "Style list items",
      "Identify stable identity for reconciliation",
      "Encrypt props",
      "Enable TypeScript",
    ],
    answer: "Identify stable identity for reconciliation",
    explanation: "Keys help React match elements across renders for correct updates.",
  },
  {
    id: 9,
    question: "What is `useMemo` mainly used for?",
    options: [
      "Storing DOM refs",
      "Caching a computed value between renders",
      "Fetching data automatically",
      "Replacing all useEffect calls",
    ],
    answer: "Caching a computed value between renders",
    explanation: "`useMemo` memoizes expensive calculations when dependencies are unchanged.",
  },
  {
    id: 10,
    question: "Which component pattern prevents unnecessary re-renders when props are shallowly equal?",
    options: ["StrictMode", "Suspense", "memo", "Fragment"],
    answer: "memo",
    explanation: "`React.memo` wraps components to skip re-render if props are unchanged.",
  },
];
