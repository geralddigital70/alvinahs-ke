import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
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

      {/* Hero Section */}
      <main className="flex-grow">
        <section className="bg-[#F7F3EB] py-20 px-6 text-center">
          <h2 className="text-5xl font-extrabold text-[#263E35] mb-4">Welcome to Alvinah's</h2>
          <p className="text-lg text-[#263E35] mb-8 max-w-2xl mx-auto">
            Find the best shoes, perfumes, and daily essentials at prices you'll love. 
            Free delivery around Chuka University for orders above KES 2,000.
          </p>
          <button className="bg-[#D4B77B] text-[#263E35] font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-600 transition">
            Start Shopping
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#263E35] text-[#F7F3EB] text-center py-6 text-sm">
        <p>&copy; {new Date().getFullYear()} Alvinah's Emporium. All rights reserved.</p>
      </footer>
    </div>
  );
}