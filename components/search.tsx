"use client"

import { useState } from "react"

export default function SearchPage(){
     
     const [data,setData]=useState([]);
     const [err,setError]=useState(false);
     console.log( data );
     

     async function getSearch(e){
          e.preventDefault();
          const q=e.target.query.value.trim();
          
          try{
               const res=await fetch(`https://dummyjson.com/products/search?q=${q}`);
               if(!res.ok){ throw new Error(res.status) }
               const data=await res.json();
               setData([data]);
          }
          catch(e){
               setError(true);
          }
          
          
     }


     return (
          <section>
               <h3>Search Component</h3>
               <form onSubmit={getSearch}>
                    <label>Search Product: <input className="border p-2 rounded" type="search" name="query" required/></label>
                    <button className="border p-2 rounded ms-2 cursor-pointer">Search</button>
                    { err && <p>Error Found</p> }
                    {
                         data[0]?.total && <output className="mx-2">Total Results : {data[0]?.total}</output>
                    }

               </form>

          </section>
     )
}