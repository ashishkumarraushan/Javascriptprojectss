const startBtn = document.querySelector('.start-btn');
const quizBox = document.querySelector('.quiz-box');
const nextBtn = document.querySelector('.next-btn');
const optionList = document.querySelector('.option-list');

let questionCount = 0;
let userScore = 0;

startBtn.onclick = () => {
    quizBox.classList.add('active');
    showQuestions(0);
}

function showQuestions(index) {
    const questionText = document.querySelector('.question-text');
    questionText.textContent = `${questions[index].numb}. ${questions[index].question}`;

    let optionTag = `<div class="option"><span>${questions[index].options[0]}</span></div>`
                 + `<div class="option"><span>${questions[index].options[1]}</span></div>`
                 + `<div class="option"><span>${questions[index].options[2]}</span></div>`
                 + `<div class="option"><span>${questions[index].options[3]}</span></div>`;
    
    optionList.innerHTML = optionTag;

    const options = optionList.querySelectorAll('.option');
    options.forEach(opt => {
        opt.setAttribute('onclick', 'optionSelected(this)');
    });
}

function optionSelected(answer) {
    let userAnswer = answer.textContent;
    let correctAnswer = questions[questionCount].answer;
    
    if (userAnswer == correctAnswer) {
        answer.classList.add('correct');
        userScore++;
    } else {
        answer.classList.add('incorrect');
    }
    
    // Disable all options after selection
    const allOptions = optionList.children.length;
    for (let i = 0; i < allOptions; i++) {
        optionList.children[i].classList.add('disabled');
    }
}