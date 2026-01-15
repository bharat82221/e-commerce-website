import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import {motion} from 'framer-motion'
import { useAuthHook } from '../hooks/useAuthHook.js';


const login = () => {
  const [formData,setformData] = useState({
    email:"",
    password:""
  })

  const {login} = useAuthHook();

  const handlelogin = (e)=>{
    e.preventDefault();
    console.log(formData);
    login(formData);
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
          initial={{ x: -25, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className='w-[63%] h-full flex'
        >
          <img src='./wallpaper3.jpg' alt="" className='object-cover rounded-2xl' />
        </motion.div>

        
        <motion.div
          className='w-[37%] h-full text-white flex flex-col justify-between p-2'
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <img src='./logo.png' alt='logo' className='w-16 rounded-full bg-[#5C0D14] self-end' />

          <form
            onSubmit={handlelogin}
            className='self-center flex-1 flex flex-col w-4/5 gap-4 mt-16'
          >
            <div>
                <div className='text-3xl text-center mb-2'>Welcome Back!</div>
                <div className='text-[0.8rem] text-center mb-2'>
                    🧥 Continue Your Fashion Journey with TrendTrek!
                </div>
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
              Log In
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

          <div className='flex justify-between ml-2'>
            <span>
            Don’t have an account? <Link to='/signup' className='underline '>Sign Up</Link>
            </span>

            <Link to='/t&c' className='underline '>Terms & Conditions</Link>
          </div>
        </motion.div>
      </motion.div>
    </section>

  )
}

export default login
