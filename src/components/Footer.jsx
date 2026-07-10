import React from 'react'
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export const Footer = () => {
  return (
   <footer className="mt-24 border-t border-gray-200 bg-linear-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black dark:border-gray-800">

  <div className="max-w-7xl mx-auto px-6 py-16">

    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

      {/* Logo */}
      <div>
        <div className="flex items-center gap-3">

          <div className="h-12 w-12 rounded-xl bg-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            N
          </div>

          <div>
            <h1 className="text-2xl font-black">
              News
              <span className="text-cyan-500">Portal</span>
            </h1>
          </div>

        </div>

        <p className="mt-5 text-gray-600 dark:text-gray-400 leading-7">
          Stay informed with breaking news, technology,
          sports, business, science, entertainment, and
          world events—all in one place.
        </p>
      </div>

      <div>
        <h2 className="font-bold text-lg mb-5 text-gray-900 dark:text-gray-100">
          Navigation
        </h2>

        <ul className="space-y-3 text-gray-600 dark:text-gray-400">

          <li>
            <a href="/" className="hover:text-cyan-500 transition">
              Home
            </a>
          </li>

          <li>
            <a href="/business" className="hover:text-cyan-500 transition">
              Business
            </a>
          </li>
          <li>
            <a href="/technology" className="hover:text-cyan-500 transition">
              Technology
            </a>
          </li>
          <li>
            <a href="/sports" className="hover:text-cyan-500 transition">
              Sports
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h2 className="font-bold text-lg mb-5 text-gray-900 dark:text-gray-100">
          Categories
        </h2>
        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
          <li>Health</li>
          <li>Science</li>
          <li>Entertainment</li>
          <li>Politics</li>
        </ul>
      </div>
    
      <div>
        <h2 className="font-bold text-lg mb-5 text-gray-900 dark:text-gray-100">
          Connect
        </h2>

        <div className="flex gap-4">
          <a
            href="#"
            className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>

    <div className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-gray-300 dark:border-gray-700 pt-8">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} NewsPortal. All rights reserved.
      </p>
      <p className="text-gray-500 text-sm mt-3 md:mt-0">
        Built with React • Tailwind CSS • News API
      </p>
    </div>
  </div>
</footer>
  )
}
