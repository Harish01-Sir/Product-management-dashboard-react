import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#1e2939", "#4a5565", "#99a1af"]; // green, yellow, red

const AvailabilityStatusChart = ({ products }) => {
  // Safety check
  if (!products?.length) return null;

  // 🔹 Group by availabilityStatus
  const statusMap = {};

  products.forEach((product) => {
    const status = product.availabilityStatus || "Unknown";
    statusMap[status] = (statusMap[status] || 0) + 1;
  });

  // 🔹 Convert to recharts format
  const chartData = Object.entries(statusMap).map(([status, count]) => ({
    status,
    count,
  }));

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">
        Products Availability Status
      </h3>

      <ResponsiveContainer width="100%" height={325}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend layout="vertical" verticalAlign="middle" align="right"/>
          <Tooltip formatter={(value) => `${value} products`} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AvailabilityStatusChart;
