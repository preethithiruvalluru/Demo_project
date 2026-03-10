import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  BarChart,
  Bar
} from "recharts";

const COLORS = ["#22C55E", "#EAB308", "#F97316", "#EF4444"];

function TopicHeatmap({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ left: 40, right: 8, top: 8, bottom: 8 }}
      >
        <XAxis type="number" hide domain={[0, 1]} />
        <YAxis
          type="category"
          dataKey="topic"
          width={90}
          tick={{ fill: "#CBD5F5", fontSize: 11 }}
        />
        <Tooltip
          formatter={(value) => [`${(value * 100).toFixed(0)}%`, "Error rate"]}
          contentStyle={{
            backgroundColor: "#020617",
            borderColor: "#1E293B",
            borderRadius: 12,
            fontSize: 12
          }}
          labelStyle={{ color: "#E2E8F0" }}
        />
        <Bar dataKey="error_rate" radius={6}>
          {data.map((entry, index) => {
            const intensityIndex = Math.min(
              COLORS.length - 1,
              Math.floor(entry.error_rate * COLORS.length)
            );
            return (
              <Cell key={`cell-${index}`} fill={COLORS[intensityIndex]} />
            );
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default TopicHeatmap;

