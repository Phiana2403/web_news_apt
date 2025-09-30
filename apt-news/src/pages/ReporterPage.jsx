import { useState } from "react";
import BarSamping from "../layouts/BarSampingLayout";
import BarSampingLayout from "../layouts/BarSampingLayout";

const initialReporters = [
  { id: 1, name: "Rina S" },
  { id: 2, name: "Budi H" },
  { id: 3, name: "Siti M" },
  { id: 4, name: "Anton R" },
];

const ReporterPage = () => {
  const [reporters, setReporters] = useState(initialReporters);

  const handleDelete = (id, name) => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus reporter "${name}"?`
    );
    if (!confirmed) return;

    setReporters((prev) => prev.filter((r) => r.id !== id));
    alert(`Reporter "${name}" berhasil dihapus 🗑️`);
  };

  return (
    <BarSampingLayout>
      <div className="flex">
        <div className="flex-1 p-6 w-full bg-gray-50 min-h-screen">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-6">Kelola Reporter</h1>

            {reporters.length === 0 ? (
              <p className="text-center text-gray-500">Tidak ada reporter.</p>
            ) : (
              <ul className="space-y-3">
                {reporters.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between bg-white rounded-lg shadow p-4"
                  >
                    <span className="font-medium text-gray-800">{r.name}</span>

                    <button
                      onClick={() => handleDelete(r.id, r.name)}
                      className="flex items-center gap-2 px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-sm"
                    >
                      🗑️ Hapus
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </BarSampingLayout>
  );
};

export default ReporterPage;
