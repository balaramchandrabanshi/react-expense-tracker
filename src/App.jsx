import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TotalSection from "./components/TotalSection";

const App = () => {
  return (
    <div className="flex">
      <aside>
        <Sidebar />
      </aside>

      <main className="flex-1 bg-background p-5">
        <Navbar />
        <TotalSection />
      </main>
    </div>
  );
};

export default App;
