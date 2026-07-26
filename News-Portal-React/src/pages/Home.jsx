import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import NewsCard from "../components/NewsCard";
import Footer from "../components/Footer";
import newsData from "../data/newsData";

const Home = () => {
  return (
    <>
      <Navbar />
      <Banner />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold text-center mb-4">📰 Latest News</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Stay updated with today's top stories from Technology, Education,
          Government and Sports.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {newsData.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;