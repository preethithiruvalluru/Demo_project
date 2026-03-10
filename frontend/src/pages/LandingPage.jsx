import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="flex items-center justify-between px-6 lg:px-10 py-4 border-b border-slate-900/80 bg-slate-950/70 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-primary-500 via-sky-400 to-emerald-400 flex items-center justify-center text-xs font-bold text-slate-950">
            LP
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">
              LearnPulse <span className="text-primary-400">AI</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Concept drift for learning analytics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <Link
            to="/analytics"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-full border border-slate-800 text-slate-200 hover:border-primary-500"
          >
            View demo
          </Link>
          <Link
            to="/auth"
            className="px-3 py-1.5 rounded-full bg-primary-600 text-white hover:bg-primary-500 shadow shadow-primary-500/40"
          >
            Login / Register
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 lg:px-10 py-10 lg:py-16 gap-10 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900">
        <div className="max-w-xl space-y-5">
          <p className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1 text-[11px] font-medium text-emerald-300">
            Drift-aware analytics · Students · Instructors
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
            Professional{" "}
            <span className="text-primary-400">learning behavior analytics</span>{" "}
            for modern classrooms.
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            LearnPulse AI continuously analyzes accuracy, response times,
            retries, topic-level errors, anomalies, and concept drift to flag
            when students silently move into guessing, struggling, or pure
            memorization — before grades drop.
          </p>
          <div className="flex flex-wrap gap-3 text-xs">
            <Link
              to="/auth"
              className="px-4 py-2 rounded-full bg-primary-600 text-white hover:bg-primary-500 shadow shadow-primary-500/40"
            >
              Get started
            </Link>
            <Link
              to="/analytics"
              className="px-4 py-2 rounded-full border border-slate-800 text-slate-200 hover:border-primary-500"
            >
              Explore analytics
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4 text-[11px] text-slate-300">
            <div>
              <div className="text-sm font-semibold text-slate-100">
                Drift-native
              </div>
              <p className="mt-1 leading-relaxed">
                ADWIN-based drift, anomaly detection, and ML behavior labels.
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100">
                Multi-dimensional
              </div>
              <p className="mt-1 leading-relaxed">
                Accuracy, timing, retries, topic errors, and learning velocity.
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100">
                Actionable
              </div>
              <p className="mt-1 leading-relaxed">
                Instructor-friendly risk levels and plain-language insights.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4 sm:p-5 shadow-xl shadow-slate-950/80">
          <div className="flex justify-between items-center mb-4 text-xs">
            <div>
              <span className="text-slate-300">Live drift overview</span>
              <p className="text-[11px] text-slate-500">
                Demo metrics for an active cohort
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-400 border border-emerald-500/40">
              Overall · Normal
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
              <div className="text-[11px] text-slate-400 mb-1">
                Avg drift score
              </div>
              <div className="text-lg font-semibold text-slate-50">0.24</div>
              <div className="text-[11px] text-emerald-400 mt-1">
                -0.08 vs last week
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
              <div className="text-[11px] text-slate-400 mb-1">
                High-risk students
              </div>
              <div className="text-lg font-semibold text-slate-50">4</div>
              <div className="text-[11px] text-amber-400 mt-1">
                Needs instructor review
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3">
              <div className="text-[11px] text-slate-400 mb-1">
                Guessing behavior
              </div>
              <div className="text-lg font-semibold text-slate-50">12%</div>
              <div className="text-[11px] text-slate-400 mt-1">
                flagged this week
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-gradient-to-tr from-primary-600/25 via-sky-500/10 to-emerald-500/10 border border-slate-800 p-3 text-[11px] text-slate-200">
            <div className="font-semibold mb-1">Example AI insight</div>
            <p className="leading-relaxed">
              Your problem-solving speed has increased while accuracy
              decreased, especially on recursion problems. This suggests
              possible guessing behavior. Recommend a targeted review session
              and a slower, step-by-step practice set.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;


