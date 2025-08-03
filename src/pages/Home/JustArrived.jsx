import React, { useRef, useState } from "react";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { FaHeart, FaStar } from "react-icons/fa";

// Dummy product data
const products = [
    {
        id: 1,
        title: "Sofa Set",
        description: "Comfortable 3-piece sofa set",
        rating: 4.5,
        reviews: 120,
        price: 15000,
        image: "https://m.media-amazon.com/images/I/41KuRShR97L._SL1200_.jpg",
    },
    {
        id: 2,
        title: "Dining Table",
        description: "6-seater wooden dining table",
        rating: 4.2,
        reviews: 85,
        price: 20000,
        image: "https://cookinex.com/media/catalog/category/dsdadsadasda.jpg",
    },
    {
        id: 3,
        title: "Bed Frame",
        description: "Queen size bed frame with storage",
        rating: 4.8,
        reviews: 200,
        price: 25000,
        image: "https://m.media-amazon.com/images/I/71jyui2AdNL._SL1500_.jpg",
    },
    {
        id: 4,
        title: "Office Chair",
        description: "Ergonomic office chair",
        rating: 4.1,
        reviews: 60,
        price: 8000,
        image: "https://cdn.lotuselectronics.com/ItemImages/462871IM.jpg",
    },
    {
        id: 5,
        title: "Bookshelf",
        description: "5-tier wooden bookshelf",
        rating: 4.6,
        reviews: 95,
        price: 10000,
        image: "https://m.media-amazon.com/images/I/512f8pCW7vL._SL1200_.jpg",
    },
    {
        id: 6,
        title: "Coffee Table",
        description: "Modern coffee table with glass top",
        rating: 4.3,
        reviews: 75,
        price: 7000,
        image: "https://m.media-amazon.com/images/I/31ztpzzaDSL._SX300_SY300_QL70_FMwebp_.jpg",
    },
    {
        id: 7,
        title: "TV Unit",
        description: "Stylish wooden TV unit",
        rating: 4.7,
        reviews: 110,
        price: 18000,
        image: "https://m.media-amazon.com/images/I/51BmSwjFu5L._SL1281_.jpg",
    },
];

export default function JustArrived() {
    const scrollRef = useRef(null);
    const [quantity, setQuantity] = useState({});

    const scroll = (direction) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction * 300,
                behavior: "smooth",
            });
        }
    };

    const handleQuantityChange = (id, change) => {
        setQuantity((prev) => {
            const newQty = Math.max(1, (prev[id] || 1) + change);
            return { ...prev, [id]: newQty };
        });
    };

    return (
        <div className="px-4 py-8 relative">
            {/* Header + Controls */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Just Arrived</h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll(-1)}
                        className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                        <AiOutlineArrowLeft size={20} />
                    </button>
                    <button
                        onClick={() => scroll(1)}
                        className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                        <AiOutlineArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* Scrollable Cards */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-3 scroll-smooth hide-scrollbar"
            >
                {products.map((item) => {
                    const price = item.price;
                    const originalPrice = price * 1.4;
                    const discount = 30;

                    return (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow hover:shadow-lg border flex-shrink-0 w-[250px] sm:w-[260px] md:w-[250px] lg:w-[19%] relative"
                        >
                            {/* Discount badge */}
                            <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded font-semibold">
                                -{discount}%
                            </div>

                            {/* Heart icon */}
                            <button className="absolute top-2 right-2 bg-white p-1 rounded shadow">
                                <FaHeart className="text-gray-400 hover:text-red-500" />
                            </button>

                            {/* Product image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-44 object-contain p-4"
                            />

                            {/* Product Info */}
                            <div className="px-4 pb-4">
                                <h5 className="text-md font-semibold text-gray-900">
                                    {item.title}
                                </h5>
                                <p className="text-xs text-gray-500 mb-1">1 UNIT</p>

                                <div className="flex items-baseline gap-2">
                                    <span className="text-md font-bold text-black">
                                        ₹{price.toFixed(2)}
                                    </span>
                                    <span className="line-through text-sm text-gray-400">
                                        ₹{originalPrice.toFixed(2)}
                                    </span>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center text-sm text-yellow-600 mt-1">
                                    <FaStar className="mr-1 text-yellow-500" /> {item.rating}
                                </div>

                                {/* Quantity + Add to Cart */}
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
