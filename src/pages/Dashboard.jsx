import React from "react";
import useDashboard from "../hooks/useDashboard";
import Products from "./Products";
import StockByCategoryChart from "./../components/StockByCategory";
import AvailabilityStatusChart from "../components/PieChart";

const Dashboard = () => {
  const { products, loading } = useDashboard();
  // console.log(products, "products in dsahboard page");

  const productList = products?.products || [];

  const totalProducts = products?.total;
  // console.log(totalProducts, "totalProducts");

  const totalStock = productList.reduce(
    (sum, product) => sum + product.stock,
    0,
  );
  // console.log(totalStock, "stock");

  const categories = new Set(productList.map((p) => p.category));
  // console.log(categories, "categories");

  const totalCategories = categories.size;
  // console.log(totalCategories, "totalcategories");

  const totalValue = productList.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );
  // console.log(totalValue);

  const recentProducts = productList.slice(0, 15);
  // console.log(recentProducts, "recentproducts");

  if (loading) {
    return <div>Loading Dashboard...</div>;
  }

  return (
    <>
      <div>
        <h1 className="text-gray-800 text-lg mb-3 font-medium">Dashboard</h1>

        {/* summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-gray-800">
          <Card title="Total Products" value={totalProducts} />
          <Card title="Total Stock" value={totalStock} />
          <Card title="Total Categories" value={totalCategories} />
          <Card title="Total Value" value={totalValue} />
        </div>

        {/*table   */}
        <div className="flex w-full gap-4 items-center h-full">
          <div className="rounded-lg shadow p-4 mt-4 w-1/2">
            <h2 className="py-3 text-md text-gray-800 font-medium">
              Recent Products
            </h2>

            <table className="w-[95%] text-sm">
              <thead>
                <tr className="text-left border-b text-gray-800">
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((p) => (
                  // console.log(p, "p");
                  <tr key={p.id} className="text-gray-800">
                    <td>{p.title}</td>
                    <td>{p.price}</td>
                    <td>{p.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="w-[65%] mt-4">
            <AvailabilityStatusChart products={productList} />
          </div>
        </div>
        <div className="mt-5">
          <StockByCategoryChart products={productList} />
        </div>
      </div>
    </>
  );
};

export default Dashboard;

const Card = ({ title, value }) => {
  return (
    <div className="bg-white rounded-lg shadow px-3 py-3">
      <p className="text-sm text-gray-900 py-1">{title}</p>
      <p className="text-xl font-medium">{value}</p>
    </div>
  );
};
