import { RiArrowUpLine } from "@remixicon/react";
import wallet from "../../assets/wallet.png";
import totalScale from "../../assets/totalScale.png";
import expenses from "../../assets/expenses.png";


const TotalSection = () => {
  return (
    <div className="flex justify-between flex-wrap gap-3 mt-4">
      <div className="bg-surface w-96 flex items-center flex-1 gap-5 px-6 py-3 rounded-xl  ">
        <div className="w-12 h-12 rounded-full object-center bg-blue-400">
          <img src={wallet} alt="" />
        </div>
        <div>
          <p className="text-[14px]">Total Balance</p>
          <h3 className="font-medium text-2xl">$1,250.00</h3>
          <div className="flex items-center gap-1">
            <RiArrowUpLine size={16} color="green" />
            <p className="pt-0.5 text-[12px]">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </div>
        </div>
      </div>

      <div className="bg-surface w-96 flex items-center flex-1 gap-5 px-6 py-3 rounded-xl  ">
        <div className="w-12 h-12 rounded-full object-center bg-yellow-400">
          <img src={totalScale} alt="" />
        </div>
        <div>
          <p className="text-[14px]">Total Income</p>
          <h3 className="font-medium text-2xl">$2,000.00</h3>
          <div className="flex items-center gap-1">
            <RiArrowUpLine size={16} color="green" />
            <p className="pt-0.5 text-[12px]">
              <span className="text-green-600">8%</span> from last month
            </p>
          </div>
        </div>
      </div>


      <div className="bg-surface w-96 flex items-center flex-1 gap-5 px-6 py-3 rounded-xl  ">
        <div className="w-12 h-12 rounded-full object-center bg-red-400">
          <img src={expenses} alt="" />
        </div>
        <div>
          <p className="text-[14px]">Total Expenses</p>
          <h3 className="font-medium text-2xl">$700.00</h3>
          <div className="flex items-center gap-1">
            <RiArrowUpLine size={16} color="red" />
            <p className="pt-0.5 text-[12px]">
              <span className="text-red-600">+5%</span> from last month
            </p>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default TotalSection;
