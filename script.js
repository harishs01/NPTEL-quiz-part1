const questions = [
  {
    question: "The Global Goals were adopted by all United Nations member states in ___ as a universal call to action to end poverty, protect the planet and ensure that all people enjoy peace and prosperity by ___.",
    options: ["2025, 2080", "2020, 2060", "2012, 2050", "2015, 2030"],
    answer: "2015, 2030"
  },
  {
    question: "Which of the following is true?",
    options: ["The SDGs are a bold commitment to solely increase the GDP of India", "Dealing with climate change has no impact on gender equality", "Success in one SDG affects success of the others", "Only 14 out of the 17 SDGs are interconnected"],
    answer: "Success in one SDG affects success of the others"
  },
  {
    question: "In June 1992, at the Earth Summit in Rio de Janeiro, Brazil, more than 178 countries adopted ___.",
    options: ["Agenda 21", "Millennium Development Goals", "Agenda 51", "Sustainable Development Goals"],
    answer: "Agenda 21"
  },
  {
    question: "Brundtland Report was released in 1987 by the WCED. WCED stands for ___.",
    options: ["World Commission on Environment Degradation", "World Commission on Environment and Development", "World Committee on Environmental Depletion", "World Commission on Earth Development"],
    answer: "World Commission on Environment and Development"
  },
  {
    question: "Extreme poverty means living on less than ___ a day.",
    options: ["$1.25", "$4.25", "$10.25", "$100.25"],
    answer: "$1.25"
  },
  {
    question: "____________ poverty measures reveal who is poor and how they are poor.",
    options: ["Unidimensional", "Bidirectional", "Multidimensional", "Multidirectional"],
    answer: "Multidimensional"
  },
  {
    question: "SDG 2 aims to end all forms of ___ by 2030.",
    options: ["crime", "hunger and malnutrition", "pollution", "drought"],
    answer: "hunger and malnutrition"
  },
  {
    question: "Which of the following is not one of the indicators of the Global Hunger Index?",
    options: ["prevalence of wasting and stunting in children under 5 years", "under 5 child mortality rate", "proportion of undernourished in the population", "proportion of obese people in the population"],
    answer: "proportion of obese people in the population"
  },
  {
    question: "As per Ministry of Housing and Urban Affairs, 135 litre per capita per day (lpcd) has been suggested as the benchmark for urban water supply. For rural areas, a minimum service delivery of 55 lpcd has been fixed under ___.",
    options: ["Jal Jeevan Mission", "Jal Shakti Mission", "Jal Protection Mission", "Jal Janta Mission"],
    answer: "Jal Jeevan Mission"
  },
  {
    question: "Forests cover about ___ percent of the Earth’s surface.",
    options: ["5", "85", "30", "50"],
    answer: "30"
  },
  {
    question: "Which of the following is a characteristic of ESD as described in the framework?",
    options: ["It is not locally relevant", "It promotes learning only for children", "It is interdisciplinary", "It uses only two pedagogical techniques"],
    answer: "It is interdisciplinary"
  },
  {
    question: "The Declaration on the Right to Development (1986) established that everyone is entitled to participate in and enjoy:",
    options: ["only economic and social development", "economic, political, psychological and communist development", "economic, social, cultural and political development", "only cultural development"],
    answer: "economic, social, cultural and political development"
  },
  {
    question: "Text based methods for assessing ESD programs can be improved by using ___.",
    options: ["interpretive methodologies", "strict curriculum", "only quantitative techniques", "only qualitative methods"],
    answer: "interpretive methodologies"
  },
  {
    question: "SDGs are for the following except ___.",
    options: ["people", "practice", "planet", "partnership"],
    answer: "practice"
  },
  {
    question: "Policies like employment and labor rights, care and family leaves, and financial regulation are often called the ___ policies.",
    options: ["post-regulation", "self-care", "forceful", "pre-distributive"],
    answer: "pre-distributive"
  },
  {
    question: "Which of the following is involved in the development of the HRE indicator framework to measure progress on national implementation of human rights education?",
    options: ["Danish Institute of Human Rights", "The Office of the High Commissioner for Human Rights", "Both A and B", "Neither A nor B"],
    answer: "Both A and B"
  },
  {
    question: "___ plays a role in peace education.",
    options: ["schools", "parents", "community", "all the given"],
    answer: "all the given"
  },
  {
    question: "The enterprise of education at its most profound level is ___.",
    options: ["discriminatory", "selective", "restricted", "transformative"],
    answer: "transformative"
  },
  {
    question: "UNESCO’s World in 2030 survey revealed that respondents see ___ as one of the top global challenges.",
    options: ["climate change", "hunger", "unemployment", "mental health"],
    answer: "climate change"
  },
  {
    question: "Education for sustainable development and peace develops people’s skills to take actions that improve our quality of life ___.",
    options: ["only now", "only for the future", "for now and for the future", "only for the past"],
    answer: "for now and for the future"
  },
  {
    question: "Global citizenship is a belief that individuals are members of ___ networks.",
    options: ["multiple", "diverse", "local and non-local", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "A global citizen ___.",
    options: ["is not aware of the wider world", "is confused about their place in the world", "takes an active role in their community", "do not care much about the planet"],
    answer: "takes an active role in their community"
  },
  {
    question: "Global citizenship education is based on ___ domains of learning.",
    options: ["three", "two", "four", "seven"],
    answer: "three"
  },
  {
    question: "___ is UNESCO’s first Category 1 education-related institute in the Asia-Pacific region.",
    options: ["MGEIN", "MGIER", "MGIEP", "MGOEL"],
    answer: "MGIEP"
  },
  {
    question: "SDG target 4.7 rearticulates a ____ agenda for education.",
    options: ["regional", "behavioral", "political", "humanistic"],
    answer: "humanistic"
  },
  {
    question: "SEL stands for________.",
    options: ["Sustainable education and learning", "Social and environmental learning", "Social and emotional learning", "Sustainable and economic learning"],
    answer: "Social and emotional learning"
  },
  {
    question: "Which of the following is a role taken by a teacher in education for sustainable development?",
    options: ["facilitator", "guide", "role model", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "Target ___ calls for strengthening efforts to protect and safeguard the world’s cultural and natural heritage.",
    options: ["9.5", "1.5", "2.3", "11.4"],
    answer: "11.4"
  },
  {
    question: "The UNESCO International Centre for Technical and Vocational Education and Training enables ___ in member states.",
    options: ["green TVET", "blue TVET", "orange TVET", "white TVET"],
    answer: "green TVET"
  },
  {
    question: "Which of the following statements is not true?",
    options: ["green jobs contribute to preserving environmental quality", "green jobs ensure workers’ rights", "green jobs are only found in the agriculture sector", "green jobs must be accessible to all"],
    answer: "green jobs are only found in the agriculture sector"
  },
  {
    question: "GESO stands for ___.",
    options: ["Green Education for Sustainable Occupation", "Green Enhanced Sustainable Occupation", "Green Enhanced Skills Occupation", "None of the above"],
    answer: "Green Enhanced Skills Occupation"
  },
  {
    question: "The classification of occupations into GIDO, GESO and GNEO is given by US National Center for ___.",
    options: ["GNET", "ANET", "INET", "ONET"],
    answer: "ONET"
  },
  {
    question: "The International Framework for Greening TVET consists of the following tiers, except ___.",
    options: ["Breaking TVET institutions", "Transforming TVET institutions", "Formulating National Policies", "Forming International Alliance"],
    answer: "Breaking TVET institutions"
  },
  {
    question: "Energy, water and waste management comes under the ___ dimension of Greening TVET.",
    options: ["Green research", "Green culture", "Green teaching", "Green campus"],
    answer: "Green campus"
  },
  {
    question: "Industry-institute interaction is an indicator of ___.",
    options: ["green house", "green teaching", "green campus", "green curriculum"],
    answer: "green curriculum"
  },
  {
    question: "Sustainable entrepreneurship includes ___.",
    options: ["social entrepreneurship", "eco-preneurship", "intra-preneurship", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "ESD requires ___ learning methods.",
    options: ["participatory", "passive", "rigid", "static"],
    answer: "participatory"
  },
  {
    question: "Which of the following is a transversal competency?",
    options: ["creativity", "empathy", "systems thinking", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "___________ is the ability to create good relationships and adapt to different social situations.",
    options: ["emotional fitness", "mental health", "social health", "physical health"],
    answer: "social health"
  },
  {
    question: "Sustainable health is ___.",
    options: ["a curative approach", "only about the body", "a balance of mind, body and spirit", "only about mental health"],
    answer: "a balance of mind, body and spirit"
  },
  {
    question: "Siddha comes under the ___.",
    options: ["public health sector", "voluntary health agencies", "indigenous system of medicine", "private health sector"],
    answer: "indigenous system of medicine"
  },
  {
    question: "Which of the following is not a problem of healthcare infrastructure in India?",
    options: ["shortage of staff", "skewed favor to urban areas", "no proper regulatory mechanism", "standard procedures in all regions"],
    answer: "standard procedures in all regions"
  },
  {
    question: "Which of the following is a health system building block as suggested by WHO?",
    options: ["Economic growth", "Access to public transport", "Politics", "Service delivery"],
    answer: "Service delivery"
  },
  {
    question: "An ecologically sustainable approach broadens the definition of ___.",
    options: ["objective", "outcome", "cost", "value"],
    answer: "value"
  },
  {
    question: "A ______________ is an environment in which data of medical interest can be stored and made easily available.",
    options: ["health repository", "health bank", "health bag", "health grid"],
    answer: "health grid"
  },
  {
    question: "The POSHAN Abhiyan in India aims to improve nutritional outcomes for _____________.",
    options: ["children", "lactating mothers", "pregnant women", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "Sus-QI stands for ____________.",
    options: ["Sustainable quality improvement", "Sustainable quality improvisation", "Sustainable quantity improvement", "Sustainable quantity improvisation"],
    answer: "Sustainable quality improvement"
  },
  {
    question: "Which of the following is not a stage of Sus-QI?",
    options: ["set goals", "measure impacts", "design the improvement effort", "ignore the system"],
    answer: "ignore the system"
  },
  {
    question: "Food insecurity is measured on the ___.",
    options: ["FIES", "FAIS", "FIET", "FAIR"],
    answer: "FIES"
  },
  {
    question: "The UN lists ___ levels of food security for any given country.",
    options: ["5", "4", "3", "2"],
    answer: "5"
  },
  {
    question: "Poor infrastructure can cause hunger in a country.",
    options: ["True", "False"],
    answer: "True"
  },
  {
    question: "In high income countries, hunger is mainly caused due to poverty that results from ___.",
    options: ["low GDP of the country", "lack of access to food", "poor public transport infrastructure", "lack of jobs"],
    answer: "lack of jobs"
  },
  {
    question: "Which of the following is true about hunger?",
    options: ["It is a cause of war", "It is an effect of war", "It is both a cause and effect of war", "It is neither a cause nor an effect of war"],
    answer: "It is both a cause and effect of war"
  },
  {
    question: "___ are most vulnerable to the harmful effects of hidden hunger.",
    options: ["adults", "infants", "adolescents", "elderly"],
    answer: "infants"
  },
  {
    question: "Desertification is typically a result of ___.",
    options: ["drought", "deforestation", "inappropriate agriculture", "all of the given"],
    answer: "all of the given"
  },
  {
    question: "Which of the following is a key initiative in India for the problem of hunger?",
    options: ["One Nation, One Plate", "One Nation, One Hunger", "One Nation, No Ration Card", "One Nation, One Ration Card"],
    answer: "One Nation, One Ration Card"
  },
  {
    question: "In the past, MGNREGA has ___.",
    options: ["decreased rural wages", "increased gender wage gaps", "enabled poor access to food", "reduced distress migration from rural areas"],
    answer: "reduced distress migration from rural areas"
  },
  {
    question: "Wheat productivity can suffer if ___.",
    options: ["temperature rises", "temperature does not change", "temperature falls", "none of the given"],
    answer: "temperature rises"
  },
  {
    question: "Bringing forgotten and neglected foods like yam into cultivation and onto the market is called ___.",
    options: ["diversifying food basket", "restricting food basket", "completing food box", "wasting food basket"],
    answer: "diversifying food basket"
  },
  {
    question: "Home gardening has been proven as a reliable source to supplement food and nutritional security at the household level.",
    options: ["True", "False"],
    answer: "True"
  }
];

// App State
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);
let startTime;
let timerInterval;
let isAnswerSubmitted = false;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const reviewScreen = document.getElementById('review-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const viewAnswersBtn = document.getElementById('view-answers-btn');
const backToResultsBtn = document.getElementById('back-to-results-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const questionTracker = document.getElementById('question-tracker');
const timeDisplay = document.getElementById('time-display');

const scoreDisplay = document.getElementById('score-display');
const scoreMessage = document.getElementById('score-message');
const timeTakenDisplay = document.getElementById('time-taken-display');
const accuracyDisplay = document.getElementById('accuracy-display');
const scoreCircle = document.querySelector('.score-circle');
const reviewContainer = document.getElementById('review-container');

// Initialize App
function init() {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    restartBtn.addEventListener('click', resetQuiz);
    viewAnswersBtn.addEventListener('click', showReview);
    backToResultsBtn.addEventListener('click', () => showScreen(resultScreen));
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(questions.length).fill(null);
    isAnswerSubmitted = false;
    
    startTime = Date.now();
    startTimer();
    
    showScreen(quizScreen);
    loadQuestion();
}

function showScreen(screenToShow) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    screenToShow.classList.add('active');
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsedTime / 60);
        const seconds = elapsedTime % 60;
        
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

function loadQuestion() {
    isAnswerSubmitted = false;
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update progress
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionTracker.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // Set question text
    questionText.textContent = currentQuestion.question;
    
    // Clear and create options
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        
        // Add prefix (A, B, C, D)
        const prefix = String.fromCharCode(65 + index);
        button.innerHTML = `<strong>${prefix}.</strong>&nbsp;&nbsp;${option}`;
        
        button.addEventListener('click', () => selectOption(button, option));
        optionsContainer.appendChild(button);
    });
    
    // Reset next button state
    nextBtn.disabled = true;
    
    // Change button text if last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next Question';
    }
}

function selectOption(selectedBtn, option) {
    if (isAnswerSubmitted) return;
    
    // Deselect all
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));
    
    // Select current
    selectedBtn.classList.add('selected');
    userAnswers[currentQuestionIndex] = option;
    
    // Enable next button
    nextBtn.disabled = false;
}

function handleNextQuestion() {
    if (!isAnswerSubmitted) {
        // First click: lock answer and show correctness
        submitAnswer();
    } else {
        // Second click: move to next question or finish
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            finishQuiz();
        }
    }
}

function submitAnswer() {
    isAnswerSubmitted = true;
    const currentQuestion = questions[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestionIndex];
    const isCorrect = userAnswer === currentQuestion.answer;
    
    if (isCorrect) score++;
    
    // Highlight correct and incorrect answers
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach((btn, index) => {
        const optionText = currentQuestion.options[index];
        btn.disabled = true; // Disable further clicking
        
        if (optionText === currentQuestion.answer) {
            btn.classList.add('correct');
            // Add check icon
            btn.innerHTML += `<span style="margin-left: auto;">✓</span>`;
        } else if (optionText === userAnswer && !isCorrect) {
            btn.classList.add('incorrect');
            // Add cross icon
            btn.innerHTML += `<span style="margin-left: auto;">✗</span>`;
        }
    });
    
    // Change button text depending on position
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'View Results';
    } else {
        nextBtn.textContent = 'Continue';
    }
}

function finishQuiz() {
    clearInterval(timerInterval);
    
    // Calculate stats
    const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsedTime / 60);
    const seconds = elapsedTime % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    const accuracy = Math.round((score / questions.length) * 100);
    
    // Update result UI
    scoreDisplay.textContent = score;
    timeTakenDisplay.textContent = formattedTime;
    accuracyDisplay.textContent = `${accuracy}%`;
    
    // Update score circle gradient
    const degree = (score / questions.length) * 360;
    scoreCircle.style.background = `conic-gradient(var(--primary-color) ${degree}deg, var(--border-color) ${degree}deg)`;
    
    // Set message based on score
    if (accuracy >= 90) {
        scoreMessage.textContent = 'Outstanding! You are a sustainability expert.';
        scoreMessage.style.color = '#059669';
    } else if (accuracy >= 70) {
        scoreMessage.textContent = 'Great job! You have a solid understanding.';
        scoreMessage.style.color = '#4f46e5';
    } else if (accuracy >= 50) {
        scoreMessage.textContent = 'Good effort! Room for improvement.';
        scoreMessage.style.color = '#d97706';
    } else {
        scoreMessage.textContent = 'Keep learning! Review the answers to improve.';
        scoreMessage.style.color = '#dc2626';
    }
    
    generateReview();
    showScreen(resultScreen);
}

function generateReview() {
    reviewContainer.innerHTML = '';
    
    questions.forEach((q, i) => {
        const userAnswer = userAnswers[i];
        const isCorrect = userAnswer === q.answer;
        
        const card = document.createElement('div');
        card.className = `review-card ${isCorrect ? 'correct' : 'incorrect'}`;
        
        let optionsHtml = '';
        q.options.forEach((opt, optIdx) => {
            const prefix = String.fromCharCode(65 + optIdx);
            let optClass = 'review-option';
            
            if (opt === q.answer) {
                optClass += ' is-correct';
            } else if (opt === userAnswer && !isCorrect) {
                optClass += ' is-wrong';
            }
            
            optionsHtml += `
                <div class="${optClass}">
                    <strong>${prefix}.</strong> ${opt}
                    ${opt === q.answer ? '<span style="float: right;">✓ Correct Answer</span>' : ''}
                    ${opt === userAnswer && !isCorrect ? '<span style="float: right;">✗ Your Answer</span>' : ''}
                </div>
            `;
        });
        
        card.innerHTML = `
            <span class="review-q-num">Question ${i + 1}</span>
            <h3 class="review-q-text">${q.question}</h3>
            <div class="review-options">
                ${optionsHtml}
            </div>
        `;
        
        reviewContainer.appendChild(card);
    });
}

function showReview() {
    showScreen(reviewScreen);
}

function resetQuiz() {
    startScreen.classList.add('active');
    resultScreen.classList.remove('active');
}

// Start app
document.addEventListener('DOMContentLoaded', init);
