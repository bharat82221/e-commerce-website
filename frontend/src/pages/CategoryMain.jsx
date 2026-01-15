import React, { useEffect } from 'react'
import Filters from '../components/filters.jsx'
import Navbar from '../components/navbar.jsx'
import { useProductHook } from '../hooks/useProductHook.js';
import ProductCard from '../components/ProductCard.jsx';
import { useParams } from 'react-router-dom';

const categoryMain = () => {
  const {fetchProductByCategory,products} = useProductHook();
  const {category} = useParams();

  useEffect(()=>{
    fetchProductByCategory(category);
  },[fetchProductByCategory,category])

  console.log(products);
  return (
    <div>
      <Navbar />
      <div className='flex'>
        <Filters />
        <div className='w-[82%] p-4 mt-16'>
          {products?.length>0 ? (
            <div className='grid grid-cols-4 gap-4'>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ):(<div className=''>No products found</div>)}
        </div>
      </div>
    </div>
  )
}

export default categoryMain;
