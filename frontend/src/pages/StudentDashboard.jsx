import Card from "../components/shared/Card";
import RiskBadge from "../components/shared/RiskBadge";
import AccuracyTrendChart from "../charts/AccuracyTrendChart";
import TopicHeatmap from "../charts/TopicHeatmap";
import BehaviorRadarChart from "../charts/BehaviorRadarChart";

const demoAccuracy = [
  { label: "Mon", accuracy: 82 },
  { label: "Tue", accuracy: 88 },
  { label: "Wed", accuracy: 91 },
  { label: "Thu", accuracy: 84 },
  { label: "Fri", accuracy: 79 }
];

const demoHeatmap = [
  { topic: "Recursion", error_rate: 0.42 },
  { topic: "DP", error_rate: 0.34 },
  { topic: "Arrays", error_rate: 0.12 },
  { topic: "Graphs", error_rate: 0.26 }
];

const demoRadar = [
  { dimension: "Accuracy", score: 0.78 },
  { dimension: "Speed", score: 0.65 },
  { dimension: "Consistency", score: 0.72 },
  { dimension: "Retries", score: 0.4 },
  { dimension: "Guessing", score: 0.58 },
  { dimension: "Learning velocity", score: 0.7 }
];

function StudentDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">
            Student dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track your accuracy, timing, and learning patterns over time.
          </p>
        </div>
        <RiskBadge level="warning" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Current drift score" subtitle="Weighted behavior drift">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-3xl font-semibold text-slate-50">0.58</div>
              <div className="text-[11px] text-amber-400 mt-1">
                Elevated drift; monitor guessing behavior
              </div>
            </div>
            <div className="text-right text-[11px] text-slate-400">
              <div>Accuracy drop: 18%</div>
              <div>Time change: +24%</div>
              <div>Retry increase: +35%</div>
            </div>
          </div>
        </Card>
        <Card title="Last 7 days" subtitle="Practice behavior">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-slate-400 mb-1">Accuracy</div>
              <div className="text-xl font-semibold">84%</div>
              <div className="text-[11px] text-emerald-400">+5% vs prior</div>
            </div>
            <div>
              <div className="text-slate-400 mb-1">Avg time / question</div>
              <div className="text-xl font-semibold">48s</div>
              <div className="text-[11px] text-amber-400">
                faster but less consistent
              </div>
            </div>
            <div>
              <div className="text-slate-400 mb-1">Retry ratio</div>
              <div className="text-xl font-semibold">0.32</div>
              <div className="text-[11px] text-slate-400">
                1 in 3 questions retried
              </div>
            </div>
            <div>
              <div className="text-slate-400 mb-1">Guess probability</div>
              <div className="text-xl font-semibold">0.44</div>
              <div className="text-[11px] text-amber-400">
                high on recursion & DP
              </div>
            </div>
          </div>
        </Card>
        <Card title="AI suggestion" subtitle="Based on current drift pattern">
          <p className="text-xs text-slate-200 leading-relaxed">
            Your problem-solving speed has increased while accuracy decreased,
            especially on recursion problems. This indicates possible guessing
            behavior. Review recursion fundamentals and practice a slower,
            step-by-step approach on 5–8 targeted problems before timed drills.
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Accuracy trend"
          subtitle="Question-level accuracy across recent sessions"
        >
          <AccuracyTrendChart data={demoAccuracy} />
        </Card>
        <Card
          title="Topic-wise error heatmap"
          subtitle="Where you are currently struggling the most"
        >
          <TopicHeatmap data={demoHeatmap} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Learning behavior radar"
          subtitle="How your behavior compares across dimensions"
        >
          <BehaviorRadarChart data={demoRadar} />
        </Card>
        <Card
          title="Recent activity"
          subtitle="Last few question attempts (demo data)"
        >
          <div className="text-[11px] text-slate-300 space-y-1">
            <div className="flex justify-between">
              <span>Recursion – medium</span>
              <span className="text-rose-400">Incorrect · 32s · 2 retries</span>
            </div>
            <div className="flex justify-between">
              <span>DP – knapsack</span>
              <span className="text-amber-300">
                Correct · 21s · very fast
              </span>
            </div>
            <div className="flex justify-between">
              <span>Arrays – two pointers</span>
              <span className="text-emerald-400">
                Correct · 41s · steady pace
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default StudentDashboard;

