import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-pink-50 text-gray-700 py-10 px-6 md:px-16">
      <div className="flex flex-col md:flex-row gap-10">

        {/* First column - Logo + About */}
        <div className="md:flex-1 md:basis-1/3">
          <div className="mb-3">
            <img src={logo} alt="Makeover Me" className="h-20 mb-2" />
            <p className="text-pink-500 italic text-xl">The Key to a New Me</p>
            <h2 className="text-pink-600 font-bold text-3xl">Makeover Me</h2>
          </div>
          <p className="text-md leading-relaxed">
            "Makeover Me" is a unique e-commerce platform aimed at
            revolutionizing the way people experience personal
            transformations. It offers a seamless and interactive online
            space where users can explore various beauty, fashion, and
            wellness services tailored to their individual needs.
          </p>
        </div>

        {/* Second column - MM Categories */}
        <div className="md:flex-1 md:basis-1/6">
          <h3 className="text-pink-500 font-semibold mb-3">MM Categories</h3>
          <ul className="space-y-2 text-md font-medium">
            {["Women", "Men", "Kids", "Beauty", "Plus", "Offers"].map((item) => (
              <li
                key={item}
                className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Third column - Help & Support */}
        <div className="md:flex-1 md:basis-1/6">
          <h3 className="text-pink-500 font-semibold mb-3">Help & Support</h3>
          <ul className="space-y-2 text-md font-medium">
            {[
              "Who are we?",
              "Our Services",
              "Contact Us",
              "Privacy Policy",
              "Help",
              "Shipping and Delivery",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-pink-600 cursor-pointer transition-colors duration-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Fourth column - Follow Us */}
        <div className="md:flex-1 md:basis-1/6">
          <h3 className="text-pink-500 font-semibold mb-3">Follow Us</h3>

          {/* Subscribe Box */}
          <div className="flex mb-4">
            <input
              type="email"
              placeholder="Enter your Email"
              className="flex-1 px-3 py-2 text-md rounded-l-md border border-gray-300 focus:outline-none"
            />
            <button className="bg-pink-500 text-white px-4 py-2 rounded-r-md text-md hover:bg-pink-600 transition-colors duration-200">
              SUBSCRIBE
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 text-pink-500">
            <Facebook className="h-5 w-5 cursor-pointer hover:text-pink-600 transition-colors duration-200" />
            <Instagram className="h-5 w-5 cursor-pointer hover:text-pink-600 transition-colors duration-200" />
            <Twitter className="h-5 w-5 cursor-pointer hover:text-pink-600 transition-colors duration-200" />
            <Linkedin className="h-5 w-5 cursor-pointer hover:text-pink-600 transition-colors duration-200" />
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-10 border-t border-gray-300 pt-4 text-center text-md font-semibold text-gray-600">
        Copyright © All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
