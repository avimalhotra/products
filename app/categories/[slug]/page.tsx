import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Image from "next/image";
import Link from "next/link";

export default async function SinglePage({params}:{params:{slug:string}}){
     const { slug } = await params;

     const res=await fetch(`https://dummyjson.com/products/category/${slug}`);
     const data=await res.json();

     return (
                <div className="container mx-auto">
                <Header></Header>
                       <Nav></Nav>
                       <main className="p-3">
                         <p>Total : {data.total}</p>
                         <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-2 items-center">
                              {
                                   
                              data["products"].map((elem:any)=>(
                                   <div key={elem.id} className="border rounded p-3">
                                        <Link href={"/all/"+elem.id}>
                                             <Image className="block m-auto" src={elem.thumbnail} alt={elem.title} width={300} height={300} loading="lazy"/>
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
                         
                         
                       </main>
                     <Footer></Footer>
           </div>
     )
}

export const instant = false