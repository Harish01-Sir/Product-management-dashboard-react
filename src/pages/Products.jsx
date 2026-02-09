import React, { useEffect, useState } from "react";
import useDashboard from "./../hooks/useDashboard";
import usePagination from "../hooks/usePagination";
import useFilters from "../hooks/useFilters";

const Products = () => {
  const { products, loading } = useDashboard();

  const productList = products?.products || [];
  console.log(productList, "productlist");

  const {
    search,
    setSearch,
    category,
    setCategory,
    stock,
    setStock,
    filteredProducts,
    categories,
    handleReset,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
  } = useFilters(productList);

  const { page, currentProducts, setPage, totalPages } = usePagination(
    filteredProducts,
    15,
  );

  return (
    <>
      <div>
        <div className="flex justify-between">
          <h1 className="text-lg font-medium">Products</h1>

          <div className="flex gap-2 items-center">
            {/* 🔍 Search */}
            <input
              type="text"
              placeholder="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-2 border rounded-md focus:outline-none"
            />

            {/* 🏷 Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-2 py-2 border rounded-md"
            >
              {categories.map((c, index) => (
                <option key={index} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* 📦 Stock */}
            <select
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="px-2 py-2 border rounded-md"
            >
              <option value="all">All</option>
              <option value="in">In Stock</option>
              <option value="out">Out of Stock</option>
            </select>

            {/* 🔄 Reset */}
            <button
              onClick={handleReset}
              className="bg-gray-50 px-3 py-2 rounded-md hover:bg-gray-800 hover:text-white"
            >
              Clear Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2 py-2 border rounded-md"
            >
              <option value="">Sort By</option>
              <option value="price">Price</option>
              <option value="rating">Rating</option>
              <option value="stock">Stock</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              disabled={!sortBy}
              className="px-2 py-2 border rounded-md"
            >
              <option value="">Sort Order</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        {/* 📋 Table */}
        <table className="w-full mt-4 border-b border-r border-l border-t">
          <thead>
            <tr>
              <th className="border-r px-2 py-2 text-gray-800">Image</th>
              <th className="border-r text-gray-800">Name</th>
              <th className="border-r text-gray-800">Categories</th>
              <th className="border-r text-gray-800">Price</th>
              <th className="border-r text-gray-800">Stock</th>
              <th className="border-r text-gray-800">Rating</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-10 text-gray-500">
                  No products found😕😕
                </td>
              </tr>
            ) : (
              currentProducts.map((p) => (
                <tr
                  key={p?.id}
                  className="text-gray-800 border-b border-r border-l border-t"
                >
                  <td className="border-r flex justify-center">
                    <img
                      src={p?.thumbnail}
                      alt=""
                      className="w-12 h-14 object-contain"
                    />
                  </td>
                  <td className="text-center border-r">{p?.title}</td>
                  <td className="text-center border-r">{p?.category}</td>
                  <td className="text-center border-r">{p?.price}</td>
                  <td className="text-center border-r">{p?.stock}</td>
                  <td className="text-center border-r">{p?.rating}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center gap-5 text-lg mt-5">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="cursor-pointer text-gray-800 font-medium"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={
                page === i + 1
                  ? "font-extrabold bg-gray-800 text-gray-50 px-2 py-2 cursor-pointer rounded-md"
                  : "cursor-pointer"
              }
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="cursor-pointer text-gray-800 font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default Products;
