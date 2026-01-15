import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import {motion} from 'framer-motion'
import { useAuthHook } from '../hooks/useAuthHook.js';
import { useEffect } from 'react';


const signup = () => {
  const [formData,setformData] = useState({
    name:"",
    email:"",
    password:""
  })

  const {signup} = useAuthHook();

  const handleSignUp = (e)=>{
    e.preventDefault();
    console.log(formData);
    signup(formData);
  }


  return (
    <section className='h-screen flex justify-center items-center p-8 bg-[#dfc3be]'>
      <motion.div
        className='w-4/5 h-full flex rounded-2xl shadow-lg bg-gradient-to-b from-[#a45e61] via-[#67272d] to-[#5C0D14] p-3'
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        
        <motion.div
          className='w-[37%] h-full text-white flex flex-col justify-between p-2'
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <div className='p-2 px-4 w-fit rounded-full border-2 text-white hover:bg-[#5C0D14] border-white cursor-default'>
            <h1 className='text-2xl'>TrendTrek</h1>
          </div>

          <form
            onSubmit={handleSignUp}
            className='self-center flex-1 flex flex-col w-4/5 gap-4 mt-8'
          >
            <div>
              <div className='text-3xl text-center mb-2'>Create an account</div>
              <div className='text-[0.8rem] text-center mb-2'>
                👕 Step into Style 👟 Start your Fashion Journey Today!
              </div>
            </div>

            <div className='flex flex-col'>
              <label htmlFor="name" className='text-[0.9rem] pl-3 py-1'>Full name</label>
              <input
                type='text'
                id='name'
                value={formData.name}
                onChange={(e) => setformData({ ...formData, name: e.target.value })}
                placeholder='Bharat Singh'
                className='p-2 px-3 w-full rounded-full text-black focus:outline-none text-[0.8rem]'
              />
            </div>

            <div className='flex flex-col'>
              <label htmlFor="email" className='text-[0.9rem] pl-3 py-1'>Email</label>
              <input
                type='email'
                id='email'
                value={formData.email}
                onChange={(e) => setformData({ ...formData, email: e.target.value })}
                placeholder='bharat.singh@example.com'
                className='p-2 px-3 w-full rounded-full text-black focus:outline-none text-[0.8rem]'
              />
            </div>

            <div className='flex flex-col mb-4'>
              <label htmlFor="password" className='text-[0.9rem] pl-3 py-1'>Password</label>
              <input
                type='password'
                id='password'
                value={formData.password}
                onChange={(e) => setformData({ ...formData, password: e.target.value })}
                placeholder='********'
                className='p-2 px-3 w-full rounded-full text-black focus:outline-none text-[0.8rem]'
              />
            </div>

            <button
              type='submit'
              className='p-2 px-3 w-full bg-[#40090e] rounded-full text-white hover:bg-[#250307]'
            >
              Sign Up
            </button>

            <div className='flex justify-center items-center gap-2'>
              <button
                type='button'
                className='flex gap-2 items-center justify-center text-[0.9rem] p-2 border-[1px] border-white w-1/2 rounded-full hover:bg-[#46080e]'
              >
                <FcGoogle className='w-6 h-6' /> Google
              </button>
              <button
                type='button'
                className='flex gap-2 items-center justify-center text-[0.9rem] p-2 border-[1px] border-white w-1/2 rounded-full hover:bg-[#46080e]'
              >
                <FaApple className='w-6 h-6 text-black' /> Apple
              </button>
            </div>
          </form>

          <div className='flex justify-between'>
            <span>Have an account? <Link to='/login' className='underline'>Sign In</Link></span>
            <Link to='/t&c' className='underline mr-2'>Terms & Conditions</Link>
          </div>
        </motion.div>

        <motion.div
          className='w-[63%] h-full flex'
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <img src='./wallpaper1.jpg' alt="" className='object-cover rounded-2xl' />
        </motion.div>

      </motion.div>
    </section>

  )
}

export default signup
