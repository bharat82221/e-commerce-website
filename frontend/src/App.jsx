import React from 'react'
import Signup from './pages/signup.jsx'
import Login from './pages/login.jsx'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'
import {Navigate, Route, Routes} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthHook } from './hooks/useAuthHook.js'
import { useEffect } from 'react'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Navbar from './components/navbar.jsx'
import CategoryMain from './pages/CategoryMain.jsx'
import ProductPage from './pages/ProductPage.jsx'
import CartPage from './pages/CartPage.jsx'
import { useCartHook } from './hooks/useCartHook.js'
import PurchaseSuccess from './pages/PurchaseSuccess.jsx';
import PurchaseCancel from './pages/PurchaseCancel.jsx';

const App = () => {
  const {user,loading,userAuth} = useAuthHook();
  const {getCartItems} = useCartHook();

  useEffect(()=>{
    userAuth();
  },[userAuth,user])

  useEffect(()=>{
    getCartItems();
  },[getCartItems,user])

  if(loading)return <Loader />

  return (
    <>
      <Routes>
        <Route path='/' element={user?<Home/>:<Navigate to="/login"/>} />
        <Route path='/signup' element = {user?<Navigate to="/"/>:<Signup />} />
        <Route path='/login' element = {user?<Navigate to="/"/>:<Login />} />
        <Route path='/admin' element = {user?.role==="admin"?<AdminDashboard/>:<Navigate to="/"/>} />
        <Route path='/category/:category' element= {user?<CategoryMain/>:<Navigate to="/login"/>}/>
        <Route path='/category/:category/:productId' element={user?<ProductPage/>:<Navigate to="/login"/>}/>
        <Route path='/cart' element={user?<CartPage/>:<Navigate to="/login"/>} />
        <Route
          path='/purchase-success'
          element={<PurchaseSuccess />}
        />
        <Route path='/purchase-cancel' element={<PurchaseCancel />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App;
