import React from "react";
import { FiCalendar, FiFolder } from "react-icons/fi";

const blogPosts = [
    {
        id: 1,
        title: "Top 10 casual look ideas to dress up your kids",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...",
        date: "22 AUG 2021",
        category: "TIPS & TRICKS",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    },
    {
        id: 2,
        title: "Latest trends of wearing street wears supremely",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...",
        date: "25 AUG 2021",
        category: "TRENDING",
        image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=300&fit=crop",
    },
    {
        id: 3,
        title: "10 Different Types of comfortable clothes ideas for women",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit neque dolor morbi...",
        date: "28 AUG 2021",
        category: "INSPIRATION",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop",
    },
];

export default function RecentBlog() {
    return (
        <div className="px-4 md:px-10 py-10 bg-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-semibold text-gray-900">
                    Our Recent Blog
                </h2>
                <a
                    href="#"
                    className="text-gray-600 text-sm hover:text-black flex items-center gap-1"
                >
                    Read All Articles →
                </a>
            </div>

            {/* Blog Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                    <div
                        key={post.id}
                        className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-200"
                    >
                        <div className="p-6">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-64 object-cover rounded-xl mb-6"
                            />
                            <div className="flex items-center text-xs text-gray-500 mb-4 gap-4">
                                <span className="flex items-center gap-1">
                                    <FiCalendar className="w-3 h-3" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1">
                                    <FiFolder className="w-3 h-3" />
                                    {post.category}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 leading-tight mb-3">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {post.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
