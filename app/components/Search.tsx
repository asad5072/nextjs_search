"use client";
import { useState } from "react";

export default function ProductSearch() {
	const products = [
		{
			name: "Air Filter / Air Cleaner Indo",
			size: "M",
			price: 499,
			color: "Red",
			review: 4.5,
		},
		{ name: "Oil Filter", size: "L", price: 899, color: "Blue", review: 4.2 },
		{
			name: "Air Cleaner Gpx",
			size: "42",
			price: 1299,
			color: "Black",
			review: 4.8,
		},
		{ name: "Cap", size: "Free", price: 199, color: "White", review: 4.0 },
	];

	const [searchTerm, setSearchTerm] = useState("");

	// 🔍 improved filtering logic
	const filteredProducts = products.filter((product) => {
		const terms = searchTerm.toLowerCase().split(" ").filter(Boolean);
		if (terms.length === 0) return true; // if empty search, show all

		// প্রোডাক্ট ডেটা একত্র করে নিচ্ছি
		const combinedFields =
			`${product.name} ${product.color} ${product.size}`.toLowerCase();

		// যেকোনো একটা শব্দ match করলেই true
		return terms.some((term) => combinedFields.includes(term));
	});

	return (
		<div className="w-full container mx-auto min-h-screen flex flex-col bg-gray-50 p-6">
			<h1 className="text-2xl font-semibold mb-4">🔍 Product Search</h1>

			<input
				type="text"
				placeholder="Search by name, color, or price..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				className="border border-gray-300 rounded-lg p-2 w-80 focus:ring-2 focus:ring-blue-400 outline-none"
			/>

			<div className="mt-6 w-full  flex items-center justify-center gap-4">
				{filteredProducts.length > 0 ? (
					filteredProducts.map((product, index) => (
						<div
							key={index}
							className="bg-white shadow-md rounded-lg p-4 mb-3 border border-gray-200 hover:shadow-lg transition flex-1"
						>
							<h2 className="text-lg font-medium">{product.name}</h2>
							<p className="text-sm text-gray-600">Color: {product.color}</p>
							<p className="text-sm text-gray-600">Size: {product.size}</p>
							<p className="text-sm text-gray-600">Price: ৳{product.price}</p>
							<p className="text-sm text-yellow-600">
								Review: ⭐ {product.review}
							</p>
						</div>
					))
				) : (
					<p className="text-gray-500 mt-4 text-center">No products found.</p>
				)}
			</div>
		</div>
	);
}
