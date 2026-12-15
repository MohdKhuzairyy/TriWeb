
/* 1. QUIZ QUESTIONS */

const questions = [

    {
        category: "HTML FUNDAMENTALS",
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Hyperlink Text Management Language",
            "Hyper Transfer Markup Language"
        ],
        answer: 0,
        explanation: "HTML stands for HyperText Markup Language. It is used to create and structure content on a website."
    },

    {
        category: "HTML FUNDAMENTALS",
        question: "What does the term 'Hypertext' refer to?",
        options: [
            "Text displayed in large font sizes",
            "Text containing clickable links connecting webpages",
            "Text used only for headings",
            "Text that automatically changes colour"
        ],
        answer: 1,
        explanation: "Hypertext refers to text containing clickable links or hyperlinks that connect one webpage to another."
    },

    {
        category: "HTML FUNDAMENTALS",
        question: "Why is HTML not considered a programming language?",
        options: [
            "It cannot display images or videos",
            "It only works with JavaScript",
            "It handles structure and meaning rather than programming logic",
            "It cannot contain text"
        ],
        answer: 2,
        explanation: "HTML is a markup language that handles structure and meaning. It is declarative rather than an actual programming language."
    },

    {
        category: "HTML FUNDAMENTALS",
        question: "Which technologies commonly work alongside HTML?",
        options: [
            "Python and Java only",
            "C++ and PHP",
            "SQL and XML",
            "CSS and JavaScript"
        ],
        answer: 3,
        explanation: "HTML structures webpage content, CSS handles visual styling and layout, while JavaScript adds interactive behaviour."
    },

    {
        category: "HTML DOCUMENT STRUCTURE",
        question: "Which element is the root element of an HTML document?",
        options: [
            "<html>",
            "<head>",
            "<body>",
            "<title>"
        ],
        answer: 0,
        explanation: "The <html> element is the root element that contains all other HTML elements on the webpage."
    },

    {
        category: "HTML DOCUMENT STRUCTURE",
        question: "What is the main purpose of the <head> element?",
        options: [
            "To display the main heading",
            "To hold behind-the-scenes information such as metadata, stylesheets and scripts",
            "To display all visible webpage content",
            "To create hyperlinks"
        ],
        answer: 1,
        explanation: "The <head> element holds information about the webpage that is generally not displayed as visible page content."
    },

    {
        category: "HTML DOCUMENT STRUCTURE",
        question: "Where does the webpage title appear?",
        options: [
            "At the bottom of the webpage",
            "Inside the main paragraph",
            "In the browser tab, bookmarks and search engine results",
            "Only inside the HTML source code"
        ],
        answer: 2,
        explanation: "The <title> element is placed inside <head> and defines the webpage title shown in browser tabs, bookmarks and search engine results."
    },

    {
        category: "HTML DOCUMENT STRUCTURE",
        question: "Which element contains the visible content of a webpage?",
        options: [
            "<head>",
            "<title>",
            "<html>",
            "<body>"
        ],
        answer: 3,
        explanation: "The <body> element contains visible webpage content such as headings, paragraphs, images and links."
    },

    {
        category: "HTML ELEMENTS",
        question: "How many heading levels does HTML provide?",
        options: [
            "Six levels, from <h1> to <h6>",
            "Four levels, from <h1> to <h4>",
            "Five levels, from <h1> to <h5>",
            "Eight levels, from <h1> to <h8>"
        ],
        answer: 0,
        explanation: "HTML provides six heading levels. <h1> represents the highest-level heading, while <h6> represents the lowest."
    },

    {
        category: "HTML ELEMENTS",
        question: "Which HTML element is used to create a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<text>",
            "<paragraph>"
        ],
        answer: 1,
        explanation: "The <p> element creates paragraphs of text and helps organize written content into readable blocks."
    },

    {
        category: "HTML ELEMENTS & ATTRIBUTES",
        question: "In <p class=\"intro\">Welcome to HTML!</p>, which part is the attribute?",
        options: [
            "<p>",
            "Welcome to HTML!",
            "class",
            "intro"
        ],
        answer: 2,
        explanation: "The word class is the attribute name, while intro is its value. The <p> tag defines the paragraph element."
    },

    {
        category: "HTML IMAGES",
        question: "Which attribute specifies the location or file path of an image?",
        options: [
            "alt",
            "href",
            "class",
            "src"
        ],
        answer: 3,
        explanation: "The src attribute specifies the location or file path of the image that the browser should display."
    },

    {
        category: "HTML IMAGES",
        question: "What is the purpose of the alt attribute in an image?",
        options: [
            "To provide alternative text describing the image",
            "To change the image size",
            "To specify the image file path",
            "To add a hyperlink to the image"
        ],
        answer: 0,
        explanation: "The alt attribute provides alternative text for screen readers and displays a text alternative when an image cannot load."
    },

    {
        category: "HTML IMAGES",
        question: "Why does the <img> element not require a closing tag?",
        options: [
            "It is a heading element",
            "It is a void element",
            "It is an attribute",
            "It is a paragraph element"
        ],
        answer: 1,
        explanation: "The <img> element is a void element, meaning it does not need a closing tag."
    },

    {
        category: "HTML LISTS",
        question: "Which element creates an unordered list with bullet points?",
        options: [
            "<ol>",
            "<li>",
            "<ul>",
            "<dl>"
        ],
        answer: 2,
        explanation: "The <ul> element creates an unordered list. It is useful when the order of the items does not matter."
    },

    {
        category: "HTML LISTS",
        question: "When is an ordered list most appropriate?",
        options: [
            "When displaying unrelated information",
            "When creating image galleries",
            "When listing terms and definitions",
            "When presenting instructions or step-by-step processes"
        ],
        answer: 3,
        explanation: "The <ol> element creates an ordered list, which is useful for instructions, rankings and sequential processes."
    },

    {
        category: "HTML LISTS",
        question: "Which set correctly describes the three elements of a description list?",
        options: [
            "<dl> defines the list, <dt> defines the term, and <dd> provides its description",
            "<dl> defines the term, <dt> creates bullets, and <dd> numbers the list",
            "<dl> creates a heading, <dt> creates a paragraph, and <dd> creates a link",
            "<dl> creates an ordered list, <dt> defines an item, and <dd> creates a hyperlink"
        ],
        answer: 0,
        explanation: "<dl> defines the description list, <dt> defines the term being described, and <dd> provides its description or explanation."
    },

    {
        category: "HTML HYPERLINKS",
        question: "Which HTML element creates a clickable hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1,
        explanation: "The <a> element, also known as the anchor element, creates clickable hyperlinks."
    },

    {
        category: "HTML HYPERLINKS",
        question: "In <a href=\"index.html\">Home</a>, what does the href attribute specify?",
        options: [
            "The colour of the hyperlink",
            "The text displayed on the webpage",
            "The destination URL of the hyperlink",
            "The font size of the link"
        ],
        answer: 2,
        explanation: "The href attribute specifies the destination URL. The text between the opening and closing <a> tags becomes the clickable link."
    }

];


/* 2. DOM ELEMENTS */

const introSection = document.getElementById("quiz-intro");
const quizSection = document.getElementById("quiz-content");
const resultsSection = document.getElementById("quiz-results");
const reviewSection = document.getElementById("answer-review");

const startButton = document.getElementById("start-quiz");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const reviewButton = document.getElementById("review-btn");
const retakeButton = document.getElementById("retake-btn");
const reviewRetakeButton = document.getElementById("review-retake-btn");

const questionCounter = document.getElementById("question-counter");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");

const questionCategory = document.getElementById("question-category");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");

const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const scoreDisplay = document.getElementById("score-display");
const percentageDisplay = document.getElementById("percentage-display");

const reviewContainer = document.getElementById("review-container");


/* 3. QUIZ VARIABLES */

let currentQuestion = 0;

let userAnswers = new Array(questions.length).fill(null);

const TOTAL_QUESTIONS = questions.length;


/* 4. START QUIZ */

startButton.addEventListener("click", () => {

    introSection.hidden = true;
    quizSection.hidden = false;

    displayQuestion();

});


/* 5. DISPLAY QUESTION */

function displayQuestion() {

    const question = questions[currentQuestion];

    // Question information
    questionCategory.textContent = question.category;
    questionText.textContent = question.question;

    // Question counter
    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${TOTAL_QUESTIONS}`;

    // Progress percentage
    const answeredCount = userAnswers.filter(
        answer => answer !== null
    ).length;

    const progress = Math.round(
        (answeredCount / TOTAL_QUESTIONS) * 100
    );

    progressPercentage.textContent =
        `${progress}% Completed`;

    progressFill.style.width = `${progress}%`;


    // Generate answer options
    answerOptions.innerHTML = "";

    question.options.forEach((option, index) => {

        const optionButton = document.createElement("button");

        optionButton.type = "button";
        optionButton.className = "answer-option";

        optionButton.setAttribute("aria-pressed", "false");

        // Option letter
        const optionLetter = document.createElement("span");

        optionLetter.className = "option-letter";

        optionLetter.textContent =
            String.fromCharCode(65 + index);

        // Option text
        const optionText = document.createElement("span");

        optionText.textContent = option;

        optionButton.appendChild(optionLetter);
        optionButton.appendChild(optionText);


        // Restore previously selected answer
        if (userAnswers[currentQuestion] === index) {

            optionButton.classList.add("selected");

            optionButton.setAttribute("aria-pressed", "true");

        }


        // Select answer
        optionButton.addEventListener("click", () => {

            selectAnswer(index);

        });

        answerOptions.appendChild(optionButton);

    });


    // Navigation buttons
    previousButton.disabled = currentQuestion === 0;

    nextButton.disabled =
        userAnswers[currentQuestion] === null;

    if (currentQuestion === TOTAL_QUESTIONS - 1) {

        nextButton.textContent = "Submit Quiz ✓";

    } else {

        nextButton.textContent = "Next →";

    }

}


/* 6. SELECT ANSWER */

function selectAnswer(selectedIndex) {

    userAnswers[currentQuestion] = selectedIndex;

    // Update selected appearance
    const options = document.querySelectorAll(".answer-option");

    options.forEach((option, index) => {

        const isSelected = index === selectedIndex;

        option.classList.toggle("selected", isSelected);

        option.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });

    // Enable navigation
    nextButton.disabled = false;

    // Update progress
    const answeredCount = userAnswers.filter(
        answer => answer !== null
    ).length;

    const progress = Math.round(
        (answeredCount / TOTAL_QUESTIONS) * 100
    );

    progressPercentage.textContent =
        `${progress}% Completed`;

    progressFill.style.width = `${progress}%`;

}


/* 7. NEXT QUESTION */

nextButton.addEventListener("click", () => {

    // Prevent unanswered questions
    if (userAnswers[currentQuestion] === null) {
        return;
    }

    // Submit on final question
    if (currentQuestion === TOTAL_QUESTIONS - 1) {

        submitQuiz();

        return;

    }

    currentQuestion++;

    displayQuestion();

});


/* 8. PREVIOUS QUESTION */

previousButton.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

    }

});


/* 9. SUBMIT QUIZ */

function submitQuiz() {

    const score = userAnswers.reduce(
        (total, answer, index) => {

            return total +
                (answer === questions[index].answer ? 1 : 0);

        },
        0
    );

    const percentage = Math.round(
        (score / TOTAL_QUESTIONS) * 100
    );

    displayResults(score, percentage);

}


/* 10. DISPLAY RESULTS */

function displayResults(score, percentage) {

    // Hide quiz
    quizSection.hidden = true;

    // Show results
    resultsSection.hidden = false;

    // Display score
    scoreDisplay.textContent =
        `${score} / ${TOTAL_QUESTIONS}`;

    percentageDisplay.textContent =
        `${percentage}%`;


    // Performance feedback
    if (percentage >= 90) {

        resultIcon.textContent = "🏆";
        resultTitle.textContent = "Outstanding!";
        resultMessage.textContent =
            "Amazing work! You've demonstrated an excellent understanding of HTML.";

    } else if (percentage >= 75) {

        resultIcon.textContent = "🎉";
        resultTitle.textContent = "Great Job!";
        resultMessage.textContent =
            "Well done! You have a strong understanding of HTML fundamentals.";

    } else if (percentage >= 50) {

        resultIcon.textContent = "👏";
        resultTitle.textContent = "Good Effort!";
        resultMessage.textContent =
            "You're getting there! Review the explanations to strengthen your knowledge.";

    } else {

        resultIcon.textContent = "📚";
        resultTitle.textContent = "Keep Learning!";
        resultMessage.textContent =
            "Don't give up! Revisit the HTML lesson and try the quiz again.";

    }

}


/* 11. REVIEW ANSWERS */

reviewButton.addEventListener("click", () => {

    resultsSection.hidden = true;
    reviewSection.hidden = false;

    displayReview();

});


function displayReview() {

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const userAnswer = userAnswers[index];

        const isCorrect =
            userAnswer === question.answer;

        const reviewItem = document.createElement("div");

        reviewItem.className = "review-item";


        // Question number and category
        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${question.question}`;


        // Category
        const category = document.createElement("p");

        category.textContent = question.category;


        // User answer
        const selectedAnswer = document.createElement("p");

        selectedAnswer.className = isCorrect
            ? "correct-answer"
            : "incorrect-answer";

        selectedAnswer.textContent =
            `Your Answer: ${
                userAnswer === null
                    ? "Not answered"
                    : question.options[userAnswer]
            }`;


        // Correct answer
        const correctAnswer = document.createElement("p");

        correctAnswer.className = "correct-answer";

        correctAnswer.textContent =
            `Correct Answer: ${question.options[question.answer]}`;


        // Explanation
        const explanation = document.createElement("p");

        explanation.className = "explanation";

        explanation.textContent =
            `Explanation: ${question.explanation}`;


        // Assemble review card
        reviewItem.appendChild(heading);
        reviewItem.appendChild(category);
        reviewItem.appendChild(selectedAnswer);

        if (!isCorrect) {

            reviewItem.appendChild(correctAnswer);

        }

        reviewItem.appendChild(explanation);

        reviewContainer.appendChild(reviewItem);

    });

}


/* 12. RETAKE QUIZ */

function restartQuiz() {

    // Reset question position
    currentQuestion = 0;

    // Clear all answers
    userAnswers = new Array(TOTAL_QUESTIONS).fill(null);

    // Reset progress
    progressFill.style.width = "0%";

    progressPercentage.textContent = "0% Completed";

    // Hide other sections
    resultsSection.hidden = true;
    reviewSection.hidden = true;

    // Return to introduction
    introSection.hidden = false;

}


// Retake from results
retakeButton.addEventListener("click", restartQuiz);


// Retake from answer review
reviewRetakeButton.addEventListener("click", restartQuiz);
