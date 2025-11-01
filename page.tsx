"use client"

import { useState } from "react"
import QuizStart from "@/components/quiz-start"
import QuizQuestion from "@/components/quiz-question"
import QuizResults from "@/components/quiz-results"

export default function Home() {
  const [gameState, setGameState] = useState<"start" | "quiz" | "results">("start")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})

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

  const handleStartQuiz = () => {
    setGameState("quiz")
    setCurrentQuestion(0)
    setScore(0)
    setAnswers({})
  }

  const handleAnswer = (answer: any) => {
    const question = quizData[currentQuestion]
    let isCorrect = false

    if (question.type === "single") {
      isCorrect = answer === question.correct
    } else if (question.type === "multi") {
      isCorrect =
        Array.isArray(answer) &&
        Array.isArray(question.correct) &&
        answer.length === question.correct.length &&
        answer.every((a) => question.correct.includes(a))
    } else if (question.type === "fill") {
      isCorrect = answer.toLowerCase().trim() === question.correct.toLowerCase()
    }

    setAnswers({
      ...answers,
      [currentQuestion]: { answer, isCorrect },
    })

    if (isCorrect) {
      setScore(score + 1)
    }

    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setGameState("results")
    }
  }

  const handleRestart = () => {
    setGameState("start")
    setCurrentQuestion(0)
    setScore(0)
    setAnswers({})
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {gameState === "start" && <QuizStart onStart={handleStartQuiz} totalQuestions={quizData.length} />}
        {gameState === "quiz" && (
          <QuizQuestion
            question={quizData[currentQuestion]}
            questionNumber={currentQuestion + 1}
            totalQuestions={quizData.length}
            onAnswer={handleAnswer}
          />
        )}
        {gameState === "results" && (
          <QuizResults
            score={score}
            totalQuestions={quizData.length}
            onRestart={handleRestart}
            answers={answers}
            quizData={quizData}
          />
        )}
      </div>
    </main>
  )
}
