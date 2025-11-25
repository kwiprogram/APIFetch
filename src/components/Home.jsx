import React, { useContext } from 'react'
import { ProductContext } from '../Context/ProductContext'

const Home = () => {
    const {product} = useContext(ProductContext);
    
    console.log(product);
    
  return (
    <>
      <section className='w-[90%] mx-auto mt-[30px]'>
            <h1 className='text-2xl font-bold'>All Products</h1>
            <div className='grid grid-cols-4 gap-[15px] mt-[50px]'>
                {
                    product.map(val=>{
                        return (
                            <div className='w-full h-[500px] shadow-lg rounded-xl'>
                            <div className="image w-full h-[65%] flex justify-center overflow-hidden">
                                <img className='w-full h-[300px]'  src={val.image} alt="" />
                            </div>
                            <div className="title p-4">
                                <h2 className='text-xl font-bold'>{val.title}</h2>
                                <p className='text-lg text-red-500'>Price : 10$</p>
                                <div className='flex justify-end'>
                                    <button className='py-2 px-4 bg-blue-600 rounded-md text-white text-lg cursor-pointer hover:bg-blue-700'>Order Now</button>
                                </div>
                            </div>
                        </div>
                        )
                    })
                }
                
            </div>
        </section>
    </>
  )
}

export default Home