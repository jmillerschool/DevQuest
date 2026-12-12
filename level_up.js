// **************************THIS IS FOR LEVEL UP ****************************************
// set the arrJsQuestions
let arrJsQuestion;

// set 
let arrHtmlQuestion;

  
// set
let arrCssQuestion;

// Check that all three question files have loaded
// Promise waits for all three of my JSON files to finish loading BEFORE continuing 
let questionsLoaded = Promise.all([
    fetch("questions/js_questions.json").then(response => response.json()),
    fetch("questions/html_questions.json").then(response => response.json()),
    fetch("questions/css_questions.json").then(response => response.json())
])
.then(data =>
{
    // Store the JSON data in their corresponding variables
    arrJsQuestion = data[0];
    arrHtmlQuestion = data[1];
    arrCssQuestion = data[2];

    console.log("All questions loaded!");
})
.catch(error =>
{
    console.error("Error loading questions:", error);
});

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

// Variables to track quiz answers
let questionsAnswered = 0;
let correctAnswers = 0;
// Variable to hold questions answered incorrectly
let incorrectQuestionList = [];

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
    // highlight the JavaScript button
    highlightButton("#btnTopic button", "btnJavaScript");
    
    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrJsQuestion;    

    // create the var to hold results
    questionsAnswered = 0;
    correctAnswers = 0;
    incorrectQuestionList = [];

    // clear the question,answer, timer
    clearStart()
}

// function for HTML button
function htmlStart()
{
    // highlight the HTML button
    highlightButton("#btnTopic button", "btnHTML");

    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrHtmlQuestion;

    // create the var to hold results
    questionsAnswered = 0;
    correctAnswers = 0;
    incorrectQuestionList = [];

    // clear the question,answer, timer
    clearStart()
}

function cssStart()
{
    // highlight the CSS button
    highlightButton("#btnTopic button", "btnCSS");

    // clear board
    clearBoard();

    // assign current subject
    currentQuestions = arrCssQuestion;

    // create the var to hold results
    questionsAnswered = 0;
    correctAnswers = 0;      
    incorrectQuestionList = []; 

    // clear the question,answer, timer
    clearStart()
}

// connect difficulty buttons
difficultyButtons();


function difficultyButtons()
{
    // Check if the difficulty buttons exist on this page
    if (btnEasy && btnMedium && btnHard)
    {
        // when Easy is clicked, set difficulty to easy
        btnEasy.addEventListener("click", function()
        {
            currentDifficulty = "easy";

            highlightButton("#btnDifficulty button", "btnEasy");

            // start at the first question
            currentQuestion = 0;

            // clear previous quiz results and questions to review
            divQuestion.innerHTML = "";
            divAnswers.innerHTML = "";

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

            highlightButton("#btnDifficulty button", "btnMedium");

            // start at the first question
            currentQuestion = 0;

            // clear previous quiz results and questions to review
            divQuestion.innerHTML = "";
            divAnswers.innerHTML = "";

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

            highlightButton("#btnDifficulty button", "btnHard");

            // start at the first question
            currentQuestion = 0;

            // clear previous quiz results and questions to review
            divQuestion.innerHTML = "";
            divAnswers.innerHTML = "";

            // clear previous answer
            selectedAnswer = "";

            // display the hard question
            showQuestion();

            // start the timer
            startTimer();
        });
    }
}

function clearStart()
{
    // reset the question number
    currentQuestion = 0;

    // clear the selected answer
    selectedAnswer = "";

    // stop the old timer
    clearInterval(timer);

    // clear the timer display
    divTimer.textContent = "";

}

function startTimer()
{
    // stop any old timer
    clearInterval(timer);
    
    // reset timer
    timeLeft = 120;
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

    // count how many questions have been answered
    questionsAnswered++;

    // get the current question information
    let questionData = currentQuestions[currentDifficulty][currentQuestion];

    // compare selectedAnswer with correct answer
    // if correct +1 to point and correct answer count
    if (selectedAnswer == questionData.correctAnswer)
    {
        score++;
        correctAnswers++;
    }
    else
    {
        // save the question and correct answer for review
        incorrectQuestionList.push(
        {
            question: questionData.question,
            correctAnswer: questionData.answers[questionData.correctAnswer]
        });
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

        // calculate incorrect answers
        let incorrectAnswers = questionsAnswered - correctAnswers;

        divQuestion.innerHTML = "You finished!<br>Score: " + score;

       // display quiz results
        divAnswers.innerHTML =
            "<div class='quizResults'>" +
                "<h3>Quiz Results</h3>" +
                "<p>Questions Answered: " + questionsAnswered + "</p>" +
                "<p>Correct Answers: " + correctAnswers + "</p>" +
                "<p>Incorrect Answers: " + incorrectAnswers + "</p>" +
            "</div>"
        ;

        // check if there are questions to review
        if (incorrectQuestionList.length > 0)
        {
            // add a heading for the missed questions
            divAnswers.innerHTML +=
                "<div class='questionReview'>" +
                "<h3>Questions to Review</h3>"
            ;

            // loop through each question saved in the incorrectQuestionList array
            incorrectQuestionList.forEach(function(item)
            {
                // create a card for the missed question
                let reviewCard = document.createElement("div");
                reviewCard.className = "reviewCard";

                // create a paragraph for the question
                let reviewQuestion = document.createElement("p");
                reviewQuestion.className = "reviewQuestion";

                // textContent displays the question as text, not HTML
                reviewQuestion.textContent = item.question;

                // create a paragraph for the correct answer
                let reviewAnswer = document.createElement("p");
                reviewAnswer.className = "reviewAnswer";

                // textContent prevents HTML tags from being interpreted
                reviewAnswer.textContent = "Correct Answer: " + item.correctAnswer;

                // put both paragraphs inside the review card
                reviewCard.appendChild(reviewQuestion);
                reviewCard.appendChild(reviewAnswer);

                // add the completed card to the answer container
                divAnswers.appendChild(reviewCard);
            });

            // close the question review container
            divAnswers.innerHTML += "</div>";
        }
        else
        {
            // display a message if all answers were correct
            divAnswers.innerHTML +=
                "<div class='perfectScore'>" +
                    "<h3>Perfect Score!</h3>" +
                    "<p>You answered every question correctly!</p>" +
                "</div>"
            ;
        }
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

// function to keep the selected button glowing
function highlightButton(group, buttonId)
{
    // get all buttons in the group
    let buttons = document.querySelectorAll(group);

    // remove the active class from all buttons
    buttons.forEach(function(button)
    {
        button.classList.remove("active");
    });

    // add the active class to the selected button
    document.getElementById(buttonId).classList.add("active");
}