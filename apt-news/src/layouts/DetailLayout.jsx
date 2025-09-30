import NavbarDetail from "../components/NavbarDetail"; // nanti kita buat juga
import Footer from "../components/Footer";

const DetailLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default DetailLayout;
