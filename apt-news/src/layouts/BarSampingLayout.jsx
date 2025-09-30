import BarSamping from "../components/BarSamping";

const BarSampingLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full">
      <div className="fixed top-0 left-0 h-full z-20">
        <BarSamping />
      </div>
      <main className="flex-1 w-full  ml-64">
        {children}
      </main>
    </div>
  );
};

export default BarSampingLayout;
