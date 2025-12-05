import React from 'react';
import { AIAnalysisResult } from '../types';

interface AIAnalysisProps {
  analysis: AIAnalysisResult | null;
  loading: boolean;
  onAnalyze: () => void;
}

const AIAnalysis: React.FC<AIAnalysisProps> = ({ analysis, loading, onAnalyze }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-xl border border-indigo-500/30 shadow-2xl my-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h3 className="text-2xl font-bold text-white">AI Phân Tích (Powered by Gemini)</h3>
        </div>
        {!analysis && !loading && (
          <button
            onClick={onAnalyze}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-indigo-500/50 flex items-center gap-2"
          >
            <span>✨ Phân tích ngay</span>
          </button>
        )}
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-8 text-indigo-300">
           <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
           <p className="animate-pulse">Gemini đang đọc các đánh giá...</p>
        </div>
      )}

      {analysis && !loading && (
        <div className="space-y-6 animate-fade-in-up">
          <div>
            <h4 className="text-indigo-300 font-semibold mb-2 uppercase text-xs tracking-wider">Tổng quan</h4>
            <p className="text-gray-200 leading-relaxed italic border-l-4 border-indigo-500 pl-4">
              "{analysis.summary}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                <span>👍</span> Điểm tích cực
              </h4>
              <ul className="space-y-2">
                {analysis.pros.map((item, idx) => (
                  <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-red-400 font-semibold mb-3 flex items-center gap-2">
                <span>👎</span> Điểm hạn chế
              </h4>
              <ul className="space-y-2">
                {analysis.cons.map((item, idx) => (
                  <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                    <span className="text-red-500 mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="flex items-center justify-end">
             <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
               analysis.sentiment === 'positive' ? 'bg-green-900 text-green-300' :
               analysis.sentiment === 'negative' ? 'bg-red-900 text-red-300' :
               'bg-gray-700 text-gray-300'
             }`}>
               Cảm xúc chung: {analysis.sentiment === 'positive' ? 'Tích cực' : analysis.sentiment === 'negative' ? 'Tiêu cực' : 'Trung lập'}
             </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalysis;