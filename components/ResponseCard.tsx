import React from 'react';
import { MBTI_DATA } from '../constants';
import { MBTIResponse } from '../types';
import { Quote } from 'lucide-react';

interface ResponseCardProps {
  data: MBTIResponse;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({ data }) => {
  const mbtiInfo = MBTI_DATA[data.mbtiCode.toUpperCase()];
  
  if (!mbtiInfo) return null;

  // Extract base color class for background highlights (e.g., bg-purple-100 -> bg-purple-500 for text)
  // This is a simple heuristic mapping for the demo.
  let accentColorClass = "text-slate-600 bg-slate-100";
  if (mbtiInfo.color.includes("purple")) accentColorClass = "text-purple-700 bg-purple-50 border-purple-200";
  if (mbtiInfo.color.includes("green")) accentColorClass = "text-green-700 bg-green-50 border-green-200";
  if (mbtiInfo.color.includes("blue")) accentColorClass = "text-blue-700 bg-blue-50 border-blue-200";
  if (mbtiInfo.color.includes("amber")) accentColorClass = "text-amber-700 bg-amber-50 border-amber-200";

  return (
    <div className={`flex flex-col h-full bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border ${mbtiInfo.color} group`}>
      {/* Header */}
      <div className={`px-4 py-3 border-b flex justify-between items-center ${mbtiInfo.color} bg-opacity-10`}>
        <span className="font-bold text-lg tracking-wider">{mbtiInfo.code}</span>
        <span className="text-xs font-medium opacity-80">{mbtiInfo.name}</span>
      </div>
      
      {/* Keyword Section */}
      <div className="pt-5 px-5 pb-0">
        <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold tracking-wide border ${accentColorClass} transform group-hover:scale-105 transition-transform duration-300`}>
          <span className="mr-1 opacity-70">#</span>
          {data.keyword}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 pt-3 flex-grow relative">
        <Quote className="absolute top-2 right-4 text-slate-100 w-8 h-8 transform rotate-180" />
        <p className="text-slate-700 leading-relaxed text-sm relative z-10">
          {data.content}
        </p>
      </div>
    </div>
  );
};