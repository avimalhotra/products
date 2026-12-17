import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";

export default function Search(){


     return (
          <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-3xl font-bold">Search Product</h2>
          


        </main>
      <Footer></Footer>
    </div>
     )
}