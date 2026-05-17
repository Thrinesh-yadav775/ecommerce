import React, { useContext } from "react";
import Header from "../compoenents/header";
import { useState } from "react";
import { data } from "../context/context";
const sellerdashboard = ({ changeuser }) => {
  const [date, setdate] = useState("");
  const [productName, setproductName] = useState("");
  const [type, settype] = useState("");
  const [description, setdescription] = useState("");
  const [price, setprice] = useState("");
  const [image, setimage] = useState("");
  function submithandler(e) {
    e.preventDefault();

    // 1. Get logged-in user (can be seller or user)
    const loggedUser = JSON.parse(localStorage.getItem("loggedinuser"));

    // 2. Safety check
    if (!loggedUser || loggedUser.role !== "seller") {
      alert("Only sellers can add products");
      return;
    }

    // 3. Create new product
    const newProduct = {
      id: Date.now(),
      productName,
      type,
      description,
      price,
      image,
      date,
    };

    // 4. Ensure product array exists
    if (!Array.isArray(loggedUser.data.product)) {
      loggedUser.data.product = [];
    }

    // 5. Add product to logged-in seller
    loggedUser.data.product.push(newProduct);

    // 6. Save updated logged-in seller
    localStorage.setItem("loggedinuser", JSON.stringify(loggedUser));

    // 7. ALSO update sellers list (important for dashboard)
    let sellers = JSON.parse(localStorage.getItem("sellers")) || [];

    sellers = sellers.map((seller) => {
      if (seller.email === loggedUser.data.email) {
        return {
          ...seller,
          product: loggedUser.data.product,
        };
      }
      return seller;
    });

    localStorage.setItem("sellers", JSON.stringify(sellers));

    // 8. Optional reset form
    setproductName("");
    settype("");
    setprice("");
    setimage("");
    setdescription("");
    setdate("");

    alert("Product added successfully!");
  }
  return (
    <div>
      <Header changeuser={changeuser} />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
        <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-white">Seller Dashboard</h1>

          <p className="text-slate-300 mt-1">
            Manage your products professionally
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-6">
              Add New Product
            </h2>

            <form
              className="space-y-5"
              onSubmit={function (e) {
                submithandler(e);
              }}
            >
              <input
                value={productName}
                onChange={function (e) {
                  setproductName(e.target.value);
                }}
                type="text"
                placeholder="Product Name"
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                value={type}
                onChange={function (e) {
                  settype(e.target.value);
                }}
                type="text"
                placeholder="Product Type"
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={function (e) {
                  setprice(e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                placeholder="enter url of the image"
                type="text"
                value={image}
                onChange={function (e) {
                  setimage(e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 file:bg-indigo-600 file:text-white file:px-4 file:py-2 file:rounded-lg file:border-0"
              />

              <textarea
                rows="4"
                value={description}
                onChange={function (e) {
                  setdescription(e.target.value);
                }}
                placeholder="Description"
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>

              <input
                type="date"
                value={date}
                onChange={function (e) {
                  setdate(e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                Submit Product
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white">
              📦 Total Products: 12
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white">
              💰 Total Sales: ₹45,000
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white">
              ⭐ Top Product: iPhone 15
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default sellerdashboard;
