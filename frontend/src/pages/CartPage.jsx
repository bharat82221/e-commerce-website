import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag } from 'lucide-react'
import { useCartHook } from '../hooks/useCartHook'
import { axiosInstance } from '../lib/axios.js'
import Navbar from '../components/navbar.jsx'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(
	"pk_test_51SLnHzHexWXYQELHbFM2L1JEE7EVgAZWZo9XGWt7iT2WduhCAK5i2htw5XktSbykq1Zqpa8XdZGMMoO7JZ2dzejL000sj5sKPz"
);

const CartPage = () => {
  const { cart, removeAllfromcart, updateQuantityCart } = useCartHook()
  console.log(cart);
  // EMPTY CART UI
  const handlePayment = async () => {
		const stripe = await stripePromise;
		const res = await axiosInstance.post("/payment/create-checkout-session", {
			products: cart,
			couponCode: null,
		});

		window.location.href = res.data.url;

		if (result.error) {
			console.error("Error:", result.error);
		}
	};

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-[100vh] flex flex-col items-center justify-center text-center px-4">
          
          <div className="w-24 h-24 rounded-full bg-[#5C0D14]/10 
          flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-[#5C0D14]" />
          </div>

          <h1 className="text-2xl font-semibold mb-2">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mb-6 max-w-md">
            Looks like you haven’t added anything to your cart yet.
            Explore our products and find something you love.
          </p>

          <Link
            to="/"
            className="px-6 py-3 rounded-xl bg-[#5C0D14] text-white 
            font-semibold hover:bg-[#7a141d] transition"
          >
            Continue Shopping
          </Link>
        </div>
      </>
    )
  }

  // CART TOTAL
  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity, 0
  );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8 mt-16">
        <h1 className="text-2xl font-semibold mb-6">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT : CART ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              item.product._id!==null && (
              <div
                key={item.product._id}
                className="flex gap-4 bg-white rounded-xl border p-4 shadow-sm"
              >
                {/* IMAGE */}
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-32 object-cover rounded-lg"
                />

                {/* DETAILS */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-medium text-gray-800">
                      {item.product.name}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      ₹{item.product.price}
                    </p>
                  </div>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-3">
                    <button
                      className="w-8 h-8 border rounded-md"
                      onClick={() =>
                        updateQuantityCart(
                          item.product._id,
                          item.quantity - 1
                        )
                      }
                    >
                      −
                    </button>

                    <span className="font-medium">
                      {item.quantity}
                    </span>

                    <button
                      className="w-8 h-8 border rounded-md"
                      onClick={() =>
                        updateQuantityCart(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* REMOVE */}
                <button
                  className="text-red-500 hover:text-red-600"
                  onClick={() =>
                    removeAllfromcart(item.product._id)
                  }
                >
                  <Trash2 />
                </button>
              </div>
            )))}
          </div>

          {/* RIGHT : SUMMARY */}
          <div className="bg-white rounded-xl border p-6 shadow-sm h-fit">
            <h2 className="text-lg font-semibold mb-4">
              Price Details
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>

              <hr />

              <div className="flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>₹{subtotal}</span>
              </div>
            </div>

            <button
              className="mt-6 w-full py-3 rounded-xl bg-[#5C0D14] 
              text-white font-semibold hover:bg-[#7a141d] transition"
              onClick={handlePayment}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default CartPage
