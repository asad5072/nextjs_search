import { NextResponse } from "next/server";

interface Product {
	name: string;
	size: string;
	price: number;
	color: string;
	review: number;
}

const products: Product[] = [
	{
		name: "Air Filter / Air Cleaner",
		size: "M",
		price: 499,
		color: "Red",
		review: 4.5,
	},
	{ name: "Oil Filter", size: "L", price: 899, color: "Blue", review: 4.2 },
	{ name: "Air Cleaner", size: "42", price: 1299, color: "Black", review: 4.8 },
	{ name: "Cap", size: "Free", price: 199, color: "White", review: 4.0 },
	{ name: "Helmet", size: "XL", price: 1599, color: "Black", review: 4.9 },
	{ name: "Gloves", size: "M", price: 499, color: "Red", review: 4.3 },
	{ name: "Bike Cover", size: "L", price: 699, color: "Blue", review: 4.1 },
	{
		name: "Spark Plug",
		size: "Small",
		price: 299,
		color: "Silver",
		review: 4.6,
	},
	{
		name: "Chain Lube",
		size: "Bottle",
		price: 349,
		color: "Yellow",
		review: 4.7,
	},
];

export async function GET(req: Request) {
	const { searchParams } = new URL(req.url);
	const search = searchParams.get("search")?.toLowerCase() || "";

	if (!search) {
		return NextResponse.json(products);
	}

	const terms = search.split(" ").filter(Boolean);
	const filtered = products.filter((p) => {
		const combined = `${p.name} ${p.color} ${p.price}`.toLowerCase();
		return terms.some((term) => combined.includes(term));
	});

	return NextResponse.json(filtered);
}
