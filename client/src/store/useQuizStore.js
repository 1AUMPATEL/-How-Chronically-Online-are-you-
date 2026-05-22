import { create } from 'zustand';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { quizData } from '../utils/quizData';

const useQuizStore = create((set, get) => ({
  currentQuestionIndex: 0,
  answers: {}, // map of questionId -> value
  isFinished: false,
  result: null,
  isSubmitting: false,

  setAnswer: (questionId, value) => set((state) => ({
    answers: { ...state.answers, [questionId]: value }
  })),

  nextQuestion: () => set((state) => ({
    currentQuestionIndex: state.currentQuestionIndex + 1
  })),

  previousQuestion: () => set((state) => ({
    currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1)
  })),

  submitQuiz: async () => {
    const { answers } = get();
    set({ isSubmitting: true });

    // Format answers for the backend API requirements
    // Backend expects: [{ category, value }]
    const formattedAnswers = quizData.map((q) => ({
      category: q.category,
      value: answers[q.id] !== undefined ? answers[q.id] : 0 // Default to 0 if skipped, though UI forces answer
    }));

    try {
      const response = await api.post('/quiz/submit', { answers: formattedAnswers });
      set({ 
        isFinished: true, 
        result: response.data.data,
        isSubmitting: false 
      });
      toast.success('Analysis complete');
      return true;
    } catch (error) {
      set({ isSubmitting: false });
      return false;
    }
  },

  resetQuiz: () => set({
    currentQuestionIndex: 0,
    answers: {},
    isFinished: false,
    result: null,
    isSubmitting: false
  })
}));

export default useQuizStore;
