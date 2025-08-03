import React, { useState } from "react";
import {
    FaHeart,
    FaShoppingCart,
    FaUser,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleSidebar = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const navLinks = [
        { name: "Electronics", to: "/electronic" },
        { name: "Office Supplies", to: "#" },
        { name: "Software", to: "/software" },
        { name: "Industrial", to: "/industrial" },
        { name: "Request Quote", to: "#" },
        { name: "Contact", to: "/contact" },
        { name: "Blog", to: "/blog" },
    ];

    return (
        <div className="bg-white shadow-md">
            {/* Top Bar */}
            <div className="bg-blue-500 text-white text-xs sm:text-sm px-4 py-2 text-center sm:flex sm:justify-center sm:items-center">
                <span className="mr-2">🚚 Free shipping on orders above ₹2000</span>
                <span className="hidden sm:inline mx-2">|</span>
                <span className="hidden sm:inline">📞 Support: 1800-123-4567</span>
            </div>

            {/* Main Nav */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-orange-400 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        IG
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold">Industry</h4>
                        <p className="text-md text-gray-500 hidden sm:block">Guru</p>
                    </div>
                </Link>

                {/* Search Bar (lg only) */}
                <div className="hidden lg:flex flex-1 mx-10">
                    <div className="flex w-full">
                        <select className="border border-gray-300 rounded-l-md px-3 py-2 bg-white text-sm text-gray-700">
                            <option>All Categories</option>
                            <option>Electronics</option>
                            <option>Office Supplies</option>
                            <option>Furniture</option>
                            <option>Software</option>
                            <option>Industrial</option>
                        </select>
                        <input
                            type="text"
                            placeholder="🔍 Search products..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-r-md"
                        />
                    </div>
                </div>

                {/* Icons */}
                <div className="flex items-center space-x-5 text-gray-700 text-lg">
                    <FaHeart className="hover:text-blue-500 cursor-pointer" />
                    <Link to="/cart" className="relative">
                        <FaShoppingCart className="cursor-pointer" />
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                            3
                        </span>
                    </Link>
                    <Link to="/login">
                        <FaUser className="hover:text-blue-500 text-black cursor-pointer" />
                    </Link>

                    {/* Mobile Sidebar Toggle Button */}
                    <button onClick={toggleSidebar} className="lg:hidden">
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:block px-4 sm:px-6">
                <nav>
                    <ul className="flex space-x-6 font-medium">
                        <li className="relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="text-yellow-500 hover:text-yellow-700 flex items-center"
                            >
                                Shop by Departments
                                <span className="ml-1">{isDropdownOpen ? "▴" : "▾"}</span>
                            </button>
                            {isDropdownOpen && (
                                <div className="absolute z-10 w-56 bg-white border rounded-md shadow-lg mt-1">
                                    <ul className="py-1">
                                        {["Fruits & Vegetables", "Baked Products", "Beverages"].map(
                                            (item, i) => (
                                                <li key={i}>
                                                    <Link
                                                        to="#"
                                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                    >
                                                        {item}
                                                    </Link>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            )}
                        </li>

                        {navLinks.map((link, idx) => (
                            <li key={idx}>
                                <Link to={link.to} className="text-black hover:text-blue-500">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Mobile Sidebar (Only sm and md screens) */}
            <div
                className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out 
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
            >
                <div className="flex justify-between items-center px-4 py-3 border-b">
                    <span className="text-lg font-semibold">Menu</span>
                    <button onClick={toggleSidebar} className="text-xl">
                        <FaTimes />
                    </button>
                </div>

                <nav className="px-4 py-4 space-y-4">
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="text-yellow-500 hover:text-yellow-700 w-full text-left"
                    >
                        Shop by Departments {isDropdownOpen ? "▴" : "▾"}
                    </button>
                    {isDropdownOpen && (
                        <ul className="pl-2 space-y-1 text-sm text-gray-700">
                            {["Fruits & Vegetables", "Baked Products", "Beverages"].map(
                                (item, i) => (
                                    <li key={i}>
                                        <Link
                                            to="#"
                                            onClick={toggleSidebar}
                                            className="block py-1 hover:text-blue-500"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                )
                            )}
                        </ul>
                    )}

                    {navLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            to={link.to}
                            onClick={toggleSidebar}
                            className="block text-black hover:text-blue-500"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default Navbar;
