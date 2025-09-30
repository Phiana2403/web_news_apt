import { useState } from "react";
import BarSampingLayout from "../layouts/BarSampingLayout";

const Messages = () => {
  // Dummy data pesan dari reporter
  const [messages, setMessages] = useState([
    { id: 1, title: "Lomba Sains Tingkat Nasional", reporter: "Rina" },
    { id: 2, title: "Seminar Kewirausahaan 2025", reporter: "Budi" },
    { id: 3, title: "APT Sukses Panen Raya Hidroponik", reporter: "Andi" },
  ]);

  // Handle publish
  const handlePublish = (id, title) => {
    if (window.confirm(`Apakah kamu yakin ingin publish berita "${title}"? ✅`)) {
      alert(`Berita "${title}" berhasil dipublish 🚀`);
      setMessages(messages.filter((msg) => msg.id !== id));
    }
  };

  // Handle delete
  const handleDelete = (id, title) => {
    if (window.confirm(`Apakah kamu yakin ingin menghapus berita "${title}"? 🗑️`)) {
      alert(`Berita "${title}" telah dihapus ❌`);
      setMessages(messages.filter((msg) => msg.id !== id));
    }
  };

  return (
    <BarSampingLayout>
    <div className="flex-1 p-6  bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">📩 Pesan dari Reporter</h1>

      {messages.length === 0 ? (
        <p className="text-gray-500">Tidak ada pesan baru dari reporter.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-lg">{msg.title}</h2>
                <p className="text-sm text-gray-500">Reporter: {msg.reporter}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handlePublish(msg.id, msg.title)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  ✅ Publish
                </button>
                <button
                  onClick={() => handleDelete(msg.id, msg.title)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </BarSampingLayout>
  );
};

export default Messages;
