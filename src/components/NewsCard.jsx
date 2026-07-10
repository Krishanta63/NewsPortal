import React from "react";
import { Link } from "react-router-dom";

const NewsCard = ({ article }) => {
  const {
    source,
    title,
    description,
    image,
    publishedAt,
  } = article;

  return (
    <Link
      to="/news-details"
      state={{ article }}
      className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={
            image ||
            "https://placehold.co/600x400?text=No+Image"
          }
          alt={title}
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <span className="absolute top-4 left-4 rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-white">
          {source?.name}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        <h2 className="line-clamp-2 text-2xl font-bold text-gray-900 transition group-hover:text-cyan-600">
          {title}
        </h2>

        <p className="line-clamp-3 text-gray-600">
          {description}
        </p>

        <div className="flex items-center justify-between border-t pt-4 text-sm text-gray-500">
          <span>📰 {source?.name}</span>

          <span>
            {new Date(publishedAt).toLocaleDateString()}
          </span>
        </div>

        <div className="flex items-center gap-2 font-semibold text-cyan-600 transition group-hover:gap-3">
          Read Full Article →
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;