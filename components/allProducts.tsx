"use client";
import { useEffect, useState } from "react";

export default function AllProducts(){
     
     const url=`https://dummyjson.com/product`;

     const [data,setData]=useState([]);
     console.log(data)

     async function fetchData(){
          const res=await fetch(url);
          const data=await res.json();
     
          const products=data.products;
          setData(products);
     }
     

     useEffect(()=>{
          fetchData();
     },[])
     
     return (
          <>
               <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2">
                    {
                         data.map(elem=>(
                              <div key={elem.id} className="border rounded p-3">
                                   <img src={elem.thumbnail} alt={elem.title} width={300} height={300}/>
                                   <h3 className="font-bold text-2xl">{elem.title}</h3>
                                   <p className="my-2">{elem.description}</p>
                              </div>
                         ))
                    }
               </div>
          </>
     )
}