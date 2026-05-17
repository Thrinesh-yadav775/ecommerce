import React from "react";

const cards = ({ elem }) => {
  return (
    <div className="w-80 bg-white rounded-3xl shadow-lg overflow-hidden">

      <img
        src={elem.image}
        className="w-full h-52 object-cover"
        alt=""
      />

      <div className="p-6">
        <h2 className="text-xl font-bold">{elem.productName}</h2>

        <p className="text-sm text-gray-600">{elem.description}</p>

        <p><b>Price:</b> {elem.price}</p>
        <p><b>Type:</b> {elem.type}</p>
        <p><b>Date:</b> {elem.date}</p>
        <p><b>Seller:</b> {elem.sellerName}</p>
      </div>
    </div>
  );
};

export default cards;