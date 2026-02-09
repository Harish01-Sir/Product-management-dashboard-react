import { IndianRupee } from "lucide-react";
import React from "react";

const ProductCard = ({ data }) => {
  console.log(data, "data in cards");

  const { thumbnail, title, category, price, stock, rating } = data;
  return (
    <div>
      <table>
        <thead>
          <tr>Image</tr>
        </thead>
      </table>
    </div>
  );
};

export default ProductCard;
