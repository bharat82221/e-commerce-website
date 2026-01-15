import React, { useState } from 'react'
import { useProductHook } from '../hooks/useProductHook.js';
import { motion } from 'framer-motion';

const CreateProduct = () => {
  const {createProduct} = useProductHook();

  const [newProduct,setnewProduct] = useState({
    name:"",
    description:"",
    price:"",
    category:"",
    audience:"",
    image:""
  })

  const handleCreateProduct = (e)=>{
    e.preventDefault();
    console.log(newProduct);
    createProduct(newProduct);
    setnewProduct({
      name:"",
      description:"",
      price:"",
      category:"",
      audience:"",
      image:""
    })
  }

  const handleImageChange = (e)=>{
    const file = e.target.files[0];
    if(file){
      const reader = new FileReader();

      reader.onloadend = ()=>{
        setnewProduct({...newProduct,image:reader.result});
      }

      reader.readAsDataURL(file);
    }
  }

  return (
    <motion.div className="w-[40%] bg-[#f6e9e6] text-black shadow-2xl rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        Create New Product
      </h2>

      <form onSubmit={handleCreateProduct} className="flex flex-col gap-4">

        {/* Product Name */}
        <div className="flex flex-col gap-1">
          <label className="font-medium">Product Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            value={newProduct.name}
            onChange={(e)=>setnewProduct({...newProduct,name:e.target.value})}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 
            focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <label className="font-medium">Description</label>
          <textarea
            rows="3"
            placeholder="Enter product description"
            value={newProduct.description}
            onChange={(e)=>setnewProduct({...newProduct,description:e.target.value})}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 
            resize-none focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          />
        </div>

        {/* Price */}
        <div className="flex flex-col gap-1">
          <label className="font-medium">Price</label>
          <input
            type="number"
            placeholder="₹ Enter price"
            value={newProduct.price}
            onChange={(e)=>setnewProduct({...newProduct,price:e.target.value})}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 
            focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          />
        </div>

        {/* Category */}
        <div className="flex items-center justify-between gap-4">
          <label className="font-medium w-1/3">Category</label>
          <select
            value={newProduct.category}
            onChange={(e)=>setnewProduct({...newProduct,category:e.target.value})}
            className="w-2/3 px-4 py-2 rounded-lg border border-gray-300 bg-white
            focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          >
            <option value="">Select Category</option>
            <option>Jeans</option>
            <option>T-Shirts</option>
            <option>Shoes</option>
            <option>Jackets</option>
            <option>Glasses</option>
            <option>Suits</option>
            <option>Bags</option>
            <option>Furniture</option>
            <option>Headphones & Speakers</option>
            <option>Home Decor</option>
          </select>
        </div>

        {/* Audience */}
        <div className="flex items-center justify-between gap-4">
          <label className="font-medium w-1/3">Audience</label>
          <select
            value={newProduct.audience}
            onChange={(e)=>setnewProduct({...newProduct,audience:e.target.value})}
            className="w-2/3 px-4 py-2 rounded-lg border border-gray-300 bg-white
            focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          >
            <option value="">Select Audience</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>

        {/* Image Upload */}
        <div className="flex items-center justify-between gap-4">
          <label className="font-medium w-1/3">Upload Image</label>
          <input
            accept="image/*"
            type="file"
            onChange={handleImageChange}
            className="w-2/3 px-3 py-2 rounded-lg border border-gray-300 bg-white
            focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
          />
          {
            newProduct.image && <img src={newProduct.image} alt="Product" className="w-16 h-16 object-cover rounded-md" />
          }
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 w-full py-2 rounded-xl bg-[#5C0D14] text-white 
          font-semibold tracking-wide hover:bg-[#7a141d] transition duration-300"
        >
          Create Product
        </button>

      </form>
    </motion.div>

  )
}

export default CreateProduct
