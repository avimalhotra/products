import Footer from "@/components/footer"
import Header from "@/components/header"
import Nav from "@/components/nav"
import Link from "next/link";
import { cache, Suspense } from "react";

export default async function Categories(){

                const req:Response=await fetch(`https://dummyjson.com/products/category-list`);
               
               const res:any[]=await req.json();
            

     return (

     <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-4xl font-bold">All Categories</h2>

          <ol>
          <Suspense fallback="Loading">
               {
                    res.map((data,ind)=>(
                         <li key={ind}><Link href={"/categories/"+data}>{data}</Link></li>
                    ))
               }
          </Suspense>
          </ol>
               
               
        </main>
      <Footer></Footer>
      </div>
     )
          
}

export const instant = false;