import React, { useEffect, useState } from "react";

const useDashboard = () => {

    const [products,setProducts] = useState([])
    const [loading,setLoading] = useState(true)

  const getProductsData = async () => {
    const response = await fetch(
      "https://dummyjson.com/products?limit=0"
    );
    const data = await response.json();
    console.log(data, "products data");
    setProducts(data)
    setLoading(false)
  };

  useEffect(() => {
    getProductsData();
  },[]);

  return {products,loading}
};

export default useDashboard;
