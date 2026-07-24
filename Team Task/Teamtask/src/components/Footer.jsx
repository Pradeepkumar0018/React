import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-6 mt-10">

      <h2 className="text-xl font-bold">
        News Portal
      </h2>

      <p className="mt-2">
        © 2026 All Rights Reserved
      </p>

      <div className="flex justify-center gap-6 mt-4 text-2xl">

        <FaFacebook className="hover:text-blue-500 cursor-pointer" />

        <FaInstagram className="hover:text-pink-500 cursor-pointer" />

        <FaTwitter className="hover:text-sky-400 cursor-pointer" />

      </div>

    </footer>
  );
};

export default Footer;