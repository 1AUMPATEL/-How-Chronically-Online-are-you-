import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useQuizStore from '../store/useQuizStore';
import ResultCard from '../components/ResultCard';
import PageTransition from '../components/PageTransition';

const Result = () => {
  const { result, isFinished } = useQuizStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect home if they haven't finished quiz
    if (!isFinished || !result) {
      navigate('/');
    }
  }, [isFinished, result, navigate]);

  if (!result) return null;

  return (
    <PageTransition>
      <div className="min-h-[80vh] py-12 px-4 flex flex-col items-center select-none">
        <ResultCard result={result} />
        
        <div className="mt-12 text-center">
          <Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors underline font-mono text-sm tracking-wider">
            &gt; ACCESS_PERSONAL_DASHBOARD
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default Result;
