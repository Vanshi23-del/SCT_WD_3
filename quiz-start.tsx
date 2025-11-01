"use client"

interface QuizStartProps {
  onStart: () => void
  totalQuestions: number
}

export default function QuizStart({ onStart, totalQuestions }: QuizStartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center animate-fade-in">
      <div className="mb-8">
        <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-4 mb-6">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Quiz Master
        </h1>
        <p className="text-gray-600 text-lg mb-2">Test Your Knowledge</p>
        <p className="text-gray-500">{totalQuestions} questions • Multiple formats • Instant feedback</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{totalQuestions}</div>
            <div className="text-sm text-gray-600">Questions</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-purple-600">3</div>
            <div className="text-sm text-gray-600">Question Types</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-pink-600">∞</div>
            <div className="text-sm text-gray-600">Attempts</div>
          </div>
        </div>

        <div className="text-left space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
              ✓
            </div>
            <span className="text-gray-700">Single choice questions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm font-bold">
              ✓
            </div>
            <span className="text-gray-700">Multiple choice questions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-bold">
              ✓
            </div>
            <span className="text-gray-700">Fill in the blank questions</span>
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-lg"
      >
        Start Quiz
      </button>

      <p className="text-gray-500 text-sm mt-6">Good luck! You can retake the quiz as many times as you want.</p>
    </div>
  )
}
