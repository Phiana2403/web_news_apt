import { useState } from "react";
import SidebarLayout from "../layouts/SidebarLayout";

const initialDrafts = [
  {
    id: 1,
    title: "Kerjasama Jurusan APT dengan Balai Penelitian Tanaman Pangan",
    date: "13 September 2025",
    author: "Penulis A",
    image: "/images/1.jpg",
    status: "Draft",
  },
  {
    id: 2,
    title: "Kerjasama Jurusan APT dengan Balai Penelitian Tanaman Pangan",
    date: "13 September 2025",
    author: "Penulis B",
    image: "/images/2.jpg",
    status: "Draft",
  },
];


const DraftPage = () => {
  const [drafts, setDrafts] = useState(initialDrafts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const handleSend = (id, title) => {
    const confirmSend = window.confirm(
      `Apakah kamu yakin ingin mengirim berita "${title}" ke Admin?`
    );
    if (confirmSend) {
      // update status jadi Pending (dummy)
      setDrafts((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "Pending" } : item
        )
      );
      alert(`Berita "${title}" berhasil dikirim ke Admin (dummy) 🚀`);
    }
  };

  return (
    <SidebarLayout>
      <div className="flex-1 p-6 bg-gray-50 min-h-screen">
        <h1 className="text-xl font-semibold mb-6">Draft Berita</h1>

        {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Semua Kategori</option>
              <option value="Achievement">Achievement</option>
              <option value="Event">Event</option>
              <option value="Business">Business</option>
            </select>
          </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {drafts
            .filter((item) =>
              (category === "" || item.category === category || !item.category) &&
              (search === "" || item.title.toLowerCase().includes(search.toLowerCase()))
            )
            .map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              {/* Gambar */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover"
              />

              {/* Konten */}
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-800 mb-2">
                  {item.title}
                </h2>
                <p className="text-xs text-gray-500 mb-3">
                  {item.author} | {item.date}
                </p>

                {/* Status + Kirim button */}
                <div className="flex justify-between items-center">
                  <span
                    className={`text-xs font-semibold ${
                      item.status === "Draft"
                        ? "text-yellow-600"
                        : "text-blue-600"
                    }`}
                  >
                    {item.status}
                  </span>
                  {item.status === "Draft" && (
                    <button
                      onClick={() => handleSend(item.id, item.title)}
                      className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Kirim
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SidebarLayout>
  );
};

export default DraftPage;
