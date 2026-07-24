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

      <div className="p-10">
        <h1 className="text-4xl font-bold text-center mb-10">
          Latest News
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {newsData.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;