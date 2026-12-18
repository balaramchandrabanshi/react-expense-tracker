import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/dashboard/Dashboard";
import Sidebar from "./components/Sidebar";
import AddTransactions from "./components/AddTransactions"

const App = () => {
  return (
    <div className="flex">
      <aside>
        <Sidebar />
      </aside>

      <main className="flex-1 bg-background p-5">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/addTransactions" element={<AddTransactions />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
