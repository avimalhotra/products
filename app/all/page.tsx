import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";
import AllProducts from "@/components/allProducts";
import { Suspense } from "react";

export default async function All(){

     return (
          <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-3xl font-bold my-3">All Products</h2>
          
          <Suspense fallback="<p>Fetching data...">
               <AllProducts></AllProducts>
          </Suspense>

        </main>
      <Footer></Footer>
    </div>
     )
}