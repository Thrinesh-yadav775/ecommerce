import React from "react";
import Header from "../compoenents/header";
import Cards from "../compoenents/cards";

const userdashboard = ({ changeuser }) => {
  const sellers = JSON.parse(localStorage.getItem("sellers")) || [];

  // 🔥 FLATTEN ALL PRODUCTS FROM ALL SELLERS
  const allProducts = sellers.flatMap((seller) =>
    (seller.product || []).map((p) => ({
      ...p,
      sellerName: seller.fullName,
    }))
  );

  return (
    <div>
      <Header changeuser={changeuser} />

      <div className="min-h-screen bg-slate-100 p-8">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold">User Dashboard</h1>
          <p className="text-slate-500">All products from sellers</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allProducts.map((elem, idx) => (
            <Cards key={idx} elem={elem} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default userdashboard;