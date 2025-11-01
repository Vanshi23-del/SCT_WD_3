"use client"

interface ResultsProps {
  score: number
  totalQuestions: number
  onRestart: () => void
  answers: Record<number, any>
  quizData: any[]
}

export default function QuizResults({ score, totalQuestions, onRestart, answers, quizData }: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100)

  const getPerformanceMessage = () => {
    if (percentage === 100) return "🎉 Perfect Score! Outstanding!"
    if (percentage >= 80) return "🌟 Excellent Work!"
    if (percentage >= 60) return "👍 Good Job!"
    if (percentage >= 40) return "💪 Keep Practicing!"
    return "📚 Try Again!"
  }

  const getPerformanceColor = () => {
    if (percentage >= 80) return "from-green-500 to-emerald-500"
    if (percentage >= 60) return "from-blue-500 to-cyan-500"
    if (percentage >= 40) return "from-yellow-500 to-orange-500"
    return "from-red-500 to-pink-500"
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 animate-fade-in">
      {/* Score Circle */}
      <div className="text-center mb-8">
        <div
          className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r ${getPerformanceColor()} shadow-lg mb-6`}
        >
          <div className="text-center">
            <div className="text-5xl font-bold text-white">{percentage}</div>
            <div className="text-sm text-white/90">%</div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{getPerformanceMessage()}</h1>
        <p className="text-xl text-gray-600">
          You scored <span className="font-bold text-blue-600">{score}</span> out of{" "}
          <span className="font-bold text-purple-600">{totalQuestions}</span> questions
        </p>
      </div>

      {/* Score Breakdown */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Score Breakdown</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-3xl font-bold text-green-600">{score}</div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-3xl font-bold text-red-600">{totalQuestions - score}</div>
            <div className="text-sm text-gray-600">Incorrect Answers</div>
          </div>
        </div>
      </div>

      {/* Answer Review */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Answer Review</h2>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {quizData.map((q, index) => {
            const answer = answers[index]
            const isCorrect = answer?.isCorrect
            return (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  isCorrect ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                      isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white"
                    }`}
                  >
                    {isCorrect ? "✓" : "✗"}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      Q{index + 1}: {q.question}
                    </p>
                    <p className={`text-sm mt-1 ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                      {isCorrect ? "Correct!" : "Incorrect"}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onRestart}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Retake Quiz
        </button>
        <button
          onClick={() => window.location.reload()}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 px-6 rounded-xl transition-all duration-200"
        >
          Home
        </button>
      </div>

      <p className="text-center text-gray-500 text-sm mt-6">
        Great effort! Review your answers and try again to improve your score.
      </p>
    </div>
  )
}
