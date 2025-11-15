import React from 'react';

export default function FilterBar({
  topics,
  selectedTopics,
  onToggleTopic,
  difficulty,
  setDifficulty,
  timeRange,
  setTimeRange,
  search,
  setSearch
}) {
  return (
    <div className="bg-[#F7F4F3] border border-[#B8860B]/40 rounded-xl p-5 shadow-sm">
      <h3 className="flex items-center gap-2 text-[#4A148C] font-semibold text-lg mb-3">
        <span className="text-[#B8860B] text-xl">✦</span> Filter By
      </h3>

      <div className="relative mb-4">
        <span className="absolute left-3 top-2.5 text-[#7B1FA2]">🔎</span>
        <input
          type="text"
          placeholder="Search problems or topics..."
          className="w-full pl-10 p-2 rounded-md border border-[#B8860B]/40 text-[#4A148C]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mb-5">
        <p className="font-medium text-[#4A148C] mb-2">Topics</p>
        <div className="flex flex-wrap gap-3">
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => onToggleTopic(t)}
              className={`px-3 py-1 rounded-full border text-sm font-medium ${
                selectedTopics.includes(t)
                  ? "bg-[#B8860B]/20 border-[#B8860B] text-[#4A148C]"
                  : "border-[#B8860B]/30 text-[#7B1FA2] hover:border-[#B8860B]/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <p className="font-medium text-[#4A148C] mb-2">Difficulty</p>
        <div className="flex items-center gap-4 flex-wrap">
          {['All','Easy','Medium','Hard'].map((level, idx) => (
            <label key={level} className="flex items-center gap-1 text-[#7B1FA2]">
              <input
                type="radio"
                name="difficulty"
                value={idx}
                checked={difficulty === idx}
                onChange={() => setDifficulty(idx)}
              />
              <span className={`text-sm ${
                level === 'Easy' ? 'text-green-700' : level === 'Medium' ? 'text-amber-700' : level === 'Hard' ? 'text-red-700' : 'text-[#7B1FA2]'
              }`}>{level}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-medium text-[#4A148C] mb-2">Estimated Time</p>
        <div className="flex items-center gap-4 flex-wrap">
          {['All','<3','<5','<10'].map((t, idx) => (
            <label key={t} className="flex items-center gap-1 text-[#7B1FA2]">
              <input
                type="radio"
                name="time"
                value={idx}
                checked={timeRange === (idx===0 ? 0 : Number(t.replace('<','')))}
                onChange={() => setTimeRange(idx===0 ? 0 : Number(t.replace('<','')))}
              />
              <span className="text-sm">{t}{idx===0?'':' min'}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
