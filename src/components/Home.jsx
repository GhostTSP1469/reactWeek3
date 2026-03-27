import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [product] = useState([
    { id: 1, name: "Phone", price: 500 },
    { id: 2, name: "Laptop", price: 1200 },
  ]);

  const navigate = useNavigate();

  const handleNavigate = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="flex gap-4">
      {product.map((e) => (
        <div
          key={e.id}
          onClick={() => handleNavigate(e.id)}
          className="flex flex-col p-5 border border-gray-300 rounded cursor-pointer"
        >
          <h1>{e.name}</h1>
          <p>{e.price}$</p>
        </div>
      ))}
    </div>
  );
}