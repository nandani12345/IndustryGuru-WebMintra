import React, { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);

  return (
    <footer className="bg-[#6c6fc4] text-white py-10 px-4">
      <div className="max-w-7xl mx-auto space-y-8 lg:space-y-0 lg:flex lg:justify-between">
        {/* Contact Info */}
        <div className="lg:w-1/3 space-y-3">
          <h2 className="text-xl font-bold">OPTIMA CONNECT PVT. LTD.</h2>
          <p className="font-semibold">CIN : U47912UP2023PTC193933</p>
          <div className="flex items-start gap-2">
            <FaMapMarkerAlt className="mt-1" />
            <p>
              Plot no. 11, Kharsa No. 921,<br />
              New Karhera Colony,<br />
              Mohan Nagar, Gaahaziabad,<br />
              U.P - 201007
            </p>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope />
            <Link to="mailto:industryguruinfo@gmail.com" style={{textDecoration:"none"}} className="text-white">
              industryguruinfo@gmail.com
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone />
            <Link to="tel:+919810092418"  style={{textDecoration:"none"}}  className="text-white">
              +91 9810092418
            </Link>
          </div>
        </div>

        {/* Menu (Accordion for small/medium) */}
        <div className="lg:w-1/3">
          <div className="block lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-full text-left font-bold text-lg py-2"
            >
              MENU {isMenuOpen ? "−" : "+"}
            </button>
            {isMenuOpen && (
              <ul className="space-y-2 pl-4">
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Home</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Our Shop</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>About Us</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Contact Us</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Shipping Policy</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Privacy Policy</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Return & Refund Policy</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Terms Of Use</Link></li>
                <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Become a seller</Link></li>
              </ul>
            )}
          </div>
          <div className="hidden lg:block space-y-2">
            <h3 className="font-bold text-lg">MENU</h3>
            <ul className="space-y-1">
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Home</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Our Shop</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>About Us</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Contact Us</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Shipping Policy</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Privacy Policy</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Return & Refund Policy</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Terms Of Use</Link></li>
              <li><Link to="#" style={{ textDecoration: "none", color: "white" }}>Become a seller</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="lg:w-1/3">
          <div className="block lg:hidden">
            <button
              onClick={() => setIsNewsletterOpen(!isNewsletterOpen)}
              className="w-full text-left font-bold text-lg py-2"
            >
              NEWSLETTER {isNewsletterOpen ? "−" : "+"}
            </button>
            {isNewsletterOpen && (
              <div className="space-y-3">
                <p>Stay updated with IndustryGuru latest offers and updates for a seamless experience.</p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    className="w-full px-4 py-2 text-black"
                  />
                  <button className="bg-[#030378] px-4 py-2 text-white">Subscribe</button>
                </div>
                <div className="flex gap-4 mt-3">
                  <FaTwitter />
                  <FaFacebookF />
                  <FaLinkedinIn />
                  <FaInstagram />
                </div>
              </div>
            )}
          </div>
          <div className="hidden lg:block space-y-4 ">
            <h3 className="font-bold text-lg">NEWSLETTER</h3>
            <p>Stay updated with IndustryGuru latest offers and updates for a seamless experience.</p>
            <div className="flex border">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full px-4 py-2 text-black"
              />
              <button className="bg-[#030378] px-4 py-2 text-white">Subscribe</button>
            </div>
            <div className="flex gap-4 mt-3">
              <FaTwitter />
              <FaFacebookF />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
