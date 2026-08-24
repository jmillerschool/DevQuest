// make array for questions
let arrJsQuestion = 
{
   easy:
    [
        {
            question: "What does console.log() do in JavaScript?",
            answers:
            [
                "Displays a message in the console",
                "Creates a new variable",
                "Changes the webpage background",
                "Stops the program"
            ],
            correctAnswer: 0
        },

        {
            question: "Which keyword can be used to create a variable in JavaScript?",
            answers:
            [
                "let",
                "function",
                "if",
                "return"
            ],
            correctAnswer: 0
        }
    ],
    
    medium:
    [
        {
            question: "Which method adds a new item to the end of an array?",
            answers:
            [
                "push()",
                "pop()",
                "shift()",
                "slice()"
            ],
            correctAnswer: 0
        },

        {
            question: "What does a JavaScript function return when there is no return statement?",
            answers:
            [
                "null",
                "false",
                "undefined",
                "0"
            ],
            correctAnswer: 2
        }
    ],

    hard:
    [
        {
            question: "What is a closure in JavaScript?",
            answers:
            [
                "A function that has access to variables from its outer scope",
                "A way to close the browser",
                "A method for stopping a loop",
                "A special type of array"
            ],
            correctAnswer: 0
        },

        {
            question: "Which statement correctly describes the JavaScript event loop?",
            answers:
            [
                "It allows JavaScript to handle asynchronous operations",
                "It creates new HTML elements automatically",
                "It prevents functions from being called",
                "It replaces variables with constants"
            ],
            correctAnswer: 0
        }
    ]
};

let arrHtmlQuestion = 
{
   easy:
   [
        {
            question: "What does HTML stand for?",
            answers: 
            [
                "Hyper Text Markup Language",
                "High Tech Machine Language",
                "Home Tool Markup Language",
                "Hyperlink Text Management Language"
            ],
            correctAnswer: 0
        },

        {
            question: "Which HTML tag creates the largest heading?",
            answers:
            [
                "<h1>",
                "<h6>",
                "<head>",
                "<header>"
            ],
            correctAnswer: 0
        }
    ],
    
    medium:
    [
        {
            question: "Which HTML element is used to create a hyperlink?",
            answers:
            [
                "<a>",
                "<link>",
                "<href>",
                "<url>"
            ],
            correctAnswer: 0
        },

        {
            question: "Which attribute is used to provide alternative text for an image?",
            answers:
            [
                "src",
                "href",
                "alt",
                "title"
            ],
            correctAnswer: 2
        }
    ],

    hard:
    [
        {
            question: "Which HTML element is used to contain navigation links?",
            answers:
            [
                "<nav>",
                "<navigation>",
                "<menu>",
                "<links>"
            ],
            correctAnswer: 0
        },

        {
            question: "What is the purpose of the HTML <section> element?",
            answers:
            [
                "To group related content into a section",
                "To create a navigation menu",
                "To make text bold",
                "To add JavaScript to a page"
            ],
            correctAnswer: 0
        }
    ]
};

let arrCssQuestion = 
{
   easy:
   [
        {
            question: "What does CSS stand for?",
            answers:
            [
                "Cascading Style Sheets",
                 "Computer Style Sheets",
                 "Creative Style System",
                 "Colorful Style Sheets"
            ],
            correctAnswer: 0
        },

        {
            question: "Which CSS property changes the background color of an element?",
            answers:
            [
                "background-color",
                "text-color",
                "font-color",
                "element-color"
            ],
            correctAnswer: 0
        }
    ],
    
    medium:
    [
         {
            question: "Which CSS property is used to change the space inside an element?",
            answers:
            [
                "margin",
                "padding",
                "border",
                "spacing"
            ],
            correctAnswer: 1
        },

        {
            question: "Which CSS property is used to make text larger?",
            answers:
            [
                "font-size",
                "text-size",
                "font-weight",
                "text-style"
            ],
            correctAnswer: 0
        }
    ],

    hard:
    [
        {
            question: "Which CSS layout system is designed primarily for one-dimensional layouts?",
            answers:
            [
                "Grid",
                "Flexbox",
                "Position",
                "Float"
            ],
            correctAnswer: 1
        },

        {
            question: "What does the CSS selector .card target?",
            answers:
            [
                "An element with the id card",
                "All card elements",
                "An element with the class card",
                "A <card> HTML element"
            ],
            correctAnswer: 2
        }
    ]
};

// VAR
let currentQuestion = 0;
let score = 0;
let totalXP = 0;
let selectedAnswer = "";
let timeLeft = 30;
let timesUp = false
let currentDifficulty = "easy";
let timer;
let currentQuestions;

// shortcuts
const divQuestion = document.getElementById("divQuestion");
const divAnswers = document.getElementById("divAnswers");
const divScore = document.getElementById("divScore");
const divXP = document.getElementById("divXP");
const divTimer = document.getElementById("divTimer");
const btnEasy = document.getElementById("btnEasy");
const btnMedium = document.getElementById("btnMedium");
const btnHard = document.getElementById("btnHard");

// make function for Javascript button
function jsStart()
{  
    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrJsQuestion;    

}

// function for HTML button
function htmlStart()
{
    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrHtmlQuestion;

}

function cssStart()
{
    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrCssQuestion;
       
}

// connect difficulty buttons
difficultyButtons();


function difficultyButtons()
{
    // when Easy is clicked, set difficulty to easy
    btnEasy.addEventListener("click", function()
    {
        currentDifficulty = "easy";

        // start at the first question
        currentQuestion = 0;

        // clear previous answer
        selectedAnswer = "";

        // display the easy question
        showQuestion();

        // start the timer
        startTimer();
    });

    // when Medium is clicked, set difficulty to medium
    btnMedium.addEventListener("click", function()
    {
        currentDifficulty = "medium";

        // start at the first question
        currentQuestion = 0;

        // clear previous answer
        selectedAnswer = "";

        // display the med question
        showQuestion();

        // start the timer
        startTimer();
    });

    // when Hard is clicked, set difficulty to hard
    btnHard.addEventListener("click", function()
    {
        currentDifficulty = "hard";
        
        // start at the first question
        currentQuestion = 0;

        // clear previous answer
        selectedAnswer = "";

        // display the hard question
        showQuestion();

        // start the timer
        startTimer();
    });
}

function startTimer()
{
    // stop any old timer
    clearInterval(timer);
    
    // reset timer
    timeLeft = 30;
    timesUp = false;

    // show starting time
    divTimer.textContent = "Time: " + timeLeft;

    timer = setInterval(function()
    {
        timeLeft--;

        divTimer.textContent = "Time: " + timeLeft;

        if (timeLeft <= 0)
        {
            clearInterval(timer);

            timesUp = true;

            divQuestion.innerHTML = "Time's Up!<br>Score: " + score;
            divAnswers.innerHTML = "";
            divTimer.textContent = "";
        }

    }, 1000);
}

function clearBoard()
{
    divQuestion.innerHTML = "";
    divAnswers.innerHTML = "";
    divScore.textContent = "Score: " + score;
}

function selectAnswer(event)
{
    selectedAnswer = event.target.value;
}

function submitStart()
{   
    // do not allow submit after time runs out
    if (timesUp)
    {
        return;
    }
    
    // make sure an answer was selected
    if (selectedAnswer === "")
    {
        alert("Please select an answer.");
        return;
    }
    
    // compare selectedAnswer with correct answer if correct +1 to point 
    if (selectedAnswer == currentQuestions[currentDifficulty][currentQuestion].correctAnswer)
    {
        score++;
    }

    // update score display
    divScore.textContent = "Score: " + score;

    // move to the next question
    currentQuestion++;

    // check if there are more questions
    if (currentQuestion < currentQuestions[currentDifficulty].length)
    {
        // reset selected answer
        selectedAnswer = "";

        // display next question
        showQuestion();
    }
    else
    {
        // no more questions
        clearInterval(timer);

        divQuestion.innerHTML = "You finished!<br>Score: " + score;
        divAnswers.innerHTML = "";
        divTimer.textContent = "";
    }
}

function showQuestion()
{
    // clear old question and answers
    divQuestion.innerHTML = "";
    divAnswers.innerHTML = "";

    // get the current question
    let question = currentQuestions[currentDifficulty][currentQuestion];

    // display question
    divQuestion.textContent = question.question;

    // create answer choices
    for (let i = 0; i < question.answers.length; i++)
    {
        // create radio button
        let answerRadio = document.createElement("input");

        // make it a radio button
        answerRadio.type = "radio";

        // give all answers the same name so they are grouped
        answerRadio.name = "answer";

        // give it a value to tell me what is clicked
        answerRadio.value = i;

        // listen for answer selection
        answerRadio.addEventListener("change", selectAnswer);

        // create label
        let answerLabel = document.createElement("label");

        // put answer text in label
        answerLabel.textContent = question.answers[i];

        // add radio button to label with prepend- put this element at the beginning 
        // this is to put radio buttons before text
        answerLabel.prepend(answerRadio);

        // add label to answer container
        divAnswers.appendChild(answerLabel);
    }
}