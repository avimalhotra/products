import Link from "next/link";

export default function Nav(){
     return (
     <nav className="p-3">
          <ul className="flex gap-3">
               <li><Link className="border rounded p-2 hover:bg-indigo-900" href="/">Home</Link></li>
               <li><Link className="border rounded p-2 hover:bg-indigo-900" href="/all">All Products</Link></li>
               <li><Link className="border rounded p-2 hover:bg-indigo-900" href="/search">Search</Link></li>
               <li><Link className="border rounded p-2 hover:bg-indigo-900" href="/categories">Categories</Link></li>
          </ul>
     </nav>
     )
}