import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BookOpen, CheckCircle, ArrowRight, Brain } from 'lucide-react';

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [textResponse, setTextResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await axios.post('http://localhost:8000/api/quizzes/submit', {
        studentId: user.profileId,
        quizId: id || 'sample-quiz-id',
        score: 85, // Mock score
        answers: { q1: 'A', q2: 'C' },
        textResponse: textResponse
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-2xl mx-auto py-12 animate-in zoom-in duration-500">
        <div className="glass-card text-center">
          <div className="w-20 h-20 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <p className="text-text-muted mb-8">You've earned +10 points and improved your engagement score.</p>
          
          {result.conceptAnalysis && (
            <div className="p-6 rounded-2xl bg-primary/10 text-left mb-8 border border-primary/20">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <Brain size={24} />
                <h3 className="font-bold">AI Concept Analysis</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">Based on your open-ended response, the AI detected the following concepts:</p>
              <div className="flex flex-wrap gap-2">
                {result.conceptAnalysis.detected_concepts.map((concept, i) => (
                  <span key={i} className="badge bg-primary/20 text-primary">{concept}</span>
                ))}
              </div>
            </div>
          )}

          <button onClick={() => navigate('/student')} className="primary w-full py-4 flex items-center justify-center gap-2">
            Back to Dashboard <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <header className="mb-12 flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-secondary/20 text-secondary">
          <BookOpen size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Concept Assessment</h1>
          <p className="text-text-muted">Subject: Advanced Mathematics</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="glass-card">
          <p className="text-lg font-semibold mb-4">Question 1: Explain the fundamental theorem of calculus in your own words.</p>
          <textarea 
            className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-6 text-white focus:outline-none focus:border-primary transition-all"
            placeholder="Type your explanation here..."
            value={textResponse}
            onChange={(e) => setTextResponse(e.target.value)}
            required
          />
          <p className="text-xs text-text-muted mt-4 italic flex items-center gap-2">
            <Brain size={12} /> Our AI will analyze your response to identify your conceptual strengths.
          </p>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="primary w-full py-4 flex items-center justify-center gap-2"
        >
          {isSubmitting ? 'Analyzing Response...' : 'Submit Assessment'} <ArrowRight size={20} />
        </button>
      </form>
    </div>
  );
};

export default QuizPage;
