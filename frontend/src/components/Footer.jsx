import React from 'react'
import { FaCcVisa, FaCcMastercard, FaPaypal, FaApplePay } from "react-icons/fa";
import { SiKlarna, SiStripe, SiAmazonpay, SiGooglepay } from "react-icons/si";
import { FaGift, FaQuestionCircle } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import { FaRegLifeRing } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-24 text-gray-700 w-[85%] m-auto font-sans">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-6 gap-10">

        {/* Logo + Description */}
        <div className="col-span-2">
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="Shopcart Logo" 
              className="w-10 h-10"
            />
            <h2 className="text-2xl font-bold text-[#40090e]">TrendTrek</h2>
          </div>

          <p className="mt-4 text-sm leading-6 text-gray-600 font-serif">
            Style for you. Comfort for your home. Everything you love-in one place
          </p>

          {/* Payment Icons */}
          <h3 className="mt-6 font-semibold">Accepted Payments</h3>
          <div className="flex flex-wrap gap-3 mt-3">
            <SiStripe className="w-10 h-6" />
            <FaCcVisa className="w-10 h-6" />
            <FaCcMastercard className="w-10 h-6" />
            <SiAmazonpay className="w-10 h-6" />
            <SiKlarna className="w-10 h-6" />
            <FaPaypal className="w-10 h-6" />
            <FaApplePay className="w-10 h-6" />
            <SiGooglepay className="w-10 h-6" />
          </div>
        </div>

        {/* Department */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Department</h3>
          <ul className="space-y-2 text-sm">
            <li>Fashion</li>
            <li>Education Product</li>
            <li>Frozen Food</li>
            <li>Beverages</li>
            <li>Organic Grocery</li>
            <li>Office Supplies</li>
            <li>Beauty Products</li>
            <li>Books</li>
            <li>Electronics & Gadget</li>
            <li>Travel Accessories</li>
            <li>Fitness</li>
            <li>Sneakers</li>
            <li>Toys</li>
            <li>Furniture</li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-semibold text-lg mb-3">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li>About Shopcart</li>
            <li>Careers</li>
            <li>News & Blog</li>
            <li>Help</li>
            <li>Press Center</li>
            <li>Shop By Location</li>
            <li>Shopcart Brands</li>
            <li>Affiliate & Partners</li>
            <li>Ideas & Guides</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Gift Card</li>
            <li>Mobile App</li>
            <li>Shipping & Delivery</li>
            <li>Order Pickup</li>
            <li>Account Signup</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Help</h3>
          <ul className="space-y-2 text-sm">
            <li>Shopcart Help</li>
            <li>Returns</li>
            <li>Track Orders</li>
            <li>Contact Us</li>
            <li>Feedback</li>
            <li>Security & Fraud</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center text-sm text-gray-600">

          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <FaUserTie />
              Become Seller
            </div>
            <div className="flex items-center gap-2">
              <FaGift />
              Gift Cards
            </div>
            <div className="flex items-center gap-2">
              <FaQuestionCircle />
              Help Center
            </div>
          </div>

          <div className="flex gap-6">
            <span>Terms of Service</span>
            <span>Privacy & Policy</span>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
