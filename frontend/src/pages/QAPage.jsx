import { useState, useEffect, useRef } from 'react';
import { askQuestion, getChatHistory } from '../api';
import { Link } from 'react-router-dom';

const SAMPLE_QUESTIONS = [
  "What is the best book for learning Python?",
  "Recommend me a dark fantasy book with a negative sentiment.",
  "What is the summary of 'The Catcher in the Rye'?",
  "Are there any books about artificial intelligence?"
];

const QAPage = () => {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await getChatHistory();
      setHistory(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAsk = async () => {
    if (!question.trim()) return;
    try {
      setLoading(true);
      setCurrentAnswer(null);
      const res = await askQuestion(question);
      setCurrentAnswer(res.data);
      setQuestion("");
      fetchHistory();
    } catch (e) {
      console.error(e);
      setCurrentAnswer({
         question: question,
         answer: "Running in Demo AI Mode (Fallback Enabled).",
         sources: []
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSampleClick = (q) => {
    setQuestion(q);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 mt-20">
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 inline-flex items-center tracking-tight">
          <span className="text-primary mr-4 text-5xl">💬</span> Ask BookIntel AI
        </h1>
        <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">Query the entire library using our semantic search engine and RAG pipeline.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mb-10 animate-fade-in-up delay-100">
        <textarea
          ref={textareaRef}
          className="w-full p-5 bg-gray-50/50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-primary outline-none transition-all resize-none text-gray-900 text-lg font-medium"
          rows="3"
          placeholder="Ask anything about the books..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        ></textarea>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-5 gap-4">
          <div className="flex flex-wrap gap-2 max-w-2xl">
            {SAMPLE_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSampleClick(q)}
                className="text-xs bg-white hover:bg-blue-50 text-gray-600 hover:text-primary py-2 px-4 rounded-xl transition-all font-bold border border-gray-200 shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>
          
          <button
            onClick={handleAsk}
            disabled={loading || !question.trim()}
            className={`w-full md:w-auto min-w-[140px] py-3.5 px-8 rounded-xl font-bold text-white shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-blue-100
              ${loading || !question.trim() ? 'bg-blue-300 shadow-none cursor-not-allowed' : 'bg-primary hover:bg-blue-700 hover:shadow-lg'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <span className="flex gap-1 items-center mr-2">
                  <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                  <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                </span>
                Thinking...
              </span>
            ) : (
              <span className="flex items-center justify-center text-lg">
                Ask <span className="ml-2 font-black">→</span>
              </span>
            )}
          </button>
        </div>
      </div>

      {currentAnswer && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-6 md:p-8 border border-blue-100 shadow-sm mb-12 animate-fade-in-up">
          <div className="flex items-center mb-4">
             <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-md font-black">AI</div>
             <h3 className="text-xl font-black text-gray-900 ml-4 tracking-tight">Answer</h3>
          </div>
          <div className="pl-0 md:pl-14">
             <p className="text-gray-800 text-lg leading-relaxed font-medium whitespace-pre-wrap">{currentAnswer.answer}</p>
             
             {currentAnswer.sources && currentAnswer.sources.length > 0 && (
               <div className="mt-6 pt-5 border-t border-blue-200/50">
                 <p className="text-xs font-black text-indigo-400 mb-3 uppercase tracking-widest">Matched Resources:</p>
                 <div className="flex flex-wrap gap-2">
                   {currentAnswer.sources.map((s, i) => (
                     <Link 
                       key={i} 
                       to={`/books/${s.book_id}`}
                       className="inline-flex items-center bg-white border border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 text-indigo-700 text-sm font-bold py-2 px-4 rounded-xl transition-all shadow-sm"
                     >
                       <span className="truncate max-w-[200px]">{s.title}</span>
                     </Link>
                   ))}
                 </div>
               </div>
             )}
          </div>
        </div>
      )}

      {history && history.length > 0 && (
        <div className="animate-fade-in-up delay-200">
          <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center pb-2 tracking-tight">
            <span className="mr-3 text-3xl">🕒</span> History
          </h2>
          <div className="space-y-6">
            {history.map((h) => (
              <div key={h.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 hover:shadow-md transition-all">
                <div className="flex gap-4 mb-5 items-start">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex flex-col items-center justify-center text-gray-500 font-black flex-shrink-0 mt-1 shadow-inner">U</div>
                  <div className="flex-grow pt-1">
                     <p className="text-gray-900 font-bold text-lg">{h.question}</p>
                     <span className="text-xs text-gray-400 font-bold mt-1 uppercase tracking-wider">{new Date(h.created_at).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex gap-4 pl-0 md:pl-14 items-start">
                  <div className="hidden md:flex w-10 h-10 rounded-xl bg-blue-100/50 items-center justify-center text-primary font-black flex-shrink-0 shadow-sm border border-blue-100">AI</div>
                  <div className="bg-gray-50/70 rounded-2xl p-5 flex-grow border border-gray-100">
                    <p className="text-gray-700 leading-relaxed font-medium">{h.answer}</p>
                    {h.sources && h.sources.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200/70">
                        <div className="flex flex-wrap gap-2">
                          {h.sources.map((s, i) => (
                            <Link 
                              key={i} 
                              to={`/books/${s.book_id}`}
                              className="text-xs bg-white text-gray-600 font-bold border border-gray-200 shadow-sm rounded-lg px-3 py-1.5 hover:border-gray-400 hover:text-gray-900 transition-all"
                            >
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QAPage;
