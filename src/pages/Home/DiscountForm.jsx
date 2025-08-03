import React, { useState } from "react";

export default function DiscountForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subscribe: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email) {
            alert("Please fill in both name and email.");
            return;
        }
        console.log("Form submitted:", form);
        alert("Thank you! You’ve subscribed.");
        setForm({ name: "", email: "", subscribe: false });
    };

    return (
        <div className="bg-blue-50 lg:h-120 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 lg:mx-10 lg:mb-20">
            {/* Left: Text */}
            <div className="md:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900">
                    Get <span className="text-yellow-500">25% Discount</span><br />
                    on your first purchase
                </h2>
                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dictumst amet, metus,
                    sit massa posuere maecenas. At tellus ut nunc amet vel egestas.
                </p>
            </div>

            {/* Right: Form */}
            <form onSubmit={handleSubmit} className="md:w-1/2 w-full space-y-4">
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Name</label>
                    <input
                        name="name"
                        type="text"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="abc@mail.com"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                </div>
                <div className="flex items-center">
                    <input
                        name="subscribe"
                        type="checkbox"
                        checked={form.subscribe}
                        onChange={handleChange}
                        className="mr-2"
                    />
                    <label className="text-sm text-gray-600">Subscribe to the newsletter</label>
                </div>
                <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition"
                >
                    Submit
                </button>
            </form>
        </div>
    );
}
