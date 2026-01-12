import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface InputAreaProps {
  onSubmit: (question: string) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-10 sticky top-4 z-20">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
        <div className="relative flex items-center bg-white rounded-xl shadow-xl overflow-hidden p-2">
          <div className="pl-3 text-slate-400">
             <Sparkles size={20} />
          </div>
          <input
            type="text"
            className="flex-grow p-4 text-slate-700 text-lg placeholder-slate-400 focus:outline-none"
            placeholder="어떤 상황이나 질문을 입력해보세요... (예: 친구가 약속 시간에 1시간 늦었을 때)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300
              ${!input.trim() || isLoading 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg active:scale-95'}
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>분석하기</span>
                <Send size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};