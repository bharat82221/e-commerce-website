import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Loader = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
        <DotLottieReact   src="https://lottie.host/3eca636b-cb0d-40ee-9c97-e6e741a5432d/lcLKwWw2bM.lottie" loop autoplay className='w-1/2'/>
    </div>
  )
}

export default Loader;
