import { useMemo } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReviewCard from "../components/ReviewCard";
import newsData from "../data/newsData";

const Reviews = () => {

  const reviews = useMemo(() => {
    return newsData.map((item) => item.review);
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-10">

        <h1 className="text-4xl font-bold text-center mb-10">
          News Reviews
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default Reviews;