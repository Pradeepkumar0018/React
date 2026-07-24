import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

import newsData from "../data/newsData";

const News = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-10">

        <h1 className="text-4xl font-bold text-center mb-10">
          Recent News
        </h1>

        <div className="space-y-8">

          {newsData.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default News;