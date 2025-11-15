import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Sidebar from "./components/Sidebar";
import AssessmentPage from "./pages/AssessmentPage";
import ProblemsPage from "./pages/ProblemsPage";
import ReviewPage from "./pages/ReviewPage";
import HomePage from "./pages/HomePage";


export default function App() {
  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  // Review state (persistent)
  const [reviewedProblems, setReviewedProblems] = useState(() => {
    const saved = localStorage.getItem("reviewedProblems");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("reviewedProblems", JSON.stringify(reviewedProblems));
  }, [reviewedProblems]);

  const toggleReview = (problem) => {
    setReviewedProblems((prev) => {
      const exists = prev.find((p) => p.id === problem.id);
      if (exists) {
        return prev.filter((p) => p.id !== problem.id);
      } else {
        return [...prev, problem];
      }
    });
  };

  const removeFromReview = (id) => {
    setReviewedProblems((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Router>
      <div className="min-h-screen flex bg-[#F7F4F3] text-[#4A148C]">
        <Sidebar
          reviewedProblems={reviewedProblems}
          removeFromReview={removeFromReview}
        />
        <main className="flex-1 p-6 overflow-y-auto">
          <Routes>
            <Route
              path="/assessments"
              element={
                <AssessmentPage
                  BASE_URL={BASE_URL}
                  toggleReview={toggleReview}
                  reviewedProblems={reviewedProblems}
                />
              }
            />
            <Route
              path="/problems"
              element={
                <ProblemsPage
                  BASE_URL={BASE_URL}
                  toggleReview={toggleReview}
                  reviewedProblems={reviewedProblems}
                />
              }
            />
            <Route
              path="/review"
              element={
                <ReviewPage
                  reviewedProblems={reviewedProblems}
                  removeFromReview={removeFromReview}
                />
              }
            />
            <Route path="/" element={<HomePage />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}
