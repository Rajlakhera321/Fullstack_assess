import React, { useEffect, useState } from "react";
import AddProduct from "./AddProduct";
import axios from "axios";
import { useAppStore } from "../zustand/AppStore";
import EditProduct from "./EditProduct";

export function ProductList() {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editData, setEditData] = useState({});
  const [searchName, setSearchName] = useState("");
  const setRows = useAppStore((state) => state.setRows);
  const rows = useAppStore((state) => state.rows);
  const [searchCategory, setSearchCategory] = useState("");

  const categories = [
    "Shirt",
    "T-Shirt",
    "Pant",
    "Trouser",
    "Jeans",
    "Jacket",
    "Hoodie",
  ];

  useEffect(() => {
    const delay = setTimeout(() => {
      const fetchData = async () => {
        try {
          const res = await axios.get("http://localhost:8000/api/products", {
            params: { name: searchName, category: searchCategory },
          });
          setRows(res.data.products);
        } catch (err) {
          console.error(err);
        }
      };

      fetchData();
    }, 5);

    return () => clearTimeout(delay);
  }, [searchName, searchCategory]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/products/${id}`);

      const res = await axios.get("http://localhost:8000/api/products");
      setRows(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex"></div>
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <div className="p-4 flex justify-between items-center">
          <div className="flex gap-2">
            <div>
              <label for="input-group-1" className="sr-only">
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-body"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-width="2"
                      d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="block w-full max-w-96 ps-9 pe-3 py-2 border rounded"
                  placeholder="Search"
                />
              </div>
            </div>
            <div className="w-32">
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="border w-full p-2 rounded"
              >
                <option value="">All Categories</option>
                {categories.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <button
              type="button"
              className=" bg-red-600 hover:bg-slate-700 hover:text-white font-medium text-sm px-4 py-2.5 w-52"
              onClick={() => setOpen(!open)}
            >
              Add Product
            </button>
          </div>
          <AddProduct open={open} setOpen={setOpen} />
        </div>
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Product name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Category
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Price
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 &&
              rows.map((product) => (
                <tr
                  key={product._id}
                  className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                >
                  <td
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {product.name}
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">{product.quantity}</td>
                  <td className="px-6 py-4">{product.price}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="font-medium text-fg-brand hover:underline text-blue-400"
                        onClick={() => {
                          setEditOpen(!editOpen);
                          setEditData(product);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-500"
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
          <EditProduct open={editOpen} setOpen={setEditOpen} data={editData} />
        </table>
      </div>
    </div>
  );
}
