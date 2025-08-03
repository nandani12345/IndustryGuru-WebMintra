import React, { useRef, useState } from "react";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { FaHeart, FaStar } from "react-icons/fa";

// Dummy data
const products = [
    {
        id: 1,
        title: "Printer",
        rating: 4.5,
        price: 15000,
        image: "https://m.media-amazon.com/images/I/512f8pCW7vL._SL1200_.jpg",
    },
    {
        id: 2,
        title: "Camera",
        rating: 4.2,
        price: 20000,
        image: "http://www.bhphotovideo.com/images/images2500x2500/canon_0511c001_powershot_g9x_digital_camera_1188053.jpg",
    },
    {
        id: 3,
        title: "Watch",
        rating: 4.8,
        price: 25000,
        image: "https://m.media-amazon.com/images/I/41hwUvgLQ7L._SX300_SY300_QL70_FMwebp_.jpg",
    },
    {
        id: 4,
        title: "Laptop",
        rating: 4.1,
        price: 8000,
        image: "https://cdn.lotuselectronics.com/ItemImages/462871IM.jpg",
    },
    {
        id: 5,
        title: "Headphone",
        rating: 4.6,
        price: 10000,
        image: "https://m.media-amazon.com/images/I/31ztpzzaDSL._SX300_SY300_QL70_FMwebp_.jpg",
    },
    {
        id: 6,
        title: "Coffee Mug",
        rating: 4.3,
        price: 7000,
        image: "https://cookinex.com/media/catalog/category/dsdadsadasda.jpg",
    },
    {
        id: 7,
        title: "Hair Dryer",
        rating: 4.7,
        price: 18000,
        image: "https://i5.walmartimages.com/asr/7424d0ff-8630-4366-9d4b-624dfc056421_1.b0a94cb57ce809e0085e96e35f00cce0.jpeg",
    },
];

export default function BestSellingProduct() {
    const scrollRef = useRef(null);
    const [quantity, setQuantity] = useState({});

    const scroll = (dir) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: dir * 300,
                behavior: "smooth",
            });
        }
    };

    const handleQuantityChange = (id, delta) => {
        setQuantity((prev) => {
            const qty = prev[id] || 1;
            return { ...prev, [id]: Math.max(1, qty + delta) };
        });
    };

    return (
        <div className="px-4 py-8 relative">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Best Selling Products</h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll(-1)}
                        style={{borderRadius:"5px"}}
                        className="p-2  bg-gray-200 hover:bg-gray-300"
                    >
                        <AiOutlineArrowLeft size={20} />
                    </button>
                    <button
                        onClick={() => scroll(1)}
                        style={{borderRadius:"5px"}}
                        className="p-2  bg-gray-200 hover:bg-gray-300"
                    >
                        <AiOutlineArrowRight size={20} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-8 hide-scrollbar" // or use scrollbar-hide if plugin added
            >

                {products.map((item) => {
                    const price = item.price;
                    const originalPrice = price * 1.4;
                    const discount = 30;

                    return (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow hover:shadow-lg border flex-shrink-0 w-[250px] lg:w-[18%] relative"
                        >
                            {/* Discount */}
                            <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded font-semibold">
                                -{discount}%
                            </div>

                            {/* Heart */}
                            <button className="absolute top-2 right-2 bg-white p-1 rounded shadow">
                                <FaHeart className="text-gray-400 hover:text-red-500" />
                            </button>

                            {/* Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-44 object-contain p-4"
                            />

                            {/* Info */}
                            <div className="px-4 pb-4">
                                <h5 className="text-md font-semibold text-gray-900">{item.title}</h5>
                                <p className="text-xs text-gray-500 mb-1">1 UNIT</p>

                                <div className="flex items-baseline gap-2">
                                    <span className="text-md font-bold text-black">₹{price.toFixed(2)}</span>
                                    <span className="line-through text-sm text-gray-400">
                                        ₹{originalPrice.toFixed(2)}
                                    </span>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center text-sm text-yellow-600 mt-1">
                                    <FaStar className="mr-1 text-yellow-500" /> {item.rating}
                                </div>

                                {/* Quantity & Cart */}
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center gap-1 border rounded px-2 py-1">
                                        <button onClick={() => handleQuantityChange(item.id, -1)} className="px-2 text-lg">–</button>
                                        <span className="text-sm font-medium">{quantity[item.id] || 1}</span>
                                        <button onClick={() => handleQuantityChange(item.id, 1)} className="px-2 text-lg">+</button>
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
