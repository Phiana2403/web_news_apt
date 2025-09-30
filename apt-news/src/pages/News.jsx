import { useState } from "react";
import BarSampingLayout from "../layouts/BarSampingLayout";

// Dummy Data Draft News
const draftNews = [
  {
    id: 1,
    title: "Kerjasama Jurusan APT dengan Balai Penelitian Tanaman Pangan",
    date: "13 September 2025",
    author: "Penulis A",
    category: "Bussiness",
    image: "/images/1.jpg",
    status: "Draft",
  },
  {
    id: 2,
    title: "Perkembangan Teknologi AI dalam Dunia Pertanian",
    date: "10 September 2025",
    author: "Penulis B",
    category: "Achievement",
    image: "/images/2.jpg",
    status: "Draft",
  },
];

const News = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [news, setNews] = useState(draftNews);

  const handlePublish = (id, title) => {
    if (window.confirm(`Apakah kamu yakin ingin mempublikasikan berita "${title}"?`)) {
      alert(`Berita "${title}" berhasil dipublikasikan 🚀`);
      setNews(news.filter((item) => item.id !== id));
    }
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Apakah kamu yakin ingin menghapus berita "${title}"?`)) {
      setNews(news.filter((item) => item.id !== id));
      alert(`Berita "${title}" berhasil dihapus 🗑️`);
    }
  };

  const handleEdit = (title) => {
    alert(`Edit berita: "${title}" (dummy, nanti diarahkan ke halaman edit) ✏️`);
  };

  const filteredNews = news.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || item.category === category)
  );

  return (
    <BarSampingLayout>
      <div className="p-6 bg-gray-50 min-h-screen w-full">
        <h1 className="text-xl font-semibold mb-6">📰 Draft Berita</h1>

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
            <option value="Bussiness">Bussiness</option>
          </select>
        </div>

        {/* Card News */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-800 mb-2">
                  {item.title}
                </h2>
                <p className="text-xs text-gray-500 mb-3">
                  {item.author} | {item.date}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-yellow-600">
                    {item.status}
                  </span>
                  <div className="flex gap-2">
                    {/* Edit */}
                    <button
                      onClick={() => handleEdit(item.title)}
                      className="px-2 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700"
                    >
                      ✏️
                    </button>
                    {/* Publish */}
                    <button
                      onClick={() => handlePublish(item.id, item.title)}
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Publish
                    </button>
                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <p className="text-center text-gray-500 mt-6">Tidak ada draft berita</p>
        )}
      </div>
    </BarSampingLayout>
  );
};

export default News;
