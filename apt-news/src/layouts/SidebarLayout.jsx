import Sidebar from "../components/Sidebar";

const SidebarLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full">
      <div className="fixed top-0 left-0 h-full z-20">
        <Sidebar />
      </div>
      <main className="flex-1 w-full ml-64">
        {/* ml-64 = 16rem = 256px, sesuai lebar sidebar */}
        {children}
      </main>
    </div>
  );
};

export default SidebarLayout;
