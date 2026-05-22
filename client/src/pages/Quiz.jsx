import { useEffect, useState, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import useQuizStore from '../store/useQuizStore';
import { quizData } from '../utils/quizData';
import ProgressBar from '../components/ProgressBar';
import QuizCard from '../components/QuizCard';
import PageTransition from '../components/PageTransition';
import LoadingSpinner from '../components/LoadingSpinner';

const terminalLogs = [
  'SYSTEM: BOOTING BRAINROT_PARSER_v2.0',
  'SYSTEM: CONNECTING TO COGNITIVE_LOGS_STREAM...',
  'PROCESS: EXTRACTING SCREEN TIME TELEMETRY DATA...',
  'PROCESS: MEASURING DOOMSCROLL FREQUENCY [TIKTOK, REELS]...',
  'PROCESS: CALCULATING ATTENTION SPAN DECAY GRADIENT...',
  'WARNING: SEVERE ATTENTION SPAN DEPRECIATION DETECTED!',
  'PROCESS: ANALYZING TWITCH/REDDIT LINGO COMPLIANCE...',
  'PROCESS: SCANNING MEME RECOLLECTION MATRIX...',
  'SYSTEM: ENCRYPTING IDENTIFICATION DATA...',
  'PROCESS: DISPATCHING SYSTEM ROAST COMMAND TO CHRONIC_AI...',
  'SYSTEM: GENERATING CATASTROPHIC DIAGNOSTIC DATA...'
];

const Quiz = () => {
  const { 
    currentQuestionIndex, 
    answers, 
    setAnswer, 
    nextQuestion, 
    submitQuiz, 
    resetQuiz,
    isSubmitting 
  } = useQuizStore();
  
  const navigate = useNavigate();
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Reset store state on quiz entrance
    resetQuiz();
  }, [resetQuiz]);

  // Terminal scroll logs logic during submission
  useEffect(() => {
    if (!isSubmitting) return;

    const interval = setInterval(() => {
      setLogIndex((prev) => (prev < terminalLogs.length - 1 ? prev + 1 : prev));
    }, 900);

    return () => clearInterval(interval);
  }, [isSubmitting]);

  const handleAnswer = async (value) => {
    const currentQuestion = quizData[currentQuestionIndex];
    setAnswer(currentQuestion.id, value);
    
    // Smooth auto-advance after quick selection delay
    if (currentQuestionIndex < quizData.length - 1) {
      setTimeout(() => {
        nextQuestion();
      }, 350);
    } else {
      // Last question, execute backend save submission immediately
      const success = await submitQuiz();
      if (success) {
        navigate('/result');
      }
    }
  };

  // Render a customized holographic cyber loader during AI submission
  if (isSubmitting) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[82vh] px-4 py-8">
        <div className="w-full max-w-lg glass-card border border-neon-purple/40 bg-black/60 p-6 md:p-8 relative shadow-[0_0_30px_rgba(176,38,255,0.2)]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-purple/10 blur-[40px] rounded-full" />
          
          <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
            <span className="font-mono text-xs text-neon-blue font-bold tracking-widest">DIAGNOSTIC_ANALYSIS_IN_PROGRESS</span>
            <span className="flex h-2 w-2 rounded-full bg-neon-pink animate-ping"></span>
          </div>

          <div className="flex justify-center mb-8">
            <LoadingSpinner text="" />
          </div>

          {/* Scrolling Terminal Box */}
          <div className="bg-black/80 border border-white/5 rounded-lg p-4 font-mono text-xs text-left h-44 overflow-y-auto space-y-2.5">
            {terminalLogs.slice(0, logIndex + 1).map((log, index) => {
              const isWarning = log.includes('WARNING:');
              const isSystem = log.includes('SYSTEM:');
              
              let textColor = 'text-gray-400';
              if (isWarning) textColor = 'text-neon-pink glow-text-pink font-bold';
              else if (isSystem) textColor = 'text-neon-blue';
              
              return (
                <div key={index} className={`flex items-start ${textColor}`}>
                  <span className="text-[9px] text-gray-600 mr-2 select-none">[{index + 1}]</span>
                  <span>{log}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (!quizData || currentQuestionIndex >= quizData.length) return null;

  const currentQuestion = quizData[currentQuestionIndex];
  const selectedValue = answers[currentQuestion.id];

  return (
    <PageTransition>
      <div className="flex-grow flex flex-col items-center pt-8 md:pt-12 pb-24 px-4 select-none">
        
        {/* Dynamic Progress indicator */}
        <div className="w-full max-w-2xl mb-8">
          <ProgressBar current={currentQuestionIndex} total={quizData.length} />
        </div>

        {/* sliding question card container */}
        <div className="w-full max-w-2xl overflow-hidden flex justify-center py-2">
          <AnimatePresence mode="wait">
            <QuizCard 
              key={currentQuestion.id} // Required for AnimatePresence exit triggers on key switch
              question={currentQuestion} 
              onAnswer={handleAnswer} 
              selectedValue={selectedValue} 
            />
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
};

export default Quiz;
