import Card from "../components/shared/Card";
import AccuracyTrendChart from "../charts/AccuracyTrendChart";
import DriftScoreTimeline from "../charts/DriftScoreTimeline";
import TopicHeatmap from "../charts/TopicHeatmap";
import BehaviorRadarChart from "../charts/BehaviorRadarChart";

const accuracyDemo = [
  { label: "W1", accuracy: 76 },
  { label: "W2", accuracy: 81 },
  { label: "W3", accuracy: 79 },
  { label: "W4", accuracy: 85 },
  { label: "W5", accuracy: 83 }
];

const driftDemo = [
  { label: "W1", drift_score: 0.21 },
  { label: "W2", drift_score: 0.27 },
  { label: "W3", drift_score: 0.33 },
  { label: "W4", drift_score: 0.41 },
  { label: "W5", drift_score: 0.36 }
];

const heatmapDemo = [
  { topic: "Recursion", error_rate: 0.39 },
  { topic: "DP", error_rate: 0.29 },
  { topic: "Graphs", error_rate: 0.21 },
  { topic: "Trees", error_rate: 0.17 }
];

const radarDemo = [
  { dimension: "Accuracy", score: 0.8 },
  { dimension: "Speed", score: 0.7 },
  { dimension: "Consistency", score: 0.75 },
  { dimension: "Retries", score: 0.35 },
  { dimension: "Guessing", score: 0.4 },
  { dimension: "Learning velocity", score: 0.68 }
];

function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-100">
          Analytics overview
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Combined view of accuracy, drift, topic errors, and behavior
          dimensions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Accuracy trend (cohort)"
          subtitle="Weekly correctness across all attempts (demo)"
        >
          <AccuracyTrendChart data={accuracyDemo} />
        </Card>
        <Card
          title="Drift score timeline (cohort)"
          subtitle="Weighted drift based on accuracy, time, retries, and anomalies"
        >
          <DriftScoreTimeline data={driftDemo} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Topic mistake heatmap"
          subtitle="Relative error rate per topic (demo)"
        >
          <TopicHeatmap data={heatmapDemo} />
        </Card>
        <Card
          title="Learning behavior radar"
          subtitle="Conceptual learner vs guessing vs struggling patterns"
        >
          <BehaviorRadarChart data={radarDemo} />
        </Card>
      </div>
    </div>
  );
}

export default AnalyticsPage;

