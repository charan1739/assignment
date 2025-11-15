import React, { useState } from "react";
import { Trash2, Search } from "lucide-react";

export default function ReviewPage({ reviewedProblems, removeFromReview }) {
  const [search, setSearch] = useState("");

  const filtered = reviewedProblems.filter(
    (q) =>
      q.text.toLowerCase().includes(search.toLowerCase()) ||
      q.topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#4A148C] mb-4">
        ⭐ Review Questions
      </h2>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-2.5 text-[#7B1FA2]" size={18} />
        <input
          placeholder="Search your review questions..."
          className="w-full pl-10 p-2 border rounded-md border-[#B8860B]/40 text-[#4A148C]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#FDF6EC] border border-[#B8860B]/40 p-6 rounded-xl text-center text-[#7B1FA2]">
          <p>No questions marked for review yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((q) => (
            <div
              key={q.id}
              className="bg-white border border-[#B8860B]/40 rounded-lg p-4 shadow-sm"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-medium text-[#4A148C]">{q.topic}</span>
                <span className="text-sm text-[#7B1FA2]">
                  {q.estimated_time_to_solve_minutes} min
                </span>
              </div>
              <p className="text-sm text-[#4A148C] mb-3">{q.text}</p>

              <div className="flex justify-between items-center">
                <span
                  className={`text-xs font-semibold ${
                    q.difficulty === 1
                      ? "text-green-700"
                      : q.difficulty === 2
                      ? "text-amber-700"
                      : "text-red-700"
                  }`}
                >
                  {q.difficulty === 1
                    ? "Easy"
                    : q.difficulty === 2
                    ? "Medium"
                    : "Hard"}
                </span>
                <button
                  onClick={() => removeFromReview(q.id)}
                  className="flex items-center gap-1 px-2 py-1 border border-[#B8860B]/40 text-sm rounded hover:bg-[#B8860B]/20"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

