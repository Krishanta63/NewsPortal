import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const NewsDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const article = location.state?.article;

  if (!article) {
    navigate("/");
    return null;
  }

  const { title, author, description, url, urlToImage, publishedAt, source } =
    article;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-xl mt-12">
      <button
        onClick={() => navigate(-1)}
        className="text-cyan-500 hover:underline text-2xl mb-6 block"
      >
        ← Back to News
      </button>

      <h1 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
        {title}
      </h1>

      <div className="relative mb-6 rounded-lg overflow-hidden shadow-md">
        <img src={urlToImage} alt={title} className="w-full h-auto" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-7">
        {description}
      </p>

      
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        By <span className="font-medium">{author || "Unknown"}</span> |{" "}
        {new Date(publishedAt).toLocaleString()}
      </div>

  
      <p className="text-xs text-blue-500 font-medium mb-6">
        Source: <span className="underline">{source.name}</span>
      </p>

   
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-cyan-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-cyan-700 transition"
      >
        Read Full Article
      </a>
    </div>
  );
};

export default NewsDetails;
