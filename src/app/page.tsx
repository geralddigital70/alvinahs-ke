import { Suspense } from "react";
import ProductCard from "../components/ProductCard";
import { supabase } from "./supabase";

// This component fetches the data
async function ProductList() {
  const { data: products, error } = await supabase
    .from("products")
    .select(`
      *,
      product_variants (
        price
      )
    `)
    .eq("is_active", true);

  if (error) {
    console.error("Error fetching products:", error);
    return <div className="text-red-500">Failed to load products.</div>;
  }

  if (!products || products.length === 0) {
    return <div className="text-center text-gray-500 py-10">No products found. Add some in Supabase!</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-[#263E35] text-[#F7F3EB] p-6 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#D4B77B]">Alvinah's Emporium</h1>
            <p className="text-sm tracking-widest text-[#F7F3EB] mt-1">Your Style. Your Essentials. Your Choice.</p>
          </div>
          <nav className="space-x-6 hidden md:block font-semibold">
            <a href="#" className="hover:text-[#D4B77B]">Shop</a>
            <a href="#" className="hover:text-[#D4B77B]">Categories</a>
            <a href="#" className="hover:text-[#D4B77B]">Contact</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-[#263E35] mb-4">Shop Our Best Sellers</h2>
          <p className="text-lg text-[#263E35]">Free delivery around Chuka University for orders above KES 2,000.</p>
        </div>

        <Suspense fallback={<div className="text-center py-10 text-gray-500">Loading products...</div>}>
          <ProductList />
        </Suspense>
      </main>

      <footer className="bg-[#263E35] text-[#F7F3EB] text-center py-6 text-sm mt-10">
        <p>&copy; 2026 Alvinah's Emporium. All rights reserved.</p>
      </footer>
    </div>
  );
}