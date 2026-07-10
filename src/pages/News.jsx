import axios from "axios";
import React, { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";
import { Loader2 } from "lucide-react";

const News = ({ country, category, articles, setArticles }) => {
  const [loading, setLoading] = useState(false);

  const fetchAllNews = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://gnews.io/api/v4/top-headlines?category=${category}&country=${country}&lang=en&max=10&apikey=${import.meta.env.VITE_API_KEY}`,
      );

      setArticles(res.data.articles);
    } catch (error) {
      console.log(error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAllNews();
  }, [category]);
  return (
    <>
      {loading ? (
        <div className="min-h-screen bg-gradient-to-b from-slate-100 to-white dark:from-gray-900 dark:to-black flex flex-col items-center justify-center">
          <Loader2 className="h-14 w-14 animate-spin text-cyan-500" />

          <h2 className="mt-6 text-2xl font-semibold text-gray-800 dark:text-white">
            Loading latest news...
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Please wait while we fetch the latest headlines.
          </p>
        </div>
      ) : (
        <section className="bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-gray-900 dark:via-black dark:to-gray-900 py-24">
          <div className="max-w-7xl mx-auto px-6">
            {/* Heading */}

            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-cyan-100 text-cyan-600 px-4 py-2 text-sm font-semibold">
                Today's Headlines
              </span>

              <h1 className="mt-5 text-5xl font-black text-gray-900 dark:text-white">
                Latest News
              </h1>

              <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                Stay informed with breaking news from around the world. Discover
                stories across business, technology, sports, entertainment,
                health, and more.
              </p>

              <div className="mt-8 inline-flex rounded-full bg-white dark:bg-gray-800 shadow px-6 py-3">
                <span className="font-semibold text-cyan-600">
                  {articles.length}
                </span>

                <span className="ml-2 text-gray-600 dark:text-gray-300">
                  Articles Available
                </span>
              </div>
            </div>

            {/* Cards */}

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {articles.map((article, index) => (
                <NewsCard key={index} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default News;
