const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');
const connectDB = require('./config/db');

dotenv.config();

const rawQuestions = [
  // JS Easy
  { c: 'JavaScript', d: 'Easy', q: 'Which keyword is used to declare a block-scoped variable?', a: 1, o: ['var', 'let', 'global', 'def'], e: '`let` and `const` create block-scoped variables, while `var` is function-scoped.' },
  { c: 'JavaScript', d: 'Easy', q: 'What is the type of NaN?', a: 0, o: ['number', 'string', 'undefined', 'object'], e: 'In JavaScript, NaN (Not-a-Number) is paradoxically considered a type of Number.' },
  { c: 'JavaScript', d: 'Easy', q: 'Which method adds an element to the end of an array?', a: 0, o: ['push()', 'pop()', 'shift()', 'unshift()'], e: '`push()` adds to the end, whereas `unshift()` adds to the beginning of an array.' },
  { c: 'JavaScript', d: 'Easy', q: 'What does === mean in JS?', a: 2, o: ['Assignment', 'Loose Equality', 'Strict Equality', 'Not Equal'], e: '`===` checks for both value and type equality, known as strict equality.' },
  { c: 'JavaScript', d: 'Easy', q: 'How do you write a comment in JS?', a: 1, o: ['<!-- text -->', '/* text */', '# text', '!! text'], e: '`/* text */` is used for multi-line comments, and `//` for single-line comments.' },
  { c: 'JavaScript', d: 'Easy', q: 'Which function parses a string to an integer?', a: 0, o: ['parseInt()', 'toInteger()', 'Number()', 'Float()'], e: '`parseInt()` takes a string and converts it to an integer.' },
  { c: 'JavaScript', d: 'Easy', q: 'What will Boolean("false") return?', a: 0, o: ['true', 'false', 'undefined', 'TypeError'], e: 'Any non-empty string in JavaScript is truthy, including the string "false".' },
  { c: 'JavaScript', d: 'Easy', q: 'Which operator is used to concatenate strings?', a: 1, o: ['&', '+', '*', '-'], e: 'The `+` operator acts as a string concatenator when used with string types.' },
  { c: 'JavaScript', d: 'Easy', q: 'What is the DOM?', a: 2, o: ['Document Object Method', 'Data Object Model', 'Document Object Model', 'Document Oriented Model'], e: 'The DOM is the Document Object Model, representing the page structure.' },
  { c: 'JavaScript', d: 'Easy', q: 'How do you create a function in JavaScript?', a: 1, o: ['function = myFunction()', 'function myFunction()', 'create myFunction()', 'def myFunction()'], e: 'The standard function declaration uses the `function` keyword followed by the name.' },

  // JS Medium
  { c: 'JavaScript', d: 'Medium', q: 'What is a closure in JavaScript?', a: 1, o: ['A blocked scope', 'A function with access to its outer scope', 'A method to close connections', 'A memory leak preventer'], e: 'Closures allow inner functions to access the scope of an outer function even after it has returned.' },
  { c: 'JavaScript', d: 'Medium', q: 'Which of these is NOT a JS data type?', a: 2, o: ['Symbol', 'BigInt', 'Float', 'Undefined'], e: 'JavaScript uses a generic `Number` type; `Float` is not a distinct native primitive type.' },
  { c: 'JavaScript', d: 'Medium', q: 'What does the bind() method do?', a: 0, o: ['Creates a new function with a given this value', 'Binds an event to an element', 'Attaches a variable to window', 'Immediately invokes a function'], e: '`bind()` returns a new function with `this` permanently bound to the provided value.' },
  { c: 'JavaScript', d: 'Medium', q: 'What is the output of [] == []?', a: 1, o: ['true', 'false', 'undefined', 'TypeError'], e: 'Arrays are objects, and comparing objects with `==` compares references, not values. They point to different memory locations.' },
  { c: 'JavaScript', d: 'Medium', q: 'How can you prevent a property from being added to an object?', a: 2, o: ['Object.seal()', 'Object.lock()', 'Object.preventExtensions()', 'Object.immutable()'], e: '`Object.preventExtensions()` stops new properties from being added.' },
  { c: 'JavaScript', d: 'Medium', q: 'What is Event Delegation?', a: 1, o: ['Stopping event propagation', 'Attaching a single listener to a parent element', 'Triggering an event manually', 'Removing event listeners automatically'], e: 'It leverages event bubbling by placing a single listener on a parent instead of many on children.' },
  { c: 'JavaScript', d: 'Medium', q: 'Which keyword handles a rejected Promise?', a: 1, o: ['then()', 'catch()', 'finally()', 'error()'], e: '`.catch()` is chained to a promise to handle errors and rejections.' },
  { c: 'JavaScript', d: 'Medium', q: 'What is the value of `this` in an arrow function?', a: 2, o: ['The function itself', 'The global object', 'Inherited from the enclosing scope', 'undefined'], e: 'Arrow functions do not have their own `this`; they inherit it from the lexical scope.' },
  { c: 'JavaScript', d: 'Medium', q: 'What is a Pure Function?', a: 2, o: ['A function without parameters', 'A function that modifies the DOM', 'A function with no side effects', 'A function that returns undefined'], e: 'Pure functions always return the same output for same inputs and lack side effects.' },
  { c: 'JavaScript', d: 'Medium', q: 'Which method transforms an array into another array of the same length?', a: 2, o: ['filter()', 'reduce()', 'map()', 'forEach()'], e: '`map()` iterates over an array and returns a new array mapped by a callback.' },

  // JS Hard
  { c: 'JavaScript', d: 'Hard', q: 'What is the time complexity of Array.prototype.sort() in V8?', a: 3, o: ['O(N)', 'O(N log N)', 'O(N^2)', 'Depends on the engine implementation'], e: 'V8 uses Timsort (O(N log N)), but the spec doesn\'t strictly dictate the algorithm.' },
  { c: 'JavaScript', d: 'Hard', q: 'What does the Proxy object do?', a: 1, o: ['Creates a web proxy', 'Intercepts operations on objects', 'Improves API request caching', 'Bypasses CORS errors'], e: 'Proxies allow you to intercept and customize operations like property lookup, assignment, enumeration, etc.' },
  { c: 'JavaScript', d: 'Hard', q: 'What is a WeakMap?', a: 0, o: ['A Map with weak references to its keys', 'A Map that cannot hold objects', 'A deprecated Map implementation', 'A Map that allows duplicate keys'], e: 'A WeakMap\'s keys must be memory-managed objects, allowing them to be garbage collected.' },
  { c: 'JavaScript', d: 'Hard', q: 'What is a generator function?', a: 1, o: ['A function generating random numbers', 'A function that can be paused and resumed', 'A factory pattern implementer', 'An async function returning a Promise'], e: 'Generators use the `yield` keyword to pause execution and can be resumed later.' },
  { c: 'JavaScript', d: 'Hard', q: 'In the Event Loop, what queue has higher priority?', a: 1, o: ['Macrotask Queue', 'Microtask Queue', 'Render Queue', 'Callback Queue'], e: 'Microtasks (like Promise callbacks) execute immediately after the current macrotask finishes before rendering.' },
  { c: 'JavaScript', d: 'Hard', q: 'What does Reflect.ownKeys() return?', a: 1, o: ['Only enumerable keys', 'All keys including Symbols but excluding inherited', 'Only Symbol keys', 'All inherited keys'], e: '`Reflect.ownKeys()` returns an array of the target object\'s own property keys including symbols.' },
  { c: 'JavaScript', d: 'Hard', q: 'How does garbage collection work in modern strict V8?', a: 1, o: ['Reference Counting', 'Mark and Sweep', 'Manual deallocation', 'Automatic Resource Management'], e: 'V8 relies fundamentally on the Mark and Sweep algorithm for managing unused memory.' },
  { c: 'JavaScript', d: 'Hard', q: 'What is temporal dead zone (TDZ)?', a: 1, o: ['A memory leak', 'Time between scope entry and variable initialization', 'Time taken to execute an async interval', 'An obsolete JS feature'], e: 'TDZ is the phase before a `let` or `const` variable achieves initialization, during which access throws an error.' },
  { c: 'JavaScript', d: 'Hard', q: 'What happens if you throw an exception inside an async function without yielding?', a: 1, o: ['Script crashes', 'Returns a rejected Promise', 'It is ignored unconditionally', 'Throws a SyntaxError'], e: 'Any exception thrown inside an `async` function implicitly results in a rejected Promise.' },
  { c: 'JavaScript', d: 'Hard', q: 'What is memoization?', a: 0, o: ['Caching function results based on inputs', 'Allocating memory statically', 'Storing data in localStorage', 'Compressing JS code'], e: 'Memoization is an optimization technique saving the returns of expensive function calls.' },

  // DSA Easy
  { c: 'DSA', d: 'Easy', q: 'Which data structure uses LIFO (Last In First Out)?', a: 1, o: ['Queue', 'Stack', 'Tree', 'Graph'], e: 'A Stack follows Last-In-First-Out, like a stack of plates.' },
  { c: 'DSA', d: 'Easy', q: 'What is an Array?', a: 0, o: ['A contiguous block of memory', 'A tree node', 'A linked list', 'A database table'], e: 'Arrays store elements in sequential, contiguous memory blocks.' },
  { c: 'DSA', d: 'Easy', q: 'Which data structure uses FIFO (First In First Out)?', a: 2, o: ['Stack', 'Heap', 'Queue', 'Array'], e: 'A Queue works like a line of people: first in, first out.' },
  { c: 'DSA', d: 'Easy', q: 'What does Big O notation describe?', a: 1, o: ['Code size', 'Time/Space complexity', 'Database queries', 'Object orientation'], e: 'Big O bounds the upper limit of algorithmic time or continuous space growth.' },
  { c: 'DSA', d: 'Easy', q: 'Which search algorithm requires a sorted array?', a: 1, o: ['Linear Search', 'Binary Search', 'Depth First Search', 'Breadth First Search'], e: 'Binary search splits the array iteratively and requires a sorted structure to function.' },
  { c: 'DSA', d: 'Easy', q: 'What is the worst-case time complexity of accessing an array element by index?', a: 0, o: ['O(1)', 'O(N)', 'O(log N)', 'O(N^2)'], e: 'Since arrays are contiguous blocks of memory, calculating the memory address is O(1).' },
  { c: 'DSA', d: 'Easy', q: 'What does a Node in a Singly Linked List contain?', a: 1, o: ['Value & Previous Pointer', 'Value & Next Pointer', 'Only Value', 'Next & Previous Pointers'], e: 'Singly linked list nodes hold data and a single pointer to the next node.' },
  { c: 'DSA', d: 'Easy', q: 'What is a Hash Table primarily used for?', a: 1, o: ['Sorting items', 'Fast lookups using keys', 'Sequential iteration', 'Recursion tracking'], e: 'Hash tables offer approximately O(1) time complexity for arbitrary key lookups.' },
  { c: 'DSA', d: 'Easy', q: 'How does Linear Search work?', a: 2, o: ['Halves the array each step', 'Uses a hash function', 'Checks elements one by one', 'Sorts elements first'], e: 'Linear search systematically iterates through all elements to match targets.' },
  { c: 'DSA', d: 'Easy', q: 'Which of these is a non-linear data structure?', a: 3, o: ['Array', 'Stack', 'Queue', 'Tree'], e: 'A Tree branches hierarchically instead of connecting linearly.' },

  // DSA Medium
  { c: 'DSA', d: 'Medium', q: 'What is the time complexity of Binary Search in the worst case?', a: 2, o: ['O(1)', 'O(N)', 'O(log N)', 'O(N^2)'], e: 'Since half the remaining dataset is eliminated each operation, it operates logarithmically.' },
  { c: 'DSA', d: 'Medium', q: 'Which sorting algorithm is generally the fastest on average?', a: 3, o: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Quick Sort'], e: 'Quick Sort performs at O(N log N) with low over-head constants, making it typically the fastest.' },
  { c: 'DSA', d: 'Medium', q: 'What is a collision in a Hash Map?', a: 1, o: ['When two tables merge', 'When two keys hash to the same index', 'When the map runs out of memory', 'When deleting a null value'], e: 'If two different keys produce identical hashes, their entries collide.' },
  { c: 'DSA', d: 'Medium', q: 'Which traversal visits node->left->right?', a: 1, o: ['Inorder', 'Preorder', 'Postorder', 'Level Order'], e: 'Preorder processes the root first, then fully explores the left before the right.' },
  { c: 'DSA', d: 'Medium', q: 'What is the time complexity of inserting into a balanced Binary Search Tree?', a: 1, o: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'], e: 'Traversing the balanced height of the tree takes logarithmic time.' },
  { c: 'DSA', d: 'Medium', q: 'What data structure is optimal for implementing BFS?', a: 1, o: ['Stack', 'Queue', 'Hash Map', 'Priority Queue'], e: 'Queues perfectly map to Breadth-First traversal because of their FIFO constraint.' },
  { c: 'DSA', d: 'Medium', q: 'What is the core concept behind Dynamic Programming?', a: 2, o: ['Randomized search', 'Divide and conquer without overlapping subproblems', 'Storing results of overlapping subproblems', 'Sorting before searching'], e: 'Memoization/Tabulation of overlapping subproblems avoids redundant calculations.' },
  { c: 'DSA', d: 'Medium', q: 'In a Min-Heap, what is the property of the root node?', a: 2, o: ['It is the maximum element', 'It is the median element', 'It is the minimum element', 'It is a leaf node'], e: 'By definition, the minimum value in a min-heap sits at the root position 0.' },
  { c: 'DSA', d: 'Medium', q: 'What does Dijkstra\'s algorithm solve?', a: 1, o: ['Minimum Spanning Tree', 'Single-Source Shortest Path', 'Topological Sort', 'Maximum Flow'], e: 'It finds the shortest path from a starting node to all other nodes in a weighted graph.' },
  { c: 'DSA', d: 'Medium', q: 'What is the time complexity of Merge Sort?', a: 1, o: ['O(N)', 'O(N log N)', 'O(N^2)', 'O(log N)'], e: 'Merge Sort continually halves the arrays (log N) and linearly merges them (N).' },

  // DSA Hard
  { c: 'DSA', d: 'Hard', q: 'What is an AVL Tree?', a: 1, o: ['A B-Tree variant', 'A self-balancing Binary Search Tree', 'A Tree mapping string prefixes', 'An unweighted Graph'], e: 'AVL trees strictly maintain a height diff limit of 1 between branches for balancing.' },
  { c: 'DSA', d: 'Hard', q: 'What is the worst-case time complexity of Quick Sort?', a: 1, o: ['O(N log N)', 'O(N^2)', 'O(N)', 'O(log N)'], e: 'When improperly pivoted, Quick Sort degrades to quadratic time complexity.' },
  { c: 'DSA', d: 'Hard', q: 'Which algorithm is typically used for topological sorting?', a: 2, o: ['Kruskal\'s', 'Bellman-Ford', 'DFS or Kahn\'s algorithm', 'Floyd-Warshall'], e: 'Depth First Search and Kahn\'s algorithm both resolve valid topological sequences.' },
  { c: 'DSA', d: 'Hard', q: 'What data structure handles Disjoint Sets efficiently?', a: 1, o: ['Trie', 'Union-Find / DSU', 'Segment Tree', 'Fenwick Tree'], e: 'Disjoint Set Union effectively binds separate clusters via parents and trees.' },
  { c: 'DSA', d: 'Hard', q: 'What problem does Bellman-Ford solve that Dijkstra cannot?', a: 1, o: ['All-pairs shortest paths', 'Graphs with negative weight edges', 'Minimum spanning tree', 'Maximum bipartite matching'], e: 'Bellman-Ford accurately routes graph networks containing negatively weighted edges.' },
  { c: 'DSA', d: 'Hard', q: 'Which of the following is an application of a Trie?', a: 2, o: ['Cycle detection', 'Shortest path', 'Autocomplete suggestions', 'Knapsack problem'], e: 'Tries (Prefix Trees) efficiently store sequence chunks making autocomplete instantaneous.' },
  { c: 'DSA', d: 'Hard', q: 'What is the time complexity of querying a range sum using a Segment Tree?', a: 1, o: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'], e: 'Range aggregates traverse tree branches downward reaching bounds in log N time.' },
  { c: 'DSA', d: 'Hard', q: 'What is the amortized time complexity of Union by Rank and Path Compression?', a: 2, o: ['O(log N)', 'O(1)', 'O(α(N)) (Inverse Ackermann)', 'O(N)'], e: 'Optimization drives the complexity down to the exceptionally tiny strictly-increasing Inverse Ackermann limit.' },
  { c: 'DSA', d: 'Hard', q: 'What is the A* algorithm?', a: 1, o: ['A string matching algorithm', 'A heuristic-based pathfinding algorithm', 'A cryptographic hash', 'A sorting algorithm'], e: 'A-Star finds minimal-cost traversal while aggressively avoiding obviously flawed directional paths using heuristics.' },
  { c: 'DSA', d: 'Hard', q: 'Which algorithm finds the Strongly Connected Components of a graph?', a: 0, o: ['Kosaraju\'s or Tarjan\'s', 'Prim\'s', 'Floyd-Warshall', 'KMP'], e: 'Kosaraju’s leverages transposed edges on topological stacks to collect components.' },

  // Python Easy
  { c: 'Python', d: 'Easy', q: 'How do you print something in Python?', a: 2, o: ['console.log()', 'echo', 'print()', 'System.out.print()'], e: 'Python maps standardized CLI outputs via the `print()` command.' },
  { c: 'Python', d: 'Easy', q: 'How do you define a function in Python?', a: 0, o: ['def myFunc():', 'function myFunc():', 'func myFunc():', 'myFunc() =>'], e: '`def` introduces logically encapsulating function logic blocks in Python.' },
  { c: 'Python', d: 'Easy', q: 'Which operator is used for exponentiation?', a: 1, o: ['^', '**', 'exp()', '//'], e: '`**` calculates the mathematical powers of values in Python.' },
  { c: 'Python', d: 'Easy', q: 'How do you denote a single-line comment?', a: 2, o: ['//', '/*', '#', '--'], e: 'The hash symbol `#` enforces script interpretation to ignore tracking elements thereafter.' },
  { c: 'Python', d: 'Easy', q: 'What is the datatype of the result of 10 / 2?', a: 1, o: ['int', 'float', 'string', 'decimal'], e: 'Python 3 always returns float derivatives across single-slash fraction divides even when even.' },
  { c: 'Python', d: 'Easy', q: 'Which data structure is immutable in Python?', a: 3, o: ['List', 'Dictionary', 'Set', 'Tuple'], e: 'Tuples are inherently protected from length and value mutations post-registration.' },
  { c: 'Python', d: 'Easy', q: 'How do you check the length of a list?', a: 2, o: ['list.length', 'size(list)', 'len(list)', 'count(list)'], e: 'The built-in `len()` wrapper dynamically extracts iteration capacity bounds.' },
  { c: 'Python', d: 'Easy', q: 'What keyword breaks out of a loop?', a: 2, o: ['stop', 'exit', 'break', 'return'], e: '`break` strictly kills loop traversal ignoring subsequent sequence checks.' },
  { c: 'Python', d: 'Easy', q: 'How do you create an empty dictionary?', a: 3, o: ['[]', '{}', 'dict()', 'Both {} and dict()'], e: 'Both direct literal scope injection `{}` and class referencing `dict()` achieve dict instantiation.' },
  { c: 'Python', d: 'Easy', q: 'What is the index of the first element in a list?', a: 0, o: ['0', '1', '-1', 'None'], e: 'Python operates across fundamentally zero-indexed sequence maps.' },

  // Python Medium
  { c: 'Python', d: 'Medium', q: 'What does the `yield` keyword do?', a: 1, o: ['Exits a function', 'Returns a value and suspends the function\'s state', 'Yields CPU time to another thread', 'Throws an exception'], e: '`yield` builds native sequences pausing instance memory execution states.' },
  { c: 'Python', d: 'Medium', q: 'What is a list comprehension?', a: 1, o: ['A built-in sorting method', 'A concise way to create lists', 'A module for data analysis', 'A form of recursion'], e: 'It logically replaces cumbersome append looping syntax via embedded conditionals.' },
  { c: 'Python', d: 'Medium', q: 'Which method adds an element to a set?', a: 1, o: ['append()', 'add()', 'insert()', 'push()'], e: 'Sets implicitly demand `.add()` syntax avoiding iteration specific positional functions.' },
  { c: 'Python', d: 'Medium', q: 'What is the purpose of `__init__` in a class?', a: 1, o: ['To destroy an object', 'To initialize an instance of a class', 'To import modules automatically', 'To define static methods'], e: 'It instantiates explicitly demanded initialization values when classes are originally built.' },
  { c: 'Python', d: 'Medium', q: 'What is the output of print(type([]))?', a: 1, o: ['<class \'array\'>', '<class \'list\'>', '<type \'list\'>', 'list'], e: 'Python 3 specifies exact type string returns wrapped by native class definition syntax representations.' },
  { c: 'Python', d: 'Medium', q: 'What does `*args` mean in a function signature?', a: 2, o: ['A pointer to args', 'Takes a variable number of keyword arguments', 'Takes a variable number of positional arguments', 'Requires an array'], e: 'Asterisks compress positional trailing properties into a single sequence logic unit.' },
  { c: 'Python', d: 'Medium', q: 'How do you open a file securely for reading?', a: 1, o: ['open("file.txt")', 'with open("file.txt", "r") as f:', 'file.open("r")', 'read("file.txt")'], e: '`with` natively injects context managers strictly releasing memory lock bindings even across thrown exceptions.' },
  { c: 'Python', d: 'Medium', q: 'What is a lambda function?', a: 1, o: ['An asynchronous function', 'An anonymous inline function', 'A function from a library', 'A reserved keyword for logic'], e: 'They generate mathematically simplified expressions lacking standard structural name properties meant for instantaneous evaluation flows.' },
  { c: 'Python', d: 'Medium', q: 'Which built-in function pairs elements of two lists together?', a: 1, o: ['concat()', 'zip()', 'join()', 'map()'], e: '`zip` intrinsically binds sequence iterators across overlapping relative position indexes wrapping logic in nested sets.' },
  { c: 'Python', d: 'Medium', q: 'What does the `pass` keyword do?', a: 1, o: ['Skips to the next iteration loop', 'Acts as a null operation/placeholder', 'Passes a variable to a function', 'Ends the script'], e: 'It prevents inherent compiler syntactical tracking indentation failures providing non-executing void behavior loops.' },

  // Python Hard
  { c: 'Python', d: 'Hard', q: 'What is the Global Interpreter Lock (GIL)?', a: 1, o: ['A security feature for scripts', 'A mutex protecting access to Python objects, preventing multiple native threads from executing Python bytecodes at once', 'A debugger mechanism', 'A package manager limitation'], e: 'The GIL prevents absolute true multithreading across typical CPython execution instances securing base level object memory trees.' },
  { c: 'Python', d: 'Hard', q: 'What are Python decorators?', a: 0, o: ['Functions that modify the behavior of other functions', 'Syntax sugar for CSS class mapping', 'Classes holding UI elements', 'C++ bindings'], e: 'Decorators inherently wrap existing functions inserting tracking, authorization, or mutative bindings dynamically.' },
  { c: 'Python', d: 'Hard', q: 'What is duck typing?', a: 2, o: ['Type checking at compile time', 'Inheriting from a base Duck class', 'Evaluating object suitability by its valid methods/properties rather than inheritance', 'Typing speed metric'], e: 'Duck typing validates objects strictly by behavioral properties bypassing traditional rigid subclass validation algorithms.' },
  { c: 'Python', d: 'Hard', q: 'What is the difference between `@staticmethod` and `@classmethod`?', a: 1, o: ['@staticmethod takes `cls` as first param', '@classmethod takes `cls` as first param, @staticmethod takes neither `self` nor `cls`', 'They are completely identical', 'One is for async, one is sync'], e: 'Class methods bind inherently to definitions referencing internal properties where static methods exist independent of internal variable mapping scopes.' },
  { c: 'Python', d: 'Hard', q: 'What are metaclasses in Python?', a: 1, o: ['Classes containing multiple inheritance', 'Classes whose instances are also classes', 'Built-in types like int or str', 'Abstract Base Classes'], e: 'Metaclasses directly govern standard subclass instantiation enforcing logic across overarching factory behavior definitions.' },
  { c: 'Python', d: 'Hard', q: 'Which module provides coroutines for async IO?', a: 2, o: ['multiprocessing', 'threading', 'asyncio', 'concurrent.futures'], e: 'The fundamental `asyncio` built-in orchestrates non-blocking IO sequence maps resolving thread locks implicitly.' },
  { c: 'Python', d: 'Hard', q: 'What does `__slots__` do in a class definition?', a: 2, o: ['Defines methods the class must implement', 'Adds multiple inheritance', 'Restricts dynamic attribute creation and saves memory', 'Creates a thread pool'], e: 'It drastically slims inherently bloated per-instance dictionary structures forcing statically bound variable mapping bindings.' },
  { c: 'Python', d: 'Hard', q: 'How is memory managed in CPython?', a: 1, o: ['Pure Garbage Collection', 'Reference Counting combined with a Cycle-Detecting Garbage Collector', 'Manual allocation/deallocation', 'Stack-only allocation'], e: 'Active memory fundamentally bounds reference counting tracking whilst relying asynchronously upon iterative periodic cyclic sweeps finding lost islands.' },
  { c: 'Python', d: 'Hard', q: 'What does `super().__new__(cls)` do?', a: 1, o: ['Initializes the instance', 'Allocates memory and returns a new instance', 'Calls the parent class constructor', 'Restarts the interpreter'], e: 'The inherently distinct `__new__` operation strictly handles base physical instance generation structurally preceding object dictionary assignments.' },
  { c: 'Python', d: 'Hard', q: 'What is a descriptor in Python?', a: 1, o: ['A docstring block', 'Any object that defines __get__, __set__, or __delete__', 'A type hint', 'An ORM model attribute'], e: 'Descriptors override explicitly inherently direct value checks enforcing property functions uniformly like property accessors.' }
];

const seedQuestions = rawQuestions.map(q => ({
    text: q.q,
    category: q.c,
    difficulty: q.d,
    options: q.o,
    correctAnswer: q.a,
    explanation: q.e
}));

const runSeed = async () => {
    try {
        await connectDB();
        
        // Wipe existing questions to avoid duplicates
        await Question.deleteMany({});
        console.log('Cleared existing questions collection.');

        // Insert new ones
        await Question.insertMany(seedQuestions);
        console.log(`Successfully seeded ${seedQuestions.length} questions!`);
        
        process.exit(0);
    } catch (error) {
        console.error('Error during database seeding:', error);
        process.exit(1);
    }
};

runSeed();
