import React, { useEffect, useState } from 'react'
import CreateProduct from '../components/CreateProduct.jsx'
import Products from '../components/Products.jsx'
import Navbar from '../components/navbar.jsx'
import { useProductHook } from '../hooks/useProductHook.js';

const AdminDashboard = () => {
  const [admintab,setadmintab] = useState('createProduct');
  const {fetchProducts} = useProductHook();

  useEffect(()=>{
    fetchProducts();
  },[fetchProducts])

  return (
    <div className='relative font-sans'>
        <Navbar />
        <div className='flex flex-col gap-4 items-center justify-center w-full py-10 mt-16'>
            <h1 className='text-3xl font-bold text-[#40090e]'>Admin Dashboard</h1>
            <div className='flex items-center justify-between gap-6 mb-2'>
                <button className='text-white bg-[#5C0D14] text-xl font-semibold rounded-xl px-4 py-1.5 hover:bg-[#40090e]' onClick={(e)=>{setadmintab('createProduct');}}>Create Product</button>
                <button className='text-white bg-[#5C0D14] text-xl font-semibold rounded-xl px-4 py-1.5 hover:bg-[#40090e]' onClick={(e)=>{setadmintab('viewProducts');}}>View Products</button>
            </div>
            {admintab === 'createProduct' && <CreateProduct/>}
            {admintab === 'viewProducts' && <Products/>}
        </div>
    </div> 
  )
}
// bg-gradient-to-br from-[#dfc3be] via-[#a06c68] to-[#40090e] 
export default AdminDashboard
