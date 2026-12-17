import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto">
        <Header></Header>
        <Nav></Nav>
        <main className="p-3">
          <h2 className="text-3xl font-bold">Welcome to Products Website</h2>
          <p className="my-2">Products: <Link className="text-blue-600" href="/all">Products</Link></p>
          <p className="my-2">Search: <Link className="text-blue-600" href="/search">Search</Link></p>
        </main>
      <Footer></Footer>
    </div>
  );
}
