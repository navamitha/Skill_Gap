const SkillAssessment = require('../models/SkillAssessment');

// Predefined quiz bank (real questions, no placeholders)
const quizBank = {
  javascript: [
    { id: 1, questionText: 'Which keyword is used to declare a block-scoped variable in JavaScript?', options: ['var', 'let', 'define', 'int'], correctAnswer: 'let' },
    { id: 2, questionText: 'What does "typeof null" return in JavaScript?', options: ['null', 'undefined', 'object', 'boolean'], correctAnswer: 'object' },
    { id: 3, questionText: 'Which method removes the last element from an array?', options: ['shift()', 'pop()', 'splice()', 'delete()'], correctAnswer: 'pop()' },
    { id: 4, questionText: 'What is the output of: console.log(1 + "2")?', options: ['3', '"12"', '12', 'NaN'], correctAnswer: '"12"' },
    { id: 5, questionText: 'Which statement is used to stop a loop?', options: ['exit', 'stop', 'break', 'return'], correctAnswer: 'break' }
  ],
  python: [
    { id: 1, questionText: 'How do you define a function in Python?', options: ['function myFunc():', 'def myFunc():', 'func myFunc():', 'define myFunc():'], correctAnswer: 'def myFunc():' },
    { id: 2, questionText: 'Which data type is immutable in Python?', options: ['list', 'dict', 'set', 'tuple'], correctAnswer: 'tuple' },
    { id: 3, questionText: 'What is the output of len("Hello")?', options: ['4', '5', '6', 'Error'], correctAnswer: '5' },
    { id: 4, questionText: 'Which keyword is used for exception handling in Python?', options: ['catch', 'error', 'except', 'handle'], correctAnswer: 'except' },
    { id: 5, questionText: 'What does the "range(3)" produce?', options: ['[1,2,3]', '[0,1,2,3]', '[0,1,2]', '[1,2]'], correctAnswer: '[0,1,2]' }
  ],
  react: [
    { id: 1, questionText: 'What hook is used to manage state in a functional component?', options: ['useEffect', 'useRef', 'useState', 'useContext'], correctAnswer: 'useState' },
    { id: 2, questionText: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'], correctAnswer: 'JavaScript XML' },
    { id: 3, questionText: 'Which lifecycle event does useEffect simulate by default?', options: ['componentDidMount only', 'componentDidUpdate only', 'Both componentDidMount and componentDidUpdate', 'componentWillUnmount'], correctAnswer: 'Both componentDidMount and componentDidUpdate' },
    { id: 4, questionText: 'How do you pass data from parent to child component in React?', options: ['State', 'Props', 'Context only', 'Refs'], correctAnswer: 'Props' },
    { id: 5, questionText: 'In React, keys should be placed on which elements?', options: ['Parent elements', 'List items in .map()', 'All divs', 'Form elements'], correctAnswer: 'List items in .map()' }
  ],
  sql: [
    { id: 1, questionText: 'Which SQL command retrieves data from a database?', options: ['INSERT', 'GET', 'SELECT', 'FETCH'], correctAnswer: 'SELECT' },
    { id: 2, questionText: 'Which clause is used to filter records?', options: ['GROUP BY', 'WHERE', 'HAVING', 'ORDER BY'], correctAnswer: 'WHERE' },
    { id: 3, questionText: 'Which JOIN returns all records from both tables?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'], correctAnswer: 'FULL OUTER JOIN' },
    { id: 4, questionText: 'Which command adds a new row to a table?', options: ['ADD', 'APPEND', 'INSERT INTO', 'UPDATE'], correctAnswer: 'INSERT INTO' },
    { id: 5, questionText: 'What does PRIMARY KEY ensure?', options: ['All values are NULL', 'Unique and not NULL values', 'Duplicate values allowed', 'Foreign key link'], correctAnswer: 'Unique and not NULL values' }
  ],
  html: [
    { id: 1, questionText: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], correctAnswer: 'Hyper Text Markup Language' },
    { id: 2, questionText: 'Which HTML tag creates a hyperlink?', options: ['<link>', '<href>', '<a>', '<url>'], correctAnswer: '<a>' },
    { id: 3, questionText: 'Which tag is used for the largest heading?', options: ['<h6>', '<heading>', '<h1>', '<head>'], correctAnswer: '<h1>' },
    { id: 4, questionText: 'Which attribute specifies the URL of an image?', options: ['href', 'link', 'src', 'url'], correctAnswer: 'src' },
    { id: 5, questionText: 'Which HTML element creates a dropdown list?', options: ['<input>', '<dropdown>', '<select>', '<list>'], correctAnswer: '<select>' }
  ],
  css: [
    { id: 1, questionText: 'Which property changes the text colour in CSS?', options: ['font-color', 'text-color', 'color', 'foreground'], correctAnswer: 'color' },
    { id: 2, questionText: 'How do you make all <p> elements bold?', options: ['p {text-style: bold}', 'p {font-weight: bold}', 'p {bold: true}', 'p {text-weight: bold}'], correctAnswer: 'p {font-weight: bold}' },
    { id: 3, questionText: 'Which CSS property controls the space between elements?', options: ['padding', 'spacing', 'margin', 'border'], correctAnswer: 'margin' },
    { id: 4, questionText: 'Which layout model allows items in a single row or column?', options: ['Grid', 'Inline-block', 'Flexbox', 'Float'], correctAnswer: 'Flexbox' },
    { id: 5, questionText: 'How do you select an element with id "header"?', options: ['.header', '#header', '*header', 'header'], correctAnswer: '#header' }
  ],
  git: [
    { id: 1, questionText: 'Which command initialises a new Git repository?', options: ['git start', 'git new', 'git init', 'git create'], correctAnswer: 'git init' },
    { id: 2, questionText: 'Which command uploads local commits to a remote repository?', options: ['git pull', 'git commit', 'git push', 'git merge'], correctAnswer: 'git push' },
    { id: 3, questionText: 'Which command stages all changes for commit?', options: ['git commit .', 'git add .', 'git stage all', 'git push .'], correctAnswer: 'git add .' },
    { id: 4, questionText: 'What does "git clone" do?', options: ['Creates a branch', 'Copies a repository locally', 'Merges branches', 'Deletes a branch'], correctAnswer: 'Copies a repository locally' },
    { id: 5, questionText: 'Which command shows the commit history?', options: ['git history', 'git log', 'git show', 'git status'], correctAnswer: 'git log' }
  ],
  'machine learning': [
    { id: 1, questionText: 'Which algorithm is used for classification problems?', options: ['Linear Regression', 'K-Means', 'Logistic Regression', 'PCA'], correctAnswer: 'Logistic Regression' },
    { id: 2, questionText: 'What does "overfitting" mean?', options: ['Model performs well on training and test data', 'Model performs poorly on all data', 'Model performs well only on training data', 'Model has too few parameters'], correctAnswer: 'Model performs well only on training data' },
    { id: 3, questionText: 'Which library is most commonly used for ML in Python?', options: ['TensorFlow only', 'NumPy only', 'scikit-learn', 'Pandas only'], correctAnswer: 'scikit-learn' },
    { id: 4, questionText: 'What is a supervised learning problem?', options: ['No labels provided', 'Labels are provided during training', 'Model learns by reinforcement', 'Clustering data without labels'], correctAnswer: 'Labels are provided during training' },
    { id: 5, questionText: 'What does the train-test split technique help with?', options: ['Speed up training', 'Evaluate model performance on unseen data', 'Increase dataset size', 'Reduce number of features'], correctAnswer: 'Evaluate model performance on unseen data' }
  ],
  'network security': [
    { id: 1, questionText: 'What is the primary purpose of a firewall?', options: ['To encrypt data', 'To block unauthorized access', 'To store passwords', 'To detect malware'], correctAnswer: 'To block unauthorized access' },
    { id: 2, questionText: 'What does VPN stand for?', options: ['Virtual Private Network', 'Visual Public Node', 'Virtual Protocol Network', 'VLAN Private Node'], correctAnswer: 'Virtual Private Network' },
    { id: 3, questionText: 'Which of the following describes a DDoS attack?', options: ['Disrupting network traffic by overwhelming a server', 'Stealing database passwords', 'Intercepting emails', 'Installing ransomware'], correctAnswer: 'Disrupting network traffic by overwhelming a server' },
    { id: 4, questionText: 'What does HTTPS use to encrypt data?', options: ['HTTP only', 'TLS/SSL', 'IPsec', 'FTP'], correctAnswer: 'TLS/SSL' },
    { id: 5, questionText: 'What is Phishing?', options: ['A wireless attack', 'A social engineering attack via fake emails', 'A bruteforce password attack', 'A form of malware'], correctAnswer: 'A social engineering attack via fake emails' }
  ],
  linux: [
    { id: 1, questionText: 'Which command is used to list directory contents?', options: ['ls', 'dir', 'cd', 'list'], correctAnswer: 'ls' },
    { id: 2, questionText: 'How do you change directory in Linux?', options: ['cd', 'md', 'rm', 'mv'], correctAnswer: 'cd' },
    { id: 3, questionText: 'What is the root user?', options: ['A normal user', 'The superuser with administrative privileges', 'A guest account', 'The system group'], correctAnswer: 'The superuser with administrative privileges' },
    { id: 4, questionText: 'Which command is used to copy files?', options: ['cp', 'mv', 'rm', 'copy'], correctAnswer: 'cp' },
    { id: 5, questionText: 'How do you edit a file in the terminal?', options: ['notepad', 'word', 'nano or vim', 'edit'], correctAnswer: 'nano or vim' }
  ],
  nodejs: [
    { id: 1, questionText: 'What runtime environment does Node.js use?', options: ['V8 JavaScript Engine', 'SpiderMonkey', 'Chakra', 'NodeEngine'], correctAnswer: 'V8 JavaScript Engine' },
    { id: 2, questionText: 'What is the default package manager for Node.js?', options: ['yarn', 'npm', 'pnpm', 'nvm'], correctAnswer: 'npm' },
    { id: 3, questionText: 'Which of the following is true about Node.js?', options: ['It is single-threaded and asynchronous', 'It is multi-threaded and synchronous', 'It only works for frontend', 'It is based on Java'], correctAnswer: 'It is single-threaded and asynchronous' },
    { id: 4, questionText: 'Which module is used to create a web server in standard Node.js?', options: ['fs', 'http', 'path', 'url'], correctAnswer: 'http' },
    { id: 5, questionText: 'What does "require()" do in Node.js?', options: ['Exports a module', 'Imports a module', 'Deletes a file', 'Starts the server'], correctAnswer: 'Imports a module' }
  ],
  java: [
    { id: 1, questionText: 'What does JVM stand for?', options: ['Java Virtual Machine', 'Java Variable Method', 'Java Visual Mode', 'Java Version Manager'], correctAnswer: 'Java Virtual Machine' },
    { id: 2, questionText: 'Which keyword is used to define a class in Java?', options: ['public', 'class', 'struct', 'def'], correctAnswer: 'class' },
    { id: 3, questionText: 'What is the entry point of a Java application?', options: ['main method', 'start method', 'init method', 'run method'], correctAnswer: 'main method' },
    { id: 4, questionText: 'Which of these is NOT a primitive data type in Java?', options: ['int', 'boolean', 'String', 'char'], correctAnswer: 'String' },
    { id: 5, questionText: 'Which access modifier makes a variable accessible only within its own class?', options: ['public', 'protected', 'private', 'default'], correctAnswer: 'private' }
  ]
};

// @desc   Get quiz questions for a skill
// @route  GET /api/assessments/quiz/:skill
// @access Private
const getQuiz = async (req, res) => {
  try {
    const skillKey = req.params.skill.toLowerCase();
    const questions = quizBank[skillKey];
    if (!questions) {
      return res.status(404).json({ message: `No quiz available for: ${req.params.skill}` });
    }
    // Return questions WITHOUT correct answers to prevent cheating
    const safeQuestions = questions.map(({ id, questionText, options }) => ({ id, questionText, options }));
    res.json({ skill: req.params.skill, questions: safeQuestions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Submit quiz answers and get evaluated result
// @route  POST /api/assessments/submit
// @access Private
const submitQuiz = async (req, res) => {
  try {
    const { skill, answers } = req.body;
    // answers: [{ questionId, selected }]
    if (!skill || !answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'skill and answers[] are required' });
    }
    const skillKey = skill.toLowerCase();
    const questions = quizBank[skillKey];
    if (!questions) return res.status(404).json({ message: `No quiz found for: ${skill}` });

    let correct = 0;
    const evaluated = answers.map((ans) => {
      const question = questions.find((q) => q.id === ans.questionId);
      const isCorrect = question && question.correctAnswer === ans.selected;
      if (isCorrect) correct++;
      return { questionId: ans.questionId, selected: ans.selected, correct: isCorrect };
    });

    const total = questions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= 60;

    const assessment = await SkillAssessment.create({
      user: req.user._id,
      skillTested: skill,
      questions,
      answers: evaluated,
      score,
      totalQuestions: total,
      correctAnswers: correct,
      passed
    });

    res.json({
      skill,
      score,
      correctAnswers: correct,
      totalQuestions: total,
      passed,
      message: passed ? '🎉 Passed! Great job.' : '📚 Keep practicing to improve.',
      assessmentId: assessment._id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get user's assessment history
// @route  GET /api/assessments/history
// @access Private
const getHistory = async (req, res) => {
  try {
    const history = await SkillAssessment.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select('-questions -answers');
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get available quiz skills
// @route  GET /api/assessments/available
// @access Private
const getAvailableSkills = async (req, res) => {
  res.json({ availableSkills: Object.keys(quizBank) });
};

module.exports = { getQuiz, submitQuiz, getHistory, getAvailableSkills };
