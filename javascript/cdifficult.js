const questions = [
    {
        question: "Which of the following is NOT a type of computer network?",
        options: [
            "LAN",
            "WAN",
            "MAN",
            "WLAN"
        ],
        answer: 3
    },
    {
        question: "What does URL stand for?",
        options: [
            "Universal Resource Locator",
            "Uniform Resource Locator",
            "Universal Resource Link",
            "Uniform Resource Link"
        ],
        answer: 1
    },
    {
        question: "Which of the following is an example of an input device?",
        options: [
            "Printer",
            "Monitor",
            "Keyboard",
            "Speakers"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of spreadsheet software?",
        options: [
            "To create presentations",
            "To manage databases",
            "To perform calculations and analyze data",
            "To edit images"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the def keyword in Python?",
        options: [
            "To define a variable",
            "To define a function",
            "To define a class",
            "To define a loop"
        ],
        answer: 1
    }
];


let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = '';

    if (currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        const questionElement = document.createElement('div');
        questionElement.innerHTML = `<h4 style="text-align: center;">${q.question}</h4>`; // added style to align center

        const optionContainer = document.createElement('div');
        optionContainer.className = 'option-container'; // added class for styling

        const optionRow1 = document.createElement('div');
        optionRow1.className = 'option-row'; // added class for styling

        const option1 = document.createElement('div');
        option1.className = 'option'; // added class for styling
        option1.innerHTML = `
            <input type="radio" name="option" value="0">
            ${q.options[0]}
        `;
        optionRow1.appendChild(option1);

        const option2 = document.createElement('div');
        option2.className = 'option'; // added class for styling
        option2.innerHTML = `
            <input type="radio" name="option" value="1">
            ${q.options[1]}
        `;
        optionRow1.appendChild(option2);

        optionContainer.appendChild(optionRow1);

        const optionRow2 = document.createElement('div');
        optionRow2.className = 'option-row'; // added class for styling

        const option3 = document.createElement('div');
        option3.className = 'option'; // added class for styling
        option3.innerHTML = `
            <input type="radio" name="option" value="2">
            ${q.options[2]}
        `;
        optionRow2.appendChild(option3);

        const option4 = document.createElement('div');
        option4.className = 'option'; // added class for styling
        option4.innerHTML = `
            <input type="radio" name="option" value="3">
            ${q.options[3]}
        `;
        optionRow2.appendChild(option4);

        optionContainer.appendChild(optionRow2);

        quizContainer.appendChild(questionElement);
        quizContainer.appendChild(optionContainer);

        const nextButton = document.createElement('button');
        nextButton.className = 'btn btn-primary mt-3';
        nextButton.innerText = 'Next';
        nextButton.onclick = checkAnswer;
        quizContainer.appendChild(nextButton);

        setTimeout(() => {
            if (currentQuestion < questions.length) {
                checkAnswer();
            }
        }, 15000);
    } else {
        showResult();
    }
}

function checkAnswer() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (selectedOption && parseInt(selectedOption.value) === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;
    showQuestion();
}

function showResult() {
    const resultContainer = document.getElementById('result');
    resultContainer.innerHTML = `<br><center><h2 style="padding-top: 40px;">Your Score: ${score}/${questions.length}</h2>
                                    <br><br>
                                
                                 <a href="../index.html" class="btn btn-success mt-3">Home</a></center>`;
}

showQuestion();