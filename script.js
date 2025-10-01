const registerBtn=document.getElementById('register-btn');
const usernameInput=document.getElementById('username');
const userTypeSelect=document.getElementById('user-type');
const registerScreen=document.getElementById('register-screen');
const quizSelectionScreen=document.getElementById('quiz-selection-screen');
const quizOptionsDiv=document.getElementById('quiz-options');
const quizScreen=document.getElementById('quiz-screen');
const questionCounter=document.getElementById('question-counter');
const timerEl=document.getElementById('timer');
const questionText=document.getElementById('question-text');
const optionsList=document.getElementById('options-list');
const feedbackMessage=document.getElementById('feedback-message');
const nextBtn=document.getElementById('next-btn');
const resultsScreen=document.getElementById('results-screen');
const greeting=document.getElementById('greeting');
const finalScoreEl=document.getElementById('final-score');
const restartBtn=document.getElementById('restart-btn');

let currentUser='', userType='', selectedQuiz='', currentQuestionIndex=0, score=0, timer, timeLeft=300;
let currentQuizData = [];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


const quizDataSets={
  school:{
    Physics:[
      {question:"What is the unit of electric resistance?",options:["Volt","Ampere","Ohm","Watt"],answer:"Ohm"},
      {question:"The law that relates voltage, current, and resistance is known as:",options:["Newton's Law","Faraday's Law","Ohm's Law","Hooke's Law"],answer:"Ohm's Law"},
      {question:"Which type of mirror is used as a rear-view mirror in vehicles?",options:["Plane","Concave","Cylindrical","Convex"],answer:"Convex"},
      {question:"The process by which heat is transmitted through a solid without any movement of the medium's particles is:",options:["Convection","Radiation","Conduction","Refraction"],answer:"Conduction"},
      {question:"The SI unit of power is:",options:["Joule","Newton","Watt","Pascal"],answer:"Watt"},
      {question:"Which color of light deviates the least when passing through a prism?",options:["Violet","Blue","Green","Red"],answer:"Red"},
      {question:"The phenomenon of light responsible for the twinkling of stars is:",options:["Reflection","Refraction","Dispersion","Scattering"],answer:"Refraction"},
      {question:"Acceleration due to gravity on Earth is approximately:",options:["$9.8 \\text{m/s}^2$","$10 \\text{m/s}$","$6.67 \\text{m/s}^2$","$1 \\text{m/s}^2$"],answer:"$9.8 \\text{m/s}^2$"},
      {question:"Sound waves travel fastest in:",options:["Air","Vacuum","Water","Steel"],answer:"Steel"},
      {question:"What is the formula for kinetic energy?",options:["$mgh$","$\\frac{1}{2}mv^2$","$V/R$","$IR$"],answer:"$\\frac{1}{2}mv^2$"},
      {question:"Magnifying glasses use which type of lens?",options:["Concave","Cylindrical","Plano-concave","Convex"],answer:"Convex"},
      {question:"A magnet has how many poles?",options:["One","Two","Three","Four"],answer:"Two"},
      {question:"Which instrument is used to measure atmospheric pressure?",options:["Ammeter","Thermometer","Barometer","Voltmeter"],answer:"Barometer"},
      {question:"Work done is zero if the force and displacement are:",options:["Parallel","Perpendicular","In the same direction","Zero"],answer:"Perpendicular"},
      {question:"Fuses are rated in:",options:["Volts","Ohms","Amperes","Joules"],answer:"Amperes"},
    ],
    Chemistry:[
      {question:"What is the chemical symbol for table salt?",options:["$\\text{H}_2\\text{O}$","$\\text{NaCl}$","$\\text{KCl}$","$\\text{HCl}$"],answer:"$\\text{NaCl}$"},
      {question:"Which element is the most abundant in the Earth's crust?",options:["Iron","Silicon","Oxygen","Aluminum"],answer:"Oxygen"},
      {question:"The process of conversion of a solid directly into a gas is called:",options:["Evaporation","Condensation","Sublimation","Deposition"],answer:"Sublimation"},
      {question:"An atom's atomic number is determined by the number of:",options:["Neutrons","Protons","Electrons","Nucleons"],answer:"Protons"},
      {question:"What is the main component of natural gas?",options:["Propane","Butane","Ethane","Methane"],answer:"Methane"},
      {question:"Acids turn blue litmus paper:",options:["Green","Red","Yellow","They have no effect"],answer:"Red"},
      {question:"Which gas is produced when metals react with acids?",options:["Oxygen","Nitrogen","Hydrogen","Carbon Dioxide"],answer:"Hydrogen"},
      {question:"The outermost shell of an atom is called the:",options:["Valence Shell","K-shell","Core","Proton Shell"],answer:"Valence Shell"},
      {question:"What $\\text{pH}$ value indicates a strong base?",options:["1","7","13","4"],answer:"13"},
      {question:"The chemical formula for water is:",options:["$\\text{HO}$","$\\text{H}_3\\text{O}$","$\\text{H}_2\\text{O}$","$\\text{OH}$"],answer:"$\\text{H}_2\\text{O}$"},
      {question:"Rusting is an example of:",options:["Reduction","Oxidation","Neutralization","Displacement"],answer:"Oxidation"},
      {question:"What noble gas is used in bright advertising signs?",options:["Helium","Argon","Neon","Xenon"],answer:"Neon"},
      {question:"Allotropes of Carbon include diamond and:",options:["Bronze","Glass","Graphite","Silicon"],answer:"Graphite"},
      {question:"Detergents are generally:",options:["Strong Acids","Weak Acids","Strong Bases","Neutral Compounds"],answer:"Strong Bases"},
      {question:"Isotopes of an element have the same number of:",options:["Neutrons","Electrons","Protons","Nucleons"],answer:"Protons"},
    ],
    Maths:[
      {question:"What is the sum of interior angles of a quadrilateral?",options:["$180^\\circ$","$360^\\circ$","$540^\\circ$","$720^\\circ$"],answer:"$360^\\circ$"},
      {question:"The value of $\\sqrt{144}$ is:",options:["10","12","14","11"],answer:"12"},
      {question:"If $2x - 5 = 15$, what is the value of $x$?",options:["5","10","15","20"],answer:"10"},
      {question:"What is the probability of rolling a 3 on a standard six-sided die?",options:["$1/6$","$1/3$","$1/2$","$1/5$"],answer:"$1/6$"},
      {question:"What is the area of a circle with radius $r$?",options:["$2\\pi r$","$\\pi r^2$","$\\pi d$","$l \\times w$"],answer:"$\\pi r^2$"},
      {question:"The reciprocal of $0.25$ is:",options:["2","4","5","2.5"],answer:"4"},
      {question:"How many prime numbers are between 1 and 10 (inclusive)?",options:["3","4","5","6"],answer:"4"},
      {question:"The set of all possible outcomes of an experiment is called the:",options:["Event","Sample Space","Intersection","Union"],answer:"Sample Space"},
      {question:"The least common multiple (LCM) of 4 and 6 is:",options:["12","24","6","2"],answer:"12"},
      {question:"A triangle with all sides equal is called:",options:["Scalene","Isosceles","Right-angled","Equilateral"],answer:"Equilateral"},
      {question:"The formula for simple interest is:",options:["$P(1+rt)$","$Prt$","$A=P(1+r)^t$","$C \\times \\text{Rate}$"],answer:"$Prt$"},
      {question:"If the ratio of two numbers is 3:4 and their sum is 21, the numbers are:",options:["9 and 12","10 and 11","6 and 15","14 and 7"],answer:"9 and 12"},
      {question:"The largest chord of a circle is called the:",options:["Radius","Tangent","Diameter","Arc"],answer:"Diameter"},
      {question:"Calculate $3^4$.",options:["9","12","64","81"],answer:"81"},
      {question:"If a jacket is priced at $\$100$ and sold at a $20\\%$ discount, the sale price is:",options:["$\$80$","$\$70$","$\$90$","$\$60$"],answer:"$\$80$"},
    ],
  },
  college:{
    Frontend:[
      {question:"Which CSS property is used for making an element float horizontally?",options:["position","display","float","align-items"],answer:"float"},
      {question:"In JavaScript, what does the $\\text{===}$ operator check?",options:["Equality of value only","Equality of type only","Equality of value and type","Assignment"],answer:"Equality of value and type"},
      {question:"Which HTML tag is used to define the internal style sheet?",options:["`<script>`","`<style>`","`<css>`","`<link>`"],answer:"`<style>`"},
      {question:"What is the purpose of $\\text{useState}$ in React?",options:["To perform side effects","To manage component lifecycle","To add state to functional components","To handle component routing"],answer:"To add state to functional components"},
      {question:"What does CORS stand for?",options:["Cross-Origin Resource Sharing","Cascading Order Rules System","Client-Output Rendering Standard","Core Object Request Service"],answer:"Cross-Origin Resource Sharing"},
      {question:"The default flex-direction for a flex container is:",options:["column","row","column-reverse","row-reverse"],answer:"row"},
      {question:"Which method is used to prevent the default action of an event in JavaScript?",options:["`stopEvent()`","`preventDefault()`","`disableEvent()`","`haltDefault()`"],answer:"`preventDefault()`"},
      {question:"In CSS, which measurement unit is relative to the font-size of the element?",options:["px","vh","em","rem"],answer:"em"},
      {question:"What is Babel primarily used for in modern web development?",options:["Bundling modules","Minifying CSS","Transpiling ES6+ to older JS","Server-side rendering"],answer:"Transpiling ES6+ to older JS"},
      {question:"Which HTML5 element is used to specify a self-contained content?",options:["`<section>`","`<article>`","`<aside>`","`<header>`"],answer:"`<article>`"},
      {question:"The concept of Virtual DOM is key to which framework/library?",options:["Angular","Vue","jQuery","React"],answer:"React"},
      {question:"What is the maximum number of times a `while` loop can iterate?",options:["100","1000","Infinite","Limited by memory"],answer:"Infinite"},
      {question:"Which selector is used to select elements with a specific class in CSS?",options:["`#`",".","`*`","::"],answer:"."},
      {question:"What is the standard port for $\\text{HTTPS}$ traffic?",options:["80","21","443","22"],answer:"443"},
      {question:"In JavaScript, which object is the highest in the prototype chain?",options:["Object","Function","Window","null"],answer:"Object"},
    ],
    MERN:[
      {question:"Mongoose is primarily used to interact with which MERN component?",options:["Express","React","Node.js","MongoDB"],answer:"MongoDB"},
      {question:"What is the main role of **Express.js** in the MERN stack?",options:["Building the UI","Data modeling","Creating the $\\text{REST}$ API server","State management"],answer:"Creating the $\\text{REST}$ API server"},
      {question:"Which **Node.js** module is commonly used for handling file uploads?",options:["`fs`","`http`","`multer`","`path`"],answer:"`multer`"},
      {question:"In **React**, how do you prevent prop drilling without a global state manager?",options:["Using Context API","Using local state only","Using Redux only","Using custom CSS"],answer:"Using Context API"},
      {question:"A **MongoDB** 'collection' is analogous to what in a relational database?",options:["Row","Column","Table","Schema"],answer:"Table"},
      {question:"What are **React hooks**?",options:["Functions that let you use state and other React features in class components.","Functions that let you use state and other React features in functional components.","A new type of router in React.","Pre-built components provided by React."],answer:"Functions that let you use state and other React features in functional components."},
      {question:"What does the `next()` function do in Express.js middleware?",options:["Ends the request-response cycle.","Redirects the user to the next page.","Passes control to the next middleware function.","Starts a new $\\text{HTTP}$ connection."],answer:"Passes control to the next middleware function."},
      {question:"Which command initializes a new Node.js project?",options:["`npm install`","`npm start`","`npm init`","`node start`"],answer:"`npm init`"},
      {question:"What is a **schema** in Mongoose?",options:["The actual data stored in the database.","A document that describes the structure of data for a collection.","A connection string for MongoDB.","The query language used by MongoDB."],answer:"A document that describes the structure of data for a collection."},
      {question:"Which $\\text{HTTP}$ method is typically used to retrieve data in a $\\text{REST}$ API?",options:["POST","PUT","DELETE","GET"],answer:"GET"},
      {question:"In React, state updates are:",options:["Synchronous","Asynchronous","Instantaneous","Immutable"],answer:"Asynchronous"},
      {question:"Which part of the MERN stack is responsible for the persistent data storage?",options:["React","Express.js","Node.js","MongoDB"],answer:"MongoDB"},
      {question:"What is $\\text{JWT}$ primarily used for in MERN security?",options:["Hashing passwords","API documentation","User authentication and authorization","Database encryption"],answer:"User authentication and authorization"},
      {question:"Which type of join is $\\text{NOT}$ directly supported by MongoDB?",options:["Lookup","Outer Join","Inner Join","Aggregation Pipelining"],answer:"Outer Join"},
      {question:"What is the default port for an Express server?",options:["3000","5000","8080","3306"],answer:"3000"},
    ],
    DSA:[
      {question:"Which Data Structure uses the $\\text{LIFO}$ (Last-In, First-Out) principle?",options:["Queue","Linked List","Stack","Heap"],answer:"Stack"},
      {question:"The time complexity of inserting a node at the beginning of a singly linked list is:",options:["$O(n)$","$O(n^2)$","$O(1)$","$O(\\log n)$"],answer:"$O(1)$"},
      {question:"Which algorithm is used to find the shortest path in a weighted graph?",options:["BFS","DFS","Dijkstra's Algorithm","Prim's Algorithm"],answer:"Dijkstra's Algorithm"},
      {question:"A complete binary tree is a special type of:",options:["Trie","Hash Table","AVL Tree","Heap"],answer:"Heap"},
      {question:"What is the worst-case time complexity of Quick Sort?",options:["$O(n \\log n)$","$O(n)$","$O(n^2)$","$O(1)$"],answer:"$O(n^2)$"},
      {question:"Hashing is primarily used for:",options:["Sorting data","Searching data","Encrypting data","Graph traversal"],answer:"Searching data"},
      {question:"Which tree traversal visits the root node last?",options:["Inorder","Preorder","Postorder","Level-order"],answer:"Postorder"},
      {question:"In dynamic programming, the optimal solution for a problem is built using optimal solutions of its subproblems. This is the principle of:",options:["Memoization","Divide and Conquer","Optimal Substructure","Greedy Approach"],answer:"Optimal Substructure"},
      {question:"A data structure that allows insertion and deletion from both ends is called a:",options:["Stack","Queue","Deque","Circular Queue"],answer:"Deque"},
      {question:"Which sorting algorithm requires the minimum amount of extra memory space (in-place)?",options:["Merge Sort","Quick Sort","Heap Sort","Insertion Sort"],answer:"Insertion Sort"},
      {question:"The process of wrapping data and the methods that operate on the data into a single unit is called:",options:["Inheritance","Polymorphism","Abstraction","Encapsulation"],answer:"Encapsulation"},
      {question:"A graph with no cycles is called a:",options:["Directed Graph","Complete Graph","Tree","Bipartite Graph"],answer:"Tree"},
      {question:"Collision in a Hash Table can be handled using:",options:["Binary Search","Linear Probing","Trie Structure","B-Trees"],answer:"Linear Probing"},
      {question:"The running time of a recursive function is typically analyzed using:",options:["Master Theorem","Amortized Analysis","Big O Notation","Space Complexity"],answer:"Master Theorem"},
      {question:"What is a leaf node in a tree?",options:["A node with no parent","A node with a single child","A node with two children","A node with no children"],answer:"A node with no children"},
    ],
  },
  professional:{
    Developer:[
      {question:"In a **Microservices** architecture, what is the purpose of a Service Mesh (e.g., Istio)?",options:["Centralized logging","Handling inter-service communication and monitoring","Database connection pooling","Automated deployment"],answer:"Handling inter-service communication and monitoring"},
      {question:"What is the key benefit of **Inversion of Control (IoC)**, often implemented via Dependency Injection?",options:["Reduces boilerplate code","Increases coupling between components","Makes code harder to test","Enables synchronous execution"],answer:"Reduces boilerplate code"},
      {question:"Which $\\text{SOLID}$ principle states that software entities should be open for extension, but closed for modification?",options:["Single Responsibility Principle (SRP)","Liskov Substitution Principle (LSP)","Open/Closed Principle (OCP)","Interface Segregation Principle (ISP)"],answer:"Open/Closed Principle (OCP)"},
      {question:"What is the standard response code for a successful resource creation via a $\\text{REST}$ API (POST request)?",options:["200 OK","201 Created","202 Accepted","204 No Content"],answer:"201 Created"},
      {question:"In Git, what does the command `git rebase` do?",options:["Merges branches using a fast-forward strategy","Squashes multiple commits into one","Moves or combines a sequence of commits to a new base commit","Undoes the last commit"],answer:"Moves or combines a sequence of commits to a new base commit"},
      {question:"What is the main goal of **Test-Driven Development (TDD)**?",options:["Write all tests at the end","Ensure $100\\%$ code coverage","Write tests before the functional code","Only write integration tests"],answer:"Write tests before the functional code"},
      {question:"Which design pattern is used to define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified?",options:["Factory","Singleton","Adapter","Observer"],answer:"Observer"},
      {question:"A common database challenge in distributed systems is ensuring all components agree on the data state. This is known as:",options:["ACID Properties","Eventual Consistency","Two-Phase Commit","Idempotence"],answer:"Eventual Consistency"},
      {question:"What is the purpose of a $\\text{Dockerfile}$?",options:["To manage application dependencies","To define the steps for creating a Docker image","To run a Docker container","To secure the application"],answer:"To define the steps for creating a Docker image"},
      {question:"What term describes the intentional security practice of exposing minimal surfaces to potential attackers?",options:["Denial of Service","Least Privilege","Zero Trust","Threat Modeling"],answer:"Least Privilege"},
      {question:"Which type of software architecture uses an immutable data structure as the primary source of truth for all application state changes?",options:["Serverless","Event Sourcing","CQRS","Three-Tier"],answer:"Event Sourcing"},
      {question:"The process of converting an object into a stream of bytes for storage or transmission is called:",options:["Parsing","Serialization","Compiling","Deserialization"],answer:"Serialization"},
      {question:"In **CI/CD**, what is the final stage before production deployment?",options:["Unit Testing","Integration Testing","Staging/Pre-production Environment","Code Review"],answer:"Staging/Pre-production Environment"},
      {question:"What does **DRY** stand for in software development?",options:["Don't Repeat Yourself","Do Right Yesterday","Develop, Run, Yield","Data Retrieval Yield"],answer:"Don't Repeat Yourself"},
      {question:"The $\\text{CAP}$ Theorem primarily deals with trade-offs in which systems?",options:["Relational Databases","Distributed Databases","Messaging Queues","Caching Servers"],answer:"Distributed Databases"},
    ],
    Manager:[
      {question:"In **Scrum**, the time-boxed period during which all development work is done is called a:",options:["Sprint","Release","Iteration","Grooming"],answer:"Sprint"},
      {question:"Who is responsible for maximizing the value of the product resulting from the work of the Development Team?",options:["Scrum Master","Project Manager","Stakeholder","Product Owner"],answer:"Product Owner"},
      {question:"The primary tool used to visualize workflow, limit work in progress (WIP), and maximize efficiency in **Kanban** is the:",options:["Gantt Chart","Burn-down Chart","Kanban Board","WBS"],answer:"Kanban Board"},
      {question:"Which budgeting method starts from a 'zero base' and justifies every expenditure?",options:["Incremental Budgeting","Activity-Based Budgeting","Zero-Based Budgeting (ZBB)","Rolling Forecast"],answer:"Zero-Based Budgeting (ZBB)"},
      {question:"In project risk management, calculating the $\\text{Expected Monetary Value (EMV)}$ involves multiplying the probability of a risk by its:",options:["Impact","Frequency","Mitigation Cost","Duration"],answer:"Impact"},
      {question:"According to **Hersey-Blanchard Situational Leadership** model, the leadership style for a highly competent and highly committed employee is:",options:["Directing","Coaching","Supporting","Delegating"],answer:"Delegating"},
      {question:"Which document formally authorizes a project or a phase and documents initial requirements?",options:["Scope Statement","Work Breakdown Structure (WBS)","Project Charter","Risk Register"],answer:"Project Charter"},
      {question:"The $\\text{Critical Path Method (CPM)}$ determines the longest path through a project network diagram, which represents the project's minimum:",options:["Cost","Duration","Risk","Resources"],answer:"Duration"},
      {question:"What is the purpose of a **retrospective** in Agile?",options:["To assign tasks for the next sprint","To inspect how the last sprint went and plan improvements","To review the product increment with stakeholders","To update the product backlog"],answer:"To inspect how the last sprint went and plan improvements"},
      {question:"$\\text{Maslow's Hierarchy of Needs}$ is most relevant to which management function?",options:["Controlling","Planning","Motivating","Organizing"],answer:"Motivating"},
      {question:"What is $\\text{WBS}$ an acronym for in project management?",options:["Work By Schedule","Worst-Case Scenario","Work Breakdown Structure","Web Based System"],answer:"Work Breakdown Structure"},
      {question:"Which communication method provides the most comprehensive and timely information flow?",options:["Email","Formal Documentation","Video Conference","Face-to-Face Conversation"],answer:"Face-to-Face Conversation"},
      {question:"In negotiating, the best alternative to a negotiated agreement is known as:",options:["BATNA","ZOPA","Best Offer","Target Price"],answer:"BATNA"},
      {question:"The principle of ensuring that every activity in a project has a single person accountable for its outcome is known as:",options:["Span of Control","Unity of Command","Matrix Reporting","Delegation of Authority"],answer:"Unity of Command"},
      {question:"What is a **Stakeholder Register**?",options:["A list of all project risks","A document containing details of all people interested in the project","A financial tracking spreadsheet","The formal project approval document"],answer:"A document containing details of all people interested in the project"},
    ]
  }
};


registerBtn.addEventListener('click',()=>{
  currentUser=usernameInput.value.trim();
  userType=userTypeSelect.value;
  if(!currentUser){alert("Please enter your name!");return;}
  if(!userType){alert("Please select a user type!");return;}
  registerScreen.style.display='none';
  quizSelectionScreen.style.display='block';
  loadQuizOptions();
});

function loadQuizOptions(){
  quizOptionsDiv.innerHTML='';
  const quizzes=Object.keys(quizDataSets[userType]||{});
  quizzes.forEach(q=>{
    const btn=document.createElement('button');
    btn.textContent=q;
    btn.style.margin = '10px'; 
    btn.addEventListener('click',()=>startQuiz(q));
    quizOptionsDiv.appendChild(btn);
  });
}

function startQuiz(quizName){
  selectedQuiz=quizName;
  currentQuestionIndex=0; score=0; timeLeft=300;
  
  
  const fullData = quizDataSets[userType][selectedQuiz];
  const shuffledData = shuffleArray(fullData);
  currentQuizData = shuffledData.slice(0, 10);
  
  quizSelectionScreen.style.display='none';
  quizScreen.style.display='block';
  renderQuestion();
  startTimer();
}

function startTimer(){
  clearInterval(timer);
  timerEl.textContent=timeLeft+'s';
  timer=setInterval(()=>{
    timeLeft--; 
    timerEl.textContent=timeLeft+'s';
    if(timeLeft<=0) endQuiz();
  },1000);
}

function getCurrentQuizData(){return currentQuizData;}

function renderQuestion(){
  const data=getCurrentQuizData();
  if(currentQuestionIndex>=data.length){endQuiz();return;}
  const current=data[currentQuestionIndex];
  
  questionCounter.textContent=`Question ${currentQuestionIndex+1} of ${data.length}`;
  questionText.innerHTML=current.question;
  optionsList.innerHTML=''; 
  feedbackMessage.textContent=''; 
  nextBtn.style.display='none';
  
  
  const shuffledOptions=[...current.options].sort(()=>Math.random()-0.5);
  
  shuffledOptions.forEach(opt=>{
    const li=document.createElement('li');
    li.className='option-item'; 
    li.innerHTML=opt;
    li.addEventListener('click',()=>handleAnswer(opt,current.answer));
    optionsList.appendChild(li);
  });
}

function handleAnswer(selected,correct){
  const items=document.querySelectorAll('.option-item');
  items.forEach(item=>{
    if(item.innerHTML===correct) item.classList.add('correct');
    if(item.innerHTML===selected && selected!==correct) item.classList.add('incorrect');
    item.style.pointerEvents='none'; 
  });
  
  if(selected===correct){
    score++; 
    feedbackMessage.textContent='Correct! Excellent insight.'; 
    feedbackMessage.style.color='#28a745';
  } else {
    feedbackMessage.textContent='Incorrect! The correct answer was: '+correct; 
    feedbackMessage.style.color='#dc3545';
  }
  nextBtn.style.display='block';
}

nextBtn.addEventListener('click',()=>{
  currentQuestionIndex++; 
  renderQuestion();
});

function endQuiz(){
  clearInterval(timer);
  quizScreen.style.display='none'; 
  resultsScreen.style.display='block';
  const totalQuestions=getCurrentQuizData().length;
  
  
  let compliment='';
  if(totalQuestions > 0){
    const percentage = (score / totalQuestions) * 100;
    
    if (percentage === 100) compliment = 'PERFECT SCORE! You are a master of this topic!';
    else if (percentage >= 90) compliment = 'PHENOMENAL RESULT! Keep that knowledge sharp.';
    else if (percentage >= 70) compliment = 'GREAT JOB! Solid performance, you re on the right track.';
    else if (percentage >= 50) compliment = 'GOOD EFFORT! Review the material and give it another shot.';
    else compliment = 'KEEP TRYING! Practice makes perfect. Don\'t give up!';
  }

  greeting.textContent=`Well done, ${currentUser}! ${compliment}`;
  finalScoreEl.textContent=`${score} / ${totalQuestions}`;
}

restartBtn.addEventListener('click',()=>{
  resultsScreen.style.display='none';
  registerScreen.style.display='block';
  usernameInput.value=''; 
  userTypeSelect.value='';
  currentUser = '';
  userType = '';
  currentQuizData = []; 
  clearInterval(timer);
});