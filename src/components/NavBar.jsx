import React from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  "Business",
  "Entertainment",
  "General",
  "Health",
  "Science",
  "Sports",
  "Technology",
];

const NavBar = ({ setArticles }) => {
  const handleSearch = async (e) => {
    const search = e.target.value;
    try {
      const res = await axios.get(
        `https://newsapi.org/v2/top-headlines?q=${search}&apiKey=${import.meta.env.VITE_API_KEY}`,
      );

      setArticles(res.data.articles);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">
        {/* Logo */}
        <Link to="/" className="text-3xl font-black tracking-tight">
          News
          <span className="text-cyan-500">Portal</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-100 rounded-full p-2">
          {links.map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="px-5 py-2 rounded-full text-gray-700 font-medium hover:bg-cyan-500 hover:text-white transition-all duration-300"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            onChange={handleSearch}
            type="text"
            placeholder="Search news..."
            className="w-72 rounded-full bg-gray-100 py-3 pl-11 pr-4 outline-none border border-transparent focus:border-cyan-500 transition"
          />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
