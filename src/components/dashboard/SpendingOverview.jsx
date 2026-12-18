import { RiBarChartLine } from "@remixicon/react";
import { transactions } from "../../data/transactions";
import { useState } from "react";

const SpendingOverview = () => {
  const [transactionList, setTransactionList] = useState(transactions);
  const [activePeriod, setActivePeriod] = useState("7D");

  // filter expenses
  const expense = transactionList.filter((item) => item.type === "expense");

  // total Expenses
  const totalExpenses = expense.reduce((acc, item) => {
    return acc + item.amount;
  }, 0);

  // filter income
  const income = transactionList.filter((item) => item.type === "income");

  // total income
  const totalIncome = income.reduce((acc, item) => {
    return acc + item.amount;
  }, 0);

  // total balance
  const balance = totalIncome - totalExpenses;

  // category total
  const categoryTotal = expense.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;

    return acc;
  }, {});

  // total expense amount
  const totalExpenseAmount = Object.values(categoryTotal).reduce(
    (acc, item) => acc + item,
    0,
  );

  // calulate the percentage of each category
  const calPercentage = Object.entries(categoryTotal).map(
    ([category, amount]) => {
      const percentage = (amount / totalExpenseAmount) * 100;
      return {
        category,
        amount,
        percentage,
      };
    },
  );

  // check total Percentage
  const totalPercentage = calPercentage.reduce((acc, item) => {
    return acc + item.percentage;
  }, 0);

  // category Colors
  const categoryColors = {
    "Food & Dining": "#3975ed",
    Transport: "#ef4d5b",
    Shopping: "#35a879",
    Bills: "#f5a23b",
    Education: "#9b59b6",
    Entertainment: "#e67e22",
  };

  // calculate Cumulative Percentage
  let cumulativePercentage = 0;
  const gradientSections = [];

  calPercentage.forEach((item) => {
    const startPercentage = cumulativePercentage;
    cumulativePercentage += item.percentage;
    const color = categoryColors[item.category];

    const gradientSection = `${color} ${startPercentage}% ${cumulativePercentage}%`;
    gradientSections.push(gradientSection);

    // console.log(`iteration ${index}, start percentage ${startPercentage}, end percentage ${cumulativePercentage}`)
  });

  // combine them into one string
  const gradient = gradientSections.join(", ");

  return (
    <div className="bg-surface  mt-6 p-5 rounded-lg shadow-sm">
      <div className="flex justify-between">
        <div className="flex items-start gap-2.5 font-semibold text-[18px]">
          <RiBarChartLine />
          <p>Spending Oveview</p>
        </div>

        {/* button container */}
        <div className="flex items-center gap-1.5">
          {["7D", "30D", "3M", "1Y"].map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-2.5 py-0.5 rounded-xl cursor-pointer ${activePeriod === period ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:scale-95"}`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* piechart */}
      <div className="flex justify-between gap-8">
        <div
          style={{ background: `conic-gradient(${gradient})` }}
          className="pieChart w-40 h-40 rounded-full relative m-3"
        >
          <div className="w-24 h-24 rounded-full bg-white absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] ">
            <span className="h-full flex justify-center items-center flex-col">
              <h2 className="font-semibold">{totalExpenses}</h2>
              <p className="text-[10px] font-medium">Total Expenses</p>
            </span>
          </div>
        </div>

        {/* legend */}
        <div className="flex-1 p-3">
          <ul className="h-full flex flex-col justify-center text-[14px]">
            {calPercentage.map((item) => (
              <li
                key={item.category}
                className="flex items-center gap-3 py-1.5"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    style={{ background: `${categoryColors[item.category]}` }}
                    className="w-3.5 h-3.5 rounded-full"
                  ></div>
                  <h3>{item.category}</h3>
                </div>
                <p className="w-24 text-right shrink-0 font-medium">
                  {item.percentage.toFixed(2)}%
                </p>
                <p className="w-16 text-right shrink-0 font-medium">
                  ${item.amount}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SpendingOverview;
