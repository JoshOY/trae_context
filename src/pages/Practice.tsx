import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Volume2, Mic, ArrowRight } from 'lucide-react';
import { useStore } from '../store';

const practiceData = {
  vocabulary: [
    { id: 1, type: 'flashcard', prompt: 'Apple', answer: '苹果' },
    { id: 2, type: 'flashcard', prompt: 'Water', answer: '水' },
  ],
  grammar: [
    { id: 1, type: 'choice', prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 'am' },
    { id: 2, type: 'choice', prompt: 'She ___ to school every day.', options: ['go', 'goes', 'going'], answer: 'goes' },
  ],
  listening: [
    { id: 1, type: 'audio', prompt: 'How are you?', answer: 'How are you?' },
    { id: 2, type: 'audio', prompt: 'Nice to meet you', answer: 'Nice to meet you' },
  ],
  speaking: [
    { id: 1, type: 'voice', prompt: 'Good morning!', answer: 'Good morning!' },
  ]
};

export default function Practice() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { completeLesson } = useStore();
  
  const questions = practiceData[type as keyof typeof practiceData] || practiceData.vocabulary;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(curr => curr + 1);
      setFlipped(false);
      setSelected(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
      completeLesson(`lesson-${type}-${Date.now()}`, score, 50);
    }
  };

  const handleChoice = (option: string) => {
    if (selected) return;
    setSelected(option);
    const correct = option === currentQ.answer;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);
  };

  const renderContent = () => {
    if (currentQ.type === 'flashcard') {
      return (
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto relative perspective-1000 h-80">
          <motion.div
            className="w-full h-full relative preserve-3d cursor-pointer"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setFlipped(!flipped)}
          >
            {/* Front */}
            <div className="absolute w-full h-full bg-white rounded-3xl shadow-xl border border-slate-100 flex items-center justify-center backface-hidden">
              <h2 className="text-5xl font-bold text-slate-800">{currentQ.prompt}</h2>
            </div>
            {/* Back */}
            <div className="absolute w-full h-full bg-brand rounded-3xl shadow-xl text-white flex flex-col items-center justify-center backface-hidden rotate-y-180">
              <p className="text-xl opacity-80 mb-2">{currentQ.prompt}</p>
              <h2 className="text-4xl font-bold">{currentQ.answer}</h2>
            </div>
          </motion.div>
          <p className="text-slate-400 mt-8">点击卡片翻转</p>
          <button 
            onClick={handleNext}
            className="mt-6 w-full py-4 bg-brand text-white rounded-xl font-bold text-lg hover:bg-brand-dark transition-colors"
          >
            继续
          </button>
        </div>
      );
    }

    if (currentQ.type === 'choice') {
      return (
        <div className="flex-1 flex flex-col justify-center w-full max-w-lg mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">{currentQ.prompt}</h2>
          <div className="space-y-4">
            {currentQ.options?.map((opt, idx) => {
              let btnClass = "bg-white border-2 border-slate-100 hover:border-brand/50 text-slate-700";
              if (selected === opt) {
                btnClass = isCorrect 
                  ? "bg-success/10 border-success text-success" 
                  : "bg-red-50 border-red-500 text-red-600";
              } else if (selected && opt === currentQ.answer) {
                btnClass = "bg-success/10 border-success text-success";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleChoice(opt)}
                  disabled={!!selected}
                  className={`w-full p-4 rounded-2xl text-left font-medium text-lg transition-all ${btnClass} flex justify-between items-center`}
                >
                  {opt}
                  {selected === opt && isCorrect && <Check className="w-6 h-6" />}
                  {selected === opt && !isCorrect && <X className="w-6 h-6" />}
                </button>
              );
            })}
          </div>
          {selected && (
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNext}
              className="mt-8 w-full py-4 bg-brand text-white rounded-xl font-bold text-lg hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
            >
              下一题 <ArrowRight className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      );
    }

    if (currentQ.type === 'audio' || currentQ.type === 'voice') {
      return (
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-lg mx-auto">
          <div className="w-24 h-24 bg-brand/10 rounded-full flex items-center justify-center mb-8 cursor-pointer hover:bg-brand/20 transition-colors">
            <Volume2 className="w-10 h-10 text-brand" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            {currentQ.type === 'audio' ? '听写出你听到的内容' : '跟着朗读这句话'}
          </h2>
          
          {currentQ.type === 'audio' ? (
             <input 
              type="text" 
              placeholder="输入听到的内容..."
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:outline-none focus:border-brand text-lg text-center"
            />
          ) : (
            <button className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 text-white mb-8">
              <Mic className="w-8 h-8" />
            </button>
          )}

          <button 
            onClick={handleNext}
            className="mt-8 w-full py-4 bg-brand text-white rounded-xl font-bold text-lg hover:bg-brand-dark transition-colors"
          >
            验证
          </button>
        </div>
      );
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-10 rounded-[2rem] shadow-xl max-w-sm w-full"
        >
          <div className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-success" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">练习完成!</h1>
          <p className="text-slate-500 mb-8">你获得了 50 XP 经验值</p>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 bg-brand text-white rounded-xl font-bold text-lg hover:bg-brand-dark transition-colors"
          >
            返回仪表盘
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 font-sans">
      {/* 顶部进度条和控制 */}
      <div className="w-full max-w-4xl mx-auto flex items-center gap-4 mb-12">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-400 hover:text-slate-600">
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-brand rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex-1 flex flex-col"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
