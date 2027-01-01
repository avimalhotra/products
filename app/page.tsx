import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";
import Image from "next/image";
import SearchPage from "@/components/search";
import { Suspense } from "react";

export default async function Home() {

          const req=await fetch("https://dummyjson.com/product?limit=10");
          const res=await req.json();

  return (
    <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-3xl font-bold">Popular Productss</h2>
          
          {/* <p className="my-2">Products: <Link className="text-blue-600" href="/all">Products</Link></p> */}
          {/* <p className="my-2">Search: <Link className="text-blue-600" href="/search">Search</Link></p> */}
         <div className="flex w-full overflow-x-auto snap-x snap-mandatory gap-4 scroll-smooth p-5">
  
         { 
          
          res.products.map((elem:{id:number, thumbnail:string, title:string, description:string})=>(
              <div className="md:w-5/12 w-11/12 shrink-0 snap-start border p-3 rounded" key={elem.id}>
                  <Image src={elem.thumbnail} alt={elem.title} width={400} height={400} loading="lazy" />
                  <h3 className="text-4xl font-bold">{elem.title}</h3>
                  <p className="my-3">{elem.description}</p>
          </div>
          ))


        }

        </div>

          <hr className="my-3" />

          <h2 className="text-3xl font-bold">Search Productss</h2>


            <Suspense fallback="Loading">
              <SearchPage></SearchPage>
            </Suspense>
            

        </main>
      <Footer></Footer>
    </div>
  );
}


export const instant = false