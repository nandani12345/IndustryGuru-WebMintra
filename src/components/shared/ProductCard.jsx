import React, { useState } from 'react';
import { FiHeart, FiMinus, FiPlus } from 'react-icons/fi';

const ProductCard = ({ 
  product = {
    id: 1,
    name: "Sunstar Fresh Melon Juice",
    price: 18.00,
    originalPrice: 25.71,
    discount: 30,
    rating: 4.5,
    unit: "1 UNIT",
    image: "https://via.placeholder.com/200x200"
  }
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleQuantityChange = (type) => {
    if (type === 'increment') {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 relative">
      {/* Discount Badge */}
      {product.discount && (
        <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-md text-small font-medium z-10">
          -{product.discount}%
        </div>
      )}
      
      {/* Favorite Button */}
      <button 
        onClick={() => setIsFavorite(!isFavorite)}
        className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200 z-10"
      >
        <FiHeart 
          className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} 
        />
      </button>

      {/* Product Image */}
      <div className="flex justify-center mb-4 pt-8">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-32 h-32 object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="card-title text-gray-800 leading-tight">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <span className="text-caption text-gray-500">{product.unit}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="text-caption font-medium text-gray-700">{product.rating}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="h4 text-gray-800">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-caption text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Quantity and Add to Cart */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center border border-gray-200 rounded-lg">
            <button 
              onClick={() => handleQuantityChange('decrement')}
              className="p-2 hover:bg-gray-50 transition-colors duration-200"
              disabled={quantity <= 1}
            >
              <FiMinus className="w-4 h-4 text-gray-600" />
            </button>
            <span className="px-3 py-2 text-body font-medium min-w-[40px] text-center">
              {quantity}
            </span>
            <button 
              onClick={() => handleQuantityChange('increment')}
              className="p-2 hover:bg-gray-50 transition-colors duration-200"
            >
              <FiPlus className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <button className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg btn-text-sm text-gray-700 transition-colors duration-200">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;