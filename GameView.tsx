import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { GAMES } from './data';
import { Question } from './types';

export default function GameView() {
  const [selectedVerb, setSelectedVerb] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [gameFinished, setGameFinished] = useState(false);

  const currentGame = GAMES.find(g => g.verb === selectedVerb);
  const currentQuestion = currentGame?.questions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return;
    
    setSelectedOption(option);
    const correct = option === currentQuestion?.correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < (currentGame?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowResult(false);
    } else {
      setGameFinished(true);
    }
  };

  const resetGame = () => {
    setSelectedVerb(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameFinished(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowResult(false);
  };

  if (!selectedVerb) {
    return (
      <div className="grid gap-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Ընտրեք բայը և սկսեք խաղը</h2>
        {GAMES.map((game) => (
          <motion.button
            key={game.verb}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedVerb(game.verb)}
            className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group"
          >
            <div className="text-left">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">Բայ</span>
              <span className="text-xl font-bold text-slate-800 capitalize">{game.verb} / {game.verb}se</span>
            </div>
            <ChevronRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
          </motion.button>
        ))}
      </div>
    );
  }

  if (gameFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center"
      >
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-blue-600">{score}/10</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Ավարտված է:</h2>
        <p className="text-slate-500 mb-8 max-w-xs mx-auto">
          Դուք պատասխանել եք {score} հարցի ճիշտ {currentGame?.questions.length}-ից:
        </p>
        <button
          onClick={resetGame}
          className="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-900 transition-colors flex items-center gap-2 mx-auto"
        >
          <RotateCcw size={20} />
          Նորից սկսել
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Pedro Character */}
      <div className="flex justify-center mb-6">
        <motion.div 
          animate={selectedOption ? (isCorrect ? { y: [0, -20, 0] } : { x: [-10, 10, -10, 10, 0] }) : { y: [0, -5, 0] }}
          transition={{ repeat: selectedOption ? 0 : Infinity, duration: selectedOption ? 0.4 : 2 }}
          className="relative"
        >
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center border-4 border-white shadow-xl relative z-10">
            <span className="text-3xl">👨‍🏫</span>
          </div>
          <div className="absolute -top-12 -right-24 bg-white p-3 rounded-2xl shadow-lg border border-slate-100 min-w-[120px] pointer-events-none">
            <p className="text-xs font-bold text-slate-800">
              {!selectedOption ? "¡Hola! Ես Պեդրոն եմ:" : (isCorrect ? "¡Muy bien! Ճիշտ է:" : "¡Oh no! Փորձիր նորից:")}
            </p>
            <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b border-r border-slate-100 rotate-45"></div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold text-slate-800 capitalize">{selectedVerb}</h3>
        <span className="bg-slate-100 px-3 py-1 rounded-full text-sm font-bold text-slate-500">
          Հարց {currentQuestionIndex + 1}/10
        </span>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-6 min-h-[200px] flex flex-col justify-center">
        <p className="text-slate-400 text-sm mb-4 text-center italic">
          {currentQuestion?.sentenceArm}
        </p>
        <p className="text-2xl text-center text-slate-800 font-medium leading-relaxed">
          {currentQuestion?.sentence.split('____').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <span className={`inline-block mx-2 border-b-2 min-w-[100px] transition-colors ${selectedOption ? 'border-transparent text-blue-600 font-bold' : 'border-slate-300'}`}>
                  {selectedOption || '...'}
                </span>
              )}
            </span>
          ))}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {currentQuestion?.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionSelect(option)}
            disabled={!!selectedOption}
            className={`p-5 rounded-2xl border-2 font-bold text-lg transition-all ${
              selectedOption === option
                ? isCorrect 
                  ? 'bg-green-50 border-green-500 text-green-700' 
                  : 'bg-red-50 border-red-500 text-red-700'
                : selectedOption && option === currentQuestion?.correctAnswer
                  ? 'bg-green-50 border-green-200 text-green-700'
                  : 'bg-white border-slate-100 hover:border-blue-200 text-slate-700'
            }`}
          >
             {option}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`p-6 rounded-2xl border ${isCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}
          >
            <div className="flex items-start gap-4">
              {isCorrect ? (
                <CheckCircle2 className="text-green-500 shrink-0 mt-1" />
              ) : (
                <XCircle className="text-red-500 shrink-0 mt-1" />
              )}
              <div>
                <h4 className={`font-bold mb-1 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {isCorrect ? 'Ճիշտ է:' : 'Սխալ է:'}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {currentQuestion?.explanationArm}
                </p>
                <button
                  onClick={nextQuestion}
                  className="mt-4 bg-slate-800 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2"
                >
                  Հաջորդը
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
