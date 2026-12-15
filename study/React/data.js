// data.js - Complete Content Database for the React Interview Handbook
const REACT_HANDBOOK_DATA = {
  chapters: [
    {
      id: "fundamentals",
      title: "1. React Fundamentals",
      timeAllocated: "5 min",
      description: "Understand the core building blocks of React: Virtual DOM, Diffing, Components, and the lifecycle.",
      sections: [
        {
          title: "What is React?",
          content: `
            <p><strong>React</strong> is a free, open-source JavaScript library developed by Meta (formerly Facebook) for building user interfaces, specifically single-page applications. It allows developers to create reusable UI components that manage their own state.</p>
            
            <div class="info-box tip">
              <strong>💡 Pro Tip:</strong> In interviews, never call React a "framework". It is a "library" because it only focuses on the View layer of an application (the MVC pattern). You have to choose your own libraries for routing, state management, and API calls.
            </div>

            <h4>Real-life Analogy: Lego Bricks</h4>
            <p>Imagine building a Lego castle. Instead of molding the entire castle out of a single giant block of plastic, you use small, standardized, reusable bricks (Components). If one brick breaks or needs to be a different color, you don't rebuild the whole castle; you just swap out or modify that specific brick.</p>
          `
        },
        {
          title: "Why React? (Benefits)",
          content: `
            <ul>
              <li><strong>Component-Based Architecture:</strong> Write once, reuse everywhere.</li>
              <li><strong>Declarative UI:</strong> You describe <em>what</em> the UI should look like based on the current state, and React handles <em>how</em> to update the DOM.</li>
              <li><strong>Virtual DOM:</strong> Boosts performance by reducing slow, direct manipulations of the browser's real DOM.</li>
              <li><strong>Strong Ecosystem:</strong> Vast community, rich packages, and easy transition to mobile via React Native.</li>
            </ul>
          `
        },
        {
          title: "SPA vs MPA",
          content: `
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Single Page Application (SPA)</th>
                  <th>Multi Page Application (MPA)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Page Reloads</strong></td>
                  <td>Only loads once. Navigation is virtual (instant).</td>
                  <td>Reloads the entire page on every route change.</td>
                </tr>
                <tr>
                  <td><strong>Performance</strong></td>
                  <td>Fast transitions after initial load.</td>
                  <td>Slower transitions (server must render each page).</td>
                </tr>
                <tr>
                  <td><strong>SEO</strong></td>
                  <td>Requires client-side JS (harder for standard bots, though improved).</td>
                  <td>Excellent out of the box (pre-rendered HTML from server).</td>
                </tr>
                <tr>
                  <td><strong>User Experience</strong></td>
                  <td>Feels like a native app (fluid and smooth).</td>
                  <td>Traditional website feel with white flashes on load.</td>
                </tr>
              </tbody>
            </table>
          `
        },
        {
          title: "JSX (JavaScript XML)",
          content: `
            <p><strong>JSX</strong> is a syntax extension for JavaScript that allows you to write HTML-like markup directly inside JavaScript files. It is not understood directly by browsers, so build tools like Babel/Vite compile JSX down to regular <code>React.createElement()</code> function calls.</p>
            
            <div class="code-container">
              <div class="code-header"><span>JSX Code</span></div>
              <pre><code>const element = &lt;h1 className="title"&gt;Hello World!&lt;/h1&gt;;</code></pre>
            </div>
            
            <div class="code-container">
              <div class="code-header"><span>Compiled JS Code (Babel)</span></div>
              <pre><code>const element = React.createElement('h1', { className: 'title' }, 'Hello World!');</code></pre>
            </div>
          `
        },
        {
          title: "Virtual DOM & Diffing Algorithm",
          content: `
            <p>The <strong>Virtual DOM (VDOM)</strong> is a lightweight, in-memory representation of the real DOM. Updating the real DOM is computationally expensive. React solves this by keeping a copy of the DOM in memory.</p>

            <h4>Reconciliation & Diffing Process:</h4>
            <ol>
              <li>When state changes, React creates a new Virtual DOM tree representing the updated UI.</li>
              <li>React runs a <strong>Diffing Algorithm</strong> to compare this new tree with the previous Virtual DOM tree.</li>
              <li>It identifies the exact differences (the "diff").</li>
              <li>React updates <em>only</em> those specific changes in the real DOM in a single batch (a process called <strong>Reconciliation</strong>).</li>
            </ol>

            <div class="info-box note">
              <strong>O(n) Complexity:</strong> Normal tree comparison algorithms take O(n³) time. React uses heuristic algorithms to achieve O(n) complexity, assuming components of different types produce different trees and keys are provided to stable elements.
            </div>
          `
        },
        {
          title: "React Lifecycle (Functional Components)",
          content: `
            <p>In functional components, we don't have traditional lifecycle methods like <code>componentDidMount</code>, <code>componentDidUpdate</code>, or <code>componentWillUnmount</code>. Instead, we use the <strong>useEffect</strong> hook to handle side effects during these phases.</p>
            <ul>
              <li><strong>Mounting:</strong> Element is created and inserted into the DOM. (useEffect with empty dependency array <code>[]</code>).</li>
              <li><strong>Updating:</strong> Component updates due to prop or state changes. (useEffect with dependencies <code>[prop, state]</code>).</li>
              <li><strong>Unmounting:</strong> Component is removed from the DOM. (Clean-up function returned inside useEffect).</li>
            </ul>
          `
        }
      ],
      quiz: [
        {
          question: "Which of the following is true about React?",
          options: [
            "It is a full-featured MVC framework.",
            "It is a front-end JavaScript library focused solely on the view layer.",
            "It does not support single-page applications.",
            "It interacts directly with the real DOM for every update."
          ],
          correct: 1,
          explanation: "React is a library, not a framework. It focuses on rendering views and uses the Virtual DOM instead of direct real DOM manipulation."
        },
        {
          question: "What does Babel do with JSX?",
          options: [
            "It styles the JSX components using inline CSS.",
            "It compiles JSX into React.createElement() calls.",
            "It executes JSX on the server side.",
            "It minifies the HTML files."
          ],
          correct: 1,
          explanation: "Browsers don't understand JSX natively. Babel compiles it into standard React.createElement() JavaScript calls."
        }
      ]
    },
    {
      id: "hooks",
      title: "2. Functional Components & Hooks",
      timeAllocated: "5 min",
      description: "Dive deep into modern React hooks (useState, useEffect, useRef, useContext, useReducer, and performance hooks).",
      sections: [
        {
          title: "Why Modern React Uses Functional Components",
          content: `
            <p>Originally, class components were the only way to manage state and lifecycle. In React 16.8, **Hooks** were introduced, enabling functional components to do everything classes could, but with significant benefits:</p>
            <ul>
              <li><strong>No <code>this</code> binding:</strong> Eliminates confusing JavaScript context bugs.</li>
              <li><strong>Better code sharing:</strong> Write custom hooks to share stateful logic easily without nesting components.</li>
              <li><strong>Smaller bundle size:</strong> Functional components compile better and compress smaller than classes.</li>
            </ul>
          `
        },
        {
          title: "Rules of Hooks (Extremely Important)",
          content: `
            <div class="info-box warning">
              <strong>⚠️ Rules of Hooks:</strong>
              <ol>
                <li><strong>Only Call Hooks at the Top Level:</strong> Don't call hooks inside loops, conditions, or nested functions. Hooks rely on the call order to stay consistent.</li>
                <li><strong>Only Call Hooks from React Functions:</strong> Call them from React functional components or custom hooks, never from ordinary JS functions.</li>
              </ol>
            </div>
          `
        },
        {
          title: "useState Hook",
          content: `
            <p><strong>useState</strong> lets you add React state to functional components. State is local, reactive data that triggers a re-render when changed.</p>
            
            <div class="code-container">
              <div class="code-header"><span>useState Syntax & Usage</span></div>
              <pre><code>import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  // Functional update (safer when new state depends on previous state)
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  return (
    &lt;button onClick={increment}&gt;Count: {count}&lt;/button&gt;
  );
}</code></pre>
            </div>
            
            <div class="info-box warning">
              <strong>⚠️ Common Mistake:</strong> Direct state mutation (e.g., <code>count = count + 1</code> or <code>state.items.push(x)</code>) is a major interview red flag. Always use the setter function so React knows it must re-render the UI.
            </div>
          `
        },
        {
          title: "useEffect Hook",
          content: `
            <p><strong>useEffect</strong> is used to synchronize your component with an external system (performing API calls, setting up event listeners, timers, manual DOM tweaks).</p>

            <div class="code-container">
              <div class="code-header"><span>useEffect Patterns</span></div>
              <pre><code>useEffect(() => {
  console.log("Runs on every render!");
});

useEffect(() => {
  console.log("Runs ONLY once when the component mounts!");
}, []);

useEffect(() => {
  console.log("Runs on mount, and whenever 'count' changes!");
}, [count]);

useEffect(() => {
  const timer = setInterval(() => console.log("Tick"), 1000);
  
  // Cleanup function: runs before component unmounts or before rerun
  return () => clearInterval(timer);
}, []);</code></pre>
            </div>
          `
        },
        {
          title: "useRef Hook",
          content: `
            <p><strong>useRef</strong> serves two primary purposes:</p>
            <ol>
              <li><strong>Accessing DOM nodes:</strong> Directly reference and interact with HTML elements (e.g., focus input).</li>
              <li><strong>Persisting values:</strong> Hold a mutable value that stays updated across renders but <em>does not trigger a re-render</em> when changed.</li>
            </ol>

            <div class="code-container">
              <div class="code-header"><span>useRef Example</span></div>
              <pre><code>import React, { useRef } from 'react';

function TextInputWithFocusButton() {
  const inputEl = useRef(null);
  const clickCount = useRef(0); // Tracks clicks without re-rendering

  const onButtonClick = () => {
    // Focus the input
    inputEl.current.focus();
    
    // Mutate reference value
    clickCount.current += 1;
    console.log("Clicked:", clickCount.current);
  };

  return (
    &lt;&gt;
      &lt;input ref={inputEl} type="text" /&gt;
      &lt;button onClick={onButtonClick}&gt;Focus & Track&lt;/button&gt;
    &lt;/&gt;
  );
}</code></pre>
            </div>
          `
        },
        {
          title: "useContext Hook",
          content: `
            <p><strong>useContext</strong> provides a way to pass data through the component tree without having to pass props down manually at every level (solving the **Prop Drilling** problem).</p>
            
            <div class="code-container">
              <div class="code-header"><span>useContext Example</span></div>
              <pre><code>import React, { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    &lt;ThemeContext.Provider value="dark"&gt;
      &lt;Toolbar /&gt;
    &lt;/ThemeContext.Provider&gt;
  );
}

function Toolbar() {
  return &lt;Button /&gt;; // No props drilling needed here!
}

function Button() {
  const theme = useContext(ThemeContext);
  return &lt;button className={theme}&gt;I am styled by context!&lt;/button&gt;;
}</code></pre>
            </div>
          `
        },
        {
          title: "useReducer Hook",
          content: `
            <p><strong>useReducer</strong> is an alternative to <code>useState</code>. It is preferred when you have complex state logic involving multiple sub-values, or when the next state depends on the previous one. It behaves similarly to Redux.</p>

            <div class="code-container">
              <div class="code-header"><span>useReducer Example</span></div>
              <pre><code>const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    &lt;&gt;
      Count: {state.count}
      &lt;button onClick={() => dispatch({ type: 'increment' })}&gt;+&lt;/button&gt;
      &lt;button onClick={() => dispatch({ type: 'decrement' })}&gt;-&lt;/button&gt;
    &lt;/&gt;
  );
}</code></pre>
            </div>
          `
        },
        {
          title: "Other Hooks: useMemo, useCallback, and concurrency hooks",
          content: `
            <ul>
              <li><strong>useMemo:</strong> Returns a <em>memoized value</em>. Recomputes only when dependencies change. Useful for heavy calculations.</li>
              <li><strong>useCallback:</strong> Returns a <em>memoized callback function</em>. Prevents unnecessary re-creation of functions on every render (useful when passing callbacks to optimized child components using <code>React.memo</code>).</li>
              <li><strong>useTransition:</strong> Lets you update state without blocking the UI. Marks states updates as non-blocking transition updates (useful for keeping input responsive during search filter rendering).</li>
              <li><strong>useDeferredValue:</strong> Lets you defer updating a part of the UI. Similar to debouncing, it keeps the previous value until a rendering cycle completes.</li>
            </ul>
          `
        }
      ],
      quiz: [
        {
          question: "Which of the following is a rule of React Hooks?",
          options: [
            "Hooks can be called inside if-else blocks.",
            "Hooks can be called inside helper JS functions.",
            "Hooks must only be called at the top level of React functions.",
            "Hooks can be called inside loops."
          ],
          correct: 2,
          explanation: "Hooks must always be called at the top level of a React functional component or custom hook to maintain consistent execution order."
        },
        {
          question: "What is the primary difference between useMemo and useCallback?",
          options: [
            "useMemo returns a memoized value; useCallback returns a memoized function.",
            "useMemo is for API calls; useCallback is for event handling.",
            "useMemo triggers a re-render; useCallback does not.",
            "useMemo is class-based; useCallback is function-based."
          ],
          correct: 0,
          explanation: "useMemo caches the results of a calculation, whereas useCallback caches the function definition itself to prevent recreating it on every render."
        }
      ]
    },
    {
      id: "props-vs-state",
      title: "3. Props vs State",
      timeAllocated: "3 min",
      description: "Understand the differences between dynamic state and read-only props, and how data flows down the component tree.",
      sections: [
        {
          title: "Definitions & Key Differences",
          content: `
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Props (Properties)</th>
                  <th>State</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Definition</strong></td>
                  <td>Configuration passed to a component by its parent.</td>
                  <td>Data managed locally inside a component.</td>
                </tr>
                <tr>
                  <td><strong>Mutability</strong></td>
                  <td>Read-only (Immutable). A component cannot edit its own props.</td>
                  <td>Mutable. Component can update its state using setters.</td>
                </tr>
                <tr>
                  <td><strong>Component Role</strong></td>
                  <td>Receives parameters like a function argument.</td>
                  <td>Like local variables declared within a function.</td>
                </tr>
                <tr>
                  <td><strong>Triggers Re-render</strong></td>
                  <td>Yes, when parent updates props.</td>
                  <td>Yes, when state change setter is invoked.</td>
                </tr>
              </tbody>
            </table>
          `
        },
        {
          title: "One-Way Data Flow & Lifting State Up",
          content: `
            <p>React features a <strong>one-way data flow</strong> (unidirectional). Data travels down from Parent components to Child components via props. Children cannot send data directly back up.</p>

            <h4>Lifting State Up:</h4>
            <p>If two sibling components need access to the same state, you must "lift" the state up to their closest common ancestor. The ancestor manages the state and passes both the state value and an update handler function down to the children as props.</p>

            <div class="code-container">
              <div class="code-header"><span>Lifting State Up Example</span></div>
              <pre><code>function Parent() {
  const [inputValue, setInputValue] = useState("");
  return (
    &lt;div&gt;
      &lt;ChildInput value={inputValue} onChange={setInputValue} /&gt;
      &lt;ChildDisplay value={inputValue} /&gt;
    &lt;/div&gt;
  );
}

function ChildInput({ value, onChange }) {
  return &lt;input value={value} onChange={e =&gt; onChange(e.target.value)} /&gt;;
}

function ChildDisplay({ value }) {
  return &lt;p&gt;Input text is: {value}&lt;/p&gt;;
}</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Can a child component directly modify the props it receives?",
          options: [
            "Yes, props are mutable.",
            "No, props are read-only and immutable.",
            "Yes, but only if they are numbers.",
            "Yes, using the setProps hook."
          ],
          correct: 1,
          explanation: "Props are strictly read-only (immutable). To update values, the parent must pass down an update handler function as a prop."
        }
      ]
    },
    {
      id: "rendering",
      title: "4. React Rendering",
      timeAllocated: "3 min",
      description: "Explore why components render, how React.memo works, why keys are essential, and the Reconciliation process.",
      sections: [
        {
          title: "Why does React Re-render?",
          content: `
            <p>A component re-renders when:</p>
            <ol>
              <li>Its <strong>state changes</strong>.</li>
              <li>Its <strong>props change</strong>.</li>
              <li>Its <strong>parent component re-renders</strong> (default React behavior, even if props didn't change!).</li>
            </ol>
          `
        },
        {
          title: "React.memo",
          content: `
            <p>By default, when a parent component re-renders, all of its child components re-render as well. If a child component is rendering slow and static, you can wrap it in <code>React.memo</code> to skip re-rendering if its props have not changed.</p>
            
            <div class="code-container">
              <div class="code-header"><span>React.memo Usage</span></div>
              <pre><code>import React from 'react';

const StaticComponent = React.memo(function MyComponent({ label }) {
  console.log("Renders only if 'label' changes!");
  return &lt;div&gt;{label}&lt;/div&gt;;
});</code></pre>
            </div>
          `
        },
        {
          title: "Why React Needs Keys",
          content: `
            <p>When rendering lists of elements, React requires a unique <code>key</code> prop for each item. The <code>key</code> helps React identify which items have changed, been added, or been removed. This enables the Diffing Algorithm to optimize rendering.</p>
            
            <div class="info-box warning">
              <strong>⚠️ Why NOT to use array index as a key:</strong>
              If you reorder, insert, or delete items from a list, using the index as a key can lead to bugs with state mapping, input values, and transitions. React assumes elements at index 'x' are the same, leading to incorrect UI updates. Always use a unique ID (e.g. <code>item.id</code>).
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Why should you avoid using an array index as a key for list rendering?",
          options: [
            "It will throw a compilation error.",
            "It will prevent CSS styles from applying.",
            "Reordering lists can cause bugs with component state and incorrect UI rendering.",
            "It makes the page reload automatically."
          ],
          correct: 2,
          explanation: "Using the index as a key can break DOM element reuse and component state binding when lists are reordered, filtered, or deleted."
        }
      ]
    },
    {
      id: "event-handling",
      title: "5. Event Handling",
      timeAllocated: "2 min",
      description: "Learn how event handlers operate under the hood in React, Synthetic Events, and stopping default actions.",
      sections: [
        {
          title: "Synthetic Events",
          content: `
            <p>React wraps standard browser events in a cross-browser wrapper called <strong>SyntheticEvent</strong>. This ensures that events behave identically across different browsers (e.g. Chrome, Safari, Firefox, Edge).</p>
            
            <div class="code-container">
              <div class="code-header"><span>Event Handlers</span></div>
              <pre><code>function Form() {
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents default form submit reload behavior
    e.stopPropagation(); // Stops the event from bubbling up to parents
    console.log("Submitted!");
  };

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
            </div>
          `
        },
        {
          title: "Event Bubbling vs Capturing",
          content: `
            <p>Events bubble up by default from child to parent components. Use <code>e.stopPropagation()</code> to prevent parents from intercepting child clicks.</p>
            
            <div class="code-container">
              <div class="code-header"><span>Passing Parameters to Handlers</span></div>
              <pre><code>// Correct: Pass arrow function
&lt;button onClick={() => handleDelete(item.id)}&gt;Delete&lt;/button&gt;

// INCORRECT: Invokes immediately on render
&lt;button onClick={handleDelete(item.id)}&gt;Delete&lt;/button&gt;</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "What is a SyntheticEvent in React?",
          options: [
            "An event generated by a server-side simulator.",
            "A fake event used solely for unit testing.",
            "A cross-browser wrapper around the browser's native event object.",
            "A custom event created using WebSockets."
          ],
          correct: 2,
          explanation: "SyntheticEvent is React's cross-browser event wrapper that standardizes event object interfaces across all major browsers."
        }
      ]
    },
    {
      id: "forms",
      title: "6. Forms",
      timeAllocated: "2 min",
      description: "Controlled vs Uncontrolled components: understand when to let state manage values or use references.",
      sections: [
        {
          title: "Controlled Components (Single Source of Truth)",
          content: `
            <p>In a <strong>Controlled Component</strong>, the form input element's value is driven by React state. React acts as the "Single Source of Truth".</p>
            
            <div class="code-container">
              <div class="code-header"><span>Controlled Form</span></div>
              <pre><code>function ControlledForm() {
  const [name, setName] = useState("");

  return (
    &lt;input 
      type="text" 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    /&gt;
  );
}</code></pre>
            </div>
          `
        },
        {
          title: "Uncontrolled Components (Direct DOM Access)",
          content: `
            <p>In an <strong>Uncontrolled Component</strong>, form data is handled by the DOM itself. You use a <code>useRef</code> to query the value when needed (e.g. on form submission).</p>
            
            <div class="code-container">
              <div class="code-header"><span>Uncontrolled Form</span></div>
              <pre><code>function UncontrolledForm() {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Input Value: " + inputRef.current.value);
  };

  return (
    &lt;form onSubmit={handleSubmit}&gt;
      &lt;input type="text" ref={inputRef} /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
            </div>
            
            <div class="info-box note">
              <strong>📁 File Inputs:</strong> In React, <code>&lt;input type="file" /&gt;</code> is <em>always</em> uncontrolled because file selection is read-only from the browser's security standpoint. You must always use <code>useRef</code> to retrieve chosen files.
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Why is a file input component (<input type='file' />) always uncontrolled in React?",
          options: [
            "React doesn't support file elements.",
            "Its value is read-only and managed directly by the browser for security reasons.",
            "You must styling it with custom CSS first.",
            "It requires Redux to handle state."
          ],
          correct: 1,
          explanation: "Because you cannot set the value of a file input programmatically due to browser security restrictions, file inputs must be uncontrolled."
        }
      ]
    },
    {
      id: "api-calls",
      title: "7. API Calls",
      timeAllocated: "3 min",
      description: "Managing API interactions: HTTP methods, useEffect calls, loading/error flags, and fetch vs Axios.",
      sections: [
        {
          title: "What is an API? (Restaurant Analogy)",
          content: `
            <p>Think of yourself as a customer at a restaurant table (Client). The kitchen contains the chefs and ingredients (Server/Database). The waiter is the **API**. You request a dish (Request) via the waiter. The waiter brings your request to the kitchen, and then returns to your table with the prepared food (JSON Response).</p>
          `
        },
        {
          title: "fetch() vs Axios",
          content: `
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Fetch API (Native)</th>
                  <th>Axios Library</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Installation</strong></td>
                  <td>Built-in to browsers.</td>
                  <td>Requires package installation (<code>npm i axios</code>).</td>
                </tr>
                <tr>
                  <td><strong>JSON Conversion</strong></td>
                  <td>Requires extra step (<code>res.json()</code>).</td>
                  <td>Performs automatic JSON transformation.</td>
                </tr>
                <tr>
                  <td><strong>Error Handling</strong></td>
                  <td>Doesn't throw error on bad response codes (e.g. 404, 500).</td>
                  <td>Automatically rejects promise on HTTP error codes (e.g. 4xx, 5xx).</td>
                </tr>
                <tr>
                  <td><strong>Timeouts / Interceptors</strong></td>
                  <td>Not natively supported (requires AbortController).</td>
                  <td>Built-in support for request interception and timeout limits.</td>
                </tr>
              </tbody>
            </table>
          `
        },
        {
          title: "API Integration Pattern (with Loading & Error)",
          content: `
            <div class="code-container">
              <div class="code-header"><span>Typical API Fetch Component</span></div>
              <pre><code>import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://api.example.com/users");
        if (!response.ok) {
          throw new Error("HTTP error! Status: " + response.status);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Run on mount

  if (loading) return &lt;p&gt;Loading users...&lt;/p&gt;;
  if (error) return &lt;p&gt;Error loading: {error}&lt;/p&gt;;

  return (
    &lt;ul&gt;
      {users.map(user =&gt; &lt;li key={user.id}&gt;{user.name}&lt;/li&gt;)}
    &lt;/ul&gt;
  );
}</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "How does fetch() handle HTTP errors like 404 or 500?",
          options: [
            "It automatically throws an exception to trigger the catch block.",
            "It redirects the page to a 404 screen.",
            "It resolves the promise normally, and sets 'response.ok' to false.",
            "It crashes the React component."
          ],
          correct: 2,
          explanation: "Native fetch() does not reject on HTTP errors (e.g. 404, 500). It resolves the promise successfully. You must check 'response.ok' manually."
        }
      ]
    },
    {
      id: "routing",
      title: "8. Routing",
      timeAllocated: "3 min",
      description: "Navigate routes in SPAs with React Router: Route params, NavLinks, dynamic pages, and protectors.",
      sections: [
        {
          title: "React Router Core Concepts",
          content: `
            <ul>
              <li><strong>BrowserRouter:</strong> Wraps the app, enabling HTML5 history API features.</li>
              <li><strong>Routes:</strong> Container for all specific Route mappings.</li>
              <li><strong>Route:</strong> Maps a URL path to a specific component. (e.g. <code>&lt;Route path="/about" element={&lt;About /&gt;} /&gt;</code>)</li>
              <li><strong>Link vs Anchor (&lt;a&gt;):</strong> Use React Router's <code>&lt;Link&gt;</code> or <code>&lt;NavLink&gt;</code> instead of an HTML anchor <code>&lt;a href&gt;</code>. Anchors reload the browser page, destroying application state; Links perform dynamic routing client-side.</li>
            </ul>
          `
        },
        {
          title: "Use Hooks: useNavigate, useParams, and useSearchParams",
          content: `
            <div class="code-container">
              <div class="code-header"><span>Navigation and Parameters Hooks</span></div>
              <pre><code>import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

function UserProfile() {
  const navigate = useNavigate();
  const { userId } = useParams(); // Retrieves value from route: /users/:userId
  const [searchParams] = useSearchParams(); // Retrieves query params: ?ref=newsletter
  const referral = searchParams.get('ref');

  return (
    &lt;div&gt;
      &lt;p&gt;Profile for User ID: {userId}&lt;/p&gt;
      &lt;p&gt;Referral Source: {referral}&lt;/p&gt;
      &lt;button onClick={() =&gt; navigate('/dashboard')}&gt;
        Go back to Dashboard
      &lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Why should you use the Link component instead of an HTML <a> tag in React Router?",
          options: [
            "HTML <a> tags don't support custom CSS.",
            "<a> tags will reload the entire webpage, discarding local React state.",
            "Link is faster to write.",
            "Link has a built-in search engine."
          ],
          correct: 1,
          explanation: "React Router's Link component intercepts click events and routes client-side. An <a> tag forces a full page reload, which erases memory state."
        }
      ]
    },
    {
      id: "state-management",
      title: "9. State Management",
      timeAllocated: "3 min",
      description: "From local state to global stores: comparing useState, Context API, and Redux Toolkit.",
      sections: [
        {
          title: "When to use Local, Context, or Global Redux State?",
          content: `
            <ul>
              <li><strong>Local State (useState/useReducer):</strong> Best for simple, self-contained UI logic (e.g. toggle mobile menu, track input field, modal open state).</li>
              <li><strong>Context API:</strong> Best for low-frequency global settings (e.g. current UI Theme, Language preferences, Authentication status). Frequent updates will trigger re-renders on all descendants.</li>
              <li><strong>Redux Toolkit (RTK):</strong> Best for high-frequency, complex state updates across dynamic components (e.g. shopping cart, interactive dashboard widget, offline data synchronization).</li>
            </ul>
          `
        },
        {
          title: "Redux Toolkit Architecture",
          content: `
            <p>Redux forces a structured data flow architecture:</p>
            <ul>
              <li><strong>Store:</strong> Single source of truth containing global application state.</li>
              <li><strong>Actions:</strong> Plain JavaScript objects explaining what event happened.</li>
              <li><strong>Dispatch:</strong> Function to fire actions into the Reducers.</li>
              <li><strong>Reducers:</strong> Functions that take current state + action and calculate the <em>next</em> state immutably.</li>
              <li><strong>Selectors:</strong> Functions used to pull specific slices of state into UI components.</li>
            </ul>
            
            <div class="code-container">
              <div class="code-header"><span>Redux Slice Definition</span></div>
              <pre><code>import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      // RTK uses Immer library internally, letting us write \"mutative\" code safely
      state.value += 1;
    }
  }
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Which library is used internally by Redux Toolkit to allow safe 'mutable' state modifications?",
          options: [
            "Babel",
            "Immer",
            "Axios",
            "Vite"
          ],
          correct: 1,
          explanation: "Redux Toolkit uses Immer internally, which detects drafts of state modification and produces a clean, immutable update automatically."
        }
      ]
    },
    {
      id: "authentication",
      title: "10. Authentication",
      timeAllocated: "3 min",
      description: "Managing auth states: Authentication vs Authorization, JWTs, LocalStorage vs Cookies, and Protected Routes.",
      sections: [
        {
          title: "Authentication vs Authorization",
          content: `
            <ul>
              <li><strong>Authentication (AuthN):</strong> Confirming <em>who</em> you are (e.g. entering a username/password to log in).</li>
              <li><strong>Authorization (AuthZ):</strong> Confirming <em>what</em> you are allowed to do (e.g. checking if your account is an Admin who can delete database rows).</li>
            </ul>
          `
        },
        {
          title: "JWT & Storage Decisions: LocalStorage vs HTTP-only Cookies",
          content: `
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Pros</th>
                  <th>Cons / Vulnerabilities</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>LocalStorage</strong></td>
                  <td>Easy access via client-side JS (<code>localStorage.getItem('token')</code>). Simple implementation.</td>
                  <td>Vulnerable to **Cross-Site Scripting (XSS)**. Any injected script can read your access token.</td>
                </tr>
                <tr>
                  <td><strong>HTTP-only Cookie</strong></td>
                  <td>JS scripts cannot read the cookie directly. Protects against standard XSS exploits.</td>
                  <td>Vulnerable to **Cross-Site Request Forgery (CSRF)**. Requires CSRF tokens to secure requests.</td>
                </tr>
              </tbody>
            </table>
          `
        },
        {
          title: "Protected Routes (Implementation)",
          content: `
            <div class="code-container">
              <div class="code-header"><span>Protected Router Wrapper</span></div>
              <pre><code>import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated }) {
  // If not logged in, redirect to login page
  if (!isAuthenticated) {
    return &lt;Navigate to="/login" replace /&gt;;
  }

  // Otherwise, render nested children routes
  return &lt;Outlet /&gt;;
}

// In routing config:
// &lt;Route element={&lt;ProtectedRoute isAuthenticated={user} /&gt;}&gt;
//   &lt;Route path="/dashboard" element={&lt;Dashboard /&gt;} /&gt;
// &lt;/Route&gt;</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Which vulnerability is a JWT stored in LocalStorage most exposed to?",
          options: [
            "CSRF (Cross-Site Request Forgery)",
            "XSS (Cross-Site Scripting)",
            "SQL Injection",
            "DDoS Attack"
          ],
          correct: 1,
          explanation: "Because JavaScript can read LocalStorage values, any malicious script loaded on the page (XSS) can query your JWT access tokens."
        }
      ]
    },
    {
      id: "performance",
      title: "11. Performance Optimization",
      timeAllocated: "4 min",
      description: "Optimize load speeds and render costs using Lazy Loading, Memoization, and Debouncing/Throttling.",
      sections: [
        {
          title: "Lazy Loading with React.lazy and Suspense",
          content: `
            <p><strong>Lazy loading</strong> decreases initial loading times by loading split chunks of scripts only when they are requested (e.g. only loading the '/admin' routes when the user navigates there).</p>
            
            <div class="code-container">
              <div class="code-header"><span>React.lazy Code Splitting</span></div>
              <pre><code>import React, { lazy, Suspense } from 'react';

// Dynamic import
const HugeDashboard = lazy(() => import('./HugeDashboard'));

function App() {
  return (
    &lt;Suspense fallback={&lt;div&gt;Loading panel...&lt;/div&gt;}&gt;
      &lt;HugeDashboard /&gt;
    &lt;/Suspense&gt;
  );
}</code></pre>
            </div>
          `
        },
        {
          title: "Memoization: useMemo, useCallback, and React.memo",
          content: `
            <ul>
              <li>Use <code>React.memo</code> to stop child components re-rendering on parent updates if props are identical.</li>
              <li>Use <code>useMemo</code> to stop heavy functions recalculating on unrelated component re-renders.</li>
              <li>Use <code>useCallback</code> to keep functions from recreating, preserving reference equality so child components wrapped in <code>React.memo</code> don't trigger updates.</li>
            </ul>
          `
        },
        {
          title: "Debouncing vs Throttling",
          content: `
            <ul>
              <li><strong>Debouncing:</strong> Waits for a period of inactivity before triggering the callback. Excellent for user typing in search bars (e.g. wait 500ms after last keystroke to call API).</li>
              <li><strong>Throttling:</strong> Guarantees a limit on how often a callback executes (e.g. fire event listener at most once every 200ms). Perfect for page scroll or window resize events.</li>
            </ul>
          `
        }
      ],
      quiz: [
        {
          question: "When should you use debouncing instead of throttling?",
          options: [
            "When tracking page scroll events.",
            "When processing search queries typed into an input text field.",
            "When building CSS hover animations.",
            "When doing mathematical calculations."
          ],
          correct: 1,
          explanation: "Debouncing is ideal for search boxes because you want to wait until the user pauses typing before triggering expensive API requests."
        }
      ]
    },
    {
      id: "deployment",
      title: "12. Deployment",
      timeAllocated: "2 min",
      description: "Compile production assets, host statically, and contrast client vs server-side rendering strategies.",
      sections: [
        {
          title: "Development vs Production: npm run build",
          content: `
            <p>During local development, React contains extra warnings (e.g., prop-types verification, console messages) and operates without optimizations. To deploy, run <code>npm run build</code>. This parses your assets, compiles JSX, strips debug warnings, and builds minified static assets in a <strong>dist/</strong> (Vite) or <strong>build/</strong> (Create React App) folder.</p>
          `
        },
        {
          title: "CSR vs SSR vs SSG",
          content: `
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Method</th>
                  <th>How it Works</th>
                  <th>Pros</th>
                  <th>Cons</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>CSR (Client-Side)</strong></td>
                  <td>Browser downloads minimal HTML, then JS executes to build/render the DOM.</td>
                  <td>Fluid SPA routing. Simple static hosting.</td>
                  <td>Slower initial page load. Difficult for search engines (SEO).</td>
                </tr>
                <tr>
                  <td><strong>SSR (Server-Side)</strong></td>
                  <td>Server renders HTML dynamically on <em>every request</em> and streams it back.</td>
                  <td>Instant initial loads. Dynamic SEO contents.</td>
                  <td>High server burden. Requires node host server.</td>
                </tr>
                <tr>
                  <td><strong>SSG (Static Generation)</strong></td>
                  <td>Build HTML <em>once</em> during build time. Files are hosted statically.</td>
                  <td>Blazing fast. Perfect SEO. Ultra-cheap hosting (CDN).</td>
                  <td>Rebuild needed whenever source databases change.</td>
                </tr>
              </tbody>
            </table>
          `
        }
      ],
      quiz: [
        {
          question: "What output folder does Vite generate when executing 'npm run build'?",
          options: [
            "build/",
            "public/",
            "dist/",
            "out/"
          ],
          correct: 2,
          explanation: "Vite generates optimized production outputs inside a folder called 'dist/' by default."
        }
      ]
    },
    {
      id: "folder-structure",
      title: "13. React Folder Structure",
      timeAllocated: "2 min",
      description: "Explore the industry-standard architecture for organized, scale-ready directories.",
      sections: [
        {
          title: "Standard 'src/' Folder Anatomy",
          content: `
            <p>Below is a clean, scalable folder layout commonly used in enterprise-level React projects:</p>
            
            <div class="code-container">
              <div class="code-header"><span>Directory Structure</span></div>
              <pre><code>src/
├── assets/         # Global images, SVGs, fonts, and stylesheets
├── components/     # Reusable UI parts (Button, Input, Card)
├── pages/          # Full route screens (Home, Dashboard, Login)
├── hooks/          # Custom standalone react hooks (useAuth, useFetch)
├── context/        # Global context provider states (ThemeContext)
├── redux/          # RTK slices, actions, and store hooks
├── services/       # API calling helper engines (axiosInstance, endpoints)
├── utils/          # Pure helper utilities (formatDates, validators)
├── App.jsx         # Main router layout entry
└── main.jsx        # Direct React DOM insertion engine</code></pre>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Which folder is best suited for storing standalone, custom hook hooks like 'useLocalStorage'?",
          options: [
            "src/utils/",
            "src/components/",
            "src/hooks/",
            "src/pages/"
          ],
          correct: 2,
          explanation: "All reusable custom hooks belong inside the 'src/hooks/' directory to separate UI elements from stateful behaviors."
        }
      ]
    },
    {
      id: "cheat-sheets",
      title: "14. Interview Cheat Sheets",
      timeAllocated: "3 min",
      description: "Quick mental models and flow diagrams summarizing core processes.",
      sections: [
        {
          title: "Rendering Flow Diagram",
          content: `
            <div class="diagram-interactive-card" data-flow="render">
              <p>Click any node to see exactly what React is doing under the hood during that step.</p>
              <div class="flowchart-container">
                <div class="flow-step clickable" data-step="1">1. State Change Setter</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="2">2. Re-render Triggered</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="3">3. Generate Virtual DOM</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="4">4. Diffing Comparison</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="5">5. Real DOM Updates (Commit)</div>
              </div>
              <div class="flow-info-box" id="render-flow-info">
                <em>Click a step above to inspect the rendering engine!</em>
              </div>
            </div>
          `
        },
        {
          title: "API Request Flow Diagram",
          content: `
            <div class="diagram-interactive-card" data-flow="api">
              <div class="flowchart-container">
                <div class="flow-step clickable" data-step="1">1. User Interaction</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="2">2. React Trigger (useEffect)</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="3">3. HTTP request to Server</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="4">4. Database returns data</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="5">5. Set State & Update UI</div>
              </div>
              <div class="flow-info-box" id="api-flow-info">
                <em>Click a step above to trace the API lifecycle!</em>
              </div>
            </div>
          `
        },
        {
          title: "JWT Authentication Flow Diagram",
          content: `
            <div class="diagram-interactive-card" data-flow="auth">
              <div class="flowchart-container">
                <div class="flow-step clickable" data-step="1">1. Submit credentials</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="2">2. Validate & Return JWT</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="3">3. Browser stores Token</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="4">4. Attach JWT header</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="5">5. Validate token & Return response</div>
              </div>
              <div class="flow-info-box" id="auth-flow-info">
                <em>Click a step to examine the security flow!</em>
              </div>
            </div>
          `
        },
        {
          title: "Redux Architecture Flow Diagram",
          content: `
            <div class="diagram-interactive-card" data-flow="redux">
              <div class="flowchart-container">
                <div class="flow-step clickable" data-step="1">1. Component Action Dispatch</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="2">2. Action Dispatched to Reducer</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="3">3. Reducer updates Store State</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step clickable" data-step="4">4. Component Selects Updated Value</div>
              </div>
              <div class="flow-info-box" id="redux-flow-info">
                <em>Click a step to follow global state propagation!</em>
              </div>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "During which phase does React actually write changes to the browser's real DOM?",
          options: [
            "Render Phase",
            "Diffing Phase",
            "Commit Phase",
            "Reconciliation Phase"
          ],
          correct: 2,
          explanation: "In the Render Phase, React calculates differences. In the Commit Phase, it applies those calculated changes directly to the real DOM."
        }
      ]
    },
    {
      id: "deep-dives",
      title: "15. React Interview Questions",
      timeAllocated: "5 min",
      description: "Fully formatted deep dives for standard interview queries (Virtual DOM, useEffect, and Redux Toolkit).",
      sections: [
        {
          title: "Deep Dive: Virtual DOM",
          content: `
            <div class="deep-dive-card">
              <h3>What is the Virtual DOM?</h3>
              <div class="info-box note">
                <strong>✅ 30-Second Interview Answer:</strong>
                "The Virtual DOM is a lightweight JS object in memory which is a virtual copy of the real DOM. When state changes, React updates this virtual tree and runs a diffing algorithm comparing it with the old virtual DOM. It calculates the exact changes (diff) and updates only those nodes in the real DOM, boosting performance."
              </div>
              <p><strong>Why do we need it?</strong> Updating the browser's real DOM triggers layout recalulations, repaint, and reflow which are very slow. VDOM batches updates to minimize repaint/reflow costs.</p>
              
              <h4>Real-life Analogy: Blueprints</h4>
              <p>If you want to move a room in your house, you don't start tearing down bricks right away. First, you draw the changes on a blueprint (Virtual DOM). Once the design changes are finalized and optimized on paper, you hire builders to perform the exact, minimized adjustments to the physical walls (Real DOM).</p>
            </div>
          `
        },
        {
          title: "Deep Dive: useEffect",
          content: `
            <div class="deep-dive-card">
              <h3>What is useEffect and why do we use it?</h3>
              <div class="info-box note">
                <strong>✅ 30-Second Interview Answer:</strong>
                "useEffect is a hook in React designed for handling side effects like data fetching, manual DOM mutation, timers, and subscriptions. It runs after rendering is complete, and we control its execution using a dependency array: empty for mounting only, values included to rerun on updates, or returning a cleanup function to handle unmounting."
              </div>

              <h4>Why do we need it?</h4>
              <p>React renders must be 'pure' functions of props and state. Placing side-effects directly inside the render body would freeze rendering execution or trigger infinite loops.</p>

              <h4>Examples & Cleanup Syntax:</h4>
              <div class="code-container">
                <div class="code-header"><span>Event Listener Hook</span></div>
                <pre><code>useEffect(() => {
  const handleScroll = () => console.log(window.scrollY);
  window.addEventListener('scroll', handleScroll);

  // Return clean up to avoid memory leaks!
  return () => window.removeEventListener('scroll', handleScroll);
}, []); // Empty array = mount / unmount</code></pre>
              </div>
            </div>
          `
        },
        {
          title: "Deep Dive: Redux Toolkit",
          content: `
            <div class="deep-dive-card">
              <h3>What is Redux Toolkit (RTK) and how does it differ from raw Redux?</h3>
              <div class="info-box note">
                <strong>✅ 30-Second Interview Answer:</strong>
                "Redux Toolkit is the recommended way to write Redux logic. It solves raw Redux problems like excessive boilerplate configuration, complex store setup, and requiring multiple external packages to run side effects. It includes features like createSlice, automatic immer support, and standard middleware out of the box."
              </div>

              <h4>Syntax & API Core:</h4>
              <ul>
                <li><strong>createSlice:</strong> Merges actions and reducers creation in a single block.</li>
                <li><strong>configureStore:</strong> Automatically configures DevTools extension and sets up standard thunk middleware.</li>
              </ul>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Why should we avoid placing side effects directly in the body of a functional component?",
          options: [
            "It will raise a syntax error.",
            "It blocks page rendering and can create infinite render loops if state is updated inside.",
            "It disables React Developer Tools.",
            "It removes CSS classes."
          ],
          correct: 1,
          explanation: "Rendering must be a pure calculation. Side effects in the body can trigger continuous updates, blocking UI execution."
        }
      ]
    },
    {
      id: "traps",
      title: "16. Common React Interview Traps",
      timeAllocated: "2 min",
      description: "Expose standard traps and trick questions interviewers use to trip up developers.",
      sections: [
        {
          title: "Top 5 React Interview Traps",
          content: `
            <div class="trap-card" id="trap-state-mutation">
              <div class="trap-header">❌ Trap 1: Direct State Mutation</div>
              <p><strong>Question:</strong> What happens if I do <code>state.value = 5</code>?</p>
              <p><strong>Answer:</strong> React will not trigger a re-render because it compares states by reference pointer. You must use the updater function to change the reference, e.g., <code>setValue(5)</code> or <code>setState({...state, value: 5})</code>.</p>
            </div>
            
            <div class="trap-card" id="trap-effect-fetching">
              <div class="trap-header">❌ Trap 2: Why useEffect isn't always for API calls</div>
              <p><strong>Question:</strong> Is <code>useEffect</code> the best place to fetch data?</p>
              <p><strong>Answer:</strong> Modern React suggests libraries like React Query, SWR, or RTK Query for fetching data. Plain <code>useEffect</code> has problems like no request caching, client-side waterfalls, and not cleaning up race conditions when queries change rapidly.</p>
            </div>

            <div class="trap-card" id="trap-memoization">
              <div class="trap-header">❌ Trap 3: Why React.memo is not always beneficial</div>
              <p><strong>Question:</strong> Why not wrap every single component in <code>React.memo</code>?</p>
              <p><strong>Answer:</strong> Memoization has overhead costs. React must compare all props on every update. If props change frequently, you pay for both the props comparison <em>and</em> the subsequent render, slowing down your application.</p>
            </div>

            <div class="trap-card" id="trap-stale-closures">
              <div class="trap-header">❌ Trap 4: Stale Closures in useState</div>
              <p><strong>Question:</strong> Why do we use functional updates in <code>setCount(c =&gt; c + 1)</code>?</p>
              <p><strong>Answer:</strong> Standard closures can lock in stale state values if called inside async operations (like setTimeout). Using functional updates guarantees you always work with the latest state value.</p>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Why does React fail to re-render if you mutate state directly, e.g., 'state.user = \"bob\"'?",
          options: [
            "Because React checks state by reference equality; mutating fields doesn't change the object reference pointer.",
            "Because React blocks direct writes in compile-time.",
            "Because of browser console logs.",
            "Because components can only render once."
          ],
          correct: 0,
          explanation: "React relies on reference changes to identify state updates. Since mutating objects maintains the original reference pointer, React skips re-rendering."
        }
      ]
    },
    {
      id: "quick-revision",
      title: "17. 30-Minute Interview Revision",
      timeAllocated: "5 min",
      description: "Quick bullet points for a high-intensity review 30 minutes before your interview.",
      sections: [
        {
          title: "Speed-Revision Checklist",
          content: `
            <div class="revision-grid">
              <div class="revision-box">
                <h4>⚛️ Basics (5 min)</h4>
                <ul>
                  <li><strong>React:</strong> View library, component-based, declarative.</li>
                  <li><strong>VDOM:</strong> lightweight object, diffing algorithm, batches updates.</li>
                  <li><strong>JSX:</strong> compiled to <code>React.createElement()</code>.</li>
                </ul>
              </div>

              <div class="revision-box">
                <h4>🎣 Hooks (5 min)</h4>
                <ul>
                  <li><code>useState</code>: reactive local state variables.</li>
                  <li><code>useEffect</code>: handles side effects with dependency controls.</li>
                  <li><code>useRef</code>: accesses raw HTML, stores state without triggering render.</li>
                  <li><code>useContext</code>: prevents multi-level props drilling.</li>
                </ul>
              </div>

              <div class="revision-box">
                <h4>🔀 Routing & APIs (6 min)</h4>
                <ul>
                  <li>Routes render conditionally based on URL path.</li>
                  <li>Use <code>&lt;Link&gt;</code> to prevent page resets.</li>
                  <li>In APIs, track loading flags and handle error catch blocks.</li>
                </ul>
              </div>

              <div class="revision-box">
                <h4>🛠️ State & Auth (6 min)</h4>
                <ul>
                  <li>RTK creates store slices using Immer.</li>
                  <li>JWT stores in Http-Only cookies to secure against XSS.</li>
                  <li>Route protectors shield pages via authentication conditions.</li>
                </ul>
              </div>

              <div class="revision-box">
                <h4>⚡ Performance & Deployment (8 min)</h4>
                <ul>
                  <li>Lazy loading with <code>React.lazy</code> decreases initial bundle sizes.</li>
                  <li>Debounce inputs to slow down keystroke API hits.</li>
                  <li>Use <code>dist/</code> folder built via Vite for static server uploads.</li>
                </ul>
              </div>
            </div>
          `
        }
      ],
      quiz: [
        {
          question: "Which hook should be used to store values that persist across renders without causing a re-render on mutation?",
          options: [
            "useState",
            "useRef",
            "useReducer",
            "useMemo"
          ],
          correct: 1,
          explanation: "useRef holds a mutable '.current' property that does not trigger component re-render when its value changes."
        }
      ]
    }
  ]
};

// Flow diagram detail text lookups
const FLOW_DIAGRAMS_TEXT = {
  render: {
    1: "<strong>State Change Setter:</strong> A state modification function (e.g. <code>setCount</code>) is triggered by user click, event, or API response.",
    2: "<strong>Re-render Triggered:</strong> React schedules a re-render for the component and its children. It queues the updates.",
    3: "<strong>Generate Virtual DOM:</strong> React executes the component function again, generating a fresh Virtual DOM representation of what the UI should look like.",
    4: "<strong>Diffing Comparison:</strong> React compares the new Virtual DOM tree against the previous Virtual DOM tree (the diffing algorithm).",
    5: "<strong>Real DOM Updates (Commit):</strong> React applies the calculated 'diff' to the browser's real DOM in a single rapid batch, triggering paint/reflow on changed nodes only."
  },
  api: {
    1: "<strong>User Interaction:</strong> The user clicks a button, lands on a page, or submits a search form.",
    2: "<strong>React Trigger (useEffect):</strong> React registers the mount/update event and runs the designated <code>useEffect</code> async handler.",
    3: "<strong>HTTP Request to Server:</strong> The client triggers <code>fetch()</code> or <code>Axios</code> requesting data from a back-end REST/GraphQL endpoint.",
    4: "<strong>Database Returns Data:</strong> The server queries the database, formats the result, and returns a JSON payload.",
    5: "<strong>Set State & Update UI:</strong> React parses the JSON, updates state with the new data, and re-renders the component to display updates in the UI."
  },
  auth: {
    1: "<strong>Submit Credentials:</strong> User inputs email/password in a login form and posts it to the login API.",
    2: "<strong>Validate & Return JWT:</strong> Server validates credentials against the database and signs a JSON Web Token (JWT) returning it to the client.",
    3: "<strong>Browser Stores Token:</strong> The client browser stores the JWT in an HTTP-only Cookie or LocalStorage.",
    4: "<strong>Attach JWT Header:</strong> For any future requests, client app attaches the JWT to the HTTP Authorization header (e.g., <code>Authorization: Bearer &lt;token&gt;</code>).",
    5: "<strong>Validate Token & Return:</strong> Server validates the signature, authenticates the user, and sends the protected resources."
  },
  redux: {
    1: "<strong>Component Action Dispatch:</strong> A user event triggers <code>dispatch(increment())</code> inside the component.",
    2: "<strong>Action Dispatched to Reducer:</strong> Redux sends the action object (type + payload) to the appropriate slice reducer.",
    3: "<strong>Reducer Updates Store State:</strong> The reducer takes the previous state and creates a new state immutably (supported by Immer).",
    4: "<strong>Component Selects Updated Value:</strong> The component's <code>useSelector</code> hook detects state changes in the store and forces a re-render."
  }
};
