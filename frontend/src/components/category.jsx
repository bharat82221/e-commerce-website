import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const category = (props) => {
  return (
    <Link to={props.category.link} className="w-60 h-60 rounded-xl relative overflow-hidden shadow-lg">
      <img src={props.category.img} alt="" className="w-full h-full object-cover hover:scale-125 transition-transform duration-500 ease-out"/>
      <h1 className="absolute top-5 left-6 z-10 text-2xl font-semibold text-white">{props.category.name}</h1>
    </Link>
  )
}

export default category
