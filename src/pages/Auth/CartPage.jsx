import React, { useState } from "react";
import { FaTrash } from "react-icons/fa";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Dell OptiPlex 3070 Desktop",
      price: 45999,
      quantity: 2,
      img: "https://via.placeholder.com/60",
    },
    {
      id: 2,
      name: "Ergonomic Office Chair",
      price: 12999,
      quantity: 1,
      img: "https://via.placeholder.com/60",
    },
  ]);

  const handleQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(item.quantity + delta, 1) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">
        <span className="text-sm text-blue-600 cursor-pointer">← Continue Shopping</span> &nbsp;
        Shopping Cart ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
      </h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="border rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src={item.img} alt={item.name} className="w-14 h-14 rounded" />
                <div>
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-500">In Stock</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Quantity */}
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button
                    onClick={() => handleQuantity(item.id, -1)}
                    className="px-2 py-1 text-lg font-bold"
                  >
                    −
                  </button>
                  <span className="px-3 py-1">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantity(item.id, 1)}
                    className="px-2 py-1 text-lg font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <div className="text-right">
                  <p className="text-lg font-semibold">₹{item.price * item.quantity}</p>
                  <p className="text-sm text-gray-500">₹{item.price} each</p>
                </div>

                {/* Delete */}
                <FaTrash
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 cursor-pointer hover:text-red-700"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-1/3 space-y-4">
          {/* Coupon */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-2">Apply Coupon</h4>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Enter coupon code"
                className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none"
              />
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                Apply
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-4">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="text-green-600 text-sm">🎉 You saved ₹200 on shipping!</div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{gst}</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 mt-4 rounded-md hover:bg-blue-700">
              Proceed to Checkout
            </button>
            <p className="text-center text-xs text-gray-500 mt-2">
              Secure checkout powered by SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
