# 🚀 Adaptive Learning Orchestrator (Frontend + Backend)

**Final Assignment – Adaptive Learning Orchestrator**
Built with **FastAPI (Python 3.10+)** and **React (Vite)**

---

## 📘 Project Overview

The Adaptive Learning Orchestrator is a modular, decoupled full-stack system that generates personalized assessments for students based on their learning goals and available time.
The system follows a two-stage orchestration pattern:

1. 🧠 **Planner** – Converts high-level student intent into a structured `AssessmentPlan`.
2. ⚙️ **Executor** – Executes the plan by selecting suitable problems from the problem bank and building the final `GeneratedAssessment`.

A dedicated **React frontend** allows users to submit goals, generate assessments, and view selected questions with clean UI components.

---

## 🎯 Objective (Assignment Requirements)

* Accept a **StudentProfile** and an **AssessmentRequest**.
* Generate an **AssessmentPlan** using a Planner module.
* Use an Executor module to build the **GeneratedAssessment**.
* Return a combined JSON response containing both outputs.
* Provide CRUD APIs for managing a question database.
* Build a frontend UI to interact with the API.

---

## 🧩 Architectural Design

### 🧠 Planner

* **Responsibility:** Reasoning component that transforms ambiguous student inputs into a machine-readable plan.
* **Takes:** `StudentProfile`, `AssessmentRequest`
* **Outputs:** `AssessmentPlan`
* **Decides:**

  * Target topics
  * Question counts
  * Difficulty distribution
  * Time allocation

---

### ⚙️ Executor

* **Responsibility:** Acting component that uses the `AssessmentPlan` to select actual questions.
* **Takes:** `AssessmentPlan`
* **Outputs:** `GeneratedAssessment`
* **Performs:**

  * Topic filtering
  * Difficulty-based selection
  * Time fairness
  * Fallback selection for missing topics

---

## 🔄 Orchestration Flow

```text
Client (Frontend)
       ↓
POST /api/assessments/generate
       ↓
Planner (creates plan)
       ↓
Executor (executes plan)
       ↓
Combined JSON Response
```

---

## 📦 Project Structure

```
adaptive_learning_orchestrator/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── app/
│   │   ├── routes/
│   │   │   ├── assessments.py
│   │   │   └── problems.py
│   │   ├── services/
│   │   │   ├── planner.py
│   │   │   └── executor.py
│   │   ├── models/
│   │   │   └── problem_model.py
│   │   ├── utils/
│   │   │   └── helper.py
│   └── data/
│       └── problems.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── AssessmentPage.jsx
    │   │   ├── ProblemsPage.jsx
    │   │   └── Home.jsx
    │   ├── api/
    │   │   └── assessmentApi.js
    │   ├── components/
    │   └── App.jsx
    ├── index.html
    └── package.json
```

---

## 🧱 Planner–Executor Contract

This contract ensures both modules remain independent and replaceable.

### Example `AssessmentPlan`

```json
{
  "plan_id": "plan-2d3d414e",
  "reasoning_log": "Strategy=MASTERY: planning 10 questions for Algebra and Geometry.",
  "assessment_plan": {
    "target_topics": ["Algebra", "Geometry"],
    "difficulty_distribution": { "1": 2, "2": 3, "3": 2 },
    "num_questions": 10,
    "total_time_minutes": 30
  }
}
```

---

## 🧠 End-to-End Flow

### 1️⃣ User Inputs Request

```json
{
  "student_profile": {
    "learning_goals": ["Algebra"]
  },
  "assessment_request": {
    "max_total_time_minutes": 15,
    "pedagogical_strategy": "NEW_TOPIC_INTRODUCTION"
  }
}
```

### 2️⃣ Planner Generates Plan

Decides topics, question count, difficulty mix, reasoning log.

### 3️⃣ Executor Builds Assessment

Filters questions → difficulty selection → time balancing → summary.

### 4️⃣ Final Response

```json
{
  "assessment_id": "asm-c00560ca",
  "planner_output": {...},
  "executor_output": {
    "selected_problems": [...],
    "estimated_total_time": 29,
    "summary": {
      "total_questions": 5,
      "average_difficulty": 2,
      "estimated_total_time": 29
    }
  }
}
```

---

## ⚙️ API Endpoints

### 🔍 Problem Management

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/problems`      | Fetch all problems |
| GET    | `/api/problems/{id}` | Fetch one problem  |
| POST   | `/api/problems`      | Add problem        |
| PUT    | `/api/problems/{id}` | Replace problem    |
| PATCH  | `/api/problems/{id}` | Update fields      |
| DELETE | `/api/problems/{id}` | Delete problem     |

---

### 🧠 Assessment Generation

| Method | Endpoint                    | Description                        |
| ------ | --------------------------- | ---------------------------------- |
| POST   | `/api/assessments/generate` | Generate a personalized assessment |

---

## 🧩 Sample problem format (`problems.json`)

```json
{
  "id": "5052e02a-2a05-4eb9-8669-063c89e03c10",
  "text": "Solve for x: 2x + 10 = 18",
  "topic": "Algebra",
  "difficulty": 2,
  "estimated_time_to_solve_minutes": 3
}
```

---

## 💾 Data Storage & Scalability

* Current storage: **JSON file**
* Easily extendible to:

  * MongoDB
  * PostgreSQL
  * DynamoDB
* `read_problems()` can be swapped without affecting Planner/Executor.

---

## 🧠 Extensibility & AI Integrations

This architecture allows:

| Feature               | How It Fits                                   |
| --------------------- | --------------------------------------------- |
| AI-driven Planner     | Replace `planner.py` with GPT-based reasoning |
| Adaptive difficulty   | Modify difficulty distribution dynamically    |
| Multi-subject support | Add subject-specific Executors                |
| Content modules       | Support for video/code questions              |

---

## 🧰 Tech Stack

| Component  | Technology              |
| ---------- | ----------------------- |
| Backend    | FastAPI                 |
| Frontend   | React (Vite)            |
| Database   | JSON / MongoDB optional |
| Language   | Python 3.10+            |
| Validation | Pydantic                |

---

## ⚡ How to Run the Project

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URL:
`http://127.0.0.1:8000/docs`

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:
`http://localhost:5173`

---

## 🧪 Optional Tests

```bash
python test_api.py
```

---

## 📌 Notes for Reviewers

* Planner & Executor are completely decoupled.
* API is deterministic and explainable using reasoning logs.
* Fully satisfies the assessment generation assignment.
* Frontend provides a clean UI to test the flow.

---

**Author:** Y. Charan
**For:** Loqal AI Ventures Internship
**Date:** November 2025
