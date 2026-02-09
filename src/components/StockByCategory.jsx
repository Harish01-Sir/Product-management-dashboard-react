import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const StockByCategoryChart = ({ products }) => {
  // Safety check (VERY IMPORTANT)
  // console.log(products,"products in chart");

  if (!products?.length) return null;

  // 🔹 Group stock by category
  const dataMap = {};

  products.forEach((product) => {
    if (!dataMap[product.category]) {
      dataMap[product.category] = 0;
    }
    dataMap[product.category] += product.stock;
  });

  // 🔹 Convert to Recharts format
  const chartData = Object.keys(dataMap).map((category) => ({
    category,
    stock: dataMap[category],
  }));

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Stock by Category</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="stock"
            barSize={15}
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockByCategoryChart;
