// Quiz Data
const quizData = [
  {
    id: 1,
    type: "single",
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2,
  },
  {
    id: 2,
    type: "multi",
    question: "Which of these are programming languages? (Select all that apply)",
    options: ["Python", "JavaScript", "HTML", "CSS", "Java"],
    correct: [0, 1, 4],
  },
  {
    id: 3,
    type: "single",
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1,
  },
  {
    id: 4,
    type: "fill",
    question: "The largest planet in our solar system is ___.",
    correct: "jupiter",
  },
  {
    id: 5,
    type: "single",
    question: "Which country is home to the Great Wall?",
    options: ["India", "China", "Japan", "Korea"],
    correct: 1,
  },
  {
    id: 6,
    type: "multi",
    question: "Which of these are fruits? (Select all that apply)",
    options: ["Apple", "Carrot", "Banana", "Broccoli", "Orange"],
    correct: [0, 2, 4],
  },
  {
    id: 7,
    type: "fill",
    question: "The chemical symbol for gold is ___.",
    correct: "au",
  },
  {
    id: 8,
    type: "single",
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correct: 2,
  },
]

// Game State
let currentQuestionIndex = 0
let score = 0
let answers = {}
let selectedAnswer = null

// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0
  score = 0
  answers = {}
  selectedAnswer = null

  document.getElementById("startScreen").style.display = "none"
  document.getElementById("quizScreen").style.display = "block"
  document.getElementById("resultsScreen").style.display = "none"

  displayQuestion()
}

// Display Question
function displayQuestion() {
  const question = quizData[currentQuestionIndex]
  const questionNumber = currentQuestionIndex + 1
  const totalQuestions = quizData.length

  document.getElementById("quizProgressText").textContent = `Question ${questionNumber} of ${totalQuestions}`
  document.getElementById("progressPercentage").textContent = Math.round((questionNumber / totalQuestions) * 100) + "%"
  document.getElementById("progressFill").style.width = (questionNumber / totalQuestions) * 100 + "%"

  let questionHTML = `<div class="question-text">${question.question}</div>`
  const optionsContainer = `<div class="options-container" id="optionsContainer"></div>`
  questionHTML += optionsContainer

  document.getElementById("questionContainer").innerHTML = questionHTML

  if (question.type === "single") {
    displaySingleSelect(question)
  } else if (question.type === "multi") {
    displayMultiSelect(question)
  } else if (question.type === "fill") {
    displayFillBlank(question)
  }

  selectedAnswer = null
}

// Display Single Select
function displaySingleSelect(question) {
  let html = ""
  question.options.forEach((option, index) => {
    html += `
            <div class="radio-option" onclick="selectRadio(${index})">
                <input type="radio" name="option" id="radio${index}" value="${index}">
                <label for="radio${index}">${option}</label>
            </div>
        `
  })
  document.getElementById("optionsContainer").innerHTML = html
}

// Display Multi Select
function displayMultiSelect(question) {
  let html = ""
  question.options.forEach((option, index) => {
    html += `
            <div class="checkbox-option" onclick="toggleCheckbox(${index})">
                <input type="checkbox" id="checkbox${index}" value="${index}">
                <label for="checkbox${index}">${option}</label>
            </div>
        `
  })
  document.getElementById("optionsContainer").innerHTML = html
}

// Display Fill Blank
function displayFillBlank(question) {
  const html = `
        <div class="fill-blank-container">
            <input type="text" id="fillInput" placeholder="Type your answer here..." onkeypress="handleEnter(event)">
        </div>
    `
  document.getElementById("optionsContainer").innerHTML = html
  document.getElementById("fillInput").focus()
}

// Select Radio
function selectRadio(index) {
  document.querySelectorAll(".radio-option").forEach((option, i) => {
    if (i === index) {
      option.classList.add("selected")
      document.getElementById(`radio${i}`).checked = true
      selectedAnswer = index
    } else {
      option.classList.remove("selected")
      document.getElementById(`radio${i}`).checked = false
    }
  })
}

// Toggle Checkbox
function toggleCheckbox(index) {
  const checkbox = document.getElementById(`checkbox${index}`)
  const option = checkbox.closest(".checkbox-option")

  checkbox.checked = !checkbox.checked
  if (checkbox.checked) {
    option.classList.add("selected")
  } else {
    option.classList.remove("selected")
  }

  updateMultiSelectAnswer()
}

// Update Multi Select Answer
function updateMultiSelectAnswer() {
  const checked = document.querySelectorAll('input[type="checkbox"]:checked')
  selectedAnswer = Array.from(checked).map((cb) => Number.parseInt(cb.value))
}

// Handle Enter Key
function handleEnter(event) {
  if (event.key === "Enter") {
    submitAnswer()
  }
}

// Submit Answer
function submitAnswer() {
  const question = quizData[currentQuestionIndex]

  if (question.type === "fill") {
    selectedAnswer = document.getElementById("fillInput").value.trim()
    if (!selectedAnswer) {
      alert("Please enter an answer")
      return
    }
  }

  // Validate answer selection
  if (question.type !== "fill" && selectedAnswer === null) {
    alert("Please select an answer")
    return
  }

  let isCorrect = false

  if (question.type === "single") {
    isCorrect = selectedAnswer === question.correct
  } else if (question.type === "multi") {
    isCorrect =
      Array.isArray(selectedAnswer) &&
      selectedAnswer.length === question.correct.length &&
      selectedAnswer.every((a) => question.correct.includes(a))
  } else if (question.type === "fill") {
    isCorrect = selectedAnswer.toLowerCase().trim() === question.correct.toLowerCase()
  }

  answers[currentQuestionIndex] = {
    answer: selectedAnswer,
    isCorrect: isCorrect,
  }

  if (isCorrect) {
    score++
  }

  currentQuestionIndex++

  if (currentQuestionIndex < quizData.length) {
    selectedAnswer = null
    displayQuestion()
  } else {
    showResults()
  }
}

// Show Results
function showResults() {
  document.getElementById("quizScreen").style.display = "none"
  document.getElementById("resultsScreen").style.display = "block"

  const percentage = Math.round((score / quizData.length) * 100)
  document.getElementById("scoreCircle").textContent = percentage + "%"

  let message = ""
  if (percentage === 100) {
    message = "🌟 Perfect Score! Outstanding!"
  } else if (percentage >= 80) {
    message = "🎉 Excellent work! Great job!"
  } else if (percentage >= 60) {
    message = "👍 Good effort! Keep practicing!"
  } else if (percentage >= 40) {
    message = "💪 Not bad! Review and try again!"
  } else {
    message = "📚 Study more and try again!"
  }

  document.getElementById("performanceMessage").textContent = message
  document.getElementById("correctCount").textContent = score
  document.getElementById("incorrectCount").textContent = quizData.length - score

  displayAnswerReview()
}

// Display Answer Review
function displayAnswerReview() {
  let html = ""

  quizData.forEach((question, index) => {
    const userAnswer = answers[index]
    const isCorrect = userAnswer.isCorrect

    let answerText = ""
    if (question.type === "single") {
      answerText = question.options[userAnswer.answer]
    } else if (question.type === "multi") {
      answerText = userAnswer.answer.map((i) => question.options[i]).join(", ")
    } else if (question.type === "fill") {
      answerText = userAnswer.answer
    }

    let correctText = ""
    if (question.type === "single") {
      correctText = question.options[question.correct]
    } else if (question.type === "multi") {
      correctText = question.correct.map((i) => question.options[i]).join(", ")
    } else if (question.type === "fill") {
      correctText = question.correct
    }

    const statusClass = isCorrect ? "" : "incorrect"
    const statusLabel = isCorrect
      ? '<span class="correct-label">✓ Correct</span>'
      : '<span class="incorrect-label">✗ Incorrect</span>'

    html += `
            <div class="review-item ${statusClass}">
                <div class="review-question">Q${index + 1}. ${question.question}</div>
                <div class="review-answer">
                    Your Answer: <strong>${answerText}</strong> ${statusLabel}
                </div>
                ${!isCorrect ? `<div class="review-answer" style="margin-top: 8px;">Correct Answer: <strong>${correctText}</strong></div>` : ""}
            </div>
        `
  })

  document.getElementById("answersReview").innerHTML = html
}

// Restart Quiz
function restartQuiz() {
  startQuiz()
}

// New Quiz
function newQuiz() {
  document.getElementById("startScreen").style.display = "block"
  document.getElementById("quizScreen").style.display = "none"
  document.getElementById("resultsScreen").style.display = "none"
  currentQuestionIndex = 0
  score = 0
  answers = {}
  selectedAnswer = null
}
