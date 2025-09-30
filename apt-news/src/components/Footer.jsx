import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-bold mb-2">Tentang Kami :</h4>
          <p className="text-sm">
            APT-News adalah portal berita seputar jurusan Agribisnis Perbenihan Tanaman.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Kontak :</h4>
          <p className="text-sm">✉️ aptnews@email.com</p>
          <p className="text-sm">📞 +62 812 3456 7890</p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Ikuti Kami :</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-300">🌐 Instagram</a>
            <a href="#" className="hover:text-gray-300">🌐 Youtube</a>
            <a href="#" className="hover:text-gray-300">🌐 Facebook</a>
          </div>
        </div>
      </div>
      <div className="text-center text-sm py-2 border-t border-green-800">
        © 2025 APT-News. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
