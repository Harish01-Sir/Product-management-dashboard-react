import React, { useEffect, useState } from "react";

const useFilters = (data =[]) => {
    // console.log(data,"data");

  //sorting states
  const [sortBy,setSortBy] =useState("")
  const [sortOrder,setSortOrder] = useState("asc")  
    
  // 🔹 Controlled states for filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [stock, setStock] = useState("all");

  // 🔹 Filtered products state
  const [filteredProducts, setFilteredProducts] = useState([]);

  // 🔹 Category list
  const categories = ["all", ...new Set(data.map((p) => p.category))];

    // 🔹 Main filtering logic (runs automatically)
  useEffect(() => {
    let filtered = [...data]

    // 🔍 Search filter
    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // 🏷 Category filter
    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    // 📦 Stock filter
    if (stock === "in") {
      filtered = filtered.filter((p) => p.stock > 0);
    }

    if (stock === "out") {
      filtered = filtered.filter((p) => p.stock <= 0);
    }

    //sorting 
    if(sortBy){
      filtered.sort((a,b) => {
        let valueA = a[sortBy]
        let valueB = b[sortBy]

        //for string sorting (sroting with title)
        if(typeof valueA === "string"){
          valueA = valueA.toLowerCase()
          valueB=valueB.toLowerCase()
        }

        if(sortOrder === "asc"){
          return valueA > valueB ? 1:-1
        }

        
        if(sortOrder === "desc"){
          return valueA < valueB ? 1:-1
        }

      })
    }
    

    setFilteredProducts(filtered);
  }, [search, category, stock, data,sortBy,sortOrder]);

  // 🔄 Reset filters
  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setStock("all");
    setSortBy("")
    setSortOrder("asc")
  };

    return {
        search,setSearch,category,setCategory,stock,setStock,filteredProducts,setFilteredProducts,categories,handleReset,sortBy,setSortBy,sortOrder,setSortOrder
    }
};

export default useFilters;
