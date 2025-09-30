import { useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import articles from "../data/articles";

const DetailBerita = () => {
  const { id } = useParams();
  const currentId = parseInt(id, 10);

  // Cari artikel sesuai id
  const currentArticle = articles.find((item) => item.id === currentId);
  const beritaLainnya = articles.filter((item) => item.id !== currentId);

  if (!currentArticle) {
    return (
      <MainLayout>
        <div className="px-6 py-12 text-center">
          <h2 className="text-2xl font-semibold">Berita tidak ditemukan</h2>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <section className="px-4 md:px-10 py-10 mt-20">
        {/* Judul */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          {currentArticle.title}
        </h1>

        {/* Info artikel */}
        <p className="text-center text-sm text-gray-500 mb-6">
          {currentArticle.category} | {currentArticle.date} | {currentArticle.author}
        </p>

        {/* Gambar utama */}
        <div className="flex justify-center mb-6">
          <img
            src={currentArticle.img}
            alt={currentArticle.title}
            className="rounded-lg shadow-md max-h-[400px] object-contain"
          />
        </div>

        {/* Isi berita */}
        <p className="text-gray-700 leading-relaxed mb-12 ml-18">
          {currentArticle.content}
        </p>
      </section>
    </MainLayout>
  );
};

export default DetailBerita;
