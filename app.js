/**
 * ============================================================================
 * SMART EDUCATION — APPLICATION LOGIC (app.js)
 * SIH26207 – Student Innovation: Smart Education
 * Vanilla JavaScript (ES6) - Clean, commented, beginner-friendly architecture
 * ============================================================================
 */

// --- SEEDED DEMO USER ACCOUNTS ---
const INITIAL_ACCOUNTS = [
  {
    name: "Delisha",
    email: "delisha@college.edu",
    password: "password123",
    interests: ["Programming"],
    difficulty: "Beginner"
  }
];

// --- INITIAL DEFAULT COURSES & CONTENT ---
const INITIAL_COURSES = [
  {
    id: "python-beginners",
    title: "Python for Beginners",
    category: "Programming",
    level: "Beginner",
    lessonsCount: 9,
    progress: 45,
    iconType: "python",
    description: "Start your coding journey with Python! This course covers the basics of Python programming, from variables and data types to loops and functions.",
    notesCompleted: true,
    videoCompleted: true,
    quizScore: 80,
    lessons: [
      { id: 1, title: "Introduction to Python", completed: true },
      { id: 2, title: "Variables and Data Types", completed: true },
      { id: 3, title: "Control Flow (If-Else)", inProgress: true, completed: false },
      { id: 4, title: "Loops in Python (For & While)", completed: false },
      { id: 5, title: "Functions and Modules", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: Python Core Fundamentals",
      text: "Python is an interpreted, high-level, dynamically typed language created by Guido van Rossum. It emphasizes code readability with significant indentation and clean syntax. Key topics include standard I/O with print(), data types (int, float, str, bool), conditional execution (if/elif/else), and control flow structures.",
      code: `# Python Core Syntax & Examples\nname = "Delisha"\nmarks = 94\n\nif marks >= 90:\n    print(f"Outstanding work, {name}! Grade: A+")\nelse:\n    print(f"Keep practicing, {name}!")\n\n# Loop through a list\nsubjects = ["Python", "Data Structures", "Web Dev"]\nfor sub in subjects:\n    print("Enrolled subject:", sub)`
    }
  },
  {
    id: "dsa-arrays-stacks",
    title: "Arrays, Stacks and Queues",
    category: "Data Structures",
    level: "Intermediate",
    lessonsCount: 9,
    progress: 0,
    iconType: "dsa",
    description: "Master foundational linear data structures, memory layouts, time complexity and real-world stack/queue implementations in C and Python.",
    notesCompleted: false,
    videoCompleted: false,
    quizScore: 0,
    lessons: [
      { id: 1, title: "Array Memory Representation", completed: false },
      { id: 2, title: "Stack Operations & LIFO", completed: false },
      { id: 3, title: "Queue & Circular Queue", completed: false },
      { id: 4, title: "Applications in Real Life", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: Linear Data Structures",
      text: "Linear data structures organize elements sequentially. An Array stores elements in contiguous memory with O(1) random access by index. A Stack follows LIFO (Last-In-First-Out) using push() and pop() operations. A Queue follows FIFO (First-In-First-Out) using enqueue() and dequeue().",
      code: `# Stack Implementation using Python List\nstack = []\nstack.append(10)  # Push\nstack.append(20)\npopped_item = stack.pop()  # Pop (returns 20)\nprint("Popped item:", popped_item)\nprint("Remaining stack:", stack)`
    }
  },
  {
    id: "web-dev-basics",
    title: "Web Development Fundamentals",
    category: "Web Dev",
    level: "Beginner",
    lessonsCount: 12,
    progress: 30,
    iconType: "web",
    description: "Learn modern HTML5, responsive CSS grid/flexbox and interactive JavaScript to build clean modern web applications.",
    notesCompleted: true,
    videoCompleted: false,
    quizScore: 70,
    lessons: [
      { id: 1, title: "Semantic HTML5 Markup", completed: true },
      { id: 2, title: "Modern CSS Flexbox & Grid", completed: false },
      { id: 3, title: "DOM Manipulation with JavaScript", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: Modern Web Development",
      text: "HTML5 provides semantic structural elements (<header>, <nav>, <main>, <article>, <section>, <footer>) for accessibility and SEO. CSS3 enables modern layouts through Flexbox for 1-dimensional alignment and Grid for 2-dimensional page design. JavaScript (ES6) provides DOM manipulation and event-driven responsiveness.",
      code: `// DOM Event Listener in Vanilla JavaScript\nconst button = document.querySelector("#myBtn");\nbutton.addEventListener("click", () => {\n  console.log("Button clicked!");\n  document.body.style.backgroundColor = "#F6F3FF";\n});`
    }
  },
  {
    id: "intro-ml",
    title: "Intro to Machine Learning",
    category: "AI & ML",
    level: "Beginner",
    lessonsCount: 8,
    progress: 10,
    iconType: "ai",
    description: "Discover the fundamentals of Artificial Intelligence, supervised vs unsupervised learning, and model evaluation techniques.",
    notesCompleted: false,
    videoCompleted: false,
    quizScore: 0,
    lessons: [
      { id: 1, title: "What is Machine Learning?", completed: true },
      { id: 2, title: "Supervised vs Unsupervised Learning", completed: false },
      { id: 3, title: "Classification & Regression Basics", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: Machine Learning Fundamentals",
      text: "Machine Learning is a subset of AI where computer algorithms learn patterns directly from empirical training data without being explicitly programmed. Supervised learning uses labeled inputs (features and targets) to predict future values. Unsupervised learning discovers hidden patterns in unlabeled data.",
      code: `# Conceptual Pipeline\n# 1. Collect Data -> 2. Train Model -> 3. Evaluate Accuracy\nfrom sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\n# model.fit(X_train, y_train)\nprint("Model ready for inference!")`
    }
  },
  {
    id: "sql-databases",
    title: "SQL and Relational Databases",
    category: "Databases",
    level: "Beginner",
    lessonsCount: 7,
    progress: 0,
    iconType: "db",
    description: "Understand relational databases, schema design, SQL queries, table joins and database normalization principles.",
    notesCompleted: false,
    videoCompleted: false,
    quizScore: 0,
    lessons: [
      { id: 1, title: "Relational Concepts & RDBMS", completed: false },
      { id: 2, title: "Writing SELECT, INSERT, UPDATE", completed: false },
      { id: 3, title: "INNER and OUTER Table Joins", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: SQL & Relational Databases",
      text: "A Relational Database Management System (RDBMS) organizes structured data in tabular relations (rows and columns). Structured Query Language (SQL) provides commands: DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE), and DCL (GRANT, REVOKE). Primary keys uniquely identify rows.",
      code: `-- SQL Query Example\nSELECT student_name, course_name, score\nFROM enrollments\nINNER JOIN students ON enrollments.student_id = students.id\nWHERE score >= 75\nORDER BY score DESC;`
    }
  },
  {
    id: "discrete-math",
    title: "Discrete Mathematics",
    category: "Mathematics",
    level: "Intermediate",
    lessonsCount: 10,
    progress: 0,
    iconType: "math",
    description: "Explore set theory, mathematical logic, truth tables, combinatorics, and graph theory applied to computer science.",
    notesCompleted: false,
    videoCompleted: false,
    quizScore: 0,
    lessons: [
      { id: 1, title: "Propositional Logic & Truth Tables", completed: false },
      { id: 2, title: "Set Theory & Relations", completed: false },
      { id: 3, title: "Graph Theory & Trees", completed: false }
    ],
    notes: {
      title: "Comprehensive Notes: Discrete Mathematics",
      text: "Discrete mathematics forms the mathematical foundation of computer science. Propositional logic evaluates truth values of compound propositions using logical operators (AND, OR, NOT, IMPLIES). Graph theory represents networks of nodes and edges, crucial for routing algorithms and compiler design.",
      code: `-- Propositional Logic Truth Rules\n-- P AND Q is true only when both P and Q are true.\n-- P OR Q is true if at least one operand is true.\n-- P IMPLIES Q is false only when P is true and Q is false.`
    }
  }
];

// Course Quizzes Data (20 validated questions per course)
const COURSE_QUIZZES = {
  "python-beginners": [
    {
      question: "Which of the following is a correct Python output statement?",
      options: [
        'print("Hello World")',
        'System.out.println("Hello World");',
        'console.log("Hello World")',
        'echo "Hello World"'
      ],
      correctAnswer: 'print("Hello World")',
      explanation: "Python uses the built-in print() function to display output to the console."
    },
    {
      question: "Which keyword is used to define a function in Python?",
      options: ["func", "def", "function", "define"],
      correctAnswer: "def",
      explanation: "In Python, functions are declared using the def keyword followed by the function name."
    },
    {
      question: "What is the output of type(10.5) in Python?",
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
      correctAnswer: "<class 'float'>",
      explanation: "10.5 is a decimal number, so Python identifies its type as float."
    },
    {
      question: "Which data structure in Python is ordered, mutable, and written with square brackets []?",
      options: ["Tuple", "Set", "List", "Dictionary"],
      correctAnswer: "List",
      explanation: "A Python list is ordered, changeable (mutable), and defined with square brackets []."
    },
    {
      question: "Which symbol is used for single-line comments in Python?",
      options: ["//", "/* */", "#", "<!-- -->"],
      correctAnswer: "#",
      explanation: "Python uses the hash symbol (#) to start a single-line comment."
    },
    {
      question: "What is the result of 7 // 2 in Python?",
      options: ["3.5", "3", "4", "1"],
      correctAnswer: "3",
      explanation: "The // operator performs floor division, returning the integer quotient 3."
    },
    {
      question: "Which built-in function returns the number of items in a list or string?",
      options: ["size()", "count()", "length()", "len()"],
      correctAnswer: "len()",
      explanation: "len() returns the length (number of items) of an object such as a string, list, or dictionary."
    },
    {
      question: "How do you create an immutable sequence of items in Python?",
      options: ["Using () parentheses (Tuple)", "Using [] brackets (List)", "Using {} braces (Set)", "Using <> brackets"],
      correctAnswer: "Using () parentheses (Tuple)",
      explanation: "Tuples are immutable sequences in Python and are written with parentheses ()."
    },
    {
      question: "What is the output of bool(0) in Python?",
      options: ["True", "False", "0", "None"],
      correctAnswer: "False",
      explanation: "In Python, 0 is considered a falsy value, so bool(0) evaluates to False."
    },
    {
      question: "Which operator is used for exponentiation (power) in Python?",
      options: ["^", "**", "//", "pow"],
      correctAnswer: "**",
      explanation: "Python uses ** for exponentiation, e.g., 2 ** 3 equals 8."
    },
    {
      question: "What does the range(5) function generate in Python?",
      options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4"],
      correctAnswer: "0, 1, 2, 3, 4",
      explanation: "range(5) starts at 0 by default and stops before 5, producing 0 through 4."
    },
    {
      question: "Which method adds a single element to the end of a Python list?",
      options: ["add()", "push()", "append()", "insert()"],
      correctAnswer: "append()",
      explanation: "list.append(item) adds an item to the end of an existing list."
    },
    {
      question: "What is the correct file extension for Python source files?",
      options: [".pt", ".pyt", ".py", ".python"],
      correctAnswer: ".py",
      explanation: "Python script files use the .py extension."
    },
    {
      question: "Which keyword is used to exit a loop prematurely in Python?",
      options: ["stop", "exit", "break", "return"],
      correctAnswer: "break",
      explanation: "The break statement immediately terminates the innermost enclosing loop."
    },
    {
      question: "How do you access the value for key 'age' in a dictionary d = {'age': 20}?",
      options: ["d.age", "d['age']", "d(age)", "d->age"],
      correctAnswer: "d['age']",
      explanation: "Dictionary values are accessed using square brackets with the key name, e.g., d['age']."
    },
    {
      question: "What is the output of 'Python'[0]?",
      options: ["'P'", "'y'", "'n'", "Error"],
      correctAnswer: "'P'",
      explanation: "Python strings are zero-indexed, so index 0 returns the first character 'P'."
    },
    {
      question: "Which keyword is used to handle exceptions in Python?",
      options: ["catch", "try / except", "error / handle", "throw"],
      correctAnswer: "try / except",
      explanation: "Python uses try and except blocks to catch and handle runtime exceptions."
    },
    {
      question: "What does the input() function always return in Python 3?",
      options: ["An integer", "A float", "A string", "A boolean"],
      correctAnswer: "A string",
      explanation: "input() always reads user input and returns it as a string (str)."
    },
    {
      question: "Which keyword skips the rest of the current loop iteration and moves to the next?",
      options: ["pass", "skip", "continue", "next"],
      correctAnswer: "continue",
      explanation: "continue jumps directly to the next iteration of the loop."
    },
    {
      question: "What is the output of len({'a': 1, 'b': 2, 'c': 3})?",
      options: ["6", "3", "2", "1"],
      correctAnswer: "3",
      explanation: "len() on a dictionary returns the number of key-value pairs, which is 3."
    }
  ],
  "dsa-arrays-stacks": [
    {
      question: "Which data structure follows the LIFO (Last In First Out) principle?",
      options: ["Queue", "Stack", "Binary Search Tree", "Linked List"],
      correctAnswer: "Stack",
      explanation: "A Stack removes the most recently added element first (Last In First Out)."
    },
    {
      question: "What is the average time complexity to access an element in an array by index?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
      correctAnswer: "O(1)",
      explanation: "Arrays store elements in contiguous memory, allowing constant-time O(1) index access."
    },
    {
      question: "Which operation is used to insert an element into a stack?",
      options: ["enqueue()", "push()", "insert()", "dequeue()"],
      correctAnswer: "push()",
      explanation: "push() places a new element onto the top of a stack."
    },
    {
      question: "Which data structure follows the FIFO (First In First Out) principle?",
      options: ["Queue", "Stack", "Priority Tree", "Heap"],
      correctAnswer: "Queue",
      explanation: "A Queue processes elements in the order they arrived (First In First Out)."
    },
    {
      question: "What error occurs when trying to pop an element from an empty stack?",
      options: ["Stack Overflow", "Stack Underflow", "Memory Leak", "Segmentation Fault"],
      correctAnswer: "Stack Underflow",
      explanation: "Attempting to remove an item from an empty stack causes Stack Underflow."
    },
    {
      question: "What error occurs when pushing an element onto a full fixed-size stack?",
      options: ["Stack Underflow", "Stack Overflow", "Null Pointer", "Deadlock"],
      correctAnswer: "Stack Overflow",
      explanation: "Pushing onto a stack that has reached its maximum capacity causes Stack Overflow."
    },
    {
      question: "Which operation inspects the top element of a stack without removing it?",
      options: ["pop()", "peek()", "shift()", "poll()"],
      correctAnswer: "peek()",
      explanation: "peek() (or top()) returns the top element of the stack without modifying it."
    },
    {
      question: "In a standard queue, where are new elements inserted?",
      options: ["At the front", "At the rear (back)", "In the middle", "At index 0"],
      correctAnswer: "At the rear (back)",
      explanation: "Elements are enqueued at the rear of a queue and dequeued from the front."
    },
    {
      question: "Which algorithm is best suited for searching a sorted array in O(log n) time?",
      options: ["Linear Search", "Binary Search", "Bubble Sort", "Depth-First Search"],
      correctAnswer: "Binary Search",
      explanation: "Binary Search repeatedly halves the search interval in a sorted array, taking O(log n) time."
    },
    {
      question: "Which data structure is used internally by a CPU to manage function calls and recursion?",
      options: ["Queue", "Call Stack", "Hash Table", "Circular Buffer"],
      correctAnswer: "Call Stack",
      explanation: "Function calls and local variables are pushed onto and popped from the Call Stack."
    },
    {
      question: "What is the time complexity of inserting an element at the beginning of a standard array of size n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correctAnswer: "O(n)",
      explanation: "Inserting at index 0 requires shifting all n existing elements one position to the right."
    },
    {
      question: "Which queue variant connects the last position back to the first position to reuse empty space?",
      options: ["Priority Queue", "Circular Queue", "Double Stack", "Linear Queue"],
      correctAnswer: "Circular Queue",
      explanation: "A Circular Queue wraps around using modulo arithmetic to avoid wasted array slots."
    },
    {
      question: "Which data structure allows insertion and deletion at both the front and rear ends?",
      options: ["Stack", "Deque (Double-Ended Queue)", "Singly Linked List", "Binary Heap"],
      correctAnswer: "Deque (Double-Ended Queue)",
      explanation: "A Deque supports push and pop operations from both front and back."
    },
    {
      question: "Which expression notation is commonly evaluated using a stack without needing parentheses?",
      options: ["Infix", "Postfix (Reverse Polish)", "Natural", "Tabular"],
      correctAnswer: "Postfix (Reverse Polish)",
      explanation: "Postfix expressions are evaluated cleanly left-to-right using a single operand stack."
    },
    {
      question: "In a queue, what is the name of the operation that removes an element from the front?",
      options: ["enqueue()", "dequeue()", "push()", "pop()"],
      correctAnswer: "dequeue()",
      explanation: "dequeue() removes and returns the element at the front of the queue."
    },
    {
      question: "Which traversal of a graph uses a Queue to explore neighbors level by level?",
      options: ["Depth-First Search (DFS)", "Breadth-First Search (BFS)", "Inorder Traversal", "Quick Sort"],
      correctAnswer: "Breadth-First Search (BFS)",
      explanation: "BFS uses a Queue to visit vertices in order of their distance from the source."
    },
    {
      question: "What is the space complexity of storing an array of n integers?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
      correctAnswer: "O(n)",
      explanation: "Storing n elements requires memory proportional to n, which is O(n)."
    },
    {
      question: "Which problem is classically solved using a Stack to check matching (), {}, and []?",
      options: ["Shortest Path", "Balanced Parentheses", "Matrix Multiplication", "Topological Sort"],
      correctAnswer: "Balanced Parentheses",
      explanation: "A stack pushes opening brackets and pops to match closing brackets in LIFO order."
    },
    {
      question: "In a zero-indexed array of length 10, what is the index of the last element?",
      options: ["10", "9", "8", "1"],
      correctAnswer: "9",
      explanation: "With 0-based indexing, valid indices run from 0 to length - 1 (9)."
    },
    {
      question: "Which of the following is NOT a linear data structure?",
      options: ["Array", "Stack", "Queue", "Binary Tree"],
      correctAnswer: "Binary Tree",
      explanation: "A Binary Tree is a hierarchical (non-linear) data structure."
    }
  ],
  "web-dev-basics": [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighTech Machine Language",
        "Hyper Transfer Mode Link",
        "Home Tool Markup Logic"
      ],
      correctAnswer: "HyperText Markup Language",
      explanation: "HTML stands for HyperText Markup Language, the standard markup for web pages."
    },
    {
      question: "Which HTML5 tag represents the main navigation links of a webpage?",
      options: ["<section>", "<nav>", "<aside>", "<header>"],
      correctAnswer: "<nav>",
      explanation: "The <nav> semantic element defines a block of major navigation links."
    },
    {
      question: "Which CSS property is used to turn an element into a flex container?",
      options: ["position: flex;", "display: flex;", "layout: flex;", "flex: container;"],
      correctAnswer: "display: flex;",
      explanation: "Setting display: flex; enables Flexbox layout for an element's direct children."
    },
    {
      question: "In CSS, what does the 'padding' property control?",
      options: [
        "Space outside the border",
        "Space between content and border",
        "Thickness of the border",
        "Font size inside the element"
      ],
      correctAnswer: "Space between content and border",
      explanation: "Padding creates inner spacing between an element's content and its border."
    },
    {
      question: "Which JavaScript method selects the first element matching a CSS selector?",
      options: ["document.getElements()", "document.querySelector()", "document.findElement()", "document.select()"],
      correctAnswer: "document.querySelector()",
      explanation: "document.querySelector() returns the first element that matches the specified CSS selector."
    },
    {
      question: "Which HTML attribute provides alternative text for an image if it fails to load?",
      options: ["title", "src", "alt", "href"],
      correctAnswer: "alt",
      explanation: "The alt attribute improves accessibility and displays fallback text when an image cannot load."
    },
    {
      question: "Which CSS selector targets an element with id='header'?",
      options: [".header", "#header", "*header", "@header"],
      correctAnswer: "#header",
      explanation: "The # prefix selects an element by its unique id attribute."
    },
    {
      question: "Which keyword declares a block-scoped variable in modern JavaScript that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      correctAnswer: "const",
      explanation: "const creates a block-scoped constant whose binding cannot be reassigned."
    },
    {
      question: "Which HTTP status code indicates that a requested webpage was not found?",
      options: ["200", "301", "404", "500"],
      correctAnswer: "404",
      explanation: "HTTP 404 means the server could not find the requested resource."
    },
    {
      question: "Which CSS Grid property defines the number and width of columns?",
      options: ["grid-template-columns", "grid-auto-flow", "flex-direction", "column-gap"],
      correctAnswer: "grid-template-columns",
      explanation: "grid-template-columns specifies the column track sizes in a CSS Grid."
    },
    {
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<link>", "<a>", "<href>", "<url>"],
      correctAnswer: "<a>",
      explanation: "The anchor tag <a> with an href attribute creates clickable hyperlinks."
    },
    {
      question: "How do you attach a click event listener to a button element in JavaScript?",
      options: [
        "btn.onEvent('click', fn)",
        "btn.addEventListener('click', fn)",
        "btn.listen('click', fn)",
        "btn.attach('click', fn)"
      ],
      correctAnswer: "btn.addEventListener('click', fn)",
      explanation: "addEventListener('click', fn) is the standard DOM API for handling events."
    },
    {
      question: "Which CSS unit is relative to the root (html) element's font size?",
      options: ["px", "em", "rem", "vh"],
      correctAnswer: "rem",
      explanation: "1rem equals the font size of the root <html> element."
    },
    {
      question: "Which HTML element is used to group introductory content or a set of navigational aids?",
      options: ["<footer>", "<header>", "<article>", "<main>"],
      correctAnswer: "<header>",
      explanation: "The <header> element represents introductory content or navigation for its nearest section."
    },
    {
      question: "What does DOM stand for in web development?",
      options: [
        "Document Object Model",
        "Data Output Management",
        "Dynamic Object Markup",
        "Display Order Module"
      ],
      correctAnswer: "Document Object Model",
      explanation: "The DOM represents an HTML document as a tree of objects that JavaScript can manipulate."
    },
    {
      question: "Which CSS property aligns flex items along the main axis?",
      options: ["align-items", "justify-content", "flex-wrap", "place-self"],
      correctAnswer: "justify-content",
      explanation: "justify-content distributes space and aligns flex items along the main axis."
    },
    {
      question: "Which JSON method converts a JavaScript object into a JSON string?",
      options: ["JSON.parse()", "JSON.stringify()", "JSON.toText()", "JSON.encode()"],
      correctAnswer: "JSON.stringify()",
      explanation: "JSON.stringify() serializes a JavaScript value into a JSON-formatted string."
    },
    {
      question: "Which HTML tag is used for the largest semantic heading?",
      options: ["<h6>", "<head>", "<h1>", "<title>"],
      correctAnswer: "<h1>",
      explanation: "<h1> defines the top-level heading on a webpage."
    },
    {
      question: "Which CSS property makes text bold?",
      options: ["font-style: bold;", "font-weight: bold;", "text-decoration: bold;", "text-style: heavy;"],
      correctAnswer: "font-weight: bold;",
      explanation: "font-weight controls the thickness/boldness of text."
    },
    {
      question: "Which meta tag is essential for responsive web design on mobile devices?",
      options: [
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<meta name="responsive" content="true">',
        '<meta name="mobile" content="scale">',
        '<meta name="screen" content="auto">'
      ],
      correctAnswer: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      explanation: "The viewport meta tag instructs mobile browsers to match the screen width."
    }
  ],
  "intro-ml": [
    {
      question: "Which type of Machine Learning uses labeled training data?",
      options: ["Unsupervised Learning", "Supervised Learning", "Reinforcement Learning", "Clustering"],
      correctAnswer: "Supervised Learning",
      explanation: "Supervised learning trains models on input-output pairs where labels are known."
    },
    {
      question: "Predicting house prices (a continuous number) is an example of which task?",
      options: ["Classification", "Regression", "Clustering", "Dimensionality Reduction"],
      correctAnswer: "Regression",
      explanation: "Regression predicts continuous numerical quantities such as prices or temperatures."
    },
    {
      question: "Classifying an email as 'Spam' or 'Not Spam' is an example of:",
      options: ["Binary Classification", "Linear Regression", "K-Means Clustering", "PCA"],
      correctAnswer: "Binary Classification",
      explanation: "Binary classification assigns inputs into one of two discrete categories."
    },
    {
      question: "What is 'overfitting' in Machine Learning?",
      options: [
        "Model performs poorly on both training and test data",
        "Model memorizes training data and fails to generalize to new data",
        "Training data has too few columns",
        "Model trains too quickly"
      ],
      correctAnswer: "Model memorizes training data and fails to generalize to new data",
      explanation: "Overfitting happens when a model fits noise in the training set rather than general patterns."
    },
    {
      question: "Which algorithm groups unlabeled data points into K clusters?",
      options: ["Linear Regression", "Logistic Regression", "K-Means", "Decision Tree Classifier"],
      correctAnswer: "K-Means",
      explanation: "K-Means is an unsupervised clustering algorithm that partitions data into K groups."
    },
    {
      question: "Why do we split a dataset into training and testing sets?",
      options: [
        "To double the dataset size",
        "To evaluate how well the model generalizes to unseen data",
        "To delete missing values",
        "To convert text into numbers"
      ],
      correctAnswer: "To evaluate how well the model generalizes to unseen data",
      explanation: "A separate test set measures real-world generalization on data never seen during training."
    },
    {
      question: "Which metric measures the proportion of total predictions that were correct?",
      options: ["Accuracy", "Mean Squared Error", "Entropy", "Learning Rate"],
      correctAnswer: "Accuracy",
      explanation: "Accuracy equals (correct predictions) / (total predictions)."
    },
    {
      question: "In Reinforcement Learning, what guides an agent's behavior?",
      options: ["Labeled spreadsheets", "Rewards and penalties from an environment", "SQL joins", "HTML tags"],
      correctAnswer: "Rewards and penalties from an environment",
      explanation: "Reinforcement learning agents learn policies by maximizing cumulative rewards."
    },
    {
      question: "Which Python library is most widely used for classical ML algorithms like LinearRegression?",
      options: ["scikit-learn", "Flask", "BeautifulSoup", "Tkinter"],
      correctAnswer: "scikit-learn",
      explanation: "scikit-learn provides clean, standard implementations of classical ML algorithms."
    },
    {
      question: "What does a confusion matrix display?",
      options: [
        "Database schema",
        "True positives, false positives, true negatives, and false negatives",
        "Network latency",
        "CPU utilization"
      ],
      correctAnswer: "True positives, false positives, true negatives, and false negatives",
      explanation: "A confusion matrix summarizes classification predictions against actual ground-truth labels."
    },
    {
      question: "What is a 'feature' in a Machine Learning dataset?",
      options: [
        "An input variable used to make predictions",
        "The final predicted output only",
        "A software bug",
        "The model's hyperparameters"
      ],
      correctAnswer: "An input variable used to make predictions",
      explanation: "Features are measurable input attributes (columns) fed into a model."
    },
    {
      question: "Which technique reduces the number of input features while preserving variance?",
      options: ["PCA (Principal Component Analysis)", "Gradient Boosting", "Dropout", "One-Hot Encoding"],
      correctAnswer: "PCA (Principal Component Analysis)",
      explanation: "PCA is an unsupervised dimensionality reduction technique."
    },
    {
      question: "What is 'underfitting'?",
      options: [
        "A model that is too simple to capture underlying patterns in the data",
        "A model with 100% test accuracy",
        "A model with too many layers",
        "Data stored in JSON format"
      ],
      correctAnswer: "A model that is too simple to capture underlying patterns in the data",
      explanation: "Underfitting occurs when a model has high bias and performs poorly even on training data."
    },
    {
      question: "What does the learning rate control during gradient descent?",
      options: [
        "The step size taken when updating model weights",
        "The number of rows in the CSV file",
        "The color of plotted charts",
        "The size of the test split"
      ],
      correctAnswer: "The step size taken when updating model weights",
      explanation: "The learning rate scales the gradient update at each optimization step."
    },
    {
      question: "Which encoding converts categorical labels like 'Red', 'Green', 'Blue' into binary vectors?",
      options: ["One-Hot Encoding", "Base64 Encoding", "UTF-8 Encoding", "Huffman Coding"],
      correctAnswer: "One-Hot Encoding",
      explanation: "One-Hot Encoding creates binary indicator columns for each category."
    },
    {
      question: "Which algorithm builds an ensemble of many decision trees to improve accuracy and reduce overfitting?",
      options: ["Random Forest", "Single Perceptron", "Naive Bayes", "K-Means"],
      correctAnswer: "Random Forest",
      explanation: "Random Forest combines predictions from multiple decision trees trained on bootstrapped samples."
    },
    {
      question: "Which loss function is commonly used for linear regression?",
      options: ["Mean Squared Error (MSE)", "Cross-Entropy Loss", "Hinge Loss", "Cosine Similarity"],
      correctAnswer: "Mean Squared Error (MSE)",
      explanation: "MSE measures the average squared difference between predicted and actual continuous values."
    },
    {
      question: "What is cross-validation (such as k-fold) used for?",
      options: [
        "Reliably estimating model performance across multiple data splits",
        "Encrypting user passwords",
        "Compressing images",
        "Deploying a REST API"
      ],
      correctAnswer: "Reliably estimating model performance across multiple data splits",
      explanation: "k-fold cross-validation rotates validation folds to reduce evaluation variance."
    },
    {
      question: "In Logistic Regression, what function maps linear outputs into probabilities between 0 and 1?",
      options: ["Sigmoid function", "ReLU function", "Step function", "Factorial function"],
      correctAnswer: "Sigmoid function",
      explanation: "The sigmoid function squashes real-valued scores into the (0, 1) probability range."
    },
    {
      question: "What is the target variable (y) in supervised learning also called?",
      options: ["Label", "Feature", "Hyperparameter", "Kernel"],
      correctAnswer: "Label",
      explanation: "The output value being predicted in supervised learning is called the label or target."
    }
  ],
  "sql-databases": [
    {
      question: "Which SQL clause is used to filter rows based on a specific condition?",
      options: ["ORDER BY", "GROUP BY", "WHERE", "JOIN"],
      correctAnswer: "WHERE",
      explanation: "The WHERE clause filters records that satisfy a given condition."
    },
    {
      question: "What does SQL stand for?",
      options: [
        "Structured Query Language",
        "Simple Question Language",
        "Sequential Query Logic",
        "System Quality Layer"
      ],
      correctAnswer: "Structured Query Language",
      explanation: "SQL stands for Structured Query Language, used to manage relational databases."
    },
    {
      question: "Which SQL command retrieves data from a database table?",
      options: ["GET", "SELECT", "FETCH", "OPEN"],
      correctAnswer: "SELECT",
      explanation: "SELECT is used to query and retrieve rows from one or more tables."
    },
    {
      question: "Which constraint uniquely identifies each record in a database table?",
      options: ["FOREIGN KEY", "PRIMARY KEY", "CHECK", "DEFAULT"],
      correctAnswer: "PRIMARY KEY",
      explanation: "A PRIMARY KEY uniquely identifies every row and cannot contain NULL values."
    },
    {
      question: "Which SQL clause sorts the query result in ascending or descending order?",
      options: ["SORT BY", "ORDER BY", "ARRANGE BY", "GROUP BY"],
      correctAnswer: "ORDER BY",
      explanation: "ORDER BY sorts result rows using ASC (default) or DESC."
    },
    {
      question: "Which SQL JOIN returns only rows that have matching values in both tables?",
      options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL OUTER JOIN"],
      correctAnswer: "INNER JOIN",
      explanation: "INNER JOIN returns only records where the join condition matches in both tables."
    },
    {
      question: "Which SQL statement is used to add a new row into a table?",
      options: ["ADD INTO", "INSERT INTO", "CREATE ROW", "APPEND"],
      correctAnswer: "INSERT INTO",
      explanation: "INSERT INTO inserts new records into a table."
    },
    {
      question: "Which SQL statement modifies existing records in a table?",
      options: ["MODIFY", "CHANGE", "UPDATE", "ALTER"],
      correctAnswer: "UPDATE",
      explanation: "UPDATE changes existing column values in rows matching a WHERE condition."
    },
    {
      question: "Which aggregate function returns the total number of rows matching a query?",
      options: ["SUM()", "TOTAL()", "COUNT()", "ROWS()"],
      correctAnswer: "COUNT()",
      explanation: "COUNT() counts the number of rows or non-NULL values."
    },
    {
      question: "Which SQL statement removes an entire table and its structure from the database?",
      options: ["DELETE TABLE", "DROP TABLE", "REMOVE TABLE", "TRUNCATE ROW"],
      correctAnswer: "DROP TABLE",
      explanation: "DROP TABLE permanently deletes both the table data and its schema definition."
    },
    {
      question: "What is a FOREIGN KEY used for in a relational database?",
      options: [
        "To link a column in one table to the PRIMARY KEY of another table",
        "To encrypt passwords",
        "To speed up CSS rendering",
        "To store binary images"
      ],
      correctAnswer: "To link a column in one table to the PRIMARY KEY of another table",
      explanation: "A FOREIGN KEY enforces referential integrity between two related tables."
    },
    {
      question: "Which SQL keyword removes duplicate rows from a SELECT result?",
      options: ["UNIQUE", "DISTINCT", "SINGLE", "ONLY"],
      correctAnswer: "DISTINCT",
      explanation: "SELECT DISTINCT returns only unique (non-duplicate) values."
    },
    {
      question: "Which clause is used to filter groups created by GROUP BY?",
      options: ["WHERE", "HAVING", "FILTER", "LIMIT"],
      correctAnswer: "HAVING",
      explanation: "HAVING filters aggregated groups after GROUP BY, whereas WHERE filters individual rows."
    },
    {
      question: "Which SQL operator is used for pattern matching with wildcards like % and _?",
      options: ["EQUALS", "MATCH", "LIKE", "SIMILAR"],
      correctAnswer: "LIKE",
      explanation: "The LIKE operator searches for a specified pattern in a column."
    },
    {
      question: "What does database normalization primarily aim to reduce?",
      options: ["Data redundancy and update anomalies", "Query readability", "Disk storage capacity", "Number of primary keys"],
      correctAnswer: "Data redundancy and update anomalies",
      explanation: "Normalization structures tables cleanly to minimize duplicate data and inconsistencies."
    },
    {
      question: "Which SQL command is part of DDL (Data Definition Language)?",
      options: ["SELECT", "CREATE TABLE", "INSERT", "UPDATE"],
      correctAnswer: "CREATE TABLE",
      explanation: "DDL commands such as CREATE, ALTER, and DROP define database schemas."
    },
    {
      question: "What does NULL represent in SQL?",
      options: ["Zero", "An empty string", "A missing or unknown value", "False"],
      correctAnswer: "A missing or unknown value",
      explanation: "NULL indicates the absence of a value, distinct from 0 or an empty string."
    },
    {
      question: "Which JOIN returns all rows from the left table and matched rows from the right table?",
      options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
      correctAnswer: "LEFT JOIN",
      explanation: "LEFT JOIN preserves every row from the left table, filling unmatched right columns with NULL."
    },
    {
      question: "Which aggregate function calculates the average value of a numeric column?",
      options: ["MEAN()", "AVG()", "MEDIAN()", "SUM()"],
      correctAnswer: "AVG()",
      explanation: "AVG() computes the arithmetic mean of non-NULL numeric values."
    },
    {
      question: "Which SQL keyword limits the number of rows returned by a query in MySQL/PostgreSQL?",
      options: ["STOP", "LIMIT", "MAX", "CAP"],
      correctAnswer: "LIMIT",
      explanation: "LIMIT restricts the result set to a specified maximum number of rows."
    }
  ],
  "discrete-math": [
    {
      question: "In propositional logic, when is P AND Q (P ∧ Q) true?",
      options: [
        "When at least one of P or Q is true",
        "Only when both P and Q are true",
        "When both P and Q are false",
        "Whenever P is false"
      ],
      correctAnswer: "Only when both P and Q are true",
      explanation: "Logical conjunction (AND) is true if and only if both operands are true."
    },
    {
      question: "When is the implication P → Q (P implies Q) false?",
      options: [
        "When P is true and Q is false",
        "When P is false and Q is true",
        "When both P and Q are false",
        "When both P and Q are true"
      ],
      correctAnswer: "When P is true and Q is false",
      explanation: "An implication P → Q is only false when a true premise leads to a false conclusion."
    },
    {
      question: "If set A = {1, 2, 3} and set B = {3, 4, 5}, what is A ∩ B (intersection)?",
      options: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2}", "{4, 5}"],
      correctAnswer: "{3}",
      explanation: "The intersection contains only elements present in both sets, which is {3}."
    },
    {
      question: "How many subsets does a set with n elements have (the cardinality of its power set)?",
      options: ["n", "n^2", "2^n", "n!"],
      correctAnswer: "2^n",
      explanation: "Each element can either be included or excluded, giving 2^n total subsets."
    },
    {
      question: "What is the negation of 'P ∧ Q' according to De Morgan's Law?",
      options: ["¬P ∧ ¬Q", "¬P ∨ ¬Q", "P ∨ Q", "¬P → ¬Q"],
      correctAnswer: "¬P ∨ ¬Q",
      explanation: "De Morgan's Law states ¬(P ∧ Q) ≡ ¬P ∨ ¬Q."
    },
    {
      question: "In graph theory, what is a tree with n vertices?",
      options: [
        "A connected acyclic graph with n - 1 edges",
        "A graph with at least one cycle",
        "A disconnected graph with n edges",
        "A complete graph with n(n-1)/2 edges"
      ],
      correctAnswer: "A connected acyclic graph with n - 1 edges",
      explanation: "Every tree on n vertices is connected, has no cycles, and has exactly n - 1 edges."
    },
    {
      question: "What is the value of 5! (5 factorial)?",
      options: ["25", "60", "120", "720"],
      correctAnswer: "120",
      explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
    },
    {
      question: "A proposition that is ALWAYS true regardless of the truth values of its variables is called a:",
      options: ["Contradiction", "Tautology", "Contingency", "Predicate"],
      correctAnswer: "Tautology",
      explanation: "A tautology evaluates to true in every row of its truth table."
    },
    {
      question: "Which property holds for a relation R if (a, a) ∈ R for every element a in the set?",
      options: ["Symmetric", "Reflexive", "Transitive", "Antisymmetric"],
      correctAnswer: "Reflexive",
      explanation: "A relation is reflexive when every element is related to itself."
    },
    {
      question: "In any undirected graph, the sum of the degrees of all vertices equals:",
      options: ["The number of vertices", "Twice the number of edges", "Half the number of edges", "The number of cycles"],
      correctAnswer: "Twice the number of edges",
      explanation: "By the Handshaking Lemma, each edge contributes 2 to the total sum of vertex degrees."
    },
    {
      question: "If set A = {1, 2} and set B = {a, b}, what is |A × B| (the size of the Cartesian product)?",
      options: ["2", "4", "6", "8"],
      correctAnswer: "4",
      explanation: "|A × B| = |A| × |B| = 2 × 2 = 4 ordered pairs."
    },
    {
      question: "Which proof technique proves a statement for all positive integers by checking a base case and an inductive step?",
      options: ["Proof by Contradiction", "Mathematical Induction", "Direct Proof", "Exhaustive Search"],
      correctAnswer: "Mathematical Induction",
      explanation: "Mathematical induction proves P(1) and shows P(k) → P(k + 1)."
    },
    {
      question: "How many ways can 3 students be chosen from a group of 5 students (order does not matter)?",
      options: ["10", "15", "60", "125"],
      correctAnswer: "10",
      explanation: "C(5, 3) = 5! / (3! × 2!) = 10 combinations."
    },
    {
      question: "A function f: A → B is a bijection if it is both:",
      options: [
        "Injective (one-to-one) and Surjective (onto)",
        "Reflexive and Symmetric",
        "Linear and Quadratic",
        "Finite and Infinite"
      ],
      correctAnswer: "Injective (one-to-one) and Surjective (onto)",
      explanation: "A bijection pairs every element of A with a unique element of B, covering all of B."
    },
    {
      question: "What is the contrapositive of the statement P → Q?",
      options: ["Q → P", "¬P → ¬Q", "¬Q → ¬P", "P ∧ ¬Q"],
      correctAnswer: "¬Q → ¬P",
      explanation: "The contrapositive ¬Q → ¬P is logically equivalent to P → Q."
    },
    {
      question: "According to the Pigeonhole Principle, if 13 pigeons are placed into 12 holes, then:",
      options: [
        "Every hole has exactly 1 pigeon",
        "At least one hole must contain at least 2 pigeons",
        "At least one hole is empty",
        "No hole has more than 1 pigeon"
      ],
      correctAnswer: "At least one hole must contain at least 2 pigeons",
      explanation: "With more items than containers, at least one container holds more than one item."
    },
    {
      question: "What is the union A ∪ B of A = {1, 2} and B = {2, 3}?",
      options: ["{2}", "{1, 2, 3}", "{1, 3}", "{}"],
      correctAnswer: "{1, 2, 3}",
      explanation: "Set union combines all distinct elements from both sets."
    },
    {
      question: "What is an equivalence relation?",
      options: [
        "A relation that is reflexive, symmetric, and transitive",
        "A relation that is only reflexive",
        "A function with no inverse",
        "A graph with no edges"
      ],
      correctAnswer: "A relation that is reflexive, symmetric, and transitive",
      explanation: "Reflexivity, symmetry, and transitivity together define an equivalence relation."
    },
    {
      question: "Which statement describes a contradiction in logic?",
      options: [
        "Always true",
        "Always false",
        "True for half of the inputs",
        "Equivalent to P ∨ ¬P"
      ],
      correctAnswer: "Always false",
      explanation: "A contradiction (such as P ∧ ¬P) is false under every truth assignment."
    },
    {
      question: "What is 17 mod 5 in modular arithmetic?",
      options: ["3", "2", "1", "0"],
      correctAnswer: "2",
      explanation: "17 divided by 5 gives quotient 3 with remainder 2, so 17 mod 5 = 2."
    }
  ],
  "default": [
    {
      question: "Which data structure uses key-value pairs for fast average-time lookup?",
      options: ["Array", "Linked List", "Hash Map / Dictionary", "Stack"],
      correctAnswer: "Hash Map / Dictionary",
      explanation: "Hash maps store key-value pairs with O(1) average lookup time."
    },
    {
      question: "What does HTML stand for in web development?",
      options: [
        "HyperText Markup Language",
        "HighTech Machine Language",
        "Hyper Transfer Mode Link",
        "Home Tool Markup Logic"
      ],
      correctAnswer: "HyperText Markup Language",
      explanation: "HTML is the standard markup language for structuring web pages."
    },
    {
      question: "Which SQL clause is used to filter records based on a specific condition?",
      options: ["ORDER BY", "GROUP BY", "WHERE", "JOIN"],
      correctAnswer: "WHERE",
      explanation: "WHERE filters rows before grouping or sorting."
    },
    {
      question: "In algorithm analysis, what does Big-O notation represent?",
      options: [
        "Exact execution time in milliseconds",
        "Upper bound growth rate of time or space complexity",
        "Number of lines of code",
        "Compiler speed"
      ],
      correctAnswer: "Upper bound growth rate of time or space complexity",
      explanation: "Big-O describes how an algorithm's resource usage scales as input size grows."
    },
    {
      question: "What is the base case in a recursive function?",
      options: [
        "The condition that stops the recursion",
        "The main function call",
        "An infinite loop",
        "The return type"
      ],
      correctAnswer: "The condition that stops the recursion",
      explanation: "Without a base case, recursion would continue indefinitely until stack overflow."
    },
    {
      question: "Which number system uses only the digits 0 and 1?",
      options: ["Decimal", "Octal", "Binary", "Hexadecimal"],
      correctAnswer: "Binary",
      explanation: "Computers represent data internally using base-2 binary digits (bits)."
    },
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Core Power Unit"
      ],
      correctAnswer: "Central Processing Unit",
      explanation: "The CPU is the primary processor that executes program instructions."
    },
    {
      question: "Which data structure operates in First-In-First-Out (FIFO) order?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctAnswer: "Queue",
      explanation: "A queue removes elements in the exact order they were inserted."
    },
    {
      question: "What is the primary purpose of version control systems like Git?",
      options: [
        "Track code changes and collaborate safely",
        "Compile C programs",
        "Design database tables",
        "Host web servers"
      ],
      correctAnswer: "Track code changes and collaborate safely",
      explanation: "Git records commit history, branches, and merges for software projects."
    },
    {
      question: "Which protocol secures HTTP traffic using encryption?",
      options: ["FTP", "HTTPS", "SMTP", "Telnet"],
      correctAnswer: "HTTPS",
      explanation: "HTTPS uses TLS/SSL encryption to protect data in transit."
    },
    {
      question: "In Object-Oriented Programming, what is 'encapsulation'?",
      options: [
        "Bundling data and methods together while restricting direct access",
        "Deleting unused variables",
        "Running multiple threads simultaneously",
        "Writing SQL queries"
      ],
      correctAnswer: "Bundling data and methods together while restricting direct access",
      explanation: "Encapsulation hides internal state behind a controlled public interface."
    },
    {
      question: "What is the time complexity of Binary Search on a sorted list of size n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
      correctAnswer: "O(log n)",
      explanation: "Binary search halves the remaining search space on every comparison."
    },
    {
      question: "Which type of memory is volatile and loses its contents when power is turned off?",
      options: ["SSD", "ROM", "RAM", "Hard Disk"],
      correctAnswer: "RAM",
      explanation: "Random Access Memory (RAM) is volatile working memory."
    },
    {
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Applied Program Integration",
        "Automated Protocol Input",
        "Advanced Process Index"
      ],
      correctAnswer: "Application Programming Interface",
      explanation: "An API defines how software components communicate with one another."
    },
    {
      question: "Which sorting algorithm has an average time complexity of O(n log n)?",
      options: ["Merge Sort", "Bubble Sort", "Insertion Sort", "Selection Sort"],
      correctAnswer: "Merge Sort",
      explanation: "Merge Sort uses divide-and-conquer to sort in O(n log n) time."
    },
    {
      question: "What is a syntax error?",
      options: [
        "A violation of the programming language's grammar rules",
        "A slow algorithm",
        "A network timeout",
        "A hardware failure"
      ],
      correctAnswer: "A violation of the programming language's grammar rules",
      explanation: "Syntax errors prevent the parser or compiler from understanding the code."
    },
    {
      question: "Which boolean operator returns true only when both inputs are true?",
      options: ["OR", "AND", "XOR", "NOT"],
      correctAnswer: "AND",
      explanation: "Logical AND requires all conditions to be true."
    },
    {
      question: "What is a primary key in a relational database?",
      options: [
        "A unique identifier for each row in a table",
        "A password for logging in",
        "A duplicate column",
        "An index for images only"
      ],
      correctAnswer: "A unique identifier for each row in a table",
      explanation: "Primary keys guarantee uniqueness and non-null identity for every row."
    },
    {
      question: "Which loop is best when you know the exact number of iterations in advance?",
      options: ["for loop", "if statement", "switch case", "try block"],
      correctAnswer: "for loop",
      explanation: "A for loop is designed for counted or sequence-based iteration."
    },
    {
      question: "Why is writing unit tests important in software engineering?",
      options: [
        "To verify individual functions work as expected and catch regressions",
        "To make source files larger",
        "To replace documentation completely",
        "To disable compiler checks"
      ],
      correctAnswer: "To verify individual functions work as expected and catch regressions",
      explanation: "Unit tests validate code correctness automatically after changes."
    }
  ]
};

// Initial Chat Messages matching the design source of truth
const INITIAL_CHAT = [
  { sender: "bot", text: "Hello! I'm your AI assistant. How can I help you today?" },
  { sender: "user", text: "explain loops in c" },
  { sender: "bot", text: "Loops in C are used to repeat a block of code multiple times. You can use for, while or do-while loops depending on your condition check." }
];

// --- LOCAL STORAGE WRAPPER ---
const Storage = {
  get(key, fallback) {
    try {
      const data = localStorage.getItem("smart_edu_" + key);
      return data !== null ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn("Storage get error for", key, e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem("smart_edu_" + key, JSON.stringify(value));
    } catch (e) {
      console.warn("Storage set error for", key, e);
    }
  }
};

// --- GLOBAL APPLICATION STATE ---
let AppState = {
  accounts: Storage.get("accounts", INITIAL_ACCOUNTS),
  user: Storage.get("user", {
    name: "Delisha",
    email: "delisha@college.edu",
    isLoggedIn: false, // User starts at Login / Sign Up as requested
    avatarText: "D"
  }),
  interests: Storage.get("interests", ["Programming"]),
  difficulty: Storage.get("difficulty", "Beginner"),
  courses: Storage.get("courses", INITIAL_COURSES),
  chatMessages: Storage.get("chatMessages", INITIAL_CHAT),
  recentActivity: Storage.get("recentActivity", [
    { type: "play", text: "Completed: Python for Beginners", time: "2 hours ago" },
    { type: "check", text: "Scored 90% in Data Structures Quiz", time: "1 day ago" },
    { type: "notes", text: "Viewed: Arrays and Memory", time: "2 days ago" },
    { type: "check", text: "Completed: C Programming Basics", time: "3 days ago" }
  ]),
  currentScreen: "screen-landing",
  currentCourseId: Storage.get("currentCourseId", "python-beginners"),
  selectedLessons: Storage.get("selectedLessons", {}),
  bookmarkedNotes: Storage.get("bookmarkedNotes", {}),
  completedVideos: Storage.get("completedVideos", {}),
  selectedVideos: Storage.get("selectedVideos", {}),
  quizState: {
    courseId: "python-beginners",
    currentQuestionIndex: 0,
    selectedAnswers: {},
    score: 0,
    isFinished: false
  }
};

// ============================================================================
// NAVIGATION & USER JOURNEY ROUTER
// Workflow: Login / Sign Up -> Interests -> Courses -> Course Details -> Notes/Videos -> Quiz -> Progress
// ============================================================================
const SCREENS = [
  "screen-landing",         // 1. Landing
  "screen-dashboard",       // 2. Dashboard
  "screen-courses",         // 3. Courses (Main Learning Page)
  "screen-course-details",  // 4. Learning Details (Notes, Videos, Quiz tabs)
  "screen-quiz",            // 5. Quiz Engine
  "screen-progress",        // 6. My Progress Dashboard
  "screen-doubt-assistant", // 7. Full Doubt Assistant (Also floating everywhere)
  "screen-login",           // 8. Login / Create Account
  "screen-interests"        // 9. Interest Selection
];

function navigateTo(screenId) {
  if (!SCREENS.includes(screenId)) {
    console.error("Unknown screen:", screenId);
    return;
  }

  // Update screen active visibility
  SCREENS.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle("active", id === screenId);
    }
  });

  AppState.currentScreen = screenId;
  Storage.set("currentScreen", screenId);

  // Toggle landing / login full-screen mode (hides sidebar & topbar on landing and login)
  document.body.classList.toggle("is-landing-active", screenId === "screen-landing");
  document.body.classList.toggle("is-login-active", screenId === "screen-login");

  // Update Navbar states
  updateNavbar(screenId);

  // Update sidebar navigation active item
  document.querySelectorAll(".sidebar-nav-item[data-target], .switcher-pill[data-target]").forEach(pill => {
    pill.classList.toggle("active", pill.getAttribute("data-target") === screenId);
  });

  // Screen specific triggers
  if (screenId === "screen-courses") {
    renderCoursesList();
    renderRecommendedCourses();
  } else if (screenId === "screen-dashboard") {
    renderDashboardData();
  } else if (screenId === "screen-progress") {
    renderProgressStats();
  } else if (screenId === "screen-course-details") {
    const activeCourse = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
    if (activeCourse) populateCourseDetails(activeCourse);
  } else if (screenId === "screen-quiz") {
    ensureQuizReady();
  }

  // Close mobile sidebar if open
  toggleSidebarMenu(false);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSidebarMenu(forceState) {
  const sidebar = document.getElementById("app-sidebar") || document.getElementById("floating-switcher");
  const overlay = document.getElementById("sidebar-overlay");
  if (!sidebar) return;

  const shouldOpen = (typeof forceState === "boolean") ? forceState : !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", shouldOpen);
  if (overlay) overlay.classList.toggle("show", shouldOpen);
}

function renderDashboardData() {
  const welcomeEl = document.getElementById("dashboard-welcome-heading");
  if (welcomeEl) {
    const savedName = AppState.user && typeof AppState.user.name === "string" ? AppState.user.name.trim() : "";
    welcomeEl.textContent = savedName ? `Welcome, ${savedName}! 👏` : "Welcome! 👏";
  }

  const continueProg = document.getElementById("dash-continue-prog-fill");
  const continueText = document.getElementById("dash-continue-prog-text");
  const pyCourse = AppState.courses.find(c => c.id === "python-beginners");
  if (pyCourse && continueProg && continueText) {
    continueProg.style.width = `${pyCourse.progress}%`;
    continueText.textContent = `${pyCourse.progress}%`;
  }
}

function handleBrandLogoClick() {
  if (AppState.user && AppState.user.isLoggedIn) {
    navigateTo("screen-dashboard");
  } else {
    navigateTo("screen-landing");
  }
}

function handleLandingGetStarted() {
  if (AppState.user && AppState.user.isLoggedIn) {
    if (!AppState.interests || AppState.interests.length === 0) {
      navigateTo("screen-interests");
    } else {
      navigateTo("screen-dashboard");
    }
  } else {
    navigateTo("screen-login");
    setAuthTab("create");
  }
}

function scrollToLandingFeatures() {
  const el = document.getElementById("landing-features-row");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function updateNavbar(screenId) {
  const appNavLinks = document.getElementById("app-nav-links");
  const navAuthSection = document.getElementById("nav-auth-section");
  const navUserSection = document.getElementById("nav-user-section");
  const navUsernameText = document.getElementById("nav-username-text");
  const navUserAvatar = document.getElementById("nav-user-avatar");

  const isLoggedIn = AppState.user && AppState.user.isLoggedIn;

  if (isLoggedIn && screenId !== "screen-login") {
    if (appNavLinks) appNavLinks.style.display = "none";
    if (navAuthSection) navAuthSection.style.display = "none";
    if (navUserSection) navUserSection.style.display = "flex";

    if (navUsernameText) navUsernameText.textContent = AppState.user.name || "Student";
    if (navUserAvatar) navUserAvatar.textContent = (AppState.user.name ? AppState.user.name[0] : "S").toUpperCase();

    // Update Sidebar user footer info
    const sidebarAvatar = document.getElementById("sidebar-user-avatar");
    const sidebarName = document.getElementById("sidebar-user-name");
    if (sidebarAvatar) sidebarAvatar.textContent = (AppState.user.name ? AppState.user.name[0] : "S").toUpperCase();
    if (sidebarName) sidebarName.textContent = AppState.user.name || "Student";
  } else {
    // Unauthenticated state
    if (appNavLinks) appNavLinks.style.display = "none";
    if (navAuthSection) navAuthSection.style.display = "block";
    if (navUserSection) navUserSection.style.display = "none";

    // Unauthenticated Sidebar user footer info
    const sidebarAvatar = document.getElementById("sidebar-user-avatar");
    const sidebarName = document.getElementById("sidebar-user-name");
    if (sidebarAvatar) sidebarAvatar.textContent = "?";
    if (sidebarName) sidebarName.textContent = "Guest";
  }
}

// ============================================================================
// 1. LOGIN & SIGNUP (SCREEN 8)
// Separate tabs, validation, demonstration accounts & routing
// ============================================================================
let activeAuthTab = "login";

function setAuthTab(tab) {
  activeAuthTab = tab;
  const loginTabBtn = document.getElementById("tab-login-btn");
  const createTabBtn = document.getElementById("tab-create-btn");
  const submitBtn = document.getElementById("auth-submit-btn");
  const footerPrompt = document.getElementById("auth-footer-prompt");
  const nameGroup = document.getElementById("group-name-field");
  const confirmPwdGroup = document.getElementById("group-confirm-pwd-field");
  const demoHintBox = document.getElementById("demo-hint-box");
  const alertBox = document.getElementById("auth-alert-box");

  if (alertBox) alertBox.style.display = "none";

  if (loginTabBtn) loginTabBtn.classList.toggle("active", tab === "login");
  if (createTabBtn) createTabBtn.classList.toggle("active", tab === "create");

  const nameInput = document.getElementById("auth-name-input");
  const confirmPwdInput = document.getElementById("auth-confirm-password-input");

  if (tab === "login") {
    if (nameGroup) nameGroup.style.display = "none";
    if (nameInput) nameInput.required = false;
    if (confirmPwdGroup) confirmPwdGroup.style.display = "none";
    if (confirmPwdInput) confirmPwdInput.required = false;
    if (demoHintBox) demoHintBox.style.display = "flex";
    if (submitBtn) submitBtn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg><span>Log In</span>`;
    if (footerPrompt) footerPrompt.innerHTML = "Don't have an account? <span>Create one</span>";
  } else {
    if (nameGroup) nameGroup.style.display = "block";
    if (nameInput) nameInput.required = true;
    if (confirmPwdGroup) confirmPwdGroup.style.display = "block";
    if (confirmPwdInput) confirmPwdInput.required = true;
    if (demoHintBox) demoHintBox.style.display = "none";
    if (submitBtn) submitBtn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg><span>Create Account</span>`;
    if (footerPrompt) footerPrompt.innerHTML = "Already have an account? <span>Log In</span>";
  }
}

function togglePasswordVisibility() {
  const pwdInput = document.getElementById("auth-password-input");
  if (pwdInput) {
    pwdInput.type = pwdInput.type === "password" ? "text" : "password";
  }
}

function showAuthAlert(message, type = "error") {
  const alertBox = document.getElementById("auth-alert-box");
  if (!alertBox) return;
  alertBox.className = "auth-alert " + type;
  alertBox.textContent = message;
  alertBox.style.display = "block";
}

function autoFillDemoAccount() {
  const emailInput = document.getElementById("auth-email-input");
  const pwdInput = document.getElementById("auth-password-input");
  if (emailInput) emailInput.value = "delisha@college.edu";
  if (pwdInput) pwdInput.value = "password123";
  setAuthTab("login");
  showAuthAlert("Demo account filled. Click 'Log In' to continue!", "success");
}

function handleAuthSubmit(e) {
  if (e) e.preventDefault();

  const emailInput = document.getElementById("auth-email-input");
  const pwdInput = document.getElementById("auth-password-input");
  const nameInput = document.getElementById("auth-name-input");
  const confirmPwdInput = document.getElementById("auth-confirm-password-input");

  const email = emailInput ? emailInput.value.trim().toLowerCase() : "";
  const password = pwdInput ? pwdInput.value.trim() : "";

  // 1. Common Input Validation
  if (!email || !email.includes("@") || !email.includes(".")) {
    showAuthAlert("Please enter a valid email address (e.g., student@college.edu).");
    return;
  }
  if (!password || password.length < 6) {
    showAuthAlert("Password must be at least 6 characters long.");
    return;
  }

  const storedAccounts = Storage.get("accounts", INITIAL_ACCOUNTS);

  // 2. CREATE ACCOUNT FLOW
  if (activeAuthTab === "create") {
    const fullName = nameInput ? nameInput.value.trim() : "";
    const confirmPwd = confirmPwdInput ? confirmPwdInput.value.trim() : "";

    if (!fullName) {
      showAuthAlert("Please enter your full name.");
      return;
    }
    if (password !== confirmPwd) {
      showAuthAlert("Passwords do not match. Please re-enter.");
      return;
    }

    // Check if account already exists
    const existing = storedAccounts.find(acc => acc.email === email);
    if (existing) {
      showAuthAlert("An account with this email already exists. Please Log In.");
      return;
    }

    // Create new account
    const newAccount = {
      name: fullName,
      email: email,
      password: password,
      interests: [], // Will be selected next on Interests page
      difficulty: "Beginner"
    };

    storedAccounts.push(newAccount);
    AppState.accounts = storedAccounts;
    Storage.set("accounts", storedAccounts);

    // Set logged in user
    AppState.user = {
      name: fullName,
      email: email,
      isLoggedIn: true,
      avatarText: fullName[0].toUpperCase()
    };
    AppState.interests = [];
    Storage.set("user", AppState.user);
    Storage.set("interests", []);

    // Workflow: After signup -> navigate to Interest Selection
    navigateTo("screen-interests");
    return;
  }

  // 3. LOG IN FLOW
  const matchedUser = storedAccounts.find(acc => acc.email === email && acc.password === password);

  if (!matchedUser) {
    // If not found, check if it's the demo account
    if (email === "delisha@college.edu" && password === "password123") {
      loginSuccess({
        name: "Delisha",
        email: "delisha@college.edu",
        interests: ["Programming"],
        difficulty: "Beginner"
      });
    } else {
      showAuthAlert("Invalid email or password. Use demo account delisha@college.edu / password123 or create a new account.");
    }
    return;
  }

  loginSuccess(matchedUser);
}

function loginSuccess(account) {
  const cleanName = account && typeof account.name === "string" ? account.name.trim() : "";
  AppState.user = {
    name: cleanName,
    email: account.email,
    isLoggedIn: true,
    avatarText: cleanName ? cleanName[0].toUpperCase() : "S"
  };
  AppState.interests = account.interests || [];
  AppState.difficulty = account.difficulty || "Beginner";

  Storage.set("user", AppState.user);
  Storage.set("interests", AppState.interests);
  Storage.set("difficulty", AppState.difficulty);

  // After successful login: new users directed to Interest Selection, existing users directed to their Dashboard
  if (!AppState.interests || AppState.interests.length === 0) {
    navigateTo("screen-interests");
  } else {
    navigateTo("screen-dashboard");
  }
}

function logoutUser() {
  AppState.user.isLoggedIn = false;
  Storage.set("user", AppState.user);
  const card = document.getElementById("profile-dropdown-card");
  if (card) card.classList.remove("show");
  navigateTo("screen-landing");
}

// ============================================================================
// 2. INTEREST SELECTION (SCREEN 9)
// Multi-select topics, optional levels, Continue / Skip buttons
// ============================================================================
function toggleInterestChip(chipEl) {
  chipEl.classList.toggle("selected");
  const selected = Array.from(document.querySelectorAll(".interest-tag-pill.selected"))
    .map(el => el.getAttribute("data-interest"));
  AppState.interests = selected;
}

function selectDifficultyLevel(pillEl) {
  document.querySelectorAll(".diff-pill").forEach(p => p.classList.remove("selected"));
  pillEl.classList.add("selected");
  AppState.difficulty = pillEl.getAttribute("data-diff") || "Beginner";
}

function saveInterestsAndProceed() {
  const selected = Array.from(document.querySelectorAll(".interest-tag-pill.selected"))
    .map(el => el.getAttribute("data-interest"));

  AppState.interests = selected.length > 0 ? selected : ["Programming"];
  Storage.set("interests", AppState.interests);
  Storage.set("difficulty", AppState.difficulty);

  // Update current user account in storage
  updateAccountInterests(AppState.interests, AppState.difficulty);

  // Navigate to Dashboard
  navigateTo("screen-dashboard");
}

function skipInterestsAndProceed() {
  if (!AppState.interests || AppState.interests.length === 0) {
    AppState.interests = ["Programming", "Data Structures"];
  }
  Storage.set("interests", AppState.interests);
  Storage.set("difficulty", AppState.difficulty);
  updateAccountInterests(AppState.interests, AppState.difficulty);
  navigateTo("screen-dashboard");
}

function updateAccountInterests(interests, difficulty) {
  const storedAccounts = Storage.get("accounts", INITIAL_ACCOUNTS);
  const userAcc = storedAccounts.find(acc => acc.email === AppState.user.email);
  if (userAcc) {
    userAcc.interests = interests;
    userAcc.difficulty = difficulty;
    Storage.set("accounts", storedAccounts);
  }
}

// ============================================================================
// 3. COURSES PAGE (SCREEN 3 — MAIN LEARNING PAGE)
// Greeting, Search, Category filters, Personalized Recommendations, Full Course Cards
// ============================================================================
let activeCourseFilter = "All";
let courseSearchQuery = "";

function renderCoursesList() {
  // 1. Update Greeting Banner with user name
  const greetingName = document.getElementById("courses-user-name");
  if (greetingName) {
    greetingName.textContent = AppState.user.name || "Student";
  }

  // 2. Filter courses
  const container = document.getElementById("courses-grid-container");
  if (!container) return;

  const filtered = AppState.courses.filter(course => {
    const matchesFilter = activeCourseFilter === "All" || course.category.toLowerCase() === activeCourseFilter.toLowerCase();
    const matchesSearch = course.title.toLowerCase().includes(courseSearchQuery.toLowerCase()) ||
                          course.category.toLowerCase().includes(courseSearchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(courseSearchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const countLabel = document.getElementById("courses-count-label");
  if (countLabel) {
    countLabel.textContent = `${filtered.length} courses available`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-secondary);">
        <p style="font-size: 1.1rem; font-weight: 700;">No courses found matching "${courseSearchQuery}".</p>
        <button class="btn btn-secondary btn-sm" style="margin-top: 14px;" onclick="resetCourseFilters()">Clear Search & Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(course => {
    let artHtml = getCourseIconSvg(course.iconType);
    const btnText = course.progress > 0 ? "Continue Learning &rarr;" : "Start Learning &rarr;";

    return `
      <div class="glass-card course-card lift-hover" onclick="openCourseDetails('${course.id}')">
        <div class="course-card-top">
          <div class="course-card-art">
            ${artHtml}
          </div>
          <div class="course-card-info">
            <h5>${course.title}</h5>
            <div class="course-card-badges">
              <span class="badge">${course.category}</span>
              <span class="badge badge-mint">${course.level}</span>
            </div>
          </div>
        </div>

        <p class="course-card-desc">${course.description}</p>

        <div class="course-meta">
          <span>${course.lessonsCount} lessons</span>
          <span>${course.progress}% Completed</span>
        </div>

        <div class="progress-container">
          <div class="progress-fill" style="width: ${course.progress}%;"></div>
        </div>

        <div class="course-card-bottom">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); openCourseDetails('${course.id}')">
            ${btnText}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// Render personalized recommendations based on AppState.interests
function renderRecommendedCourses() {
  const container = document.getElementById("courses-recommended-grid");
  if (!container) return;

  const userInterests = (AppState.interests && AppState.interests.length > 0)
    ? AppState.interests.map(i => i.toLowerCase())
    : ["programming"];

  // Match courses that share interest tags
  let recommended = AppState.courses.filter(c =>
    userInterests.some(interest =>
      c.category.toLowerCase().includes(interest) || interest.includes(c.category.toLowerCase())
    )
  );

  // Fallback to top courses if no exact matches
  if (recommended.length === 0) {
    recommended = AppState.courses.slice(0, 3);
  }

  container.innerHTML = recommended.slice(0, 3).map(course => {
    const artHtml = getCourseIconSvg(course.iconType);
    const btnText = course.progress > 0 ? "Continue" : "Start Learning";

    return `
      <div class="glass-card rec-course-card lift-hover" onclick="openCourseDetails('${course.id}')">
        <span class="rec-interest-badge">★ Matches Your Interest</span>
        <div style="display: flex; align-items: center; gap: 12px; margin-top: 6px;">
          <div class="course-icon-square" style="width: 44px; height: 44px;">
            ${artHtml}
          </div>
          <div>
            <h5 style="font-size: 0.98rem; font-weight: 700; color: var(--text-heading);">${course.title}</h5>
            <span class="badge" style="font-size: 0.7rem;">${course.category}</span>
          </div>
        </div>
        <p class="course-card-desc" style="font-size: 0.82rem;">${course.description}</p>
        <div class="course-meta" style="margin-top: auto;">
          <span>${course.level}</span>
          <span>${course.progress}%</span>
        </div>
        <button class="btn btn-primary btn-sm" style="width: 100%;" onclick="event.stopPropagation(); openCourseDetails('${course.id}')">
          ${btnText} &rarr;
        </button>
      </div>
    `;
  }).join("");
}

function getCourseIconSvg(type) {
  if (type === "python" && typeof Illustrations !== "undefined") return Illustrations.python;
  if (type === "dsa" && typeof Illustrations !== "undefined") return Illustrations.dsa;
  if (type === "web") return `<span style="font-size: 1.3rem; color: var(--primary); font-weight: 800;">&lt;/&gt;</span>`;
  if (type === "ai") return `<span style="font-size: 1.3rem;">🧠</span>`;
  if (type === "db") return `<span style="font-size: 1.3rem;">🗄️</span>`;
  return `<span style="font-size: 1.3rem;">📐</span>`;
}

function resetCourseFilters() {
  activeCourseFilter = "All";
  courseSearchQuery = "";
  const input = document.getElementById("courses-search-input");
  if (input) input.value = "";
  document.querySelectorAll(".course-filter-chip").forEach(chip => {
    chip.classList.toggle("active", chip.getAttribute("data-category") === "All");
  });
  renderCoursesList();
}

// ============================================================================
// 4. COURSE DETAILS PAGE (SCREEN 4)
// Interactive Lessons, Notes, Code Playground, Videos, Quiz Tabs & Persistence
// ============================================================================
const COURSE_LESSON_DETAILS = {
  "python-beginners": {
    1: {
      keyConcept: "Python is a readable, high-level language that executes code line by line and uses print() to display output.",
      bullets: [
        "Python uses clean indentation instead of curly braces {} to structure blocks.",
        "Comments start with # and are ignored by the Python interpreter.",
        "Use print(...) to output text, numbers, or formatted f-strings."
      ],
      syntax: `# Single-line comment\nprint("Text to display")`,
      exampleCode: `name = "Delisha"\nprint("Welcome to Python,", name)\nprint(f"2 + 3 = {2 + 3}")`,
      expectedOutput: `Welcome to Python, Delisha\n2 + 3 = 5`,
      prompt: "Change the name or math expression and preview the simulated output."
    },
    2: {
      keyConcept: "Variables store data values without requiring explicit type declarations; Python infers types dynamically.",
      bullets: [
        "Common built-in types: int (whole numbers), float (decimals), str (text), and bool (True/False).",
        "Use type(value) to inspect the data type of any variable at runtime.",
        "Variable names should be descriptive and use snake_case."
      ],
      syntax: `variable_name = value\ntype(variable_name)`,
      exampleCode: `age = 20\ngpa = 9.2\nis_enrolled = True\nprint(type(age), type(gpa), type(is_enrolled))`,
      expectedOutput: `<class 'int'> <class 'float'> <class 'bool'>`,
      prompt: "Modify the variable values or add a string variable and preview."
    },
    3: {
      keyConcept: "The if-elif-else statement allows Python to make decisions and execute different blocks of code based on a condition.",
      bullets: [
        "Conditions evaluate to either True or False using comparison operators (==, !=, >=, <).",
        "Each branch ends with a colon (:) and its body must be indented (4 spaces).",
        "Use elif to check multiple mutually exclusive conditions."
      ],
      syntax: `if condition:\n    # code to execute if condition is True\nelse:\n    # code to execute if condition is False`,
      exampleCode: `age = 18\nif age >= 18:\n    print("You are an adult!")\nelse:\n    print("You are a minor")`,
      expectedOutput: `You are an adult!`,
      prompt: "Modify the above example to test a different age or condition."
    },
    4: {
      keyConcept: "Loops repeat a block of code automatically — for loops iterate over sequences, while loops repeat while a condition is True.",
      bullets: [
        "Use for item in sequence: when iterating over lists, strings, or range(n).",
        "Use while condition: when the number of iterations is not known upfront.",
        "Use break to exit early and continue to skip to the next iteration."
      ],
      syntax: `for i in range(count):\n    # repeated action`,
      exampleCode: `subjects = ["Python", "DSA", "SQL"]\nfor sub in subjects:\n    print("Studying:", sub)`,
      expectedOutput: `Studying: Python\nStudying: DSA\nStudying: SQL`,
      prompt: "Try adding another subject to the list or changing the message."
    },
    5: {
      keyConcept: "Functions are reusable blocks of code defined with def that accept parameters and optionally return a result.",
      bullets: [
        "Define a function using def func_name(params):.",
        "Use return to send a computed value back to the caller.",
        "Functions keep programs modular, testable, and easy to maintain."
      ],
      syntax: `def function_name(param):\n    return result`,
      exampleCode: `def greet(student):\n    return f"Hello, {student}! Keep learning."\n\nprint(greet("Delisha"))`,
      expectedOutput: `Hello, Delisha! Keep learning.`,
      prompt: "Edit the function message or pass a different student name."
    }
  },
  "dsa-arrays-stacks": {
    1: {
      keyConcept: "An Array stores elements in contiguous memory locations, enabling O(1) constant-time access by index.",
      bullets: [
        "Indices start at 0 and end at length - 1.",
        "Random access is O(1), while inserting/deleting at the start takes O(n) due to shifting.",
        "Arrays form the building block for stacks, queues, and hash tables."
      ],
      syntax: `arr = [10, 20, 30, 40]\nvalue = arr[index]`,
      exampleCode: `scores = [85, 90, 78, 92]\nprint("First score:", scores[0])\nprint("Last score:", scores[-1])`,
      expectedOutput: `First score: 85\nLast score: 92`,
      prompt: "Update the scores array or inspect index 1 and 2."
    },
    2: {
      keyConcept: "A Stack is a linear structure following LIFO (Last-In, First-Out): the last item pushed is the first item popped.",
      bullets: [
        "push() adds an item to the top; pop() removes the top item; peek() reads the top.",
        "Both push and pop run in O(1) time.",
        "Used in undo/redo history, balanced parentheses, and function call stacks."
      ],
      syntax: `stack = []\nstack.append(x)  # push\nstack.pop()      # pop`,
      exampleCode: `stack = []\nstack.append(10)\nstack.append(20)\ntop = stack.pop()\nprint("Popped:", top)\nprint("Remaining:", stack)`,
      expectedOutput: `Popped: 20\nRemaining: [10]`,
      prompt: "Push another number onto the stack and preview the result."
    },
    3: {
      keyConcept: "A Queue follows FIFO (First-In, First-Out), while a Circular Queue wraps around to reuse freed array slots.",
      bullets: [
        "enqueue() inserts at the rear; dequeue() removes from the front.",
        "Circular queues use (index + 1) % capacity to wrap around cleanly.",
        "Used in CPU scheduling, print spoolers, and Breadth-First Search (BFS)."
      ],
      syntax: `from collections import deque\nq = deque()\nq.append(x); q.popleft()`,
      exampleCode: `queue = ["Task1", "Task2", "Task3"]\nfirst = queue.pop(0)\nprint("Processed:", first)\nprint("Waiting:", queue)`,
      expectedOutput: `Processed: Task1\nWaiting: ['Task2', 'Task3']`,
      prompt: "Add a new task to the queue and preview the order."
    },
    4: {
      keyConcept: "Stacks and queues power everyday software systems from browser back buttons to task schedulers.",
      bullets: [
        "Browser history uses two stacks (Back and Forward).",
        "Expression evaluation converts infix math to postfix using a stack.",
        "Network packet buffers and BFS graph traversal rely on queues."
      ],
      syntax: `# Balanced bracket check with a stack\nfor ch in expr: ...`,
      exampleCode: `history = ["Home", "Courses", "Quiz"]\nback = history.pop()\nprint("Left page:", back)\nprint("Current page:", history[-1])`,
      expectedOutput: `Left page: Quiz\nCurrent page: Courses`,
      prompt: "Simulate visiting another page and going back."
    }
  },
  "web-dev-basics": {
    1: {
      keyConcept: "Semantic HTML5 tags (<header>, <nav>, <main>, <article>, <footer>) give meaning to page structure for accessibility and SEO.",
      bullets: [
        "Screen readers use semantic landmarks to navigate pages quickly.",
        "Always include descriptive alt attributes on <img> elements.",
        "Use <button> for actions and <a> for navigation links."
      ],
      syntax: `<main>\n  <article>Content</article>\n</main>`,
      exampleCode: `<header>\n  <h1>Smart Education</h1>\n  <nav><a href="#courses">Courses</a></nav>\n</header>`,
      expectedOutput: `Renders a semantic header with heading "Smart Education" and a Courses link.`,
      prompt: "Edit the HTML heading or navigation link text."
    },
    2: {
      keyConcept: "CSS Flexbox aligns items along a single axis (row or column), while CSS Grid handles two-dimensional rows and columns.",
      bullets: [
        "Use display: flex with justify-content and align-items for toolbars and cards.",
        "Use display: grid with grid-template-columns for responsive multi-column grids.",
        "gap adds consistent spacing between flex/grid children."
      ],
      syntax: `.container {\n  display: flex;\n  gap: 16px;\n}`,
      exampleCode: `.card-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`,
      expectedOutput: `Distributes cards evenly on a single horizontal row with vertical centering.`,
      prompt: "Try changing justify-content to center or flex-start."
    },
    3: {
      keyConcept: "JavaScript interacts with the Document Object Model (DOM) to respond to clicks, input, and state updates dynamically.",
      bullets: [
        "Use document.querySelector() to select an element by CSS selector.",
        "Attach behavior with element.addEventListener('click', handler).",
        "Update text safely via element.textContent rather than raw innerHTML."
      ],
      syntax: `el.addEventListener("click", () => {\n  el.textContent = "Updated!";\n});`,
      exampleCode: `const btn = document.querySelector("#enrollBtn");\nconsole.log("Ready to handle clicks!");`,
      expectedOutput: `Ready to handle clicks!`,
      prompt: "Modify the console message and preview the output."
    }
  },
  "intro-ml": {
    1: {
      keyConcept: "Machine Learning enables computers to learn patterns from historical data rather than following hardcoded if-else rules.",
      bullets: [
        "A model maps input features (X) to predicted outputs (y).",
        "Data quality and feature selection strongly determine model accuracy.",
        "Always split data into training and testing sets to measure generalization."
      ],
      syntax: `model.fit(X_train, y_train)\npredictions = model.predict(X_test)`,
      exampleCode: `accuracy = 0.92\nprint(f"Model Validation Accuracy: {accuracy * 100}%")`,
      expectedOutput: `Model Validation Accuracy: 92.0%`,
      prompt: "Adjust the accuracy value and preview the formatted percentage."
    },
    2: {
      keyConcept: "Supervised learning trains on labeled examples, whereas unsupervised learning discovers hidden clusters in unlabeled data.",
      bullets: [
        "Supervised examples: spam detection, house price prediction.",
        "Unsupervised examples: customer segmentation with K-Means, PCA.",
        "Reinforcement learning learns via trial-and-error rewards."
      ],
      syntax: `# K-Means Clustering (Unsupervised)\nclusters = KMeans(n_clusters=3).fit(X)`,
      exampleCode: `learning_type = "Supervised"\nprint("Requires labeled data:", learning_type == "Supervised")`,
      expectedOutput: `Requires labeled data: True`,
      prompt: "Change learning_type to Unsupervised and preview."
    },
    3: {
      keyConcept: "Classification predicts discrete categories (e.g., Pass/Fail), while Regression predicts continuous values (e.g., exam score).",
      bullets: [
        "Linear Regression minimizes Mean Squared Error (MSE).",
        "Logistic Regression outputs probabilities via the Sigmoid function.",
        "Watch out for overfitting (memorizing training noise)."
      ],
      syntax: `from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()`,
      exampleCode: `predicted_score = 88.5\nstatus = "Pass" if predicted_score >= 60 else "Review"\nprint("Prediction:", status)`,
      expectedOutput: `Prediction: Pass`,
      prompt: "Try changing predicted_score below 60 and preview."
    }
  },
  "sql-databases": {
    1: {
      keyConcept: "An RDBMS stores structured data in tables made of rows (records) and columns (attributes), linked by keys.",
      bullets: [
        "A PRIMARY KEY uniquely identifies each row and cannot be NULL.",
        "A FOREIGN KEY references a primary key in another table.",
        "Normalization reduces duplicate data and update anomalies."
      ],
      syntax: `CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(100)\n);`,
      exampleCode: `SELECT id, name, department\nFROM students\nWHERE year = 2;`,
      expectedOutput: `Returns id, name, and department for all 2nd-year students.`,
      prompt: "Modify the WHERE condition or selected columns."
    },
    2: {
      keyConcept: "SQL DML commands — SELECT, INSERT, UPDATE, and DELETE — let you read and modify table records safely.",
      bullets: [
        "Use WHERE to filter specific rows before updating or deleting.",
        "Use ORDER BY column DESC to sort highest values first.",
        "Use DISTINCT to remove duplicate rows from query results."
      ],
      syntax: `SELECT col1, col2 FROM table WHERE condition;`,
      exampleCode: `SELECT student_name, score\nFROM quiz_results\nWHERE score >= 75\nORDER BY score DESC;`,
      expectedOutput: `Lists high-scoring students sorted from highest score to lowest.`,
      prompt: "Adjust the score threshold in the WHERE clause."
    },
    3: {
      keyConcept: "JOIN clauses combine rows from two or more tables based on a related column such as student_id.",
      bullets: [
        "INNER JOIN returns only rows with matches in both tables.",
        "LEFT JOIN keeps all rows from the left table and fills unmatched right columns with NULL.",
        "Always qualify shared column names with table aliases."
      ],
      syntax: `SELECT * FROM A INNER JOIN B ON A.id = B.a_id;`,
      exampleCode: `SELECT s.name, c.title\nFROM enrollments e\nINNER JOIN students s ON e.student_id = s.id\nINNER JOIN courses c ON e.course_id = c.id;`,
      expectedOutput: `Displays each student's name alongside their enrolled course titles.`,
      prompt: "Try switching INNER JOIN to LEFT JOIN."
    }
  },
  "discrete-math": {
    1: {
      keyConcept: "Propositional logic combines statements using AND (∧), OR (∨), NOT (¬), and Implication (→) evaluated via truth tables.",
      bullets: [
        "P ∧ Q is true only when both P and Q are true.",
        "P → Q is false only when P is true and Q is false.",
        "De Morgan's Law: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q."
      ],
      syntax: `P -> Q  is equivalent to  (NOT P) OR Q`,
      exampleCode: `P = True\nQ = False\nprint("P AND Q:", P and Q)\nprint("P OR Q:", P or Q)`,
      expectedOutput: `P AND Q: False\nP OR Q: True`,
      prompt: "Toggle P or Q between True and False."
    },
    2: {
      keyConcept: "Sets group distinct unordered elements; key operations include Union (∪), Intersection (∩), and Cartesian Product (×).",
      bullets: [
        "A ∩ B contains elements present in both A and B.",
        "A set of size n has 2^n subsets in its power set.",
        "Equivalence relations are reflexive, symmetric, and transitive."
      ],
      syntax: `A = {1, 2, 3}; B = {3, 4}\nA & B  # Intersection`,
      exampleCode: `A = {1, 2, 3}\nB = {3, 4, 5}\nprint("Intersection:", A & B)\nprint("Union:", A | B)`,
      expectedOutput: `Intersection: {3}\nUnion: {1, 2, 3, 4, 5}`,
      prompt: "Add an element to set A or B and preview."
    },
    3: {
      keyConcept: "Graphs model networks of vertices (nodes) and edges; Trees are connected graphs with no cycles and n - 1 edges.",
      bullets: [
        "Handshaking Lemma: sum of vertex degrees equals 2 × |E|.",
        "BFS uses a queue for shortest unweighted paths; DFS uses a stack.",
        "Trees are foundational for file systems, DOM trees, and search indexes."
      ],
      syntax: `Edges in a tree with n vertices = n - 1`,
      exampleCode: `vertices = 6\ntree_edges = vertices - 1\nprint("Edges in tree:", tree_edges)`,
      expectedOutput: `Edges in tree: 5`,
      prompt: "Change the number of vertices and preview."
    }
  }
};

const COURSE_VIDEOS = {
  "python-beginners": [
    {
      title: "Python for Beginners – Full Course Basics",
      description: "Learn Python installation, print statements, variables, and your first program.",
      duration: "14m 20s",
      youtubeId: "kqtD5dpn9C8"
    },
    {
      title: "Variables, Data Types & Control Flow",
      description: "Understand integers, floats, strings, booleans, and if-elif-else decisions.",
      duration: "18m 45s",
      youtubeId: "rfscVS0vtbw"
    },
    {
      title: "Loops & Functions in Python",
      description: "Master for/while loops and reusable functions with parameters and return values.",
      duration: "16m 10s",
      youtubeId: "6iF8Xb7Z3wQ"
    }
  ],
  "dsa-arrays-stacks": [
    {
      title: "Arrays & Memory Representation",
      description: "Explore contiguous array storage, indexing, and Big-O time complexity.",
      duration: "15m 30s",
      youtubeId: "RBSGKlAvoiM"
    },
    {
      title: "Stacks & LIFO Operations",
      description: "Visual walkthrough of push, pop, peek, and balanced parenthesis checking.",
      duration: "12m 15s",
      youtubeId: "wjI1WNcIntg"
    },
    {
      title: "Queues & Circular Queues",
      description: "Learn FIFO queues, circular buffers, and real-world scheduling applications.",
      duration: "16m 40s",
      youtubeId: "XuCbpw6Bj1U"
    }
  ],
  "web-dev-basics": [
    {
      title: "HTML5 Semantic Markup Crash Course",
      description: "Build accessible, well-structured web documents using modern HTML5 elements.",
      duration: "19m 10s",
      youtubeId: "qz0aGYrrlhU"
    },
    {
      title: "CSS Flexbox & Grid Layout Guide",
      description: "Create responsive layouts using Flexbox alignment and CSS Grid tracks.",
      duration: "20m 05s",
      youtubeId: "JJSoEo8JSnc"
    },
    {
      title: "JavaScript DOM Manipulation",
      description: "Select DOM elements, listen to events, and update page content dynamically.",
      duration: "22m 30s",
      youtubeId: "hdI2bqOjy3c"
    }
  ],
  "intro-ml": [
    {
      title: "Machine Learning for Everybody",
      description: "Clear overview of AI, Machine Learning pipelines, features, and model training.",
      duration: "17m 40s",
      youtubeId: "i_LwzRVP7bg"
    },
    {
      title: "Supervised vs Unsupervised Learning",
      description: "Intuitive visual introduction to classification, regression, and clustering.",
      duration: "19m 15s",
      youtubeId: "aircAruvnKk"
    },
    {
      title: "Python Machine Learning Walkthrough",
      description: "Step-by-step demonstration of training and evaluating models in Python.",
      duration: "15m 50s",
      youtubeId: "7eh4d6sabA0"
    }
  ],
  "sql-databases": [
    {
      title: "SQL & Relational Databases Overview",
      description: "Understand tables, rows, primary keys, foreign keys, and RDBMS design.",
      duration: "18m 20s",
      youtubeId: "HXV3zeQKqGY"
    },
    {
      title: "Writing SELECT, INSERT & UPDATE Queries",
      description: "Hands-on practice filtering records with WHERE and sorting with ORDER BY.",
      duration: "14m 55s",
      youtubeId: "7S_tz1z_5bA"
    },
    {
      title: "SQL INNER & OUTER Joins Explained",
      description: "Visual guide to combining multiple related tables using SQL JOINs.",
      duration: "13m 45s",
      youtubeId: "9Pzj7Aj25lw"
    }
  ],
  "discrete-math": [
    {
      title: "Propositional Logic & Truth Tables",
      description: "Evaluate compound logical statements using AND, OR, NOT, and implications.",
      duration: "16m 00s",
      youtubeId: "rdXw7Ps9vxc"
    },
    {
      title: "Set Theory & Relations Basics",
      description: "Learn unions, intersections, power sets, and equivalence relations.",
      duration: "15m 10s",
      youtubeId: "tyDKR4FG3Yw"
    },
    {
      title: "Graph Theory & Trees Introduction",
      description: "Explore vertices, edges, degree sums, and tree properties in CS.",
      duration: "18m 30s",
      youtubeId: "09_LlHjoEiY"
    }
  ]
};

function getActiveLessonId(course) {
  if (!course || !Array.isArray(course.lessons) || course.lessons.length === 0) return 1;
  const saved = AppState.selectedLessons && AppState.selectedLessons[course.id];
  if (saved && course.lessons.some(l => l.id === saved)) return saved;
  const firstIncomplete = course.lessons.find(l => !l.completed);
  return firstIncomplete ? firstIncomplete.id : course.lessons[0].id;
}

function getLessonContent(course, lessonId) {
  const courseMap = COURSE_LESSON_DETAILS[course.id] || {};
  if (courseMap[lessonId]) return courseMap[lessonId];
  return {
    keyConcept: (course.notes && course.notes.text) || course.description,
    bullets: [
      "Read through the core concept and syntax carefully.",
      "Test the example in the interactive playground below.",
      "Mark the lesson complete once you feel confident."
    ],
    syntax: `# ${course.title} — Lesson ${lessonId}`,
    exampleCode: (course.notes && course.notes.code) || `print("Studying ${course.title}")`,
    expectedOutput: `Completed example for ${course.title}`,
    prompt: "Modify the code snippet and click Preview Output."
  };
}

function openCourseDetails(courseId) {
  AppState.currentCourseId = courseId;
  Storage.set("currentCourseId", courseId);
  const course = AppState.courses.find(c => c.id === courseId) || AppState.courses[0];
  populateCourseDetails(course);
  switchCourseTab("notes");
  navigateTo("screen-course-details");
}

function populateCourseDetails(course) {
  if (!course) return;
  recalculateCourseProgress(course, false);

  const titleEl = document.getElementById("course-details-title");
  const catEl = document.getElementById("course-details-category");
  const levelEl = document.getElementById("course-details-level");
  const descEl = document.getElementById("course-details-desc");
  const progTextEl = document.getElementById("course-details-progress-text");
  const progFillEl = document.getElementById("course-details-progress-fill");
  const statusPillEl = document.getElementById("course-details-status-pill");
  const lessonsListEl = document.getElementById("course-details-lessons-list");

  if (titleEl) titleEl.textContent = course.title;
  if (catEl) catEl.textContent = course.category;
  if (levelEl) levelEl.textContent = course.level;
  if (descEl) descEl.textContent = course.description;
  if (progTextEl) progTextEl.textContent = `${course.progress}%`;
  if (progFillEl) progFillEl.style.width = `${course.progress}%`;
  if (statusPillEl) statusPillEl.style.display = course.progress === 100 ? "inline-block" : "none";

  const activeLessonId = getActiveLessonId(course);
  AppState.selectedLessons[course.id] = activeLessonId;
  Storage.set("selectedLessons", AppState.selectedLessons);

  // Render interactive Lessons checklist (click row to view, click circle to toggle completion)
  if (lessonsListEl) {
    lessonsListEl.innerHTML = course.lessons.map(lesson => {
      const isActive = lesson.id === activeLessonId;
      let iconClass = "empty";
      let iconContent = "";
      if (lesson.completed) {
        iconClass = "checked";
        iconContent = "✓";
      } else if (isActive) {
        iconClass = "in-progress";
        iconContent = "▶";
      }

      return `
        <div class="lesson-item ${isActive ? "active-lesson" : ""}" onclick="selectCourseLesson('${course.id}', ${lesson.id})" title="Click to study this lesson">
          <div class="lesson-check-icon ${iconClass}" onclick="event.stopPropagation(); toggleLessonCompletion('${course.id}', ${lesson.id})" title="Toggle completion">
            ${iconContent}
          </div>
          <span class="lesson-item-title">${lesson.title}</span>
          ${lesson.completed
            ? '<span class="lesson-status-tag">Completed</span>'
            : (isActive ? '<span class="lesson-active-chevron">&rsaquo;</span>' : '')}
        </div>
      `;
    }).join("");
  }

  // Render active lesson Notes & Interactive Playground
  renderActiveLessonNotes(course, activeLessonId);

  // Render Videos Tab for this course
  renderCourseVideos(course);

  // Render Quiz Tab intro for this course
  const quizTabTitle = document.getElementById("quiz-tab-title");
  const quizTabDesc = document.getElementById("quiz-tab-desc");
  const quizBestScore = document.getElementById("quiz-tab-best-score");
  const quizCountChip = document.getElementById("quiz-tab-question-count");
  const quizList = COURSE_QUIZZES[course.id] || COURSE_QUIZZES["default"];

  if (quizTabTitle) quizTabTitle.textContent = `${course.title} — Evaluation Quiz`;
  if (quizTabDesc) quizTabDesc.textContent = `Ready to test your ${course.title} knowledge? This quiz contains ${quizList.length} multiple-choice questions. Score at least 60% to pass!`;
  if (quizCountChip) quizCountChip.textContent = `Questions: ${quizList.length}`;
  if (quizBestScore) quizBestScore.textContent = `Best: ${course.quizScore || 0}%`;
}

function renderActiveLessonNotes(course, lessonId) {
  const lessons = course.lessons || [];
  const lessonIndex = Math.max(0, lessons.findIndex(l => l.id === lessonId));
  const lesson = lessons[lessonIndex] || { id: 1, title: course.title, completed: false };
  const content = getLessonContent(course, lesson.id);

  const notesTitle = document.getElementById("notes-title");
  const keyConceptEl = document.getElementById("notes-key-concept");
  const bulletsEl = document.getElementById("notes-bullets-list");
  const syntaxEl = document.getElementById("notes-syntax-display");
  const codeEl = document.getElementById("notes-code-display");
  const outputEl = document.getElementById("notes-expected-output");
  const promptEl = document.getElementById("try-code-prompt");

  if (notesTitle) notesTitle.textContent = `Notes: ${lesson.title}`;
  if (keyConceptEl) keyConceptEl.textContent = content.keyConcept;
  if (bulletsEl) {
    bulletsEl.innerHTML = (content.bullets || []).map(b => `<li></li>`).join("");
    Array.from(bulletsEl.children).forEach((li, i) => {
      li.textContent = content.bullets[i];
    });
  }
  if (syntaxEl) syntaxEl.textContent = content.syntax || "";
  if (codeEl) codeEl.textContent = content.exampleCode || "";
  if (outputEl) outputEl.textContent = content.expectedOutput || "";
  if (promptEl) promptEl.textContent = content.prompt || "Modify the code and preview a simulated output.";

  // Update Playground state for the selected lesson
  const editorEl = document.getElementById("playground-code-editor");
  const pgOutputPre = document.getElementById("playground-output-pre");
  if (editorEl) editorEl.value = content.exampleCode || "";
  if (pgOutputPre) pgOutputPre.textContent = content.expectedOutput || "Click Preview Output to simulate.";

  // Completion buttons
  const btnLessonComp = document.getElementById("btn-lesson-completion");
  if (btnLessonComp) {
    btnLessonComp.className = "btn-completion-toggle " + (lesson.completed ? "completed" : "incomplete");
    btnLessonComp.innerHTML = lesson.completed ? "<span>✓</span> Lesson Completed" : "<span>○</span> Mark as Completed";
  }

  const btnNotes = document.getElementById("btn-notes-completion");
  if (btnNotes) {
    btnNotes.className = "btn-completion-toggle " + (course.notesCompleted ? "completed" : "incomplete");
    btnNotes.innerHTML = course.notesCompleted ? "<span>✓</span> Notes Completed" : "<span>○</span> Mark Notes as Completed";
  }

  // Bookmark state
  const bookmarkKey = `${course.id}:${lesson.id}`;
  const isBookmarked = Boolean(AppState.bookmarkedNotes && AppState.bookmarkedNotes[bookmarkKey]);
  const bookmarkBtn = document.getElementById("btn-notes-bookmark");
  if (bookmarkBtn) {
    bookmarkBtn.classList.toggle("bookmarked", isBookmarked);
    bookmarkBtn.title = isBookmarked ? "Bookmarked (click to remove)" : "Bookmark this lesson note";
  }

  // Lesson next-step / course completion banner
  const nextBanner = document.getElementById("lesson-next-banner");
  const nextBannerText = document.getElementById("lesson-next-banner-text");
  const nextBannerActions = document.getElementById("lesson-next-banner-actions");
  const allCompleted = lessons.length > 0 && lessons.every(l => l.completed);

  if (nextBanner && nextBannerText && nextBannerActions) {
    if (allCompleted) {
      nextBanner.style.display = "flex";
      nextBannerText.textContent = `🎉 Course Completed! You've finished all ${lessons.length} lessons in ${course.title}.`;
      nextBannerActions.innerHTML = `
        <button type="button" class="btn btn-primary btn-sm" onclick="switchCourseTab('quiz')">Take Module Quiz &rarr;</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('screen-progress')">View My Progress</button>
      `;
    } else if (lesson.completed && lessonIndex < lessons.length - 1) {
      nextBanner.style.display = "flex";
      nextBannerText.textContent = `✓ "${lesson.title}" completed! Ready for the next lesson?`;
      nextBannerActions.innerHTML = `<button type="button" class="btn btn-primary btn-sm" onclick="goToNextLesson()">Continue to Next Lesson &rarr;</button>`;
    } else {
      nextBanner.style.display = "none";
    }
  }

  // Lesson Prev/Next Footer
  const prevBtn = document.getElementById("btn-prev-lesson");
  const nextBtn = document.getElementById("btn-next-lesson");
  const navIndicator = document.getElementById("lesson-nav-indicator");
  if (navIndicator) navIndicator.textContent = `Lesson ${lessonIndex + 1} of ${lessons.length}`;
  if (prevBtn) {
    prevBtn.disabled = lessonIndex <= 0;
    prevBtn.style.opacity = lessonIndex <= 0 ? "0.5" : "1";
  }
  if (nextBtn) {
    nextBtn.disabled = lessonIndex >= lessons.length - 1;
    nextBtn.style.opacity = lessonIndex >= lessons.length - 1 ? "0.5" : "1";
  }
}

function selectCourseLesson(courseId, lessonId) {
  AppState.selectedLessons[courseId] = lessonId;
  Storage.set("selectedLessons", AppState.selectedLessons);
  const course = AppState.courses.find(c => c.id === courseId);
  if (course) populateCourseDetails(course);
}

function toggleActiveLessonCompletion() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  if (!course) return;
  const lessonId = getActiveLessonId(course);
  toggleLessonCompletion(course.id, lessonId);
}

function goToPrevLesson() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  if (!course || !course.lessons) return;
  const currentId = getActiveLessonId(course);
  const idx = course.lessons.findIndex(l => l.id === currentId);
  if (idx > 0) {
    selectCourseLesson(course.id, course.lessons[idx - 1].id);
  }
}

function goToNextLesson() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  if (!course || !course.lessons) return;
  const currentId = getActiveLessonId(course);
  const idx = course.lessons.findIndex(l => l.id === currentId);
  if (idx >= 0 && idx < course.lessons.length - 1) {
    selectCourseLesson(course.id, course.lessons[idx + 1].id);
  }
}

function toggleLessonBookmark() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  if (!course) return;
  const lessonId = getActiveLessonId(course);
  const key = `${course.id}:${lessonId}`;
  AppState.bookmarkedNotes[key] = !AppState.bookmarkedNotes[key];
  Storage.set("bookmarkedNotes", AppState.bookmarkedNotes);
  renderActiveLessonNotes(course, lessonId);
}

function toggleNotesCollapse() {
  const body = document.getElementById("notes-collapsible-body");
  const label = document.getElementById("notes-collapse-label");
  const arrow = document.getElementById("notes-collapse-arrow");
  if (!body) return;
  const isCollapsed = body.classList.toggle("collapsed");
  if (label) label.textContent = isCollapsed ? "Expand" : "Collapse";
  if (arrow) arrow.textContent = isCollapsed ? "▾" : "▴";
}

function copyCodeSnippet(elementId, btnEl) {
  const codeEl = document.getElementById(elementId);
  if (!codeEl) return;
  const text = codeEl.textContent || "";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
  }
  if (btnEl) {
    const original = btnEl.textContent;
    btnEl.textContent = "✓ Copied!";
    setTimeout(() => { btnEl.textContent = original; }, 1400);
  }
}

function toggleCodePlayground() {
  const panel = document.getElementById("code-playground-panel");
  const btn = document.getElementById("btn-toggle-playground");
  if (!panel) return;
  const isHidden = panel.style.display === "none" || !panel.style.display;
  panel.style.display = isHidden ? "block" : "none";
  if (btn) btn.innerHTML = isHidden ? "Hide Playground &uarr;" : "&lt;/&gt; Try Code &rarr;";
}

function resetPlaygroundCode() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  if (!course) return;
  const lessonId = getActiveLessonId(course);
  const content = getLessonContent(course, lessonId);
  const editor = document.getElementById("playground-code-editor");
  const out = document.getElementById("playground-output-pre");
  if (editor) editor.value = content.exampleCode || "";
  if (out) out.textContent = content.expectedOutput || "";
}

function runSimulatedPlayground() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId) || AppState.courses[0];
  const editor = document.getElementById("playground-code-editor");
  const out = document.getElementById("playground-output-pre");
  if (!course || !editor || !out) return;

  const lessonId = getActiveLessonId(course);
  const content = getLessonContent(course, lessonId);
  const edited = editor.value.trim();
  const original = (content.exampleCode || "").trim();

  if (edited === original) {
    out.textContent = content.expectedOutput;
    return;
  }

  // Honest browser-side preview: extract literal print/console.log lines when present
  const printMatches = [];
  const regex = /(?:print|console\.log)\(\s*(['"`])(.*?)\1\s*\)/g;
  let m;
  while ((m = regex.exec(edited)) !== null) {
    printMatches.push(m[2]);
  }

  if (printMatches.length > 0) {
    out.textContent = printMatches.join("\n") + "\n\n[Simulated preview of literal print/log statements]";
  } else {
    out.textContent = "Simulated Preview: Code edits saved in editor.\n(Note: Browser-side preview cannot execute full Python/SQL/DOM code dynamically; run in your local environment for full execution.)";
  }
}

function switchCourseTab(tabName) {
  document.querySelectorAll(".tab-pill").forEach(tab => {
    tab.classList.toggle("active", tab.getAttribute("data-tab") === tabName);
  });

  const notesTab = document.getElementById("tab-content-notes");
  const videosTab = document.getElementById("tab-content-videos");
  const quizTab = document.getElementById("tab-content-quiz");

  if (notesTab) notesTab.style.display = tabName === "notes" ? "block" : "none";
  if (videosTab) videosTab.style.display = tabName === "videos" ? "block" : "none";
  if (quizTab) quizTab.style.display = tabName === "quiz" ? "block" : "none";
}

function toggleLessonCompletion(courseId, lessonId) {
  const course = AppState.courses.find(c => c.id === courseId);
  if (!course) return;

  const lesson = course.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  lesson.completed = !lesson.completed;
  if (lesson.completed) {
    lesson.inProgress = false;
    recordLearningActivity("play", `Completed: ${lesson.title}`);
  }

  recalculateCourseProgress(course, true);
  populateCourseDetails(course);
}

function toggleCurrentNotesCompletion() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId);
  if (!course) return;

  course.notesCompleted = !course.notesCompleted;
  if (course.notesCompleted) {
    recordLearningActivity("notes", `Completed Notes: ${course.title}`);
  }
  Storage.set("courses", AppState.courses);
  populateCourseDetails(course);
}

function renderCourseVideos(course) {
  const videos = COURSE_VIDEOS[course.id] || COURSE_VIDEOS["python-beginners"];
  const selectedIdx = Number(AppState.selectedVideos[course.id] || 0);
  const safeIdx = (selectedIdx >= 0 && selectedIdx < videos.length) ? selectedIdx : 0;
  const currentVideo = videos[safeIdx];

  const sectionTitle = document.getElementById("video-section-title");
  const sectionDesc = document.getElementById("video-section-desc");
  const nowPlaying = document.getElementById("video-now-playing-title");
  const iframeEl = document.getElementById("course-youtube-iframe");
  const fallbackLink = document.getElementById("video-youtube-fallback-link");
  const playlistEl = document.getElementById("video-playlist-list");
  const btnVideo = document.getElementById("btn-video-completion");

  if (sectionTitle) sectionTitle.textContent = `${course.title}: Video Lectures`;
  if (sectionDesc) sectionDesc.textContent = currentVideo.description;
  if (nowPlaying) nowPlaying.textContent = `${safeIdx + 1}. ${currentVideo.title} (${currentVideo.duration})`;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVideo.youtubeId}?rel=0`;
  if (iframeEl && iframeEl.getAttribute("data-video-id") !== currentVideo.youtubeId) {
    iframeEl.src = embedUrl;
    iframeEl.setAttribute("data-video-id", currentVideo.youtubeId);
  }
  if (fallbackLink) fallbackLink.href = `https://www.youtube.com/watch?v=${currentVideo.youtubeId}`;

  const videoKey = `${course.id}:${safeIdx}`;
  const isCurrentDone = Boolean(AppState.completedVideos[videoKey]);
  if (btnVideo) {
    btnVideo.className = "btn-completion-toggle " + (isCurrentDone ? "completed" : "incomplete");
    btnVideo.innerHTML = isCurrentDone ? "<span>✓</span> Video Completed" : "<span>○</span> Mark Video as Completed";
  }

  if (playlistEl) {
    playlistEl.innerHTML = videos.map((vid, idx) => {
      const done = Boolean(AppState.completedVideos[`${course.id}:${idx}`]);
      const active = idx === safeIdx;
      return `
        <div class="video-playlist-item ${active ? "active" : ""}" onclick="selectCourseVideo('${course.id}', ${idx})">
          <span>${done ? "✓" : "▶"} ${idx + 1}. ${vid.title}</span>
          <span class="badge ${done ? "badge-mint" : ""}">${done ? "Completed" : vid.duration}</span>
        </div>
      `;
    }).join("");
  }
}

function selectCourseVideo(courseId, videoIndex) {
  AppState.selectedVideos[courseId] = videoIndex;
  Storage.set("selectedVideos", AppState.selectedVideos);
  const course = AppState.courses.find(c => c.id === courseId);
  if (course) renderCourseVideos(course);
}

function toggleCurrentVideoCompletion() {
  const course = AppState.courses.find(c => c.id === AppState.currentCourseId);
  if (!course) return;

  const videos = COURSE_VIDEOS[course.id] || COURSE_VIDEOS["python-beginners"];
  const idx = Number(AppState.selectedVideos[course.id] || 0);
  const key = `${course.id}:${idx}`;
  const nextState = !AppState.completedVideos[key];
  AppState.completedVideos[key] = nextState;
  Storage.set("completedVideos", AppState.completedVideos);

  course.videoCompleted = videos.some((_, i) => Boolean(AppState.completedVideos[`${course.id}:${i}`]));
  if (nextState) {
    recordLearningActivity("play", `Completed Video: ${videos[idx].title}`);
  }
  Storage.set("courses", AppState.courses);
  renderCourseVideos(course);
}

function recalculateCourseProgress(course, shouldPersist = true) {
  const totalLessons = course.lessons && course.lessons.length ? course.lessons.length : 1;
  const completedLessons = course.lessons ? course.lessons.filter(l => l.completed).length : 0;

  course.progress = Math.min(100, Math.round((completedLessons / totalLessons) * 100));
  if (shouldPersist) {
    Storage.set("courses", AppState.courses);
  }
}

// ============================================================================
// 5. QUIZ ENGINE (SCREEN 5)
// MCQ display, answer selection, JavaScript score calculation & result screen
// ============================================================================
function startCourseQuiz() {
  const courseId = AppState.currentCourseId || "python-beginners";
  AppState.quizState = {
    courseId: courseId,
    currentQuestionIndex: 0,
    selectedAnswers: {},
    score: 0,
    isFinished: false
  };

  const wrapper = document.getElementById("quiz-screen-wrapper");
  const activeBox = document.getElementById("quiz-active-box");
  const resultBox = document.getElementById("quiz-result-box");
  if (wrapper) wrapper.classList.remove("is-result-mode");
  if (activeBox) activeBox.style.display = "flex";
  if (resultBox) {
    resultBox.style.display = "none";
    resultBox.classList.remove("high-score");
  }

  renderQuizQuestion();
  navigateTo("screen-quiz");
}

function isValidQuizQuestion(q) {
  if (!q || typeof q.question !== "string" || !q.question.trim()) return false;
  if (!Array.isArray(q.options) || q.options.length !== 4) return false;
  const allOptionsValid = q.options.every(opt => typeof opt === "string" && opt.trim().length > 0);
  if (!allOptionsValid) return false;
  const hasValidCorrect =
    (typeof q.correctAnswer === "string" && q.options.includes(q.correctAnswer)) ||
    (typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length);
  return hasValidCorrect;
}

function isOptionCorrect(questionObj, selectedIdx) {
  if (selectedIdx === undefined || selectedIdx === null) return false;
  if (typeof questionObj.correctAnswer === "string") {
    return questionObj.options[selectedIdx] === questionObj.correctAnswer;
  }
  return selectedIdx === questionObj.correct;
}

function getActiveQuizQuestions() {
  const courseId = (AppState.quizState && AppState.quizState.courseId) || AppState.currentCourseId || "python-beginners";
  const rawList = COURSE_QUIZZES[courseId] || COURSE_QUIZZES["python-beginners"] || COURSE_QUIZZES["default"];
  const fallbackPool = (COURSE_QUIZZES["default"] || []).filter(isValidQuizQuestion);

  const validated = [];
  rawList.forEach((q, idx) => {
    if (isValidQuizQuestion(q)) {
      validated.push(q);
    } else if (fallbackPool.length > 0) {
      console.warn(`Invalid quiz question at index ${idx} for "${courseId}"; replacing with validated fallback.`);
      validated.push(fallbackPool[idx % fallbackPool.length]);
    }
  });

  // Guarantee 20 valid questions if a partial set exists
  let padIdx = 0;
  while (validated.length < 20 && fallbackPool.length > 0) {
    const candidate = fallbackPool[padIdx % fallbackPool.length];
    if (!validated.some(item => item.question === candidate.question) || padIdx >= fallbackPool.length) {
      validated.push(candidate);
    }
    padIdx++;
  }

  return validated.slice(0, 20);
}

function ensureQuizReady() {
  const qState = AppState.quizState;
  const activeBox = document.getElementById("quiz-active-box");
  const resultBox = document.getElementById("quiz-result-box");
  const wrapper = document.getElementById("quiz-screen-wrapper");

  if (!qState || !qState.isFinished) {
    if (!qState || !qState.courseId) {
      startCourseQuiz();
      return;
    }
    if (wrapper) wrapper.classList.remove("is-result-mode");
    if (activeBox) activeBox.style.display = "flex";
    if (resultBox) resultBox.style.display = "none";
    renderQuizQuestion();
  }
}

function renderQuizQuestion() {
  const questions = getActiveQuizQuestions();
  const qState = AppState.quizState;
  if (qState.currentQuestionIndex >= questions.length) {
    qState.currentQuestionIndex = 0;
  }
  const currentQ = questions[qState.currentQuestionIndex];
  if (!currentQ) return;

  const stepTitle = document.getElementById("quiz-step-title");
  const scorePill = document.getElementById("quiz-score-pill");
  const progFill = document.getElementById("quiz-progress-fill");
  const questionText = document.getElementById("quiz-question-text");
  const optionsList = document.getElementById("quiz-options-list");
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");

  if (stepTitle) stepTitle.textContent = `Question ${qState.currentQuestionIndex + 1} of ${questions.length}`;
  if (scorePill) scorePill.textContent = `Score: ${qState.score}`;

  const percent = ((qState.currentQuestionIndex + 1) / questions.length) * 100;
  if (progFill) progFill.style.width = percent + "%";

  if (questionText) questionText.textContent = currentQ.question;

  const selectedAnswer = qState.selectedAnswers[qState.currentQuestionIndex];
  if (optionsList) {
    // Use DOM nodes + textContent so options containing <...> (e.g. "<class 'float'>", "<nav>") render visibly as text
    optionsList.innerHTML = "";
    currentQ.options.forEach((opt, idx) => {
      const isSelected = selectedAnswer === idx;

      const item = document.createElement("div");
      item.className = `quiz-option-item${isSelected ? " selected" : ""}`;
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.onclick = () => selectQuizOption(idx);
      item.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectQuizOption(idx);
        }
      };

      const radioCircle = document.createElement("div");
      radioCircle.className = "quiz-radio-circle";
      const radioDot = document.createElement("div");
      radioDot.className = "quiz-radio-dot";
      radioCircle.appendChild(radioDot);

      const labelSpan = document.createElement("span");
      labelSpan.textContent = opt;

      item.appendChild(radioCircle);
      item.appendChild(labelSpan);
      optionsList.appendChild(item);
    });
  }

  if (prevBtn) {
    prevBtn.disabled = qState.currentQuestionIndex === 0;
    prevBtn.style.opacity = qState.currentQuestionIndex === 0 ? "0.5" : "1";
  }

  if (nextBtn) {
    nextBtn.innerHTML = (qState.currentQuestionIndex === questions.length - 1)
      ? "Submit Quiz &rarr;"
      : "Next &rarr;";
  }
}

function selectQuizOption(optionIndex) {
  const qState = AppState.quizState;
  qState.selectedAnswers[qState.currentQuestionIndex] = optionIndex;

  // Calculate live score (5 marks per question for 20 questions = 100 max)
  const questions = getActiveQuizQuestions();
  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (isOptionCorrect(q, qState.selectedAnswers[idx])) {
      correctCount++;
    }
  });
  qState.score = Math.round((correctCount / questions.length) * 100);

  renderQuizQuestion();
}

function nextQuizQuestion() {
  const questions = getActiveQuizQuestions();
  const qState = AppState.quizState;

  if (qState.currentQuestionIndex < questions.length - 1) {
    qState.currentQuestionIndex++;
    renderQuizQuestion();
  } else {
    submitQuiz();
  }
}

function prevQuizQuestion() {
  const qState = AppState.quizState;
  if (qState.currentQuestionIndex > 0) {
    qState.currentQuestionIndex--;
    renderQuizQuestion();
  }
}

function submitQuiz() {
  const questions = getActiveQuizQuestions();
  const qState = AppState.quizState;

  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (isOptionCorrect(q, qState.selectedAnswers[idx])) {
      correctCount++;
    }
  });

  const totalQuestions = questions.length;
  const incorrectCount = totalQuestions - correctCount;
  const finalScore = Math.round((correctCount / totalQuestions) * 100);
  qState.score = finalScore;
  qState.isFinished = true;

  // Save to course progress
  const course = AppState.courses.find(c => c.id === qState.courseId) || AppState.courses[0];
  if (course) {
    course.quizScore = Math.max(course.quizScore || 0, finalScore);
    recalculateCourseProgress(course);
    recordLearningActivity("check", `Scored ${finalScore}% in ${course.title} Quiz`);
  }

  // Switch to result stage
  const wrapper = document.getElementById("quiz-screen-wrapper");
  const activeBox = document.getElementById("quiz-active-box");
  const resultBox = document.getElementById("quiz-result-box");
  if (wrapper) wrapper.classList.add("is-result-mode");
  if (activeBox) activeBox.style.display = "none";
  if (resultBox) {
    resultBox.style.display = "flex";
    resultBox.classList.toggle("high-score", finalScore >= 75);
  }

  // Render left stacked books illustration if not yet injected
  const booksArtEl = document.getElementById("quiz-result-books-art");
  if (booksArtEl && !booksArtEl.innerHTML.trim() && typeof Illustrations !== "undefined" && Illustrations.heroBooks) {
    booksArtEl.innerHTML = Illustrations.heroBooks;
  }

  // Populate score & stats
  const numEl = document.getElementById("result-score-number");
  const correctEl = document.getElementById("result-correct-count");
  const incorrectEl = document.getElementById("result-incorrect-count");
  const fractionEl = document.getElementById("result-score-fraction");

  if (numEl) numEl.textContent = finalScore;
  if (correctEl) correctEl.textContent = `${correctCount} / ${totalQuestions}`;
  if (incorrectEl) incorrectEl.textContent = `${incorrectCount} / ${totalQuestions}`;
  if (fractionEl) fractionEl.textContent = `${finalScore} / 100`;

  // Animate circular SVG progress ring (r = 60 => circumference = 376.99)
  const ringEl = document.getElementById("quiz-ring-progress");
  if (ringEl) {
    const circumference = 2 * Math.PI * 60;
    ringEl.style.strokeDasharray = circumference.toFixed(2);
    ringEl.style.strokeDashoffset = circumference.toFixed(2);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const targetOffset = circumference * (1 - finalScore / 100);
        ringEl.style.strokeDashoffset = targetOffset.toFixed(2);
      });
    });
  }

  // Dynamic performance heading, subtitle, speech bubble, and star badge
  const titleEl = document.getElementById("result-title");
  const subEl = document.getElementById("result-subtitle");
  const bubbleEl = document.getElementById("quiz-speech-bubble");
  const starBadge = document.getElementById("quiz-result-star-badge");

  if (finalScore >= 75) {
    if (titleEl) titleEl.textContent = "Excellent! Topic Completed 🎉";
    if (subEl) subEl.textContent = "Great job! You've demonstrated a good understanding of this topic.";
    if (bubbleEl) bubbleEl.textContent = "You're doing great!";
    if (starBadge) starBadge.style.display = "flex";
  } else if (finalScore >= 50) {
    if (titleEl) titleEl.textContent = "Good Progress! Keep Going 🌟";
    if (subEl) subEl.textContent = "Nice effort! You're building steady momentum — a quick review will sharpen your mastery.";
    if (bubbleEl) bubbleEl.textContent = "Keep it up!";
    if (starBadge) starBadge.style.display = "none";
  } else {
    if (titleEl) titleEl.textContent = "Keep Learning & Growing 💜";
    if (subEl) subEl.textContent = "Don't worry — every attempt helps you grow. Review the notes and video lessons, then try again.";
    if (bubbleEl) bubbleEl.textContent = "You've got this!";
    if (starBadge) starBadge.style.display = "none";
  }

  // Dynamic Recommendation Card
  const recCard = document.getElementById("quiz-recommendation-card");
  const recIcon = document.getElementById("quiz-rec-icon");
  const recLabel = document.getElementById("quiz-rec-label");
  const recPill = document.getElementById("quiz-rec-pill");
  const recTitle = document.getElementById("quiz-rec-title");
  const recDesc = document.getElementById("quiz-rec-desc");
  const recBtn = document.getElementById("quiz-rec-btn");
  const exploreLabel = document.getElementById("quiz-explore-label");

  const trophySvg = `
    <svg width="52" height="52" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 14H46V28C46 35.732 39.732 42 32 42C24.268 42 18 35.732 18 28V14Z" fill="#FBBF24"/>
      <path d="M18 18H11C11 26 14.5 31 19 32" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M46 18H53C53 26 49.5 31 45 32" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="28" y="42" width="8" height="8" rx="2" fill="#D97706"/>
      <rect x="21" y="50" width="22" height="6" rx="3" fill="#4338CA"/>
      <path d="M32 21L33.9 25L38.2 25.6L35.1 28.6L35.8 32.9L32 30.8L28.2 32.9L28.9 28.6L25.8 25.6L30.1 25L32 21Z" fill="#FEF3C7"/>
      <path d="M10 10L11.5 13L14.5 14.5L11.5 16L10 19L8.5 16L5.5 14.5L8.5 13L10 10Z" fill="#A78BFA"/>
      <path d="M54 8L55.2 10.6L57.8 11.8L55.2 13L54 15.6L52.8 13L50.2 11.8L52.8 10.6L54 8Z" fill="#FBBF24"/>
    </svg>
  `;

  const reviewBookSvg = `
    <svg width="50" height="50" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="14" width="40" height="36" rx="8" fill="#DDD6FE"/>
      <path d="M18 20C18 17.8 19.8 16 22 16H32V46H22C19.8 46 18 44.2 18 42V20Z" fill="#8B5CF6"/>
      <path d="M46 20C46 17.8 44.2 16 42 16H32V46H42C44.2 46 46 44.2 46 42V20Z" fill="#7650ED"/>
      <path d="M22 23H28M22 29H28M36 23H42M36 29H42" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `;

  // Determine next uncompleted lesson or next course
  let nextLessonTitle = "Next Module Lesson";
  let nextCourseId = course ? course.id : qState.courseId;
  let nextDesc = "Continue building your skills with the next lesson in this course.";

  if (course && Array.isArray(course.lessons)) {
    const nextLesson = course.lessons.find(l => !l.completed);
    if (nextLesson) {
      nextLessonTitle = nextLesson.title;
      nextDesc = `Continue your ${course.title} journey with "${nextLesson.title}".`;
    } else {
      const currentIdx = AppState.courses.findIndex(c => c.id === course.id);
      const nextCourse = AppState.courses[(currentIdx + 1) % AppState.courses.length];
      if (nextCourse) {
        nextCourseId = nextCourse.id;
        nextLessonTitle = nextCourse.title;
        nextDesc = `You've completed all lessons here! Explore "${nextCourse.title}" next.`;
      }
    }
  }

  if (finalScore >= 75) {
    if (recCard) recCard.classList.remove("needs-review");
    if (recIcon) recIcon.innerHTML = trophySvg;
    if (recLabel) recLabel.textContent = "Next Recommended Topic";
    if (recPill) recPill.textContent = "Next Lesson";
    if (recTitle) recTitle.textContent = nextLessonTitle;
    if (recDesc) recDesc.textContent = nextDesc;
    if (recBtn) recBtn.innerHTML = "Continue to Next Topic &rarr;";
    if (exploreLabel) exploreLabel.textContent = "Explore Next Lesson";
    AppState.quizNextAction = { type: "next-lesson", courseId: nextCourseId, isHigh: true };
  } else {
    if (recCard) recCard.classList.add("needs-review");
    if (recIcon) recIcon.innerHTML = reviewBookSvg;
    if (recLabel) recLabel.textContent = "Let's Strengthen Your Understanding";
    if (recPill) recPill.textContent = "Recommended Review";
    if (recTitle) recTitle.textContent = course ? `${course.title}: Notes & Video Review` : "Core Concepts Revision";
    if (recDesc) recDesc.textContent = "Revisit the structured notes and video walkthrough to reinforce key concepts before retrying.";
    if (recBtn) recBtn.innerHTML = "Review Notes & Videos &rarr;";
    if (exploreLabel) exploreLabel.textContent = "Practice Questions";
    AppState.quizNextAction = { type: "review-notes", courseId: course ? course.id : qState.courseId, isHigh: false };
  }

  Storage.set("courses", AppState.courses);
}

function handleQuizNextAction() {
  const action = AppState.quizNextAction || { type: "next-lesson", courseId: AppState.currentCourseId || "python-beginners" };
  openCourseDetails(action.courseId);
  if (action.type === "next-lesson") {
    switchCourseTab("videos");
  } else {
    switchCourseTab("notes");
  }
}

function handleQuizExploreAction() {
  const action = AppState.quizNextAction;
  if (action && !action.isHigh) {
    resetQuiz();
  } else {
    handleQuizNextAction();
  }
}

function resetQuiz() {
  startCourseQuiz();
}

// ============================================================================
// 6. MY PROGRESS (SCREEN 6 — EXACT REFERENCE REPLICATION)
// Overall circular ring, courses enrolled/completed, quiz average, line graph, timeline
// ============================================================================
function recordLearningActivity(type, text) {
  if (!AppState.recentActivity) AppState.recentActivity = [];
  AppState.recentActivity.unshift({ type, text, time: "Just now" });
  if (AppState.recentActivity.length > 6) {
    AppState.recentActivity = AppState.recentActivity.slice(0, 6);
  }
  Storage.set("recentActivity", AppState.recentActivity);
}

function getTimelineIconSvg(type) {
  if (type === "check") {
    return `<div class="timeline-icon-badge mint">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>`;
  }
  if (type === "notes") {
    return `<div class="timeline-icon-badge purple">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2z"/>
      </svg>
    </div>`;
  }
  return `<div class="timeline-icon-badge purple">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="7 4 20 12 7 20 7 4"></polygon>
    </svg>
  </div>`;
}

function computeProgressMetrics() {
  const totalCourses = AppState.courses.length;
  let coursesCompletedCount = 0;
  let quizScoresTotal = 0;
  let quizzesAttempted = 0;
  let totalProgressSum = 0;

  AppState.courses.forEach(c => {
    const prog = c.progress || 0;
    totalProgressSum += prog;
    if (prog >= 100) coursesCompletedCount++;
    if (c.quizScore > 0) {
      quizScoresTotal += c.quizScore;
      quizzesAttempted++;
    }
  });

  const avgScore = quizzesAttempted > 0 ? Math.round(quizScoresTotal / quizzesAttempted) : 85;
  const overallProg = totalCourses > 0 ? Math.round(totalProgressSum / totalCourses) : 0;

  return { totalCourses, coursesCompletedCount, avgScore, overallProg };
}

function renderProgressStats() {
  const { totalCourses, coursesCompletedCount, avgScore, overallProg } = computeProgressMetrics();

  // Update Circular Ring & Goal Text
  const ringArc = document.getElementById("overall-progress-ring-arc");
  const overallProgText = document.getElementById("overall-progress-percentage-text");
  const overallGoalText = document.getElementById("overall-progress-goal-text");

  const circumference = 326.73; // 2 * Math.PI * 52
  if (ringArc) {
    const offset = circumference * (1 - Math.min(100, Math.max(0, overallProg)) / 100);
    ringArc.style.strokeDashoffset = offset.toFixed(2);
  }
  if (overallProgText) overallProgText.textContent = `${overallProg}%`;
  if (overallGoalText) overallGoalText.textContent = `You've completed ${overallProg}% of your learning goal!`;

  // Update 3 Mini Stat Cards
  const enrolledEl = document.getElementById("stat-courses-enrolled-count");
  const completedEl = document.getElementById("stat-courses-completed-count");
  const avgScoreEl = document.getElementById("stat-avg-score-val");

  if (enrolledEl) enrolledEl.textContent = totalCourses;
  if (completedEl) completedEl.textContent = coursesCompletedCount;
  if (avgScoreEl) avgScoreEl.textContent = `${avgScore}%`;

  // Render Progress Overview Line Chart
  renderProgressChart(overallProg);

  // Render Recent Activity Vertical Timeline
  const timelineContainer = document.getElementById("progress-recent-activity-list");
  if (timelineContainer && AppState.recentActivity) {
    timelineContainer.innerHTML = AppState.recentActivity.slice(0, 4).map(item => `
      <div class="timeline-activity-item">
        <span class="timeline-dot"></span>
        ${getTimelineIconSvg(item.type)}
        <div class="timeline-activity-text">
          <p>${item.text}</p>
          <span>${item.time}</span>
        </div>
      </div>
    `).join("");
  }
}

function renderProgressChart(liveOverallProg) {
  const container = document.getElementById("progress-overview-chart");
  if (!container) return;

  const overallProg = (typeof liveOverallProg === "number")
    ? liveOverallProg
    : computeProgressMetrics().overallProg;

  const selectEl = document.getElementById("progress-timeframe-select");
  const days = selectEl ? parseInt(selectEl.value, 10) : 30;

  // Build progression points ending at the student's live overallProg
  let series;
  if (days === 7) {
    series = [
      { label: "Nov 13", val: Math.max(10, Math.round(overallProg * 0.62)) },
      { label: "Nov 14", val: Math.max(12, Math.round(overallProg * 0.68)) },
      { label: "Nov 15", val: Math.max(15, Math.round(overallProg * 0.74)) },
      { label: "Nov 16", val: Math.max(18, Math.round(overallProg * 0.82)) },
      { label: "Nov 17", val: Math.max(20, Math.round(overallProg * 0.88)) },
      { label: "Nov 18", val: Math.max(22, Math.round(overallProg * 0.94)) },
      { label: "Nov 19", val: overallProg }
    ];
  } else if (days === 14) {
    series = [
      { label: "Nov 06", val: Math.max(5, Math.round(overallProg * 0.35)) },
      { label: "Nov 08", val: Math.max(10, Math.round(overallProg * 0.45)) },
      { label: "Nov 10", val: Math.max(14, Math.round(overallProg * 0.58)) },
      { label: "Nov 12", val: Math.max(18, Math.round(overallProg * 0.66)) },
      { label: "Nov 14", val: Math.max(22, Math.round(overallProg * 0.75)) },
      { label: "Nov 16", val: Math.max(25, Math.round(overallProg * 0.88)) },
      { label: "Nov 18", val: Math.max(28, Math.round(overallProg * 0.95)) },
      { label: "Nov 19", val: overallProg }
    ];
  } else {
    series = [
      { label: "Oct 25", val: 0 },
      { label: "Oct 27", val: Math.round(overallProg * 0.21) },
      { label: "Oct 29", val: Math.round(overallProg * 0.24) },
      { label: "Oct 30", val: Math.round(overallProg * 0.33) },
      { label: "Nov 02", val: Math.round(overallProg * 0.41) },
      { label: "Nov 04", val: Math.round(overallProg * 0.38) },
      { label: "Nov 07", val: Math.round(overallProg * 0.54) },
      { label: "Nov 09", val: Math.round(overallProg * 0.66) },
      { label: "Nov 11", val: Math.round(overallProg * 0.73) },
      { label: "Nov 14", val: Math.round(overallProg * 0.72) },
      { label: "Nov 16", val: Math.round(overallProg * 0.88) },
      { label: "Nov 17", val: Math.round(overallProg * 0.91) },
      { label: "Nov 19", val: overallProg }
    ];
  }

  const W = 680;
  const H = 250;
  const padL = 48;
  const padR = 26;
  const padT = 42;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const coords = series.map((pt, i) => {
    const x = padL + (i / (series.length - 1)) * plotW;
    const y = padT + plotH - (Math.min(100, Math.max(0, pt.val)) / 100) * plotH;
    return { x, y, label: pt.label, val: pt.val };
  });

  // Smooth cubic bezier path
  let lineD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = (p0.x + p1.x) / 2;
    lineD += ` C ${cx.toFixed(1)} ${p0.y.toFixed(1)}, ${cx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  // Horizontal grid lines (0%, 25%, 50%, 75%, 100%)
  const yTicks = [0, 25, 50, 75, 100];
  const hGridSvg = yTicks.map(pct => {
    const y = padT + plotH - (pct / 100) * plotH;
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#EFEAFF" stroke-width="1.2"/>
      <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#716D8C" font-size="11.5" font-weight="600">${pct}%</text>
    `;
  }).join("");

  // Vertical grid lines & X-axis labels (6 evenly spaced labels)
  const labelIndices = days === 30 ? [0, 3, 5, 7, 9, 12] : coords.map((_, idx) => idx);
  const vGridSvg = labelIndices.map(idx => {
    const pt = coords[idx];
    if (!pt) return "";
    return `
      <line x1="${pt.x.toFixed(1)}" y1="${padT}" x2="${pt.x.toFixed(1)}" y2="${padT + plotH}" stroke="#EFEAFF" stroke-width="1"/>
      <text x="${pt.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#716D8C" font-size="11.5" font-weight="600">${pt.label}</text>
    `;
  }).join("");

  const dotsSvg = coords.map((pt, idx) => {
    const isLast = idx === coords.length - 1;
    if (isLast) {
      return `
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="10" fill="#7651E8" fill-opacity="0.18"/>
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5" fill="#7651E8" stroke="#FFFFFF" stroke-width="2.2"/>
      `;
    }
    return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4.2" fill="#7651E8" stroke="#FFFFFF" stroke-width="1.8"/>`;
  }).join("");

  // Floating Purple Tooltip above the last data point
  const last = coords[coords.length - 1];
  const tipW = 54;
  const tipH = 26;
  const tipX = Math.min(W - tipW - 4, Math.max(padL, last.x - tipW / 2));
  const tipY = Math.max(4, last.y - tipH - 14);

  const tooltipSvg = `
    <g>
      <rect x="${tipX.toFixed(1)}" y="${tipY.toFixed(1)}" width="${tipW}" height="${tipH}" rx="9" fill="#7651E8"/>
      <polygon points="${(last.x - 5).toFixed(1)},${(tipY + tipH).toFixed(1)} ${(last.x + 5).toFixed(1)},${(tipY + tipH).toFixed(1)} ${last.x.toFixed(1)},${(tipY + tipH + 6).toFixed(1)}" fill="#7651E8"/>
      <text x="${(tipX + tipW / 2).toFixed(1)}" y="${(tipY + 17.5).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">${overallProg}%</text>
    </g>
  `;

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="auto" style="overflow: visible; display: block;">
      <defs>
        <linearGradient id="progressAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${hGridSvg}
      ${vGridSvg}
      <path d="${areaD}" fill="url(#progressAreaGrad)"/>
      <path d="${lineD}" fill="none" stroke="#7651E8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsSvg}
      ${tooltipSvg}
    </svg>
  `;
}

// ============================================================================
// 7. AI DOUBT ASSISTANT (FLOATING EVERYWHERE + ANYTIME SIDEBAR ACCESS)
// Instant student questions resolver with predefined replies
// ============================================================================
function openDoubtAssistantPanel() {
  const modal = document.getElementById("floating-doubt-modal");
  const doubtBtn = document.getElementById("sidebar-doubt-btn");
  if (!modal) return;

  const willOpen = !modal.classList.contains("show");
  modal.classList.toggle("show", willOpen);
  if (doubtBtn) doubtBtn.classList.toggle("panel-open", willOpen);

  if (willOpen) {
    renderChatMessages();
    const input = document.getElementById("floating-chat-input");
    if (input) input.focus();
  }

  // Close mobile sidebar menu if on smaller screen
  toggleSidebarMenu(false);
}

function toggleFloatingDoubtAssistant(forceState) {
  const modal = document.getElementById("floating-doubt-modal");
  const doubtBtn = document.getElementById("sidebar-doubt-btn");
  if (!modal) return;

  const willOpen = (typeof forceState === "boolean") ? forceState : !modal.classList.contains("show");
  modal.classList.toggle("show", willOpen);
  if (doubtBtn) doubtBtn.classList.toggle("panel-open", willOpen);

  if (willOpen) {
    renderChatMessages();
    const input = document.getElementById("floating-chat-input");
    if (input) input.focus();
  }
}

function renderChatMessages() {
  const containers = [
    document.getElementById("chat-messages-list"),
    document.getElementById("floating-chat-messages-list")
  ];

  containers.forEach(container => {
    if (!container) return;
    container.innerHTML = AppState.chatMessages.map(msg => {
      if (msg.sender === "bot") {
        return `
          <div class="chat-msg-row bot">
            <div class="bot-avatar-circle">🤖</div>
            <div class="msg-bubble">${msg.text.replace(/\n/g, '<br>')}</div>
          </div>
        `;
      } else {
        return `
          <div class="chat-msg-row user">
            <div class="msg-bubble">${msg.text}</div>
          </div>
        `;
      }
    }).join("");
    container.scrollTop = container.scrollHeight;
  });
}

// ============================================================================
// VOICE INPUT FOR DOUBT ASSISTANT (WEB SPEECH API)
// ============================================================================
const VoiceInputState = {
  recognition: null,
  isListening: false,
  targetInputId: null,
  context: null,
  language: "en-US",
  baseText: "",
  finalTranscript: ""
};

function setVoiceLanguage(lang) {
  VoiceInputState.language = lang || "en-US";
  const pageSel = document.getElementById("page-voice-lang");
  const floatSel = document.getElementById("floating-voice-lang");
  if (pageSel && pageSel.value !== VoiceInputState.language) pageSel.value = VoiceInputState.language;
  if (floatSel && floatSel.value !== VoiceInputState.language) floatSel.value = VoiceInputState.language;

  if (VoiceInputState.isListening) {
    const targetId = VoiceInputState.targetInputId;
    const ctx = VoiceInputState.context;
    stopVoiceInput();
    toggleVoiceInput(targetId, ctx);
  }
}

function showVoiceStatus(context, message, isError = false, showStop = false) {
  const statusEl = document.getElementById(context === "floating" ? "floating-voice-status" : "page-voice-status");
  if (!statusEl) return;

  if (!message) {
    statusEl.style.display = "none";
    statusEl.innerHTML = "";
    statusEl.classList.remove("error");
    return;
  }

  statusEl.classList.toggle("error", isError);
  statusEl.innerHTML = `
    <span>${message}</span>
    ${showStop ? `<button type="button" class="voice-stop-btn" onclick="stopVoiceInput()">Stop</button>` : ""}
  `;
  statusEl.style.display = "flex";
}

function updateMicButtonState(context, isRecording) {
  ["page-mic-btn", "floating-mic-btn"].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.classList.remove("recording");
  });
  if (isRecording && context) {
    const activeBtn = document.getElementById(context === "floating" ? "floating-mic-btn" : "page-mic-btn");
    if (activeBtn) activeBtn.classList.add("recording");
  }
}

function stopVoiceInput() {
  if (VoiceInputState.recognition && VoiceInputState.isListening) {
    try {
      VoiceInputState.recognition.stop();
    } catch (e) {
      // Ignore already stopped state
    }
  }
  const prevContext = VoiceInputState.context;
  VoiceInputState.isListening = false;
  updateMicButtonState(null, false);
  if (prevContext) {
    showVoiceStatus(prevContext, "");
  }
}

function toggleVoiceInput(inputId, context) {
  // If already listening on this input, stop recording
  if (VoiceInputState.isListening && VoiceInputState.targetInputId === inputId) {
    stopVoiceInput();
    return;
  }

  // Stop any other active recording session first
  if (VoiceInputState.isListening) {
    stopVoiceInput();
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showVoiceStatus(
      context,
      "Speech recognition is not supported in this browser. Please try Chrome or Edge.",
      true,
      false
    );
    return;
  }

  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const recognition = new SpeechRecognition();
  recognition.lang = VoiceInputState.language;
  recognition.continuous = true;
  recognition.interimResults = true;

  VoiceInputState.recognition = recognition;
  VoiceInputState.targetInputId = inputId;
  VoiceInputState.context = context;
  VoiceInputState.baseText = inputEl.value.trim();
  VoiceInputState.finalTranscript = "";

  recognition.onstart = () => {
    VoiceInputState.isListening = true;
    updateMicButtonState(context, true);
    showVoiceStatus(context, "🎙️ Listening... Speak your doubt clearly", false, true);
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalChunk = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalChunk += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    if (finalChunk) {
      VoiceInputState.finalTranscript += (VoiceInputState.finalTranscript ? " " : "") + finalChunk.trim();
    }

    const spoken = (VoiceInputState.finalTranscript + (interimTranscript ? " " + interimTranscript.trim() : "")).trim();
    const prefix = VoiceInputState.baseText ? VoiceInputState.baseText + " " : "";
    inputEl.value = prefix + spoken;
  };

  recognition.onerror = (event) => {
    VoiceInputState.isListening = false;
    updateMicButtonState(null, false);

    let errMsg = "Voice input error occurred. Please try again.";
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      errMsg = "Microphone permission denied. Please allow microphone access in your browser.";
    } else if (event.error === "no-speech") {
      errMsg = "No speech detected. Click the microphone and try speaking again.";
    } else if (event.error === "audio-capture") {
      errMsg = "No microphone found. Please connect a microphone and try again.";
    } else if (event.error === "network") {
      errMsg = "Network error during speech recognition. Please check your connection.";
    }
    showVoiceStatus(context, errMsg, true, false);
  };

  recognition.onend = () => {
    if (VoiceInputState.isListening) {
      VoiceInputState.isListening = false;
      updateMicButtonState(null, false);
      showVoiceStatus(context, "");
    }
    inputEl.focus();
  };

  try {
    recognition.start();
  } catch (err) {
    showVoiceStatus(context, "Unable to start microphone. Please try again.", true, false);
  }
}

function sendUserDoubt() {
  if (VoiceInputState.isListening) stopVoiceInput();
  const input = document.getElementById("chat-input-field");
  if (!input) return;
  processDoubtQuery(input.value.trim());
  input.value = "";
}

function sendFloatingUserDoubt() {
  if (VoiceInputState.isListening) stopVoiceInput();
  const input = document.getElementById("floating-chat-input");
  if (!input) return;
  processDoubtQuery(input.value.trim());
  input.value = "";
}

function askQuickPrompt(promptText) {
  processDoubtQuery(promptText);
}

function processDoubtQuery(query) {
  if (!query) return;

  // Append user doubt
  AppState.chatMessages.push({ sender: "user", text: query });
  renderChatMessages();

  // Generate automated intelligent response
  setTimeout(() => {
    const reply = generateSmartAnswer(query);
    AppState.chatMessages.push({ sender: "bot", text: reply });
    Storage.set("chatMessages", AppState.chatMessages);
    renderChatMessages();
  }, 400);
}

function generateSmartAnswer(query) {
  const q = query.toLowerCase();

  if (q.includes("loop") || q.includes("for") || q.includes("while")) {
    return "Loops in C are used to repeat a block of code multiple times.\n• for loop: best when the iteration count is known in advance.\n• while loop: repeats while a condition remains true.\n• do-while loop: guarantees at least one execution before condition checking!";
  }
  if (q.includes("python") || q.includes("print")) {
    return "In Python, output is printed using print('your message'). Python uses dynamic typing, automatic memory management, and indentation for blocks instead of braces {}.";
  }
  if (q.includes("stack") || q.includes("queue")) {
    return "Stack vs Queue:\n• Stack: LIFO (Last-In-First-Out) — like a stack of plates. Operations: push() & pop().\n• Queue: FIFO (First-In-First-Out) — like a movie ticket line. Operations: enqueue() & dequeue().";
  }
  if (q.includes("recursion")) {
    return "Recursion is when a function calls itself to solve a smaller subproblem.\nKey requirements:\n1. Base Case: stops recursion to avoid infinite stack overflow.\n2. Recursive Call: moves step-by-step toward the base case.";
  }
  if (q.includes("sql") || q.includes("join") || q.includes("database")) {
    return "SQL (Structured Query Language) is used for relational databases.\n• INNER JOIN: returns rows where keys match in both tables.\n• LEFT JOIN: returns all rows from the left table and matched rows from the right table.\n• Primary Key: unique identifier for every record.";
  }
  if (q.includes("array")) {
    return "An Array is a contiguous collection of elements of the same data type. It offers O(1) constant-time access by index, but fixed size in static arrays.";
  }
  return `Great question about "${query}"! Smart Education Doubt Assistant is available at every stage of your learning journey. You can check the course notes and video lessons or ask for more code examples here anytime!`;
}

function clearChatHistory() {
  AppState.chatMessages = [
    { sender: "bot", text: "Hello! I'm your AI assistant. How can I help you today?" }
  ];
  Storage.set("chatMessages", AppState.chatMessages);
  renderChatMessages();
}

// ============================================================================
// POPUPS & DROPDOWNS
// ============================================================================
function toggleUserDropdown() {
  const card = document.getElementById("profile-dropdown-card");
  if (card) card.classList.toggle("show");
}

function toggleNotificationsDropdown() {
  const card = document.getElementById("notifications-dropdown-card");
  if (card) card.classList.toggle("show");
}

// Close dropdowns on outside click
window.addEventListener("click", (e) => {
  const userMenu = document.querySelector(".user-profile-menu");
  const profCard = document.getElementById("profile-dropdown-card");
  if (profCard && userMenu && !userMenu.contains(e.target) && !profCard.contains(e.target)) {
    profCard.classList.remove("show");
  }

  const bell = document.querySelector(".notification-bell");
  const notifCard = document.getElementById("notifications-dropdown-card");
  if (notifCard && bell && !bell.contains(e.target) && !notifCard.contains(e.target)) {
    notifCard.classList.remove("show");
  }
});

// ============================================================================
// APPLICATION BOOTSTRAP (INITIAL LOAD)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Render all SVG Illustrations
  if (typeof renderIllustrations === "function") {
    renderIllustrations();
  }

  // 2. Render Course Cards & Recommendations
  renderCoursesList();
  renderRecommendedCourses();

  // 3. Render Dashboard Greeting & Progress Statistics
  renderDashboardData();
  renderProgressStats();

  // 4. Render Chat
  renderChatMessages();

  // 5. Course Search Input Listener
  const searchInput = document.getElementById("courses-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      courseSearchQuery = e.target.value;
      renderCoursesList();
    });
  }

  // 6. Category Filter Chips Listeners
  document.querySelectorAll(".course-filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".course-filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeCourseFilter = chip.getAttribute("data-category") || "All";
      renderCoursesList();
    });
  });

  // 7. Sidebar Navigation Items
  document.querySelectorAll(".sidebar-nav-item[data-target], .switcher-pill[data-target]").forEach(pill => {
    pill.addEventListener("click", () => {
      const target = pill.getAttribute("data-target");
      if (target) navigateTo(target);
    });
  });

  // 8. Determine Initial Screen according to Requirements:
  // Landing page must be the first screen shown when a user opens the application.
  navigateTo("screen-landing");
});
