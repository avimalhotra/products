import Header from "@/components/header";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Image from "next/image";

export default async function SinglePage({params}){
     const { slug } = await params;

     const res=await fetch(`https://dummyjson.com/product/${slug}`);
     const data=await res.json();

     console.log( data );
          
     
     return (
                <div className="container mx-auto">
                <Header></Header>
                       <Nav></Nav>
                       <main className="p-3">
                         
                         <div className="grid lg:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-2 items-center">
                              <div>
                                   <h2 className="font-bold text-3xl">{data.title}</h2>
                                   <p className="my-2">{data.description}</p>
                                    <p className="my-2">Price: ${data.price}</p>
                                    <p className="my-2">{data.availabilityStatus}</p>
                                        <p className="my-2"> Rating : 
                                             <span className={"rating s"+ Math.round(data.rating)}>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                                  <span>★</span>
                                             </span>

                                             {data.rating}
                                        </p>
                              </div>
                              <div>
                                   <Image src={data.images[0]} alt={data.title} width={600} height={600} loading="eager" className="block w-full" />
                              </div>
                         </div>
                         
                         
                       </main>
                     <Footer></Footer>
           </div>
     )
}

export const instant = false