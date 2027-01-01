"use client"

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SearchPage(){
     
     const [data,setData]=useState<{total:number, products:any[]}[]>([]);
     const [err,setError]=useState(false);

     

     async function getSearch(e:React.FormEvent){
          e.preventDefault();
          const q=(e.target as HTMLFormElement).query.value.trim(); 
          
          try{
               const res=await fetch(`https://dummyjson.com/products/search?q=${q}`);
               if(!res.ok){ throw new Error(`Request failed with status ${res.status}`) }
               const data:{total:number, products:any[]}=await res.json();
               setData( [data] );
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
               
               <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-2 mt-3">
                    {
                         data[0]?.products.map(elem=>(
                              <div key={elem.id} className="border rounded p-3">
                                   <Link href={"/all/"+elem.id}>
                                        <Image className="block m-auto" src={elem.thumbnail} alt={elem.title} width={300} height={300}/>
                                        <h3 className="font-bold text-2xl">{elem.title}</h3>
                                        <p className="my-2">Price: {elem.price}</p>
                                        <p className="my-2"> 
                                             <span className={"rating s"+ Math.round(elem.rating)}>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                             </span>

                                             {elem.rating}
                                        </p>
                                   </Link>
                              </div>
                         ))

                    }

                    </div>


              

          </section>
     )
}