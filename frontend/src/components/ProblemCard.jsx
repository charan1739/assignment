import React from 'react';

export default function ProblemCard({ p, toggleReview, reviewedProblems, onEdit }) {
  const isMarked = reviewedProblems && reviewedProblems.some(q=>q.id===p.id);

  const difficultyLabel = p.difficulty===1 ? 'Easy' : p.difficulty===2 ? 'Medium' : 'Hard';
  const difficultyColor = p.difficulty===1 ? 'text-green-700' : p.difficulty===2 ? 'text-amber-700' : 'text-red-700';

  return (
    <div className="bg-white border border-[#B8860B]/40 rounded-lg p-4 shadow-sm hover:shadow-md transition relative">
      <div className="flex justify-between items-center mb-1">
        <span className="font-medium text-[#4A148C]">{p.topic} • <span className={difficultyColor + ' ml-1 text-sm font-medium'}>{difficultyLabel}</span></span>
        <span className="text-sm text-[#7B1FA2]">{p.estimated_time_to_solve_minutes} min</span>
      </div>

      <p className="text-sm text-[#4A148C] mb-3">{p.text}</p>

      <div className="flex justify-between items-center">
        <div className="text-xs text-[#7B1FA2]">ID: {p.id.slice(0,8)}</div>
        <div className="flex gap-2">
          <button onClick={()=>onEdit && onEdit(p)} className="flex items-center gap-1 px-3 py-1 border rounded text-sm border-[#B8860B]/40 hover:bg-[#B8860B]/20">
            ✏️ Edit
          </button>
          <button onClick={()=>toggleReview && toggleReview(p)} className={`flex items-center gap-1 px-3 py-1 border rounded text-sm ${isMarked ? 'border-[#B8860B] bg-[#B8860B]/20':'border-[#B8860B]/40 hover:bg-[#B8860B]/20'}`}>
            {isMarked ? '★ Marked' : '☆ Mark for Review'}
          </button>
        </div>
      </div>
    </div>
  );
}
