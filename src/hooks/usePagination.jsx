import React, { useState } from "react";

const usePagination = (data=[],itemsPerPage) => {
  //pagination states
  const [page, setPage] = useState(1);
 

  //pagination calculation
  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + itemsPerPage;

  const currentProducts = data.slice(startIndex, endIndex);

  //total pages
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const resetPage = () => setPage(1);
  
  return{
    page,currentProducts,totalPages,resetPage,setPage
  }
};

export default usePagination;
