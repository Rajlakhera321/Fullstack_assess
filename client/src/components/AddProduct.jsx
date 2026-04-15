import axios from "axios";
import React, { useState } from "react";
import { useAppStore } from "../zustand/AppStore";

const AddProduct = ({ open, setOpen }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState();
  const [quantity, setQuantity] = useState();
  const setRows = useAppStore((state) => state.setRows);

  const categories = [
    "Shirt",
    "T-Shirt",
    "Pant",
    "Trouser",
    "Jeans",
    "Jacket",
    "Hoodie",
  ];

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(category);

    const data = {
      name,
      category,
      price,
      quantity,
    };

    try {
      await axios.post("http://localhost:8000/api/products", data);

      const res = await axios.get("http://localhost:8000/api/products");

      setRows(res.data.products);

      setOpen(false);

      setName('');
      setCategory('');
      setPrice('');
      setQuantity('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-[400px]">
        <h2 className="text-lg font-semibold mb-4">Add Product</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Name */}
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full p-2 rounded"
          />

          {/* Category Dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border w-full p-2 rounded"
          >
            {categories.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Price */}
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border w-full p-2 rounded"
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border w-full p-2 rounded"
          />

          {/* Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
