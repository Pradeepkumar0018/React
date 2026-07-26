import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    feedback: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    localStorage.setItem("Feedback", JSON.stringify(form));

    alert("Feedback Submitted Successfully");

    setForm({
      name: "",
      email: "",
      feedback: ""
    });

  };

  return (
    <>
      <Navbar />

      <div className="flex justify-center mt-10">

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl p-8 rounded-xl w-[500px]"
        >

          <h1 className="text-3xl font-bold text-center mb-6">
            Contact Us
          </h1>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            className="border w-full p-3 mb-4 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            className="border w-full p-3 mb-4 rounded"
          />

          <textarea
            name="feedback"
            placeholder="Enter Feedback"
            rows="5"
            value={form.feedback}
            onChange={handleChange}
            className="border w-full p-3 mb-4 rounded"
          />

          <button
            className="bg-blue-700 text-white w-full py-3 rounded hover:bg-blue-900"
          >
            Submit
          </button>

        </form>

      </div>

      <Footer />
    </>
  );
};

export default Contact;