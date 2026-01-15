import React from 'react'
import Navbar from '../components/navbar'
import {motion,AnimatePresence} from 'framer-motion'
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useState,useEffect } from 'react';
import Category from '../components/category.jsx';
import Recommends from '../components/Recommends.jsx';
import Discount from '../components/discount.jsx';
import Footer from '../components/Footer.jsx';

const images = [
  "/fashion/photo1.jpg",
  "/fashion/photo2.jpg",
  "/fashion/photo3.jpg",
  "/fashion/photo4.jpg",
  "/fashion/photo5.jpg",
];

const categories = [
  {link:"/category/Jeans",name:"Jeans",img:"/category/jeans.jpg"},
  {link:"/category/T-Shirts",name:"T-shirts",img:"/category/t-shirts.jpg"},
  {link:"/category/Shoes",name:"Shoes",img:"/category/shoes.jpg"},
  {link:"/category/Jackets",name:"Jackets",img:"/category/jackets.jpg"},
  {link:"/category/Glasses",name:"Glasses",img:"/category/sunglasses.jpg"},
  {link:"/category/Suits",name:"Suits",img:"/category/suits.jpg"},
  {link:"/category/Bags",name:"Bags",img:"/category/bags.jpg"},
  {link:"/category/Furniture",name:"Furniture",img:"/category/furniture.jpg"},
  {link:"/category/Headphones&Speakers",name:"Headphones & Speakers",img:"/category/headphones.jpg"},
  {link:"/category/Home Decor",name:"Home Decor",img:"/category/homedecor.jpg"},
]

const Recommends_items = [
  {
    id: 1,
    title: "Classic Denim Jacket",
    price: 1599,
    description: "A premium washed denim jacket with metal buttons, perfect for all seasons.",
    category: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1641943632479-3798ef1e14c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    title: "Floral Summer Dress",
    price: 1299,
    description: "Lightweight floral dress made from breathable rayon fabric. Great for outings.",
    category: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1700064990923-b1af57cf58db?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Sports Sneakers",
    price: 2499,
    description: "Durable sports sneakers with cushioned sole for all-day comfort.",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1751624310855-b7c7fcca17ef?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    title: "Oversized Hoodie",
    price: 999,
    description: "Soft fleece-lined hoodie with a relaxed fit. Ideal for casual wear.",
    category: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1680292783974-a9a336c10366?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    title: "Women's Tote Bag",
    price: 899,
    description: "Stylish canvas tote bag with large storage space and durable stitching.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    title: "Aviator Sunglasses",
    price: 699,
    description: "Metal-frame aviator sunglasses with UV400 protection for sunny days.",
    category: "Accessories",
    image:"https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 7,
    title: "Slim Fit Blue Jeans",
    price: 1499,
    description: "Flexible and stylish slim-fit jeans designed for everyday comfort.",
    category: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 8,
    title: "Women's Heels",
    price: 1799,
    description: "Elegant high heels designed with soft cushioning for maximum comfort.",
    category: "Footwear",
    image: "https://plus.unsplash.com/premium_photo-1676234844384-82e1830af724?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 9,
    title: "Leather Wrist Watch",
    price: 1199,
    description: "Classic analog wristwatch with a genuine leather strap and metal body.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1623998021661-dc7555b2213d?q=80&w=1179&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 10,
    title: "Casual Cotton T-Shirt",
    price: 499,
    description: "Soft and breathable cotton t-shirt with a minimal modern design.",
    category: "Unisex",
    image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
]

const discount_items = [
  {
    price:'₹1,999',
    img:'https://plus.unsplash.com/premium_photo-1688125414593-391cf90f3103?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Transform your home into a space that inspires comfort and creativity.',
    color:'text-green-700',
    bgcolor:'bg-green-200'
  },
  {
    price:'₹899',
    img:'https://images.unsplash.com/photo-1575202332411-b01fe9ace7a8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Simple, stylish pieces that refresh your space.',
    color:'text-blue-700',
    bgcolor:'bg-blue-200'
  },
  {
    price:'₹3,299',
    img:'https://images.unsplash.com/photo-1675537057530-312348c6caa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Fashion that fits your lifestyle.',
    color:'text-gray-700',
    bgcolor:'bg-gray-200'
  },  
  {
    price:'₹699',
    img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title:'Hear every beat. Feel every moment',
    color:'text-yellow-700',
    bgcolor:'bg-yellow-100'
  }
]

const Home = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [prevSlide,nextSlide]);

  return (
    <div className='relative font-sans'>
      <Navbar />
      <div className='h-screen'>
          <div className="relative w-full h-[85%] overflow-hidden shadow-lg mt-20">
            <div className="relative h-full">
              <AnimatePresence>
                <motion.img
                  key={images[index]}
                  src={images[index]}
                  className="absolute w-full h-full object-cover"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              </AnimatePresence>
            </div>

            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/60 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition"
            >
              <FaChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/60 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition"
            >
              <FaChevronRight size={24} />
            </button>

            <div className="absolute bottom-3 w-full flex justify-center gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === index ? "bg-white scale-125" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>


          {/* categories */}
          <motion.div initial={{opacity:0,y:-100}} animate={{opacity:1,y:0}} transition={{duration:0.6,ease:"easeInOut",delay:1}} className='w-full flex flex-col items-center'>
            <motion.h1 className='w-[85%] text-3xl font-semibold text-[#5C0D14] mt-28 mb-8'>Explore Our categories</motion.h1>
            <motion.div className='grid grid-cols-5 gap-4 w-[85%]'>
                {categories.map((item,index)=>{
                  return(
                    <Category key={index} category={item}/>
                  )
                })}
            </motion.div>
          </motion.div>

          {/* Recommends */}
          <div className='mt-5 w-full flex flex-col items-center'>
            <h1 className='w-[85%] text-3xl font-semibold text-[#5C0D14] mt-14 mb-7'>
              Best Deal's For You
            </h1>

            <div className='w-[85%] overflow-x-auto whitespace-nowrap gap-4 flex items-center pb-4'>
              {Recommends_items.map((item, index) => (
                <Recommends key={index} product={item} />
              ))}
            </div>
          </div>

          {/*discount offers*/}
          <div className='mt-5 w-full flex flex-col items-center'>
            <h1 className='w-[85%] text-3xl font-semibold text-[#5C0D14] mt-14 mb-7'>Unbeatable Discounts You Can’t Miss!</h1>
            <div className='w-[85%] flex items-center justify-between'>
              {discount_items.map((item,index)=>{
                return(
                  <Discount key={index} item={item}/>
                )
              })}
            </div>
          </div>

          {/* middle part wallpaper*/}
          <div className='h-screen flex flex-col items-center relative mt-24'>
            <div className='w-full h-[85%] overflow-hidden'>
              <img src="https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className='w-full h-full object-cover hover:scale-150 transition-transform duration-500 ease-out' />
            </div>
            <div className='top-0 left-0 w-full bg-black opacity-40 absolute h-[85%]'>

            </div>
            <div className='absolute right-40 top-14 w-1/3 h-2/3 border-white text-white border-4 z-10 p-8 shadow-md'>
                <h1 className='text-5xl text-wrap font-semibold mb-10'>Get 5% Cash back on ₹2000</h1>
                <p className='text-xl mb-20'>Discover the latest trends and best deals in one place.
                    Shop effortlessly and find products that fit your style.</p>
                <button className='px-10 py-6 text-3xl rounded-full border-white border-2 hover:bg-white hover:text-[#5C0D14] transition-all duration-150 ease-in-out'>Learn More</button>
            </div>
          </div>

          {/* trending products */}
          <div className='w-full flex flex-col items-center'>
              <h1 className='w-[85%] text-3xl font-semibold text-[#5C0D14] mb-7'>
                Trending Product's For You!
              </h1>
              <div className='flex justify-between w-[85%] items-center'>
                <div className='w-[45%] h-[30rem] rounded-xl shadow-md overflow-hidden'>
                  <div className="h-[60%]">
                      <img src='https://images.unsplash.com/photo-1611818830725-bf98122340d2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
                  </div>
                  <div className='h-[40%] bg-gray-100'>
                   <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug px-4 pb-2 pt-8">
                      <span className="font-semibold text-amber-700">
                        👗 Where Style Meets Speed ⚡
                      </span>
                    </h1>
                    <div className='text-2xl px-4'>
                        <span className="mx-1 text-gray-600">
                          Fashion Delivered in
                        </span>
                        <span className="font-semibold text-gray-900">
                          24 Hours!
                        </span>
                    </div>
                    <button className='mt-4 mx-4 px-5 py-2 rounded-full text-[1.2rem] font-semibold text-white bg-black border-2 border-black hover:bg-[#5C0D14] hover:text-white transition-all duration-300 ease-in-out'>
                        Shop Now
                    </button>
                  </div>
                </div>
                <div className='w-[45%] h-[30rem] rounded-xl shadow-md overflow-hidden'>
                   <div className="h-[60%]">
                      <img src='https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
                  </div>
                  <div className='h-[40%] bg-gray-100'>
                   <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug px-4 pb-2 pt-8">
                      <span className="font-semibold text-amber-700">
                       🛍️ Fast, Fresh & Stylish
                      </span>
                    </h1>
                    <div className='text-2xl px-4'>
                        <span className="mx-1 text-gray-600">
                         Get Your Furniture at Your Doorstep in
                        </span>
                        <span className="font-semibold text-gray-900">
                          24 Hours!
                        </span>
                    </div>
                    <button className='mt-4 mx-4 px-5 py-2 rounded-full text-[1.2rem] font-semibold text-white bg-black border-2 border-black hover:bg-[#5C0D14] hover:text-white transition-all duration-300 ease-in-out'>
                        Shop Now
                    </button>
                  </div>
                </div>
              </div>
          </div>


          <div className='mt-14 w-full flex flex-col items-center'>
              <h1 className='w-[85%] text-3xl font-semibold text-[#5C0D14] mt-14 mb-7'>
                Smart Services for Smart Shoppers
              </h1>
              <div className='flex justify-between w-[85%] items-center'>
                <div className='w-[32%] h-[30rem] rounded-xl shadow-md overflow-hidden'>
                  <div className="h-[60%]">
                      <img src='https://images.pexels.com/photos/221164/pexels-photo-221164.jpeg' alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
                  </div>
                  <div className='h-[40%] bg-gray-100'>
                   <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug px-4 pb-2 pt-8">
                      <div className="font-semibold text-amber-700 mt-8">
                        Frequently asked questions
                      </div>
                      <p className='text-[1rem]'>
                        Quick Answers to Popular Questions
                      </p>
                    </h1>
                  </div>
                </div>
                <div className='w-[32%] h-[30rem] rounded-xl shadow-md overflow-hidden'>
                  <div className="h-[60%]">
                      <img src='https://plus.unsplash.com/premium_photo-1665203633139-4605a228d93f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
                  </div>
                  <div className='h-[40%] bg-gray-100'>
                   <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug px-4 pb-2 pt-8">
                      <div className="font-semibold text-amber-700 mt-8">
                        Online Payment Process
                      </div>
                      <span className="text-[1rem]">
                        Secure Ways to Complete Your Online Purchase
                      </span>
                    </h1>
                  </div>
                </div>
                <div className='w-[32%] h-[30rem] rounded-xl shadow-md overflow-hidden'>
                   <div className="h-[60%]">
                      <img src='https://images.unsplash.com/photo-1659353741833-e8b4ee0dde86?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="" className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-out hover:cursor-pointer"/>
                  </div>
                  <div className='h-[40%] bg-gray-100'>
                   <h1 className="text-xl md:text-2xl font-medium text-gray-900 leading-snug px-4 pb-2 pt-8">
                      <div className="font-semibold text-amber-700 mt-8">
                        Home Delivery Options
                      </div>
                      <span className="text-[1rem]">
                       Easy Delivery Options to Your Doorstep
                      </span>
                    </h1>
                  </div>
                </div>
              </div>
          </div>

          <Footer />
      </div>
    </div>
  )
}

export default Home
