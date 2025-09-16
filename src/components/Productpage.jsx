import React from "react";
import { FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    title: "Black Leather Accessories Male",
    price: 2488,
    oldPrice: 2550,
    discount: "5% off",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    title: "Bare Anatomy Ultra Smooth Shampoo",
    price: 872,
    oldPrice: 952,
    discount: "8% off",
    badge: "BEST SELLER",
  },
  {
    id: 3,
    title: "Organic Vitamin C Serum",
    price: 1414,
    oldPrice: 1520,
    discount: "7% off",
  },
  {
    id: 4,
    title: "Baby Dress Set Pure Cotton",
    price: 1126,
    oldPrice: 1265,
    discount: "7% off",
  },
  {
    id: 5,
    title: "Platinum Watch Set Male",
    price: 2990,
    badge: "BEST SELLER",
  },
  {
    id: 6,
    title: "Color Contrast Handbag For Female",
    price: 1890,
    badge: "BEST SELLER",
  },
];

export default function MoreProducts() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">More Products</h2>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <span>Sort By:</span>
          <select className="border rounded-md px-3 py-1 text-sm">
            <option>Best Match</option>
            <option>Best Seller</option>
            <option>Default</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <motion.div
            key={p.id}
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col"
            whileHover={{ y: -4 }}
          >
            <div className="relative">
              <img
                src={`https://picsum.photos/seed/product-${p.id}/400/300`}
                alt={p.title}
                className="w-full h-48 object-cover rounded"
              />
              {p.badge && (
                <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold px-2 py-0.5 rounded">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="mt-3 flex-1 flex flex-col">
              <h3 className="text-sm font-medium text-gray-800 line-clamp-2">{p.title}</h3>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-lg font-semibold">Rs. {p.price}</span>
                {p.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">Rs. {p.oldPrice}</span>
                )}
                {p.discount && (
                  <span className="ml-auto text-xs bg-green-100 px-2 py-0.5 rounded">
                    {p.discount}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <button className="flex-1 px-3 py-2 rounded-md bg-pink-600 text-white text-sm hover:bg-pink-700 transition">
                  Add To Cart
                </button>
                <button className="p-2 border rounded-md hover:bg-gray-50">
                  <FiHeart className="text-pink-600" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}