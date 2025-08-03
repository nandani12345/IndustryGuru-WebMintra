// src/pages/Home.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

import bgPattern from "../../assets/background-pattern.jpg";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      <div
        className="flex flex-col"
        style={{
          backgroundImage: `url(${bgPattern})`,
          backgroundRepeat: "repeat",
          backgroundSize: "auto",
        }}
      >
        <div className="flex items-center justify-center p-6 mt-1 flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl">

            {/* Left Main Card with Carousel */}
            <div className="col-span-1 md:col-span-2 w-full  bg-blue-50 rounded-2xl">
              <div className="w-full   overflow-hidden">
                <div
                  id="carouselExampleDark"
                  className="carousel carousel-dark slide w-full "
                  data-bs-ride="carousel"
                >
                  <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
                  </div>

                  <div className="carousel-inner rounded-2xl w-full">
                    <div className="carousel-item active" data-bs-interval="1000">
                      <img
                        src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/surface-laptop-7th-edition-sapphire-360-horizontal-poster?fmt=png-alpha&scl=1"
                        className="d-block w-100 md:h-[400px] object-cover"
                        alt="Slide 1"
                      />
                      <div className="carousel-caption d-none d-md-block text-start">
                        <h5 className="text-yellow-500 text-2xl md:text-3xl font-serif">100% Natural</h5>
                        <h1 className="text-xl md:text-4xl font-bold text-white">Fresh Smoothie & Summer Juice</h1>
                        <p className="text-white">Delicious healthy drinks for your daily freshness.</p>
                        <button className="btn btn-outline-light mt-2">SHOP NOW</button>
                      </div>
                    </div>

                    <div className="carousel-item" data-bs-interval="1000">
                      <img
                        src="https://i0.wp.com/brillianttechnology.com.au/wp-content/uploads/2021/06/hfw3449.png?resize=2048%2C1024&ssl=1"
                        className="d-block w-100 md:h-[400px] object-cover"
                        alt="Slide 2"
                      />
                      <div className="carousel-caption d-none d-md-block text-start">
                        <h5 className="text-yellow-500 text-2xl md:text-3xl font-serif">20% Off</h5>
                        <h1 className="text-xl md:text-4xl font-bold text-white">Juicy Fruits & Veggies</h1>
                        <p className="text-white">Get your daily dose of nutrients and flavor.</p>
                        <button className="btn btn-outline-light mt-2">SHOP NOW</button>
                      </div>
                    </div>

                    <div className="carousel-item">
                      <img
                        src="https://www.harmanaudio.fr/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw6bc4199b/JBL_PARTYBOX_OTG_DETAIL3_13308%20copy.png"
                        className="d-block w-100  md:h-[400px] object-cover"
                        alt="Slide 3"
                      />
                      <div className="carousel-caption d-none d-md-block text-start">
                        <h5 className="text-yellow-500 text-2xl md:text-3xl font-serif">Delicious & Organic</h5>
                        <h1 className="text-xl md:text-4xl font-bold text-white">Organic Smoothies</h1>
                        <p className="text-white">Made with love & natural ingredients.</p>
                        <button className="btn btn-outline-light mt-2">SHOP NOW</button>
                      </div>
                    </div>
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselExampleDark"
                    data-bs-slide="prev"
                  >
                    <span className="carousel-control-prev-icon " aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                  </button>
                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselExampleDark"
                    data-bs-slide="next"
                  >
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>
              </div>
            </div>


            {/* Right Side Cards */}
            <div className="flex flex-col gap-6">
              {/* Fruits & Vegetables */}
              <div className="bg-green-50 rounded-2xl p-6 flex flex-col justify-between relative h-full overflow-hidden">
                <div className="relative z-10">
                  <div className="text-2xl font-serif text-gray-700">20% Off</div>
                  <div className="border-t border-gray-300 w-10 my-2"></div>
                  <div className="text-xs tracking-widest text-gray-400 mb-1">SALE</div>
                  <div className="text-lg font-bold text-gray-800 mb-2">Fruits &<br />Vegetables</div>
                  <Link to="#" className="flex items-center text-gray-500 hover:text-gray-700 transition duration-200 mt-3">
                    Shop Collection <FiArrowRight className="ml-1 text-sm" />
                  </Link>
                </div>
                <img
                  src="https://m.media-amazon.com/images/I/61k0gpxQwCL._SL1080_.jpg"
                  alt="Fruits"
                  className="absolute right-4 bottom-4 w-24 md:w-28 z-0"
                />
              </div>

              {/* Baked Products */}
              <div className="bg-red-50 rounded-2xl p-6 flex flex-col justify-between relative h-full overflow-hidden">
                <div className="relative z-10">
                  <div className="text-2xl font-serif text-gray-700">15% Off</div>
                  <div className="border-t border-gray-300 w-10 my-2"></div>
                  <div className="text-xs tracking-widest text-gray-400 mb-1">SALE</div>
                  <div className="text-lg font-bold text-gray-800 mb-2">Baked Products</div>
                  <Link to="#" className="flex items-center text-gray-500 hover:text-gray-700 transition duration-200 mt-3">
                    Shop Collection <FiArrowRight className="ml-1 text-sm" />
                  </Link>
                </div>
                <img
                  src="https://m.media-amazon.com/images/I/61k0gpxQwCL._SL1080_.jpg"
                  alt="Baked"
                  className="absolute right-4 bottom-4 w-24 md:w-28 z-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
