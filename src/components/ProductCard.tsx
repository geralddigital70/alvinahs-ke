export default function ProductCard({ product }: { product: any }) {
  // Try to get price from variants first, then fallback to a direct price field
  const price = product.product_variants?.[0]?.price || product.price || 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition border border-gray-100">
      <div className="w-full h-48 bg-[#F7F3EB] rounded-md mb-4 flex items-center justify-center text-[#263E35] font-bold">
        Image Coming Soon
      </div>
      <h3 className="font-bold text-[#263E35] text-lg">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2">{product.brand || "Alvinah's"}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-[#D4B77B] font-bold text-lg">
          KES {price}
        </span>
        <button className="bg-[#263E35] text-[#F7F3EB] px-4 py-2 rounded-md text-sm hover:bg-[#1a2d26] transition">
          Add
        </button>
      </div>
    </div>
  );
}