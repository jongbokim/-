import React, { useState } from 'react';
import { InputArea } from './components/InputArea';
import { GroupSection } from './components/GroupSection';
import { MBTIGroup, MBTIResponse } from './types';
import { fetchMBTIResponses } from './services/gemini';
import { BrainCircuit, MessageSquareQuote } from 'lucide-react';

const App: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [responses, setResponses] = useState<MBTIResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (question: string) => {
    setLoading(true);
    setError(null);
    setCurrentQuestion(question);
    setResponses([]);

    try {
      const data = await fetchMBTIResponses(question);
      setResponses(data);
    } catch (err) {
      setError('MBTI 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const hasResponses = responses.length > 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
                <BrainCircuit className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">MBTI Omni-Chat</h1>
          </div>
          <p className="text-slate-500 text-sm max-w-md">
            질문을 던지면 16가지 성격 유형이 어떻게 반응하는지 동시에 보여드립니다.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        
        <InputArea onSubmit={handleSearch} isLoading={loading} />

        {error && (
          <div className="max-w-3xl mx-auto mb-8 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Display Question */}
        {currentQuestion && !loading && !error && (
          <div className="mb-10 text-center animate-fade-in">
            <div className="inline-block bg-white px-6 py-3 rounded-full shadow-sm border border-slate-100">
              <span className="text-slate-400 mr-2">Q.</span>
              <span className="text-lg font-medium text-slate-800">{currentQuestion}</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
             <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <BrainCircuit className="w-6 h-6 text-indigo-600 opacity-50" />
                </div>
             </div>
             <p className="text-slate-500 animate-pulse font-medium">16가지 성격들이 머리를 맞대고 고민 중입니다...</p>
          </div>
        )}

        {/* Results Grid */}
        {hasResponses && (
          <div className="space-y-6 animate-slide-up pb-20">
            <GroupSection group={MBTIGroup.ANALYSTS} responses={responses} />
            <GroupSection group={MBTIGroup.DIPLOMATS} responses={responses} />
            <GroupSection group={MBTIGroup.SENTINELS} responses={responses} />
            <GroupSection group={MBTIGroup.EXPLORERS} responses={responses} />
          </div>
        )}
        
        {/* Empty State */}
        {!hasResponses && !loading && !currentQuestion && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <MessageSquareQuote size={64} className="mb-4 opacity-20" />
                <p>궁금한 내용을 입력하고 분석하기를 눌러주세요.</p>
            </div>
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-slate-400 text-sm">
          Powered by Gemini 3.0 • Designed for MBTI Enthusiasts
        </div>
      </footer>
      
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slide-up {
            animation: slideUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;