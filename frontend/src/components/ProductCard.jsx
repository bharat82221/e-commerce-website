import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/category/${product.category}/${product._id}`} className="group w-full bg-white rounded-2xl border border-gray-200 
    hover:border-[#5C0D14] hover:shadow-xl transition-all duration-300 overflow-hidden">

      {/* IMAGE */}
      <div className="relative bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[280px] object-cover 
          group-hover:scale-105 transition-transform duration-300"
        />

        {/* FLOATING TAG */}
        {product.isFeatured && 
        <span className="absolute top-3 left-3 bg-white text-xs font-medium 
        px-3 py-1 rounded-full shadow">
          Trending
        </span>}
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-2">

        {/* PRODUCT NAME */}
        <h3 className="text-lg font-medium text-gray-800 line-clamp-2">
          {product.name}
        </h3>

        {/* PRICE */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-[#5C0D14]">
            ₹{product.price}
          </span>
          <span className="text-xs text-gray-400 line-through">
            ₹{product.price + 800}
          </span>
        </div>

        {/* DELIVERY */}
        <span className="inline-block text-xs bg-green-50 text-green-700 
        px-2 py-1 rounded-full">
          Free Delivery
        </span>

        {/* RATING */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1 bg-green-600 text-white 
          text-lg px-2 py-1 rounded-lg">
            <span className="font-semibold">4.3</span>
            ⭐
          </div>

          <span className="text-xs text-gray-500">
            12,345 Reviews
          </span>
        </div>

        {/* BUTTON */}
        
      </div>
    </Link>
  );
};

export default ProductCard;
