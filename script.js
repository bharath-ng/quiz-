// 🔹 STEP 1: 100 QUESTIONS (sample shown – you can add more)
const allQuestions = [
    
{ question: "What is the capital of India?", a: "Mumbai", b: "Delhi", c: "Kolkata", d: "Chennai", correct: "b" },
{ question: "Which planet is known as the Red Planet?", a: "Earth", b: "Venus", c: "Mars", d: "Jupiter", correct: "c" },
{ question: "Who is known as the Father of the Nation in India?", a: "Nehru", b: "Bhagat Singh", c: "Gandhi", d: "Subhash Bose", correct: "c" },
{ question: "Which is the largest ocean in the world?", a: "Atlantic", b: "Indian", c: "Arctic", d: "Pacific", correct: "d" },
{ question: "How many days are there in a leap year?", a: "365", b: "366", c: "364", d: "360", correct: "b" },

{ question: "Which gas do plants absorb?", a: "Oxygen", b: "Carbon Dioxide", c: "Nitrogen", d: "Hydrogen", correct: "b" },
{ question: "Which is the smallest prime number?", a: "0", b: "1", c: "2", d: "3", correct: "c" },
{ question: "Who invented the telephone?", a: "Edison", b: "Newton", c: "Bell", d: "Tesla", correct: "c" },
{ question: "Which animal is called the Ship of the Desert?", a: "Horse", b: "Camel", c: "Elephant", d: "Donkey", correct: "b" },
{ question: "Which is the largest continent?", a: "Africa", b: "Europe", c: "Asia", d: "Australia", correct: "c" },

{ question: "What is the boiling point of water?", a: "90°C", b: "100°C", c: "80°C", d: "120°C", correct: "b" },
{ question: "Which festival is known as the Festival of Lights?", a: "Holi", b: "Diwali", c: "Eid", d: "Christmas", correct: "b" },
{ question: "Who wrote the National Anthem of India?", a: "Bankim Chandra", b: "Tagore", c: "Nehru", d: "Gandhi", correct: "b" },
{ question: "Which organ pumps blood?", a: "Brain", b: "Lungs", c: "Heart", d: "Kidney", correct: "c" },
{ question: "Which is the tallest mountain in the world?", a: "K2", b: "Everest", c: "Kangchenjunga", d: "Makalu", correct: "b" },

{ question: "Which is the national bird of India?", a: "Sparrow", b: "Peacock", c: "Eagle", d: "Parrot", correct: "b" },
{ question: "Which country gifted Statue of Liberty to USA?", a: "France", b: "UK", c: "Germany", d: "Canada", correct: "a" },
{ question: "Which metal is liquid at room temperature?", a: "Iron", b: "Mercury", c: "Aluminium", d: "Gold", correct: "b" },
{ question: "How many colors are there in a rainbow?", a: "5", b: "6", c: "7", d: "8", correct: "c" },
{ question: "Which planet is closest to the sun?", a: "Earth", b: "Venus", c: "Mars", d: "Mercury", correct: "d" },

{ question: "Which is the largest mammal?", a: "Elephant", b: "Blue Whale", c: "Giraffe", d: "Shark", correct: "b" },
{ question: "Which instrument is used to measure temperature?", a: "Barometer", b: "Thermometer", c: "Hygrometer", d: "Speedometer", correct: "b" },
{ question: "Who discovered gravity?", a: "Einstein", b: "Newton", c: "Galileo", d: "Tesla", correct: "b" },
{ question: "Which blood group is universal donor?", a: "A", b: "B", c: "AB", d: "O-", correct: "d" },
{ question: "Which is the national flower of India?", a: "Rose", b: "Lotus", c: "Lily", d: "Sunflower", correct: "b" },

{ question: "Which day is celebrated as Independence Day in India?", a: "Jan 26", b: "Aug 15", c: "Oct 2", d: "Nov 14", correct: "b" },
{ question: "Which is the fastest land animal?", a: "Lion", b: "Horse", c: "Cheetah", d: "Tiger", correct: "c" },
{ question: "Which vitamin is obtained from sunlight?", a: "A", b: "B", c: "C", d: "D", correct: "d" },
{ question: "Which is the longest river in the world?", a: "Amazon", b: "Nile", c: "Ganga", d: "Yangtze", correct: "b" },
{ question: "Which country is known as the Land of Rising Sun?", a: "China", b: "Japan", c: "Korea", d: "Thailand", correct: "b" },

{ question: "Which is the largest desert in the world?", a: "Sahara", b: "Gobi", c: "Kalahari", d: "Thar", correct: "a" },
{ question: "How many players are there in a cricket team?", a: "9", b: "10", c: "11", d: "12", correct: "c" },
{ question: "Which gas is essential for breathing?", a: "CO2", b: "Oxygen", c: "Nitrogen", d: "Helium", correct: "b" },
{ question: "Who was the first Prime Minister of India?", a: "Gandhi", b: "Patel", c: "Nehru", d: "Rajendra Prasad", correct: "c" },
{ question: "Which shape has four equal sides?", a: "Rectangle", b: "Triangle", c: "Square", d: "Circle", correct: "c" },

{ question: "Which organ helps in breathing?", a: "Heart", b: "Liver", c: "Lungs", d: "Kidney", correct: "c" },
{ question: "Which planet is known as Earth’s twin?", a: "Mars", b: "Venus", c: "Jupiter", d: "Saturn", correct: "b" },
{ question: "Which is the smallest continent?", a: "Europe", b: "Australia", c: "Antarctica", d: "South America", correct: "b" },
{ question: "Which festival is known as Festival of Colors?", a: "Diwali", b: "Holi", c: "Eid", d: "Onam", correct: "b" },
{ question: "Which device is used to measure speed?", a: "Thermometer", b: "Barometer", c: "Speedometer", d: "Altimeter", correct: "c" },

{ question: "Which is the hardest natural substance?", a: "Gold", b: "Iron", c: "Diamond", d: "Silver", correct: "c" },
{ question: "Which animal is known as King of Jungle?", a: "Tiger", b: "Elephant", c: "Lion", d: "Leopard", correct: "c" },
{ question: "Which month has 28 days?", a: "February", b: "All months", c: "January", d: "None", correct: "b" },
{ question: "Which is the largest internal organ?", a: "Heart", b: "Brain", c: "Liver", d: "Lungs", correct: "c" },
{ question: "Which sport uses a shuttlecock?", a: "Tennis", b: "Badminton", c: "Cricket", d: "Hockey", correct: "b" },

{ question: "Which country is famous for pyramids?", a: "Mexico", b: "India", c: "Egypt", d: "Peru", correct: "c" },
{ question: "Which gas is filled in balloons?", a: "Oxygen", b: "Hydrogen", c: "Helium", d: "Nitrogen", correct: "c" },
{ question: "How many hours are there in a day?", a: "12", b: "18", c: "24", d: "36", correct: "c" },
{ question: "Which is the national animal of India?", a: "Lion", b: "Elephant", c: "Tiger", d: "Leopard", correct: "c" },
{ question: "Which language is used to style web pages?", a: "HTML", b: "CSS", c: "JS", d: "Python", correct: "b" },

{ question: "Which continent is called Dark Continent?", a: "Asia", b: "Africa", c: "Europe", d: "Australia", correct: "b" },
{ question: "Which fruit is known as the king of fruits?", a: "Apple", b: "Banana", c: "Mango", d: "Orange", correct: "c" },
{ question: "Which is the largest planet?", a: "Earth", b: "Mars", c: "Jupiter", d: "Saturn", correct: "c" },
{ question: "Which metal is best conductor of electricity?", a: "Iron", b: "Copper", c: "Silver", d: "Gold", correct: "c" },
{ question: "Which animal lays eggs?", a: "Cow", b: "Dog", c: "Hen", d: "Goat", correct: "c" }


];

// 🔀 Shuffle questions
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Pick 5 random questions
const quizData = shuffleArray(allQuestions).slice(0, 5);

let currentQuestion = 0;
let score = 0;

// 👉 Store wrong answers
let wrongAnswers = [];

const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

loadQuiz();

function loadQuiz() {
    deselectAnswers();
    const q = quizData[currentQuestion];

    questionEl.innerText = q.question;
    a_text.innerText = q.a;
    b_text.innerText = q.b;
    c_text.innerText = q.c;
    d_text.innerText = q.d;
}

function deselectAnswers() {
    answerEls.forEach(ans => ans.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(ans => {
        if (ans.checked) answer = ans.id;
    });
    return answer;
}

submitBtn.addEventListener("click", () => {
    const selected = getSelected();

    if (!selected) {
        alert("Please select an answer");
        return;
    }

    const currentQ = quizData[currentQuestion];

    if (selected === currentQ.correct) {
        score++;
    } else {
        // 👉 Save wrong question details
        wrongAnswers.push({
            question: currentQ.question,
            correctAnswer: currentQ[currentQ.correct]
        });
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuiz();
    } else {
        showResult();
    }
});

// 🏁 FINAL RESULT SCREEN
function showResult() {
    let resultHTML = `
        <h2>Your Score: ${score} / ${quizData.length}</h2>
    `;

    if (wrongAnswers.length > 0) {
        resultHTML += `<h3>Wrong Answers:</h3><ul>`;
        wrongAnswers.forEach((item, index) => {
            resultHTML += `
                <li>
                    <strong>Q${index + 1}:</strong> ${item.question}<br>
                    <span style="color:green;">
                        Correct Answer: ${item.correctAnswer}
                    </span>
                </li>
            `;
        });
        resultHTML += `</ul>`;
    } else {
        resultHTML += `<h3>🎉 Perfect Score! All answers are correct.</h3>`;
    }

    resultHTML += `<button onclick="location.reload()">Restart Quiz</button>`;

    document.querySelector(".quiz-container").innerHTML = resultHTML;
}
