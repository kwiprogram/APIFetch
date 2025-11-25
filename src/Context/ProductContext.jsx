import React, { createContext, useEffect, useState } from 'react'


export const ProductContext=createContext();
export const ProductPrivider=({children})=>{
    const [product, setProduct]=useState([])
    const url="https://fakestoreapi.com/products";
    useEffect(()=>{
        const getDate=async()=>{
            const res=await fetch(url)
            const data=await res.json();
            console.log(data)

            setProduct(data)
        }
        getDate();
    },[]);
    return(
        <ProductContext.Provider value={{product}}>
            {children}
        </ProductContext.Provider>
    )
}

