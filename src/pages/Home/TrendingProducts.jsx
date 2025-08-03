import { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";

const allProducts = [
    {
        id: 1,
        name: "Sunstar Fresh Melon Juice",
        category: "Fruits & Veges",
        image: "http://www.bhphotovideo.com/images/images2500x2500/canon_0511c001_powershot_g9x_digital_camera_1188053.jpg",
        price: 18.0,
        rating: 4.5,
        discount: "-30%",
    },
    {
        id: 2,
        name: "Sunstar Fresh Melon Juice",
        category: "Snacks",
        image: "https://m.media-amazon.com/images/I/31ztpzzaDSL._SX300_SY300_QL70_FMwebp_.jpg",
        price: 18.0,
        rating: 4.5,
        discount: "-30%",
    },
    {
        id: 3,
        name: "Sunstar Fresh Melon Juice",
        category: "Fruits & Veges",
        image: "https://m.media-amazon.com/images/I/41hwUvgLQ7L._SX300_SY300_QL70_FMwebp_.jpg",
        price: 18.0,
        rating: 4.5,
    },
    {
        id: 4,
        name: "Sunstar Fresh Melon Juice",
        category: "Juices",
        image: "https://m.media-amazon.com/images/I/71jyui2AdNL._SL1500_.jpg",
        price: 18.0,
        rating: 4.5,
    },
    {
        id: 5,
        name: "Sunstar Fresh Melon Juice",
        category: "Fruits & Veges",
        image: "https://m.media-amazon.com/images/I/512f8pCW7vL._SL1200_.jpg",
        price: 18.0,
        rating: 4.5,
    },
];

const categories = ["All", "Fruits & Veges", "Juices"];

export default function TrendingProducts() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [quantity, setQuantity] = useState({});

    const filtered = activeCategory === "All"
        ? allProducts
        : allProducts.filter((p) => p.category === activeCategory);

    const handleQuantityChange = (id, amount) => {
        setQuantity((prev) => {
            const current = prev[id] || 1;
            const newQty = current + amount;
            return {
                ...prev,
                [id]: newQty > 1 ? newQty : 1,
            };
        });
    };

    return (
        <div className="px-4 py-8">
            <h4 className="text-2xl font-bold mb-4">Trending Products</h4>

            {/* Category Tabs */}
            <div className="flex space-x-6 border-b border-gray-200 mb-6 gap-4">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`pb-2 text-sm font-medium ${activeCategory === cat
                            ? "text-yellow-500 border-b-2 border-yellow-500"
                            : "text-gray-500"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {filtered.map((item) => {
                    const price = item.price * 83;
                    const originalPrice = price * 1.4;
                    const discount = item.discount
                        ? parseInt(item.discount.replace("-", "").replace("%", ""))
                        : null;

                    return (
                        <div
                            key={item.id}
                            className="relative bg-white rounded-xl shadow hover:shadow-lg transition-all border w-full"
                        >
                            {/* Discount Badge */}
                            {discount && (
                                <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded font-semibold">
                                    -{discount}%
                                </div>
                            )}

                            {/* Heart Icon */}
                            <button className="absolute top-2 right-2 bg-white p-1 rounded shadow">
                                <FaHeart className="text-gray-400 hover:text-red-500" />
                            </button>

                            {/* Product Image */}
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-44 object-contain p-4"
                            />

                            {/* Product Info */}
                            <div className="px-4 pb-4">
                                <h5 className="text-md font-semibold text-gray-900">{item.name}</h5>
                                <p className="text-xs text-gray-500 mb-1">1 UNIT</p>

                                <div className="flex items-baseline gap-2">
                                    <span className="text-md font-bold text-black">₹{price.toFixed(2)}</span>
                                    {discount && (
                                        <span className="line-through text-sm text-gray-400">
                                            ₹{originalPrice.toFixed(2)}
                                        </span>
                                    )}
                                    <div className="flex items-center text-sm text-yellow-600 mt-1">
                                        <FaStar className="mr-1 text-yellow-500" /> {item.rating}
                                    </div>
                                </div>

                                {/* Rating */}


                                {/* Qty and Add to Cart */}
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center gap-1 border rounded px-2 py-1">
                                        <button
                                            onClick={() => handleQuantityChange(item.id, -1)}
                                            className="px-2 text-lg"
                                        >
                                            –
                                        </button>
                                        <span className="text-sm font-medium">
                                            {quantity[item.id] || 1}
                                        </span>
                                        <button
                                            onClick={() => handleQuantityChange(item.id, 1)}
                                            className="px-2 text-lg"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button className="bg-gray-100 text-sm font-medium px-3 py-2 rounded hover:bg-gray-200 transition">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
