import React from "react";
import { Trash2 } from "lucide-react";
import { NavLink } from "react-router";

export default function Sidebar({ reviewedProblems, removeFromReview }) {
  return (
    <aside className="w-64 bg-[#4A148C] text-white p-5 flex flex-col justify-between min-h-screen">
      <div>
        {/* Logo and Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-[#B8860B] rounded-md flex items-center justify-center font-bold">
            ALO
          </div>
          <h1 className="font-semibold text-lg">Adaptive Learning</h1>
        </div>

        <NavLink
  to="/"
  className={({ isActive }) =>
    `block px-4 py-2 rounded-md hover:bg-[#7B1FA2]/20 ${
      isActive ? "bg-[#7B1FA2]/20 font-semibold" : ""
    }`
  }
>
   Home
</NavLink>


        {/* Navigation */}
        <nav className="space-y-2">
          <NavLink
            to="/assessments"
            end
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md font-medium text-sm ${
                isActive ? "bg-[#B8860B]" : "hover:bg-[#7B1FA2]/30"
              }`
            }
          >
            Assessments
          </NavLink>

          <NavLink
            to="/problems"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md font-medium text-sm ${
                isActive ? "bg-[#B8860B]" : "hover:bg-[#7B1FA2]/30"
              }`
            }
          >
            Problems
          </NavLink>

          <NavLink
            to="/review"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md font-medium text-sm ${
                isActive ? "bg-[#B8860B]" : "hover:bg-[#7B1FA2]/30"
              }`
            }
          >
             Review Questions
          </NavLink>
        </nav>

        {/* Review Section */}
        <div className="mt-8">
          <h3 className="font-semibold text-[#F7F4F3] text-sm mb-3 uppercase tracking-wide">
            Marked for Review
          </h3>
          {reviewedProblems.length === 0 ? (
            <p className="text-xs text-[#C1B6D1]">No questions marked yet.</p>
          ) : (
            <ul className="space-y-2 max-h-56 overflow-y-auto pr-2">
              {reviewedProblems.map((q) => (
                <li
                  key={q.id}
                  className="flex items-center justify-between bg-[#7B1FA2]/20 px-2 py-1 rounded text-xs"
                >
                  <span className="truncate w-40">{q.text.slice(0, 40)}...</span>
                  <button
                    onClick={() => removeFromReview(q.id)}
                    title="Remove"
                    className="hover:text-[#B8860B]"
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-[#D1B3FF] mt-4">
        © 2025 ALO — Crafted with 💜
      </div>
    </aside>
  );
}


