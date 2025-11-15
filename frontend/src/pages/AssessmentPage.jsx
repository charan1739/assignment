import React, { useState } from "react";
import FilterBar from "../components/FilterBar";
import ProblemCard from "../components/ProblemCard";

const TOPICS = ["Algebra", "Arithmetic", "Calculus", "Geometry", "Statistics"];

export default function AssessmentPage({ BASE_URL, toggleReview, reviewedProblems }) {
  const [studentProfile, setStudentProfile] = useState({
    id: "stu1",
    mastered_topics: ["Basic Arithmetic"],
    learning_goals: ["Algebra"],
  });
  const [assessmentRequest, setAssessmentRequest] = useState({
    max_total_time_minutes: 15,
    pedagogical_strategy: "NEW_TOPIC_INTRODUCTION",
  });
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const [selectedTopics, setSelectedTopics] = useState([]);
  const [difficulty, setDifficulty] = useState(0);
  const [timeRange, setTimeRange] = useState(0);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const filteredProblems = () => {
    if (!assessmentResult) return [];
    const arr = assessmentResult.executor_output?.selected_problems || [];
    return arr.filter((p) => {
      if (
        search &&
        !(
          p.text.toLowerCase().includes(search.toLowerCase()) ||
          p.topic.toLowerCase().includes(search.toLowerCase())
        )
      )
        return false;
      if (selectedTopics.length && !selectedTopics.includes(p.topic)) return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      if (timeRange && p.estimated_time_to_solve_minutes > timeRange) return false;
      return true;
    });
  };

  const problems = filteredProblems();
  const totalPages = Math.ceil(problems.length / itemsPerPage);
  const paginatedProblems = problems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const onToggleTopic = (t) =>
    setSelectedTopics((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/assessments/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_profile: studentProfile,
          assessment_request: assessmentRequest,
        }),
      });
      if (!res.ok) throw new Error("Generate failed");
      const data = await res.json();
      setAssessmentResult(data);
      setAlert({ type: "success", message: "Assessment generated successfully!" });
      setCurrentPage(1);
    } catch (e) {
      console.error(e);
      setAlert({ type: "error", message: "Failed to generate assessment." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Filter + Student Profile side by side */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Student Profile Box */}
        <div className="bg-white border border-[#B8860B]/40 p-5 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg text-[#4A148C] mb-3">
            🧠 Student Profile
          </h3>
          <label className="text-xs font-medium">Student ID</label>
          <input
            className="w-full border p-2 rounded mb-3"
            value={studentProfile.id}
            onChange={(e) =>
              setStudentProfile({ ...studentProfile, id: e.target.value })
            }
          />
          <label className="text-xs font-medium">Mastered Topics (comma)</label>
          <input
            className="w-full border p-2 rounded mb-3"
            value={studentProfile.mastered_topics.join(", ")}
            onChange={(e) =>
              setStudentProfile({
                ...studentProfile,
                mastered_topics: e.target.value.split(",").map((s) => s.trim()),
              })
            }
          />
          <label className="text-xs font-medium">Learning Goals (comma)</label>
          <input
            className="w-full border p-2 rounded mb-4"
            value={studentProfile.learning_goals.join(", ")}
            onChange={(e) =>
              setStudentProfile({
                ...studentProfile,
                learning_goals: e.target.value.split(",").map((s) => s.trim()),
              })
            }
          />
          <h3 className="font-semibold text-lg text-[#4A148C] mb-3">
            🧩 Assessment Request
          </h3>
          <label className="text-xs font-medium">Max total time (min)</label>
          <input
            type="number"
            className="w-full border p-2 rounded mb-3"
            value={assessmentRequest.max_total_time_minutes}
            onChange={(e) =>
              setAssessmentRequest({
                ...assessmentRequest,
                max_total_time_minutes: Number(e.target.value),
              })
            }
          />
          <label className="text-xs font-medium">Strategy</label>
          <select
            className="w-full border p-2 rounded mb-4"
            value={assessmentRequest.pedagogical_strategy}
            onChange={(e) =>
              setAssessmentRequest({
                ...assessmentRequest,
                pedagogical_strategy: e.target.value,
              })
            }
          >
            <option>NEW_TOPIC_INTRODUCTION</option>
            <option>REVIEW</option>
            <option>MIXED</option>
          </select>
          <button
            onClick={generate}
            disabled={loading}
            className="w-full bg-[#4A148C] text-white py-2 rounded hover:bg-[#7B1FA2] transition"
          >
            {loading ? "Generating..." : "Generate Assessment"}
          </button>
        </div>

        {/* Filter Bar */}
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

      {/* Alert */}
      {alert && (
        <div
          className={`mb-4 p-3 rounded ${
            alert.type === "error"
              ? "bg-red-50 border border-red-200 text-red-600"
              : "bg-green-50 border border-green-200 text-green-700"
          }`}
        >
          {alert.message}
        </div>
      )}

      {/* Assessment Results */}
      {assessmentResult ? (
        <div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-[#B8860B]/40 mb-5">
            <h4 className="font-semibold text-[#4A148C] text-lg">Assessment Plan</h4>
            <p className="text-sm text-[#7B1FA2] mt-2">
              Plan ID: {assessmentResult.planner_output?.plan_id}
            </p>
            <p className="text-sm text-[#7B1FA2]">
              Reasoning: {assessmentResult.planner_output?.reasoning_log}
            </p>
          </div>

          {/* Problems */}
          {paginatedProblems.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {paginatedProblems.map((q) => (
                  <ProblemCard
                    key={q.id}
                    p={q}
                    toggleReview={toggleReview}
                    reviewedProblems={reviewedProblems}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 border rounded ${
                        currentPage === i + 1
                          ? "bg-[#B8860B] text-white"
                          : "border-[#B8860B]/40 text-[#4A148C]"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="bg-[#FDF6EC] border border-[#B8860B]/40 p-6 rounded-xl text-center text-[#7B1FA2]">
              No problems match your current filters.
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg text-center text-gray-500">
          No assessment yet. Generate one to begin.
        </div>
      )}
    </div>
  );
}
