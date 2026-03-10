import Card from "../components/shared/Card";
import RiskBadge from "../components/shared/RiskBadge";
import DriftScoreTimeline from "../charts/DriftScoreTimeline";

const demoStudents = [
  { id: 1, name: "Alex Chen", drift_score: 0.18, level: "normal" },
  { id: 2, name: "Priya Nair", drift_score: 0.37, level: "warning" },
  { id: 3, name: "Diego Torres", drift_score: 0.71, level: "high_risk" },
  { id: 4, name: "Sara Ali", drift_score: 0.26, level: "normal" }
];

const demoTimeline = [
  { label: "Week 1", drift_score: 0.22 },
  { label: "Week 2", drift_score: 0.28 },
  { label: "Week 3", drift_score: 0.4 },
  { label: "Week 4", drift_score: 0.55 },
  { label: "Week 5", drift_score: 0.61 }
];

function InstructorDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">
            Instructor dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor drift, anomalies, and behavior changes across your class.
          </p>
        </div>
        <RiskBadge level="normal" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Cohort drift" subtitle="Weighted across active students">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-semibold text-slate-50">0.32</div>
              <div className="text-[11px] text-slate-400 mt-1">
                Mostly stable; emerging risk cluster
              </div>
            </div>
            <div className="text-right text-[11px] text-slate-400">
              <div>High risk: 4</div>
              <div>Warning: 11</div>
              <div>Normal: 38</div>
            </div>
          </div>
        </Card>
        <Card title="Top risk factors" subtitle="Last 7 days (demo)">
          <ul className="text-[11px] text-slate-300 space-y-1.5">
            <li>· Spikes in retry ratio on recursion and DP tracks</li>
            <li>· Faster-than-baseline responses with accuracy drop</li>
            <li>· Isolated anomaly on graph problems for 3 students</li>
          </ul>
        </Card>
        <Card title="Alerts" subtitle="Automatically generated insights">
          <div className="text-[11px] space-y-1 text-slate-300">
            <div>
              <span className="text-amber-400 font-medium">Warning · </span>
              Cluster of students showing guessing behavior in recursion
              assessments. Consider a targeted review workshop.
            </div>
            <div>
              <span className="text-emerald-400 font-medium">Normal · </span>
              Average drift score decreased vs last week after adding hints to
              DP practice set.
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Drift score timeline"
          subtitle="Class-level drift trend over the last 5 weeks"
        >
          <DriftScoreTimeline data={demoTimeline} />
        </Card>
        <Card
          title="Students by drift score"
          subtitle="Demo snapshot of current cohort"
        >
          <div className="divide-y divide-slate-800 text-xs">
            {demoStudents.map((s) => (
              <div key={s.id} className="flex items-center justify-between py-2">
                <div>
                  <div className="text-slate-100">{s.name}</div>
                  <div className="text-[11px] text-slate-400">
                    Drift score {s.drift_score.toFixed(2)}
                  </div>
                </div>
                <RiskBadge level={s.level} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default InstructorDashboard;

