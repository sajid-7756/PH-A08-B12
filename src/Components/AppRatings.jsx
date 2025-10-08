import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
} from "recharts";

const AppRatings = ({ app }) => {
  if (!app || !app.ratings) return null;

  const totalRatings = {};
  app.ratings.forEach((r) => {
    totalRatings[r.name] = (totalRatings[r.name] || 0) + r.count;
  });

  const chartData = Object.entries(totalRatings)
    .map(([rating, count]) => ({
      rating: rating,
      count,
    }))
    .sort((a, b) => b.rating.localeCompare(a.rating));

  return (
    <div className="w-full h-[300px] sm:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          layout="vertical"
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis type="number" />
          <YAxis dataKey="rating" type="category" />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" barSize={20} fill="#FF8811" />
        </ComposedChart>
      </ResponsiveContainer>
      <hr className="text-gray-300"/>
    </div>
  );
};

export default AppRatings;
