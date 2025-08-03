// src/App.jsx
import React, { useState } from 'react';
import {
    FaShoppingCart,
    FaRegQuestionCircle,
    FaStar,
    FaTh,
    FaBars,
    FaCheck
} from 'react-icons/fa';

const App = () => {
    const products = [
        {
            id: 1,
            name: "Dell OptiPlex 3070 Desktop",
            category: "Electronics",
            price: 45999,
            originalPrice: 52999,
            discount: 15,
            rating: 4.5,
            reviews: 124,
            features: ["Intel Core i5", "8GB RAM", "1TB HDD"],
            image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=300&h=200",
            inStock: true
        },
        {
            id: 2,
            name: "Ergonomic Office Chair Pro",
            category: "Furniture",
            price: 12999,
            originalPrice: 15999,
            discount: 19,
            rating: 4.3,
            reviews: 89,
            features: ["Lumbar Support", "Adjustable Height", "Premium Fabric"],
            image: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=300&h=200",
            inStock: true
        },
        {
            id: 3,
            name: "Wireless Bluetooth Headphones",
            category: "Electronics",
            price: 8999,
            originalPrice: 11999,
            discount: 25,
            rating: 4.7,
            reviews: 215,
            features: ["Noise Cancelling", "30h Battery", "Bluetooth 5.0"],
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&h=200",
            inStock: false
        },
        {
            id: 4,
            name: "Standing Desk Converter",
            category: "Furniture",
            price: 15999,
            originalPrice: 18999,
            discount: 16,
            rating: 4.2,
            reviews: 67,
            features: ["Electric Height Adjustment", "Bamboo Top", "Dual Motor"],
            image: "https://images.unsplash.com/photo-1519817914152-22d216bb9170?auto=format&fit=crop&w=300&h=200",
            inStock: true
        },
        {
            id: 5,
            name: "Ultra HD 4K Monitor",
            category: "Electronics",
            price: 28999,
            originalPrice: 34999,
            discount: 17,
            rating: 4.8,
            reviews: 321,
            features: ["32-inch Display", "HDR10", "144Hz Refresh"],
            image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=300&h=200",
            inStock: true
        },
        {
            id: 6,
            name: "Mechanical Gaming Keyboard",
            category: "Electronics",
            price: 7999,
            originalPrice: 9999,
            discount: 20,
            rating: 4.6,
            reviews: 143,
            features: ["RGB Backlit", "Cherry MX Switches", "USB-C"],
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&h=200",
            inStock: true
        }
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const [viewMode, setViewMode] = useState('grid');
    const [cartItems, setCartItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedRatings, setSelectedRatings] = useState([]);
    const [priceLimit, setPriceLimit] = useState(50000);

    const itemsPerPage = 6;

    // Cart logic
    const handleAddToCart = (product) => {
        setCartItems((prev) => [...prev, product]);
    };

    // Handle checkbox filters
    const toggleFilter = (value, setState) => {
        setState((prev) =>
            prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
        );
    };

    // Filtered products
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const matchesBrand =
            selectedBrands.length === 0 ||
            selectedBrands.some((brand) => product.name.toLowerCase().includes(brand.toLowerCase()));
        const matchesRating =
            selectedRatings.length === 0 || selectedRatings.some((r) => product.rating >= r);
        const matchesPrice = product.price <= priceLimit;

        return matchesSearch && matchesCategory && matchesBrand && matchesRating && matchesPrice;
    });

    // Pagination calculations
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const stars = [];

        for (let i = 0; i < fullStars; i++) {
            stars.push(<FaStar key={i} className="text-yellow-400" />);
        }

        if (hasHalfStar) {
            stars.push(<FaStar key="half" className="text-yellow-400" />);
        }

        const emptyStars = 5 - stars.length;
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<FaStar key={`empty-${i}`} className="text-gray-300" />);
        }

        return stars;
    };

    return (
        <>
            {/* Header */}
            <div className=" mx-8 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-blue-600">Industrial</h3>
                <div className="flex items-center space-x-4">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
                        <FaShoppingCart className="mr-2" />
                        Cart ({cartItems.length})
                    </button>
                </div>
            </div>

            <div className=" px-4 py-6 flex flex-col md:flex-row">
                {/* Sidebar */}
                <div className="w-full md:w-1/4 mb-6 md:mb-0 md:pr-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-4">Filters</h2>

                        {/* Price */}
                        <div className="mb-6">
                            <h3 className="font-medium mb-2">Price Range</h3>
                            <input
                                type="range"
                                min="0"
                                max="50000"
                                value={priceLimit}
                                onChange={(e) => setPriceLimit(Number(e.target.value))}
                                className="w-full"
                            />
                            <div className="flex justify-between text-sm text-gray-500 mt-1">
                                <span>₹0</span>
                                <span>₹{priceLimit.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Brand */}
                        <div className="mb-6">
                            <h3 className="font-medium mb-2">Brand</h3>
                            {['Dell', 'HP', 'Lenovo', 'Apple', 'Samsung'].map((brand) => (
                                <label key={brand} className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        className="mr-2"
                                        checked={selectedBrands.includes(brand)}
                                        onChange={() => toggleFilter(brand, setSelectedBrands)}
                                    />
                                    {brand}
                                </label>
                            ))}
                        </div>

                        {/* Rating */}
                        <div className="mb-6">
                            <h3 className="font-medium mb-2">Rating</h3>
                            {[4, 3, 2].map((rating) => (
                                <label key={rating} className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        className="mr-2"
                                        checked={selectedRatings.includes(rating)}
                                        onChange={() => toggleFilter(rating, setSelectedRatings)}
                                    />
                                    <div className="flex items-center">
                                        {renderStars(rating)} <span className="ml-1">& Up</span>
                                    </div>
                                </label>
                            ))}
                        </div>

                        {/* Category */}
                        <div>
                            <h3 className="font-medium mb-2">Category</h3>
                            {['Electronics', 'Furniture', 'Office Supplies', 'Accessories'].map((cat) => (
                                <label key={cat} className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        className="mr-2"
                                        checked={selectedCategories.includes(cat)}
                                        onChange={() => toggleFilter(cat, setSelectedCategories)}
                                    />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="w-full md:w-3/4">
                    {/* Top Bar */}
                    <div className="bg-white p-3 rounded-lg shadow mb-6 flex flex-col sm:flex-row justify-between items-center">
                        <h4 className="text-xl font-semibold mb-2 sm:mb-0">All Products</h4>
                        <div className="flex items-center space-x-4">
                            <select className="border rounded px-3 py-1">
                                <option>Sort by: Featured</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                            <div className="flex border rounded">
                                <button
                                    className={`p-2 ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setViewMode('grid')}
                                >
                                    <FaTh />
                                </button>
                                <button
                                    className={`p-2 ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setViewMode('list')}
                                >
                                    <FaBars />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Products */}
                    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                        {currentProducts.map((product) => (
                            <div
                                key={product.id}
                                className={`bg-white rounded-lg shadow overflow-hidden flex ${viewMode === 'list' ? 'flex-row' : 'flex-col'}`}
                            >
                                <div className={`${viewMode === 'list' ? 'w-1/3' : 'w-full'}`}>
                                    <img src={product.image} alt={product.name} className={`w-full object-cover ${viewMode === 'list' ? 'h-full' : 'h-48'}`} />
                                </div>
                                <div className="p-4 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{product.category}</span>
                                        <div className="flex space-x-2">
                                            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">{product.discount}% OFF</span>
                                            {product.inStock ? (
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded flex items-center">
                                                    <FaCheck className="mr-1" /> In Stock
                                                </span>
                                            ) : (
                                                <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">Out of Stock</span>
                                            )}
                                        </div>
                                    </div>

                                    <h4 className="font-semibold text-lg mb-1">{product.name}</h4>

                                    <div className="flex items-center mb-2">
                                        <div className="flex">{renderStars(product.rating)}</div>
                                        <span className="text-gray-500 text-sm ml-2">({product.reviews})</span>
                                    </div>

                                    <ul className="text-sm text-gray-600 mb-3 flex-grow">
                                        {product.features.map((feature, index) => (
                                            <li key={index} className="flex items-start mb-1">
                                                <span className="text-green-500 mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex justify-between items-center mt-auto">
                                        <span className="text-xl font-bold text-red-600">₹{product.price.toLocaleString()}</span>
                                        <span className="line-through text-gray-500 text-sm ml-2">₹{product.originalPrice.toLocaleString()}</span>
                                    </div>

                                    <div className="flex space-x-2 mt-4">
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="flex-grow bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded flex items-center justify-center"
                                        >
                                            <FaShoppingCart className="mr-2" />
                                            Add to Cart
                                        </button>
                                        <button className="bg-gray-200  hover:bg-gray-300 text-gray-700 py-2 px-4 rounded flex items-center">
                                            <FaRegQuestionCircle className="mr-2" />
                                            RFQ
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-8 flex justify-center">
                        <div className="flex space-x-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 rounded ${currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                            >
                                Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`px-4 py-2 rounded ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 rounded ${currentPage === totalPages ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default App;
