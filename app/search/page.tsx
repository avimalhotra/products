import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import SearchPage from "@/components/search";

export default function Search(){


     return (
          <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-3xl font-bold">Search Product</h2>
          <p>Search Page</p>
          <SearchPage></SearchPage>
        </main>
      <Footer></Footer>
    </div>
     )
}