import {
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip
} from "recharts";

function BehaviorRadarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid stroke="#1E293B" />
        <PolarAngleAxis dataKey="dimension" tick={{ fill: "#CBD5F5", fontSize: 11 }} />
        <PolarRadiusAxis
          angle={45}
          domain={[0, 1]}
          tick={{ fill: "#64748B", fontSize: 10 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#020617",
            borderColor: "#1E293B",
            borderRadius: 12,
            fontSize: 12
          }}
          labelStyle={{ color: "#E2E8F0" }}
          formatter={(value) => [value.toFixed(2), "Score"]}
        />
        <Radar
          name="Behavior"
          dataKey="score"
          stroke="#6366F1"
          fill="#6366F1"
          fillOpacity={0.4}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export default BehaviorRadarChart;

