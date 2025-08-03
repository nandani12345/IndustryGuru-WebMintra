import { useRef } from "react";
import {
  GiBroccoli,
  GiCakeSlice,
  GiBottleVapors,
  GiWineBottle,
  GiChickenLeg,
  GiHerbsBundle,
} from "react-icons/gi";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";

const categories = [
  { icon: GiBroccoli, color: "#4B7F3F", label: "Electronics" },
  { icon: GiCakeSlice, color: "#E2A03F", label: "Office Supplies" },
  { icon: GiBottleVapors, color: "#E2A03F", label: "Furniture" },
  { icon: GiWineBottle, color: "#E25D5D", label: "Software" },
  { icon: GiChickenLeg, color: "#E2A03F", label: "Industrial" },
  { icon: GiHerbsBundle, color: "#7CB518", label: "Safety" },
];

export default function CategorySection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="h2 text-gray-900">Category</h2>
        <div className="flex items-center gap-2">
          <a
            href="#"
            className="nav-text text-gray-700 hover:text-green-600 flex items-center mr-4"
          >
            View All Categories <FiArrowRight className="ml-1" />
          </a>
          <button
            onClick={() => scroll("left")}
            className="bg-gray-100 rounded-lg p-2 hover:bg-gray-200"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-gray-100 rounded-lg p-2 hover:bg-gray-200"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Scrollable Category Cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
      >
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-md p-8 min-w-[230px] min-h-[180px] transition hover:shadow-lg"
          >
            <cat.icon
              className="text-4xl mb-4"
              style={{ color: cat.color }}
            />
            <span className="card-subtitle text-gray-800">
              {cat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
