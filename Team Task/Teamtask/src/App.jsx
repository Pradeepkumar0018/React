import {  Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import News from "./pages/News";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";

function App() {
  return (
 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
   
  );
}

export default App;