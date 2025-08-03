export default function PromoBanner() {
  const banners = [
    {
      id: 1,
      title: "Luxa Dark Chocolate",
      offer: "Upto 25% Off",
      description: "Very tasty & creamy vanilla flavour creamy muffins.",
      image:
        "https://i.imgur.com/CUv7H8e.png", // placeholder or your chocolate image
      bg: "bg-rose-50",
    },
    {
      id: 2,
      title: "Creamy Muffins",
      offer: "Upto 25% Off",
      description: "Very tasty & creamy vanilla flavour creamy muffins.",
      image:
        "https://i.imgur.com/djKz5lw.png", // placeholder or your muffin image
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 px-4 py-10">
      {banners.map((item) => (
        <div
          key={item.id}
          className={`${item.bg} rounded-xl flex flex-col md:flex-row items-center justify-between p-6`}
        >
          {/* Text section */}
          <div className="md:w-1/2">
            <p className="text-yellow-500 font-semibold text-lg">{item.offer}</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{item.title}</h2>
            <p className="text-gray-500 mb-4">{item.description}</p>
            <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
              SHOW NOW
            </button>
          </div>

          {/* Image section */}
          <div className="mt-4 md:mt-0 md:w-1/2 flex justify-end">
            <img
              src={item.image}
              alt={item.title}
              className="max-h-40 object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
