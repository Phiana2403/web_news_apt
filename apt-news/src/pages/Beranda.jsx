import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import articles from "../data/articles";

export default function Beranda() {
  const trendingSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const recommendationSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  // fungsi helper buat label kategori
  const getCategoryColor = (category) => {
    switch (category) {
      case "Achievement":
        return "bg-green-100 text-green-700";
      case "Bussiness":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray -100 text-yellow-700";
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen flex flex-col">
        {/* Profil Jurusan */}
        <section className="max-w-5xl mx-auto px-4 py-8 mt-20">
          <h2 className="text-xl font-bold mb-6">Profil Jurusan</h2>
          <div className="flex flex-col md:flex-row items-start gap-6">
            <img
              src="/images/1.jpg"
              alt="Jurusan"
              className="md:order-2 w-48 h-48 rounded-lg object-cover shadow-md"
            />
            <div className="flex-1 text-justify">
              <p className="text-gray-700 mb-4">
                Jurusan Agribisnis Perbenihan Tanaman (APT) adalah salah satu
                jurusan unggulan di sekolah kejuruan yang fokus pada dunia
                pertanian, khususnya bidang perbenihan. Melalui jurusan ini,
                siswa dibekali dengan pengetahuan dasar tentang cara memilih,
                memproduksi, hingga mengelola benih tanaman yang berkualitas.
              </p>
              <p className="text-gray-700 mb-4">
                Selain itu, pembelajaran juga mencakup pengelolaan usaha tani
                dan pemasaran hasil pertanian. Dengan begitu, siswa tidak hanya
                memahami aspek teknis perbenihan, tetapi juga mampu
                mengembangkan jiwa wirausaha di bidang agribisnis.
              </p>
              <p className="text-gray-700 mb-4">
                Jurusan ini didukung oleh guru-guru berpengalaman serta fasilitas
                praktik berupa lahan percobaan, rumah kaca, dan laboratorium
                sederhana. Kegiatan praktik menjadi porsi utama, sehingga siswa
                terbiasa menghadapi tantangan nyata di lapangan.
              </p>
              <p className="text-gray-700">
                Lulusan APT diharapkan siap terjun ke dunia kerja, baik di
                perusahaan benih, instansi pertanian, maupun membuka usaha
                mandiri. Dengan bekal keterampilan yang diperoleh, siswa
                memiliki peluang besar untuk berkontribusi dalam pengembangan
                pertanian modern di tingkat lokal maupun nasional.
              </p>
            </div>
          </div>
        </section>

        {/* Berita Trending */}
        <section className="max-w-4xl mx-auto px-4 py-6 w-full">
          <h2 className="text-lg font-bold mb-4">Berita Terbaru</h2>
          <Slider {...trendingSettings}>
            {articles.slice(0, 3).map((news) => (
              <div key={news.id} className="px-2">
                <Link
                  to={`/berita/${news.id}`}
                  className="block bg-white border border-gray-200 shadow-md rounded-xl hover:shadow-lg transition duration-300"
                >
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-64 object-cover rounded-t-xl"
                  />
                  <div className="p-4">
                    <h3 className="text-md font-semibold mb-2 line-clamp-2">
                      {news.title}
                    </h3>

                    {/* kategori + penulis */}
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-md font-medium ${getCategoryColor(
                          news.category
                        )}`}
                      >
                        {news.category}
                      </span>
                      <p className="text-xs text-gray-500">{news.author}</p>
                    </div>

                    <p className="text-sm text-gray-500">{news.date}</p>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
        </section>

        {/* Rekomendasi Berita */}
        <section className="max-w-6xl mx-auto px-4 py-6 w-full">
          <h2 className="text-lg font-bold mb-4">Berita Lainnya</h2>
          <Slider {...recommendationSettings}>
            {articles.map((news) => (
              <div key={news.id} className="px-2">
                <Link
                  to={`/berita/${news.id}`}
                  className="block bg-white border border-gray-200 shadow-md rounded-xl hover:shadow-lg transition duration-300"
                >
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-40 object-cover rounded-t-xl"
                  />
                  <div className="p-4">
                    <h3 className="text-md font-semibold mb-2 line-clamp-2">
                      {news.title}
                    </h3>

                    {/* kategori + penulis */}
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-md font-medium ${getCategoryColor(
                          news.category
                        )}`}
                      >
                        {news.category}
                      </span>
                      <p className="text-xs text-gray-500">{news.author}</p>
                    </div>

                    <p className="text-sm text-gray-500">{news.date}</p>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>

          <div className="flex justify-end mt-3">
            <Link
              to={`/berita`}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span className="text-sm font-medium">Selengkapnya</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Ajakan jadi penulis */}
        <section className="max-w-4xl mx-auto px-4 py-8 mb-8">
          <div className="bg-white border border-gray-300 shadow-lg rounded-xl p-6 text-center">
            <p className="text-gray-800 mb-2">Yuk ikut andil dalam APT-News!</p>
            <p className="text-gray-600 mb-4">
              Daftarlah reporter sekarang dan buat berita terbitkan.
            </p>
            <Link
              to="/reporter"
              className="text-blue-600 font-semibold hover:underline"
            >
              Gabung jadi penulis
            </Link>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
