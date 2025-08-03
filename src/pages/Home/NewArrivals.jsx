import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Amber Jar",
    desc: "Honey best nectar you wish to get",
    image: "https://cdn.lotuselectronics.com/ItemImages/462871IM.jpg",
  },
  {
    id: 2,
    name: "Amber Jar",
    desc: "Honey best nectar you wish to get",
    image: "https://i5.walmartimages.com/asr/7424d0ff-8630-4366-9d4b-624dfc056421_1.b0a94cb57ce809e0085e96e35f00cce0.jpeg",
  },
  {
    id: 3,
    name: "Amber Jar",
    desc: "Honey best nectar you wish to get",
    image: "https://2.bp.blogspot.com/-F4_ZLcoiKq0/Td8whm0Fr6I/AAAAAAAAARA/r74GepBG_gI/s1600/electronic+products+1.jpg",
  },
  {
    id: 4,
    name: "Amber Jar",
    desc: "Honey best nectar you wish to get",
    image: "https://cookinex.com/media/catalog/category/dsdadsadasda.jpg",
  },
  {
    id: 5,
    name: "Amber Jar",
    desc: "Honey best nectar you wish to get",
    image: "https://www.pngkit.com/png/detail/421-4214165_home-appliances-electronics-png-diwali-electronic-gift-items.png",
  },
];

export default function NewArrivals() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 300;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Newly Arrived Brands</h2>
        <div className="flex items-center space-x-2">
          <button onClick={() => scroll("left")} className="p-1 rounded-full hover:bg-gray-200">
            <ChevronLeft />
          </button>
          <button onClick={() => scroll("right")} className="p-1 rounded-full hover:bg-gray-200">
            <ChevronRight />
          </button>
          <span className="ml-2 text-sm text-gray-600 font-medium cursor-pointer">
            View All Categories →
          </span>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="min-w-[220px] bg-white rounded-xl shadow-md p-4 flex-shrink-0"
          >
            <img src={item.image} alt={item.name} className="w-full h-28 object-contain mb-2" />
            <p className="text-sm text-gray-500">{item.name}</p>
            <p className="font-semibold text-gray-700">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
