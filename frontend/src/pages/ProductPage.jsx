import React, { useEffect } from 'react';
import { useState } from 'react'; 
import Navbar from '../components/navbar';
import { useParams } from 'react-router-dom';
import { useProductHook } from '../hooks/useProductHook.js';
import { useAuthHook } from '../hooks/useAuthHook.js';
import { useCartHook } from '../hooks/useCartHook.js';


const ProductPage = () => {
    const [selectedSize, setSelectedSize] = useState("XL");
    const {productId} = useParams();
    const {products} = useProductHook();
    const {user} = useAuthHook();
    const {addToCart} = useCartHook();

    const product = products.find((product) => product._id === productId);

    const handlecart = ()=>{
        if(!user){
            toast.error("Please login to add items to cart");
            return;
        }
        else{
            addToCart(product);
        }
    }

    return (
    <section>
    <Navbar />
    <div className="max-w-7xl mx-auto px-6 py-6 mt-20">

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT : IMAGES */}
        <div className="flex gap-4">

          {/* MAIN IMAGE */}
          <div className="flex-1 border rounded-xl p-4">
            <img
              src={product.image}
              alt="product"
              className="w-full h-[500px] object-contain"
            />
          </div>
        </div>

        {/* RIGHT : DETAILS */}
        <div className="space-y-6">

          {/* TITLE & PRICE */}
          <div className="border rounded-xl p-6">
            <h1 className="text-xl font-semibold text-gray-800">
                {product.name}
            </h1>

            <div className="mt-2 flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
              <span className="text-gray-500 text-sm">(incl. all taxes)</span>
            </div>

            {/* RATINGS */}
            <div className="mt-3 flex items-center gap-3">
              <span className="bg-green-600 text-white px-2 py-1 text-sm rounded flex items-center gap-1">
                4.1 ⭐
              </span>
              <span className="text-sm text-gray-600">
                11,780 Ratings • 3,777 Reviews
              </span>
            </div>

            <span className="inline-block mt-3 text-sm bg-gray-100 px-3 py-1 rounded-full">
              Free Delivery
            </span>
          </div>

          {/* SIZE SELECTION */}
          <div className="border rounded-xl p-6">
            <h2 className="font-semibold text-gray-800 mb-3">
              Select Size
            </h2>

            <div className="flex gap-3">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-full border font-medium transition
                    ${
                      selectedSize === size
                        ? "border-pink-600 text-pink-600 bg-pink-50"
                        : "border-gray-400 text-gray-700 hover:border-pink-500"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT HIGHLIGHTS */}
          <div className="border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-800">
                Product Highlights
              </h2>
              <span className="text-pink-600 text-sm cursor-pointer">
                COPY
              </span>
            </div>

            <div>
                {product.description}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4">
            <button className="flex-1 border border-pink-600 text-pink-600 py-3 rounded-xl font-semibold hover:bg-pink-50 transition"
             onClick={handlecart}
            >
              🛒 Add to Cart
            </button>

            <button className="flex-1 bg-pink-700 text-white py-3 rounded-xl font-semibold hover:bg-pink-800 transition">
              ⚡ Buy Now
            </button>
          </div>

        </div>
      </div>
    </div>
    </section>
    )
}

export default ProductPage;