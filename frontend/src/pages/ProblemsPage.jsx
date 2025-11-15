import React, { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ProblemCard from "../components/ProblemCard";
import EditModal from "../components/EditModal";

const TOPICS = ["Algebra", "Arithmetic", "Calculus", "Geometry", "Statistics"];

export default function ProblemsPage({ BASE_URL , toggleReview, reviewedProblems }) {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [difficulty, setDifficulty] = useState(0);
  const [timeRange, setTimeRange] = useState(0);
  const [search, setSearch] = useState("");
  const [alert, setAlert] = useState(null);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);

  const pageSize = 6;

  useEffect(() => {
    fetchProblems();
  }, []);

  async function fetchProblems() {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/problems`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setProblems(data);
    } catch (e) {
      console.error(e);
      setAlert({
        type: "error",
        message:
          "⚠️ Could not load problems from backend. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }

  function onToggleTopic(t) {
    setSelectedTopics((s) =>
      s.includes(t) ? s.filter((x) => x !== t) : [...s, t]
    );
    setPage(1);
  }

  function filtered() {
    return problems.filter((p) => {
      if (
        search &&
        !(
          p.text.toLowerCase().includes(search.toLowerCase()) ||
          p.topic.toLowerCase().includes(search.toLowerCase())
        )
      )
        return false;
      if (selectedTopics.length && !selectedTopics.includes(p.topic))
        return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      if (timeRange && p.estimated_time_to_solve_minutes > timeRange)
        return false;
      return true;
    });
  }

  const results = filtered();
  const total = Math.ceil(results.length / pageSize);
  const paged = results.slice((page - 1) * pageSize, page * pageSize);

  function onEdit(p) {
    setEditing(p);
  }

  function onSaveUpdated(updated) {
    setProblems((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
    setAlert({ type: "success", message: "✅ Problem updated successfully!" });
  }

  return (
    <div className="transition-colors">
      <div className="mb-4">
        <FilterBar
          topics={TOPICS}
          selectedTopics={selectedTopics}
          onToggleTopic={onToggleTopic}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
          search={search}
          setSearch={setSearch}
        />
      </div>

      {/* Inline alert messages */}
      {alert && (
        <div
          className={`mb-4 p-3 rounded-xl border ${
            alert.type === "error"
              ? "bg-red-50 border-red-200 text-red-700"
              : "bg-green-50 border-green-200 text-green-700"
          }`}
        >
          {alert.message}
        </div>
      )}

      {loading ? (
        <div className="text-[#7B1FA2] font-medium">Loading problems...</div>
      ) : results.length === 0 ? (
        <div className="mt-8 bg-[#FDF6EC] border border-[#B8860B]/40 p-5 rounded-xl text-center text-[#4A148C] shadow-sm">
          <h3 className="text-lg font-semibold mb-2">No Problems Found</h3>
          <p className="text-sm text-[#7B1FA2]">
            No problems match your current filters. Try adjusting the search,
            topic, difficulty, or time filters.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            {paged.map((p) => (
              <ProblemCard key={p.id} p={p} toggleReview={toggleReview} reviewedProblems={reviewedProblems} />

            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex justify-center items-center gap-3">
            <button
              onClick={() => setPage((s) => Math.max(1, s - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-md border border-[#B8860B]/60 text-[#4A148C] font-medium hover:bg-[#F7F4F3] disabled:opacity-50 transition"
            >
              Previous
            </button>
            <span className="text-[#4A148C] text-sm font-medium">
              Page {page} of {total || 1}
            </span>
            <button
              onClick={() => setPage((s) => Math.min(total || 1, s + 1))}
              disabled={page === total || total === 0}
              className="px-4 py-2 rounded-md border border-[#B8860B]/60 text-[#4A148C] font-medium hover:bg-[#F7F4F3] disabled:opacity-50 transition"
            >
              Next
            </button>
          </div>
        </>
      )}

      {editing && (
        <EditModal
          problem={editing}
          onClose={() => setEditing(null)}
          onSave={onSaveUpdated}
          BASE_URL={BASE_URL}
          setAlert={setAlert}
        />
      )}
    </div>
  );
}
