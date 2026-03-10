import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

function DriftScoreTimeline({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id="driftGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#F97316" stopOpacity={0.9} />
            <stop offset="95%" stopColor="#F97316" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
        <XAxis dataKey="label" stroke="#64748B" fontSize={11} />
        <YAxis
          stroke="#64748B"
          fontSize={11}
          domain={[0, 1]}
          tickFormatter={(v) => v.toFixed(1)}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#020617",
            borderColor: "#1E293B",
            borderRadius: 12,
            fontSize: 12
          }}
          labelStyle={{ color: "#E2E8F0" }}
        />
        <Area
          type="monotone"
          dataKey="drift_score"
          stroke="#F97316"
          fill="url(#driftGradient)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default DriftScoreTimeline;

