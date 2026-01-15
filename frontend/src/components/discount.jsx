import React from 'react'

const discount = (props) => {
  return (
    <div className="w-[23%] h-96 overflow-hidden rounded-xl shadow-md">
        <div className={`h-1/2 ${props.item.bgcolor} flex flex-col p-5`}>
            <h1 className="text-2xl font-semibold mb-1">Save</h1>
            <p className={`text-4xl ${props.item.color} mb-5 font-semibold`}>{props.item.price}</p>
            <p className="text-md">{props.item.title}</p>
        </div>
        <div className="h-1/2">
            <img src={props.item.img} alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
        </div>
    </div>

  )
}

export default discount
