"use client";

import { useEffect, useState } from "react";

interface Product {
	name: string;
	size: string;
	price: number;
	color: string;
	review: number;
}

export default function ProductPage() {
	const [products, setProducts] = useState<Product[]>([]);
	const [searchTerm, setSearchTerm] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(false);

	// Pagination
	const [currentPage, setCurrentPage] = useState<number>(1);
	const itemsPerPage = 3;

	// ✅ সার্ভার থেকে ডেটা ফেচ
	const fetchProducts = async (search: string = ""): Promise<void> => {
		setLoading(true);
		try {
			const res = await fetch(
				`/api/products?search=${encodeURIComponent(search)}`
			);
			const data: Product[] = await res.json();
			setProducts(data);
		} catch (error) {
			console.error("Error fetching products:", error);
		} finally {
			setLoading(false);
		}
	};

	// ✅ প্রাথমিক ডেটা লোড
	useEffect(() => {
		fetchProducts();
	}, []);

	// ✅ রিয়েল টাইম সার্ভার সার্চ (debounced)
	useEffect(() => {
		const debounceTimer = setTimeout(() => {
			fetchProducts(searchTerm);
			setCurrentPage(1);
		}, 400);

		return () => clearTimeout(debounceTimer);
	}, [searchTerm]);

	// ✅ Pagination
	const totalPages = Math.ceil(products.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const currentItems = products.slice(startIndex, startIndex + itemsPerPage);

	return (
		<div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
			<h1 className="text-2xl font-semibold mb-4">
				🔍 Product Search (Server Side + Pagination + TypeScript)
			</h1>

			{/* Search box */}
			<input
				type="text"
				placeholder="Search by name, color, or price..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				className="border border-gray-300 rounded-lg p-2 w-80 focus:ring-2 focus:ring-blue-400 outline-none"
			/>

			{/* Loading */}
			{loading && <p className="text-gray-500 mt-4">Loading...</p>}

			{/* Product List */}
			<div className="mt-6 w-full max-w-md">
				{!loading && currentItems.length > 0
					? currentItems.map((product, index) => (
							<div
								key={index}
								className="bg-white shadow-md rounded-lg p-4 mb-3 border border-gray-200 hover:shadow-lg transition"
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
					: !loading && (
							<p className="text-gray-500 text-center mt-4">
								No products found.
							</p>
					  )}
			</div>

			{/* Pagination */}
			<div className="flex gap-2 mt-4">
				<button
					disabled={currentPage === 1}
					onClick={() => setCurrentPage((prev) => prev - 1)}
					className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
				>
					Prev
				</button>
				<span className="px-3 py-1">
					{currentPage} / {totalPages || 1}
				</span>
				<button
					disabled={currentPage === totalPages}
					onClick={() => setCurrentPage((prev) => prev + 1)}
					className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
				>
					Next
				</button>
			</div>
		</div>
	);
}
