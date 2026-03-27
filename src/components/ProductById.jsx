import { useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductById() {
  const [products] = useState([
    { id: 1, name: "Phone", price: 500, date: "2024", wight: "200g", rating: 4.5 },
    { id: 2, name: "Laptop", price: 1200, date: "2023", wight: "1.5kg", rating: 4.8 },
  ]);

  const { productId } = useParams();

  const product = products.find((e) => e.id == productId);

  return (
    <div className="flex flex-col p-5 border border-gray-300 rounded">
      <h1>{product?.name}</h1>
      <p>Price: {product?.price}$</p>
      <p>Date: {product?.date}</p>
      <p>Weight: {product?.wight}</p>
      <p>Rating: {product?.rating}</p>
    </div>
  );
}