import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci"
import { MdAccountCircle } from "react-icons/md";
import { FaC, FaCar, FaCartPlus } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa";
import { RiAdminLine } from "react-icons/ri";
import { Link } from 'react-router-dom';
import { useAuthHook } from '../hooks/useAuthHook';
import { MdLogout } from "react-icons/md";


const navbar = () => {
  const {user,logout} = useAuthHook();
  const [accountbox,setaccountbox] = useState(false);
  const admin = user?.role;
  return (
    <div className='flex items-center justify-center p-2 w-full bg-[#dfc3be] fixed top-0 z-40'>
        <div className='flex gap-6 items-center justify-between w-[85%]'>
            <Link to={'/'} className='flex items-center justify-start w-1/5 hover:cursor-pointer'>
                <img src='./logo.png' alt="" className='w-16'/>
                <h1 className='text-[#40090e] text-3xl font-bold'>TrendTrek</h1>
            </Link>
            <div className='flex items-center justify-between flex-1'>
                <div className='flex gap-6'>
                    <div className='flex gap-1 items-center justify-center hover:cursor-pointer hover:border-b-2 hover:border-red-950'>
                        <h1 className='text-[1.2rem]'>Category</h1>
                        <FaAngleDown className=''/>
                    </div>
                    <div className='hover:cursor-pointer py-3 hover:border-b-2 hover:border-red-950'>
                        <h1 className='text-[1.2rem]'>Deals</h1>
                    </div>
                    <div className='hover:cursor-pointer py-3 hover:border-b-2 hover:border-red-950'>
                        <h1 className='text-[1.2rem]'>What's New</h1>
                    </div>
                </div>
                <div className='py-2 px-6 gap-5 bg-white rounded-full flex items-center justify-center outline outline-1 outline-gray-400 focus:outline-blue-500 hover:cursor-pointer'>
                    <input type="text" placeholder='Search Product' className='pl-2 pr-8 py-2 h-full active:outline-none focus:outline-none '/>
                    <CiSearch className='text-2xl'/>
                </div> 
            </div>
            <div className='flex gap-6'>
                <div className='flex gap-1.5 items-center justify-center hover:cursor-pointer' onClick={()=>{setaccountbox(!accountbox)}}>
                    <MdAccountCircle className='text-3xl'/>
                    <h1 className='text-[0.9rem] hover:text-red-500'>Account</h1>
                    {accountbox && (
                    <div
                    className="absolute top-14 right-52 bg-white shadow-2xl rounded-xl 
                    p-4 w-56 flex flex-col gap-3 border border-gray-100 z-50"
                    >
                    {/* USER INFO */}
                    <div className="flex items-center gap-3">
                    <MdAccountCircle className="text-4xl text-gray-500" />
                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                        {user.name}
                        </p>
                        <p className="text-xs text-gray-500">
                        View Profile
                        </p>
                    </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* ACTIONS */}
                    <button
                    className="flex items-center gap-2 text-sm text-red-600 
                    hover:bg-red-50 px-3 py-2 rounded-lg transition"
                    onClick={() => {
                        // logout logic here
                        logout();
                    }}
                    >
                    <MdLogout className="text-lg" />
                    Logout
                    </button>
                    </div>
                    )}
                </div>
                <Link to='/cart' className='flex gap-1.5 items-center justify-center hover:cursor-pointer relative'>
                    <FaCartPlus className='text-3xl '/>
                    <h1 className='text-[0.9rem] hover:text-red-500'>Cart</h1>
                    <h1 className='absolute -top-2 right-1/3 text-[0.7rem] text-white bg-[#5C0D14] rounded-full w-6 h-6 flex items-center justify-center'>{user.cart.length}</h1>
                </Link>
                {
                    admin==='admin' && <Link to='/admin' className='flex gap-1.5 items-center justify-center hover:cursor-pointer bg-red-900 px-3 py-2 hover:bg-red-950 rounded-2xl '>
                        <RiAdminLine className='text-2xl text-gray-200'/>
                        <h1 className='text-[0.9rem] text-gray-200'>Dashboard</h1>
                    </Link>
                }
            </div>
        </div>
    </div>
  )
}

export default navbar
