# Bluee 💙

**An interactive, personalised learning platform for South African Mathematics and Physical Sciences learners.**

Bluee is built around a simple idea: learning should be driven by the learner, not just the lesson.

I want learners to explore concepts, manipulate inputs, experiment with different scenarios and see how changing one thing affects another. Rather than passively consuming information or memorising procedures, learners should have the freedom to discover, question and build their own understanding.

The vision is to create a more engaging, adaptive and student-centred learning experience that recognises every learner's journey is different.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Animation | GSAP |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Testing | pytest |
| Frontend tooling | Vite |

## Current Development

Bluee is actively under development.

Current focus:
- Learner registration and validation.
- Frontend-to-backend communication.
- Database integration and persistence.
- Establishing a reliable foundation for future learning and assessment features.

## Getting Started

### Requirements
- Node.js and npm
- Python 3.12+
- PostgreSQL

### Frontend

```powershell
npm install
npm run dev
```

### Backend

Activate the project's Python virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Start the API:

```powershell
cd backend
uvicorn app.main:app --reload
```

API documentation:

http://127.0.0.1:8000/docs

### Environment Configuration

Create `backend/.env` and configure your PostgreSQL connection:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/bluee
```

Make sure the `bluee` PostgreSQL database exists before starting the backend.

---

*Built incrementally, one feature at a time.*
