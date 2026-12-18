import Navbar from "./Navbar";
import SpendingOverview from "./SpendingOverview";
import TotalSection from "./TotalSection";

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <TotalSection />
      <SpendingOverview />
    </div>
  );
};

export default Dashboard;
