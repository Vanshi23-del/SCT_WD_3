"use client"

import { useState } from "react"

interface QuestionProps {
  question: any
  questionNumber: number
  totalQuestions: number
  onAnswer: (answer: any) => void
}

export default function QuizQuestion({ question, questionNumber, totalQuestions, onAnswer }: QuestionProps) {
  const [selected, setSelected] = useState<number | number[] | string>("")
  const [submitted, setSubmitted] = useState(false)

  const handleSingleSelect = (index: number) => {
    if (!submitted) {
      setSelected(index)
    }
  }

  const handleMultiSelect = (index: number) => {
    if (!submitted) {
      const current = Array.isArray(selected) ? selected : []
      if (current.includes(index)) {
        setSelected(current.filter((i) => i !== index))
      } else {
        setSelected([...current, index])
      }
    }
  }

  const handleFillChange = (value: string) => {
    if (!submitted) {
      setSelected(value)
    }
  }

  const handleSubmit = () => {
    if (selected === "" || (Array.isArray(selected) && selected.length === 0)) {
      alert("Please select an answer")
      return
    }
    setSubmitted(true)
    setTimeout(() => {
      onAnswer(selected)
    }, 500)
  }

  const progress = (questionNumber / totalQuestions) * 100

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 animate-fade-in">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-600">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm font-semibold text-gray-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{question.question}</h2>
        <div className="flex gap-2 mt-4">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
            {question.type === "single" && "Single Choice"}
            {question.type === "multi" && "Multiple Choice"}
            {question.type === "fill" && "Fill in the Blank"}
          </span>
        </div>
      </div>

      {/* Answer Options */}
      <div className="mb-8">
        {question.type === "single" && (
          <div className="space-y-3">
            {question.options.map((option: string, index: number) => (
              <button
                key={index}
                onClick={() => handleSingleSelect(index)}
                disabled={submitted}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 font-medium ${
                  selected === index
                    ? "border-blue-500 bg-blue-50 text-blue-900"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300"
                } ${submitted ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selected === index ? "border-blue-500 bg-blue-500" : "border-gray-300"
                    }`}
                  >
                    {selected === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {question.type === "multi" && (
          <div className="space-y-3">
            {question.options.map((option: string, index: number) => (
              <button
                key={index}
                onClick={() => handleMultiSelect(index)}
                disabled={submitted}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 font-medium ${
                  Array.isArray(selected) && selected.includes(index)
                    ? "border-purple-500 bg-purple-50 text-purple-900"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:border-purple-300"
                } ${submitted ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      Array.isArray(selected) && selected.includes(index)
                        ? "border-purple-500 bg-purple-500"
                        : "border-gray-300"
                    }`}
                  >
                    {Array.isArray(selected) && selected.includes(index) && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {question.type === "fill" && (
          <div>
            <input
              type="text"
              value={selected}
              onChange={(e) => handleFillChange(e.target.value)}
              disabled={submitted}
              placeholder="Type your answer here..."
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none text-lg font-medium transition-colors"
            />
            <p className="text-sm text-gray-500 mt-2">Type your answer and click Submit to continue.</p>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={submitted}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-lg"
      >
        {submitted ? "Loading..." : "Submit Answer"}
      </button>
    </div>
  )
}
