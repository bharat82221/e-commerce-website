import React from 'react'

const Recommends = (props) => {
  return (
    <div className='min-w-[30%] rounded-xl bg-gray-200 overflow-hidden p-2 shadow-md'>
        <img src={props.product.image} alt="" className='object-cover h-80 w-full '/>
        <div className='w-full py-2 flex items-center justify-between mb-3 p-2'>
            <h1 className='text-2xl font-semibold text-wrap'>{props.product.title}</h1>
            <p className='text-2xl font-semibold'>Rs. {props.product.price}</p>
        </div>
        <div className='text-wrap p-2'>{props.product.description}</div>
        <button className='mt-2 px-4 py-2 rounded-full text-[#5C0D14] border-2 border-black hover:bg-[#5C0D14] hover:text-white transition-all duration-200 ease-in-out'>
            Add to Cart
        </button>
    </div>
  )
}

export default Recommends
